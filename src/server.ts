import app from './app';
import { ENV } from './config/Env';
import { logger } from './utils/Logger';

const PORT = ENV.PORT;

let server: ReturnType<typeof app.listen>;

const startServer = async () => {
    try {
        // Initialize Infrastructure Database, Redis etc here before starting the server
        // logger.info('Database connected successfully.');

        server = app.listen(PORT, () => {
            logger.info(
                `Server is running in ${ENV.NODE_ENV} mode on port ${PORT}`
            );
        });
    } catch (error) {
        logger.error('Failed to start server:', error);
        process.exit(1);
    }
};

startServer();

// Handle graceful shutdown
const gracefulShutdown = (signal: string) => {
    logger.info(`Received ${signal}. Starting graceful shutdown...`);

    if (server) {
        server.close(async () => {
            logger.info('Server is shutting down. No longer accepting new connections.');

            try {
                // Clean up resources here like DB connections
                logger.info('All resources cleanly successfully.');
                process.exit(0);
            } catch (err) {
                logger.error('Error during resource cleanup:', err);
                process.exit(1);
            }
        });

        // Force shutdown if resources take too long to clean up
        setTimeout(() => {
            logger.error('Could not close connections in time, forcefully shutting down.');
            process.exit(1);
        }, 10000);
    } else {
        process.exit(0);
    }
};

// Docker -> SIGTERM. 
// Ctrl+C -> SIGINT.
process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
process.on('SIGINT', () => gracefulShutdown('SIGINT'));