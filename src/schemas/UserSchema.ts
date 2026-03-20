import { z } from 'zod';

export const userLoginSchema = z.object({
    email: z.email("Invalid email format"),
    password: z.string()
});

export const userRegisterSchema = z.object({
    email: z.email("Invalid email format"),
    password: z.string().min(8),
    name: z.string().min(3)
});