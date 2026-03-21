import winston from 'winston';
import { ENV } from '../config/Env';

const isProd = ENV.NODE_ENV === 'production';

export const logger = winston.createLogger({

    level: isProd ? 'info' : 'debug',

    format: winston.format.combine(
        winston.format.timestamp(),
        winston.format.errors({ stack: true }),
        winston.format.splat(),
        winston.format.json()
    ),

    defaultMeta: {
        service: 'Backend',
    },

    transports: [
        new winston.transports.Console(),

        new winston.transports.File({
            filename: 'logs/error.log',
            level: 'error',
        }),

        new winston.transports.File({
            filename: 'logs/combined.log',
        }),
    ],
});