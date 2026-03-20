import z from "zod";

export const envSchema = z.object({
    PORT: z.coerce.number().default(5000),
    NODE_ENV: z.enum(['development', 'production']),
    LOG_LEVEL: z.enum(['error', 'warn', 'info', 'debug']).default('info'),
});