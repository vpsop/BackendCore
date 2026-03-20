import { Request, Response, NextFunction } from 'express';
import { randomUUID } from 'crypto';
import { logger } from '../utils/Logger';

export const requestLogger = (req: Request, res: Response, next: NextFunction) => {
    const requestId = randomUUID();

    // TODO: Fix this any type
    (req as any).requestId = requestId;

    const start = Date.now();

    res.on('finish', () => {
        const duration = Date.now() - start;

        logger.info('HTTP Request', {
            requestId,
            method: req.method,
            url: req.originalUrl,
            statusCode: res.statusCode,
            duration,
            ip: req.ip,
        });
    });

    next();
};