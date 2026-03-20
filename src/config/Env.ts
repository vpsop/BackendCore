import { z } from 'zod';
import dotenv from 'dotenv';
import { envSchema } from '../schemas/EnvSchema';
import { logger } from '../utils/Logger';

dotenv.config();

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
    logger.error('Invalid Env file. Cross check with Env Schema', {
        erros: parsed.error
    });
    process.exit(1);
}

export const ENV = parsed.data;