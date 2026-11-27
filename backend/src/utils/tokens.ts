import { createHash, randomBytes } from 'node:crypto';
import jwt from 'jsonwebtoken';

import { env } from '../config/env.js';

const ACCESS_TOKEN_TTL = '15m';
export const REFRESH_TOKEN_TTL_MS = 30 * 24 * 60 * 60 * 1000;

export function createAccessToken(userId: string) {
  return jwt.sign({}, env.JWT_ACCESS_SECRET, {
    subject: userId,
    issuer: 'kanora-api',
    audience: 'kanora-mobile',
    expiresIn: ACCESS_TOKEN_TTL,
  });
}

export function verifyAccessToken(token: string) {
  const decoded = jwt.verify(token, env.JWT_ACCESS_SECRET, {
    issuer: 'kanora-api',
    audience: 'kanora-mobile',
  });
  if (typeof decoded === 'string' || !decoded.sub) return null;
  return decoded.sub;
}

export function createRefreshToken() {
  return randomBytes(48).toString('base64url');
}

export function hashRefreshToken(token: string) {
  return createHash('sha256').update(token).digest('hex');
}
