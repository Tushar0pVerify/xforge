import { IsBoolean, IsEmail, IsOptional, IsString, MinLength } from 'class-validator';

export class RegisterDto {
  @IsEmail()
  email: string;

  @IsString()
  @MinLength(10)
  password: string;

  @IsString()
  @MinLength(2)
  displayName: string;

  @IsBoolean()
  acceptedIndependenceDisclaimer: boolean;

  @IsString()
  policyVersion: string;

  @IsString()
  disclosureVersion: string;
}

export class LoginDto {
  @IsEmail()
  email: string;

  @IsString()
  password: string;

  @IsOptional()
  @IsString()
  totpCode?: string;
}

export class VerifyTotpDto {
  @IsString()
  @MinLength(6)
  code: string;
}

export class RecordConsentDto {
  @IsString()
  policyVersion: string;

  @IsString()
  disclosureVersion: string;

  @IsString()
  product: string;
}
