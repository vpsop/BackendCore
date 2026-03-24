import z from "zod";

export const envSchema = z.object({
    PORT: z.coerce.number().default(5000),
    NODE_ENV: z.enum(['development', 'production']),
    LOG_LEVEL: z.enum(['error', 'warn', 'info', 'debug']).default('info'),
    ACCESS_TOKEN_EXPIRY: z.coerce.number().default(900000),
    JWT_SECRET: z.string().min(32, "JWT Secret must be atleast 32 characters."),
    DATABASE_URL: z.string().startsWith("postgresql://")
});