import { Body, Controller, Delete, Get, Param, Post, Req, UseGuards } from '@nestjs/common';
import { Request } from 'express';
import { AuthGuard } from '../common/guards/auth.guard';
import { AuthService } from './auth.service';
import { LoginDto, RegisterDto, VerifyTotpDto } from './dto/auth.dto';

interface AuthedRequest extends Request {
  user: { sub: string; role: string; sid: string };
}

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  register(@Body() dto: RegisterDto, @Req() req: Request) {
    return this.authService.register(dto, req.ip, req.headers['user-agent']);
  }

  @Post('login')
  login(@Body() dto: LoginDto, @Req() req: Request) {
    return this.authService.login(dto, req.ip, req.headers['user-agent']);
  }

  @UseGuards(AuthGuard)
  @Get('me')
  me(@Req() req: AuthedRequest) {
    return this.authService.exportUserData(req.user.sub);
  }

  @UseGuards(AuthGuard)
  @Get('sessions')
  sessions(@Req() req: AuthedRequest) {
    return this.authService.listSessions(req.user.sub);
  }

  @UseGuards(AuthGuard)
  @Delete('sessions/:id')
  revokeSession(@Req() req: AuthedRequest, @Param('id') id: string) {
    return this.authService.revokeSession(req.user.sub, id);
  }

  @UseGuards(AuthGuard)
  @Post('2fa/setup')
  setupTwoFactor(@Req() req: AuthedRequest) {
    return this.authService.setupTwoFactor(req.user.sub);
  }

  @UseGuards(AuthGuard)
  @Post('2fa/verify')
  enableTwoFactor(@Req() req: AuthedRequest, @Body() dto: VerifyTotpDto) {
    return this.authService.enableTwoFactor(req.user.sub, dto.code);
  }

  @UseGuards(AuthGuard)
  @Get('export')
  exportData(@Req() req: AuthedRequest) {
    return this.authService.exportUserData(req.user.sub);
  }

  @UseGuards(AuthGuard)
  @Delete('account')
  deleteAccount(@Req() req: AuthedRequest) {
    return this.authService.deleteAccount(req.user.sub);
  }
}
