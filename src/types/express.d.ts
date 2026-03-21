/**
 * Request context for Express Rquest Object
 * This is used to attach custom properties to the request object
 * and have proper type checking in TypeScript
 */
export declare global {
    namespace Express {
        interface Request {
            context: {
                requestId: string;
            };
        }
    }
}