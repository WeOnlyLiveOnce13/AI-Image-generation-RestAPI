/* eslint-disable prettier/prettier */
import { Module } from '@nestjs/common';
import { DbModule } from 'src/db/db.module';
import { ApiKeyService } from './api-key.service';
import { ApiKeyController } from './api-key.controller';

@Module({
    controllers: [ApiKeyController],
    providers: [ApiKeyService],
    imports: [DbModule],
})
export class ApiKeyModule {}



