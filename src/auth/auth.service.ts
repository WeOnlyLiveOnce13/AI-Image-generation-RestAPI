/* eslint-disable prettier/prettier */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable @typescript-eslint/no-unsafe-return */
/* eslint-disable @typescript-eslint/no-unsafe-call */
import { ConflictException, Injectable } from '@nestjs/common';
import { PrismaService } from 'src/db/prisma.service';
import { SignUpDto } from './dto/signup.dto';
import { hashString, generateUUID, encryptString } from 'src/utils/auth.utils';
@Injectable()
export class AuthService {
  constructor(private readonly prisma: PrismaService) {}


  /**
    @description Sign up a new user and create an API key for them.
    @param signUpDto - Data Transfer Object containing user signup information
    @returns Promise<any> - Created user data
  **/
  async signUp(signUpDto: SignUpDto) {
    const { password, email } = signUpDto;

    // --- Check if user already exists ---
    const existingUser = await this.prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      throw new ConflictException('Email is already in use');
    }

    // --- Hash password ---
    const hashedPassword = await hashString(password);

    // --- Generate API key & hash ---
    const apiKey = generateUUID();
    const encryptedApiKey = encryptString(apiKey);

    // --- Save user ---
    return this.prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        api_key: encryptedApiKey,
      },
      select: {
        id: true,
        email: true,
        api_key: true,
        createdAt: true,
        updatedAt: true,
      },
    });
  }
}
