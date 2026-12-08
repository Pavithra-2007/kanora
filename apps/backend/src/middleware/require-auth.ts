import type { NextFunction, Request, Response } from 'express';

import { ApiError } from '../utils/errors.js';
import { verifyAccessToken } from '../utils/tokens.js';

declare global {
  namespace Express {
    interface Request {
      authUserId?: string;
    }
  }
}

export function requireAuth(req: Request, _res: Response, next: NextFunction) {
  const authorization = req.header('authorization');
  const token = authorization?.startsWith('Bearer ') ? authorization.slice(7) : undefined;
  const userId = token ? verifyAccessToken(token) : null;
  if (!userId) return next(new ApiError(401, 'UNAUTHORIZED', 'Please sign in to continue.'));
  req.authUserId = userId;
  next();
}
