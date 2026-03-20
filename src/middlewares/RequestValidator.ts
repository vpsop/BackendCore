import { Request, Response, NextFunction } from 'express';
import { ZodError, ZodType } from 'zod';

export const validateBody = <T extends ZodType<unknown>>(schema: T) => async (req: Request, res: Response, next: NextFunction) => {
    try {
        const parsedBody = await schema.parseAsync(req.body);
        req.body = parsedBody;
        return next();
    } catch (err) {
        if (err instanceof ZodError) {
            // TODO: replace with ErrorMaker later 
            return res.status(400).json({
                success: false,
                type: 'VALIDATION_ERROR',
                errors: err.issues.map((issue) => ({
                    path: issue.path.join('.'),
                    message: issue.message,
                    code: issue.code,
                })),
            });
        }

        return next(err);
    }
};