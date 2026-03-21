import winston from 'winston';
import { ENV } from '../config/Env';

const isProd = ENV.NODE_ENV === 'production';

const devFormat = winston.format.combine(
    winston.format.timestamp(),
    winston.format.simple()
);

const prodFormat = winston.format.combine(
    winston.format.timestamp(),
    winston.format.errors({ stack: true }),
    winston.format.splat(),
    winston.format.json()
)

export const logger = winston.createLogger({

    level: isProd ? 'info' : 'debug',

    format: isProd ? prodFormat : devFormat,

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