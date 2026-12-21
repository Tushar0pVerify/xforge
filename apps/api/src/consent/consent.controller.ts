import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import { Request } from 'express';
import { RecordConsentDto } from '../auth/dto/auth.dto';
import { sha256 } from '../common/crypto.util';
import { AuthGuard } from '../common/guards/auth.guard';
import { PrismaService } from '../prisma/prisma.service';

interface AuthedRequest extends Request {
  user: { sub: string };
}

@Controller('consent')
@UseGuards(AuthGuard)
export class ConsentController {
  constructor(private readonly prisma: PrismaService) {}

  @Get()
  list(@Req() req: AuthedRequest) {
    return this.prisma.consentRecord.findMany({
      where: { userId: req.user.sub },
      orderBy: { acceptedAt: 'desc' }
    });
  }

  @Post()
  record(@Req() req: AuthedRequest, @Body() dto: RecordConsentDto) {
    return this.prisma.consentRecord.create({
      data: {
        userId: req.user.sub,
        policyVersion: dto.policyVersion,
        disclosureVersion: dto.disclosureVersion,
        product: dto.product,
        ipHash: req.ip ? sha256(req.ip) : null
      }
    });
  }
}
