import { z } from 'zod';
import dotenv from 'dotenv';
import { envSchema } from '../schemas/EnvSchema';
import { logger } from '../utils/Logger';

dotenv.config();

const parsed = envSchema.parse(process.env);
export const ENV = parsed;