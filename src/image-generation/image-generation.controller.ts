/* eslint-disable @typescript-eslint/no-unsafe-argument */
/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable prettier/prettier */
import { 
  Body, 
  Controller,  
  Post, 
  UseGuards, 
  Res,
  HttpException,
  HttpStatus
} from '@nestjs/common';
import type { Response } from 'express';
import { ImageGenerationService } from './image-generation.service';
import { ImageGenerationDto } from './dto/image-generation.dto';
import { AuthGuard } from 'src/auth/auth.guard';
import { HttpService } from '@nestjs/axios';
import { lastValueFrom } from 'rxjs';

@Controller() 
export class ImageGenerationController {
  constructor(
    private readonly httpService: HttpService, 
    private readonly imageGenerationService: ImageGenerationService
  ) {}

  @Post('/generate-image')
  @UseGuards(AuthGuard)
  async generateImage(
    @Body() imageGenerationDto: ImageGenerationDto,
    @Res() res: Response, // Added Response object
  ): Promise<void> {
    try {
      const generatedImageUrl = await this.imageGenerationService.generateImage(
        imageGenerationDto
      );

      if (!generatedImageUrl) {
        throw new HttpException(
          'Failed to generate image',
          HttpStatus.INTERNAL_SERVER_ERROR
        );
      }

      // Get the image stream from the URL
      const response = await lastValueFrom(
        this.httpService.get(generatedImageUrl, { responseType: 'stream' })
      );

      // Set headers for image download
      res.setHeader('Content-Type', 'image/png');
      res.setHeader('Content-Disposition', 'attachment; filename="generated_image.png"');

      // Pipe the image stream to the response
      response.data.pipe(res);

    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to generate or download image',
        HttpStatus.INTERNAL_SERVER_ERROR
      );
    }
  }
}
