/* eslint-disable @typescript-eslint/no-unsafe-argument */
/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';
import { PrismaService } from 'src/db/prisma.service';
import { decryptString } from 'src/utils/auth.utils';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private prisma: PrismaService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<Request>();
    const apiKeyHeader = request.headers['api-key'];

    // Check for presence of API key header
    if (!apiKeyHeader) return false;

    // Retrieve user record
    const foundUser = await this.prisma.user.findFirst({
      select: { api_key: true },
    });

    // Check for presence of API key in user record
    // (!foundUser || !foundUser.api_key !== apikeyHeader) covers both null and undefined
    if (!foundUser?.api_key) return false;

    // Decrypt stored API key
    const decryptedApiKey = decryptString(foundUser.api_key);

    // Compare with header
    return decryptedApiKey === apiKeyHeader;
  }
}
