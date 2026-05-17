import express from 'express';
import { config } from './config/config.js';
import authRouter from './modules/auth/router.js';
import { globalErrorHandler } from './shared/middleware/errorMiddleware.js';

const app = express();

app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'UP', environment: config.nodeEnv });
});

app.use('/api/auth', authRouter);

app.use(globalErrorHandler);

export default app;
