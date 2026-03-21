import express, { Express } from 'express';
import helmet from 'helmet';
import cors, { CorsOptions } from 'cors';
import rateLimit from 'express-rate-limit';
import { errorHandler } from './middlewares/ErrorHandler';
import { UserRouter } from './routes/v1/UserRoutes';
import { requestLogger } from './middlewares/RequestLogger';

const app: Express = express();

/**
 * Helmet adds security HTTPS Headers
 */
app.use(helmet());

/**
 * 
 */
app.disable('x-powered-by');

/**
 * CORS Setup
 */
const options: CorsOptions = {
    origin: process.env.CORS_ORIGIN
}
app.use(cors(options));


/**
 * Rate Limit Setup
 */
const rateLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes window
    max: 100, // Limit each IP to 100 requests per `window`
    standardHeaders: true,
    legacyHeaders: false,
});
app.use(rateLimiter);


/**
 * Request Body Parsing
 * Payload size limit helps to prevent payload-based DOS
 * Increase/Decrease it based on usecase
 */
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true, limit: '10kb' }));


/**
 * Request logger
 * Attach Reques ID & Log the Request
 * Order: requestLogger -> routes -> errorHandler
 */
app.use(requestLogger);


/**
 * Router Registration
 */
app.use('/api/v1/user', UserRouter);

/**
 * Global Errror Handling
 * Always apply it at the last
 */
app.use(errorHandler);

export default app;