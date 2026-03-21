import { z } from 'zod';
import dotenv from 'dotenv';
import { envSchema } from '../schemas/EnvSchema';

dotenv.config();
export const ENV = envSchema.parse(process.env);;