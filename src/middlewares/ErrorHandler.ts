import type { Request, Response, NextFunction } from 'express';
import { logger } from '../utils/Logger';
import { BackendCoreError } from '../utils/BackendCoreError';

export const errorHandler = (err: any, req: Request, res: Response, next: NextFunction) => {
    const requestId = req.context.requestId;

    if (err instanceof BackendCoreError) {
        // TODO: Replace with standardized format
        // TODO: Do not expose internal error messages in production 
        return res.status(err.statusCode).json({
            success: false,
            message: err.message,
            requestId,
        });
    }

    logger.error('Unhandled Error', {
        requestId,
        message: err.message,
        stack: err.stack,
        path: req.originalUrl,
        method: req.method,
    });

    // TODO: Replace with standardized format
    res.status(err.statusCode || 500).json({
        success: false,
        message: err.message || 'Internal Server Error',
        requestId,
    });
};