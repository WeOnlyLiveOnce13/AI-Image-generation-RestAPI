/* eslint-disable prettier/prettier */
import { IsString } from 'class-validator';

export class ImageGenerationDto {
  @IsString()
  prompt: string;

  @IsString()
  base64_img: string;
}