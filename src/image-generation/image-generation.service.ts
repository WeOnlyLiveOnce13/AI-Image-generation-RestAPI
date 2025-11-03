/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable prettier/prettier */
/* eslint-disable @typescript-eslint/no-unsafe-return */
import { Injectable } from '@nestjs/common';
import { ImageGenerationDto } from './dto/image-generation.dto';
import Replicate from 'replicate';

@Injectable()
export class ImageGenerationService {
  private replicate: Replicate;

  constructor() {
    this.replicate = new Replicate({
      auth: process.env.REPLICATE_API_TOKEN,
    });
  }
  async generateImage(imageGenerationDto: ImageGenerationDto): Promise<string> {
    try {
      const input: Record<string, any> = {
        prompt: imageGenerationDto.prompt,
        width: 1024,
        height: 1024,
        num_inference_steps: 50,
      };

      if (imageGenerationDto.base64_img) {
        input.init_image = imageGenerationDto.base64_img; 
      }

      const output: any = await this.replicate.run(
        'ideogram-ai/ideogram-v3-turbo',
        { input }
      );

      console.log('Replicate output:', output);

      // Access the image URL
      const imageUrl = output.url(); 

      // Optional: save to disk
      // await writeFile('output.png', output);

      return imageUrl;
    } catch (err) {
      console.error('Crashed:', err);
      return '';
    }
  }
}
