/* eslint-disable prettier/prettier */
 
import { Body, Controller, Post } from '@nestjs/common';
import { ApiKeyService } from './api-key.service';
import { ApiKeyDto } from './dto/apiKey.dto';

@Controller()
export class ApiKeyController {
  constructor(private readonly apiKeyService: ApiKeyService) {}

  @Post('/api-key') // http://localhost:port/api-key
  async getApiKey(@Body() apiKeyDto: ApiKeyDto) {
    console.log('API Key endpoint reached');
    console.log('Body:', apiKeyDto);
    return this.apiKeyService.getApiKey(apiKeyDto);
  }
}