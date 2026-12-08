import cors from 'cors';
import express, { type ErrorRequestHandler } from 'express';
import { rateLimit } from 'express-rate-limit';
import helmet from 'helmet';
import mongoose from 'mongoose';

import { env } from './config/env.js';
import { authRouter } from './controllers/auth-controller.js';
import { lessonRouter } from './controllers/lesson-controller.js';
import { senseiRouter } from './controllers/sensei-controller.js';
import { requireAuth } from './middleware/require-auth.js';
import { ApiError } from './utils/errors.js';

export const app = express();

app.disable('x-powered-by');
app.use(helmet());
app.use(cors({
  origin(origin, callback) {
    if (!origin || env.corsOrigins.includes(origin)) return callback(null, true);
    return callback(new ApiError(403, 'ORIGIN_NOT_ALLOWED', 'This app origin is not allowed.'));
  },
}));
app.use(express.json({ limit: '16kb' }));

app.get('/health', (_req, res) => {
  const databaseReady = mongoose.connection.readyState === 1;
  res.status(databaseReady ? 200 : 503).json({ status: databaseReady ? 'ok' : 'starting' });
});

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: { error: { code: 'RATE_LIMITED', message: 'Too many attempts. Please try again later.' } },
});

app.use('/api/auth', authLimiter, (req, _res, next) => {
  if (req.path === '/me') return requireAuth(req, _res, next);
  next();
}, authRouter);
app.use('/api/lessons', lessonRouter);
app.use('/api/sensei', senseiRouter);

app.use((_req, _res, next) => next(new ApiError(404, 'NOT_FOUND', 'This API route was not found.')));

const errorHandler: ErrorRequestHandler = (error: unknown, _req, res, _next) => {
  if (error instanceof ApiError) {
    res.status(error.statusCode).json({ error: { code: error.code, message: error.message } });
    return;
  }

  if (error instanceof mongoose.Error.ValidationError) {
    res.status(400).json({ error: { code: 'VALIDATION_ERROR', message: 'Check the information and try again.' } });
    return;
  }

  if (error instanceof SyntaxError && 'body' in error) {
    res.status(400).json({ error: { code: 'INVALID_JSON', message: 'Request body must be valid JSON.' } });
    return;
  }

  console.error('[api] request failed', error instanceof Error ? error.name : 'UnknownError');
  res.status(500).json({ error: { code: 'INTERNAL_ERROR', message: 'Something went wrong. Please try again.' } });
};

app.use(errorHandler);
