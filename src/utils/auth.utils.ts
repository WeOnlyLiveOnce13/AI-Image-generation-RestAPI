/* eslint-disable prettier/prettier */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable @typescript-eslint/no-unsafe-return */
/* eslint-disable @typescript-eslint/no-unsafe-call */
import * as bcrypt from 'bcrypt';
import * as crypto from 'crypto';
import { PrismaService } from 'src/db/prisma.service';


// Number of salt rounds for hashing
const saltRounds = 10;

// Encryption algorithm
const algorithm = 'aes-256-cbc';

// Encryption key from environment variable
const encryptionKey = Buffer.from(process.env.ENCRYPTION_KEY || '', 'hex');
const ivLength = 16;

/**
  Hashes a given string with a random salt.
  @param value - The string to hash (e.g. password, API key)
  @returns Promise<string> - The hashed string
**/
export async function hashString(value: string): Promise<string> {
  const salt = await bcrypt.genSalt(saltRounds);
  return bcrypt.hash(value, salt);
}

/**
 @description Compares a plain string with a hashed value.
 @param value - The plain string to verify
 @param hashedValue - The hashed string to compare against
 @return Promise<boolean> - True if they match, false otherwise
**/
export async function verifyHash(value: string, hashedValue: string): Promise<boolean> {
  return await bcrypt.compare(value, hashedValue);
}

/**
  Generates a random UUID (e.g. for API keys)
  @returns string - A random UUID
**/
export function generateUUID(): string {
  return crypto.randomUUID();
}


/**
 @description Encrypts a given string using AES-256-CBC.
 @returns  an object with both the IV and encrypted data.
**/
export function encryptString(text: string): string {
  const iv = crypto.randomBytes(ivLength);
  const cipher = crypto.createCipheriv(algorithm, encryptionKey, iv);
  let encrypted = cipher.update(text, 'utf8', 'hex');
  encrypted += cipher.final('hex');
  return iv.toString('hex') + ':' + encrypted;
}

/**
 * Decrypts an AES-256-CBC encrypted string.
 */
export function decryptString(encryptedText: string): string {
  const [ivHex, encrypted] = encryptedText.split(':');
  const iv = Buffer.from(ivHex, 'hex');
  const decipher = crypto.createDecipheriv(algorithm, encryptionKey, iv);
  let decrypted = decipher.update(encrypted, 'hex', 'utf8');
  decrypted += decipher.final('utf8');
  return decrypted;
}

export async function validateUser(email: string, password: string, prisma: PrismaService): Promise<boolean> {
    const user = await prisma.user.findUnique({ 
      where: { email }
    });
    
    if (user && (await bcrypt.compare(password, user.password))) {
      return true;
    }
    return false;
}