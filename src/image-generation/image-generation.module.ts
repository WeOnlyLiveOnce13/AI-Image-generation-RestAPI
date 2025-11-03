import { Module } from '@nestjs/common';
import { ImageGenerationService } from './image-generation.service';
import { ImageGenerationController } from './image-generation.controller';
import { AuthModule } from 'src/auth/auth.module';
import { DbModule } from 'src/db/db.module';
import { HttpModule } from '@nestjs/axios';

@Module({
  providers: [ImageGenerationService],
  exports: [],
  controllers: [ImageGenerationController],
  imports: [AuthModule, DbModule, HttpModule],
})
export class ImageGenerationModule {}
