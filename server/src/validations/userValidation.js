import { z } from 'zod';

// Zod schema for user registration
export const registerSchema = z.object({
  name: z.string().min(2).max(100),
  phone: z.string().regex(/^01[3-9]\d{8}$/),
  password: z.string().min(6).max(100),
  email: z.string().email().optional()
});

export const loginSchema = z.object({
  phone: z.string().regex(/^01[3-9]\d{8}$/),
  password: z.string().min(6)
});

export const googleSyncSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email(),
  googleId: z.string(),
  image: z.string().optional()
});
