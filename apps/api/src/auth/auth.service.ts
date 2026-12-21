import crypto from 'node:crypto';
import {
  BadRequestException,
  ConflictException,
  Injectable,
  InternalServerErrorException,
  UnauthorizedException
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import {
  generateBase32Secret,
  hashPassword,
  sha256,
  signJwt,
  verifyPassword,
  verifyTotp
} from '../common/crypto.util';
import { LoginDto, RegisterDto } from './dto/auth.dto';

@Injectable()
export class AuthService {
  constructor(private readonly prisma: PrismaService) {}

  private getSecrets() {
    const accessSecret = process.env.JWT_ACCESS_SECRET;
    const refreshSecret = process.env.JWT_REFRESH_SECRET;
    if (!accessSecret || !refreshSecret) {
      throw new InternalServerErrorException('JWT secrets must be configured in environment variables');
    }
    return { accessSecret, refreshSecret };
  }

  async register(dto: RegisterDto, ip?: string, userAgent?: string) {
    if (!dto.acceptedIndependenceDisclaimer) {
      throw new BadRequestException('Explicit acceptance of the independence disclaimer and policy is required');
    }

    const email = dto.email.toLowerCase().trim();
    const existing = await this.prisma.user.findUnique({ where: { email } });
    if (existing) {
      throw new ConflictException('Account with this email already exists');
    }

    const passwordHash = await hashPassword(dto.password);
    const user = await this.prisma.user.create({
      data: {
        email,
        displayName: dto.displayName.trim(),
        passwordHash,
        consents: {
          create: {
            policyVersion: dto.policyVersion,
            disclosureVersion: dto.disclosureVersion,
            product: 'xforge-id',
            ipHash: ip ? sha256(ip) : null
          }
        },
        auditLogs: {
          create: {
            action: 'USER_REGISTERED',
            targetType: 'User'
          }
        }
      }
    });

    return this.issueSessionTokens(user.id, user.role, ip, userAgent);
  }

  async login(dto: LoginDto, ip?: string, userAgent?: string) {
    const user = await this.prisma.user.findUnique({
      where: { email: dto.email.toLowerCase().trim() },
      include: { twoFactor: true }
    });

    if (!user?.passwordHash || !(await verifyPassword(dto.password, user.passwordHash))) {
      throw new UnauthorizedException('Invalid credentials');
    }
    if (user.isSuspended) {
      throw new UnauthorizedException('Account is suspended');
    }

    if (user.twoFactor?.enabled) {
      if (!dto.totpCode || !verifyTotp(user.twoFactor.secretBase32, dto.totpCode)) {
        throw new UnauthorizedException('Valid 2FA code required');
      }
    }

    return this.issueSessionTokens(user.id, user.role, ip, userAgent);
  }

  private async issueSessionTokens(userId: string, role: string, ip?: string, userAgent?: string) {
    const { accessSecret, refreshSecret } = this.getSecrets();
    const rawRefresh = crypto.randomBytes(32).toString('hex');

    const session = await this.prisma.session.create({
      data: {
        userId,
        refreshTokenHash: sha256(rawRefresh),
        ipHash: ip ? sha256(ip) : null,
        userAgent: userAgent ?? null,
        expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
      }
    });

    return {
      accessToken: signJwt({ sub: userId, role, sid: session.id }, accessSecret, 900),
      refreshToken: signJwt({ sub: userId, role, sid: session.id }, refreshSecret, 30 * 24 * 3600),
      sessionId: session.id
    };
  }

  async listSessions(userId: string) {
    return this.prisma.session.findMany({
      where: { userId, revokedAt: null },
      select: { id: true, userAgent: true, createdAt: true, expiresAt: true }
    });
  }

  async revokeSession(userId: string, sessionId: string) {
    await this.prisma.session.updateMany({
      where: { id: sessionId, userId, revokedAt: null },
      data: { revokedAt: new Date() }
    });
    return { revoked: true };
  }

  async setupTwoFactor(userId: string) {
    const secretBase32 = generateBase32Secret();
    const recoveryCodes = Array.from({ length: 8 }, () => crypto.randomBytes(5).toString('hex'));

    await this.prisma.twoFactorSecret.upsert({
      where: { userId },
      update: { secretBase32, enabled: false, recoveryCodeHashes: recoveryCodes.map(sha256) },
      create: { userId, secretBase32, enabled: false, recoveryCodeHashes: recoveryCodes.map(sha256) }
    });

    return {
      secretBase32,
      otpauthUri: `otpauth://totp/XForge:${userId}?secret=${secretBase32}&issuer=XForge`,
      recoveryCodes
    };
  }

  async enableTwoFactor(userId: string, code: string) {
    const record = await this.prisma.twoFactorSecret.findUnique({ where: { userId } });
    if (!record || !verifyTotp(record.secretBase32, code)) {
      throw new BadRequestException('Invalid verification code');
    }
    await this.prisma.twoFactorSecret.update({ where: { userId }, data: { enabled: true } });
    return { enabled: true };
  }

  async exportUserData(userId: string) {
    return this.prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        email: true,
        displayName: true,
        role: true,
        createdAt: true,
        consents: true,
        sessions: { select: { id: true, userAgent: true, createdAt: true, revokedAt: true } }
      }
    });
  }

  async deleteAccount(userId: string) {
    await this.prisma.user.delete({ where: { id: userId } });
    return { deleted: true };
  }
}
