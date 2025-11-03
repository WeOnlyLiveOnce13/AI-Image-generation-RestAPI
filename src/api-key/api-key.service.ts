/* eslint-disable @typescript-eslint/no-unsafe-argument */
/* eslint-disable prettier/prettier */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable @typescript-eslint/no-unsafe-call */

import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from 'src/db/prisma.service';
import { ApiKeyDto } from './dto/apiKey.dto';
import { decryptString, validateUser } from 'src/utils/auth.utils';

@Injectable()
export class ApiKeyService {
  constructor(private readonly prisma: PrismaService) {}

  /**
   @description Authenticates a user using email + password,
   @returns returns the stored API key.
  **/
  async getApiKey(apiKeyDto: ApiKeyDto): Promise<{ api_key: string }> {
    const { email } = apiKeyDto;

    // --- 1: Validate user ---
    const isValid = await validateUser(apiKeyDto.email, apiKeyDto.password, this.prisma);

    if (!isValid) {
      throw new UnauthorizedException('Invalid email or password');
    }

    // --- 2: Fetch user API key ---
    const user = await this.prisma.user.findUnique({
      where: { email, },
      select: { api_key: true },
    });

    if (!user || !user.api_key) {
      
      throw new UnauthorizedException('User API key not found');
    }

    // --- 3: Decrypt the API key before returning it ---
  const decryptedApiKey = decryptString(user.api_key);

    return { api_key: decryptedApiKey };
  }
}
