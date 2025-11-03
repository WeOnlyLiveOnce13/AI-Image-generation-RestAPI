import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { ApiKeyModule } from './api-key/api-key.module';
import { ImageGenerationModule } from './image-generation/image-generation.module';

@Module({
  imports: [AuthModule, ApiKeyModule, ImageGenerationModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
