/* eslint-disable prettier/prettier */
import { IsEmail, IsString } from 'class-validator';

export class ApiKeyDto {
  @IsEmail()
  @IsString()
  email: string;

  @IsString()
  password: string;
}