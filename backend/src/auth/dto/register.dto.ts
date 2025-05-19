import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsString, MinLength, Matches } from 'class-validator';

export class RegisterDto {
  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  firstName: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  lastName: string;

  @IsEmail()
  @ApiProperty()
  email: string;

  @IsString()
  @ApiProperty()
  @Matches(/^\+?\d{10,15}$/)
  phoneNumber: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  nationality: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  nationalId: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  address: string;

  @IsString()
  @MinLength(8)
  @ApiProperty()
  password: string;
}