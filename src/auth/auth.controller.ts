/* eslint-disable @typescript-eslint/no-unsafe-return */
import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { SignUpDto } from './dto/signup.dto';

@Controller()
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('/signup')
  async signUp(@Body() signUpDto: SignUpDto) {
    //return this.authService.signUp(signUpDto);

    console.log('Signup endpoint reached');
    console.log('Body:', signUpDto);

    return this.authService.signUp(signUpDto);
  }
}
