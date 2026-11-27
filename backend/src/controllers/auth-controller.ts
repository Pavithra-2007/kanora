import bcrypt from 'bcryptjs';
import { Router, type Request, type Response } from 'express';
import { z } from 'zod';

import { UserModel } from '../models/User.js';
import { RefreshSessionModel } from '../models/RefreshSession.js';
import { ApiError } from '../utils/errors.js';
import {
  createAccessToken,
  createRefreshToken,
  hashRefreshToken,
  REFRESH_TOKEN_TTL_MS,
} from '../utils/tokens.js';

const registerSchema = z.object({
  name: z.string().trim().min(2).max(60),
  email: z.string().trim().email().max(254).transform((value) => value.toLowerCase()),
  password: z.string().min(8).max(72),
});

const loginSchema = z.object({
  email: z.string().trim().email().max(254).transform((value) => value.toLowerCase()),
  password: z.string().min(1).max(72),
});

const refreshSchema = z.object({ refreshToken: z.string().min(32).max(256) });

function parseBody<T>(schema: z.ZodType<T>, body: unknown) {
  const result = schema.safeParse(body);
  if (!result.success) {
    throw new ApiError(400, 'VALIDATION_ERROR', result.error.issues[0]?.message ?? 'Check the information and try again.');
  }
  return result.data;
}

function publicUser(user: { _id: { toString: () => string }; name: string; email: string }) {
  return { id: user._id.toString(), name: user.name, email: user.email };
}

async function createSession(userId: string) {
  const refreshToken = createRefreshToken();
  await RefreshSessionModel.create({
    userId,
    tokenHash: hashRefreshToken(refreshToken),
    expiresAt: new Date(Date.now() + REFRESH_TOKEN_TTL_MS),
  });
  return { accessToken: createAccessToken(userId), refreshToken };
}

export const authRouter = Router();

authRouter.post('/register', async (req: Request, res: Response) => {
  const { name, email, password } = parseBody(registerSchema, req.body);
  if (Buffer.byteLength(password, 'utf8') > 72) {
    throw new ApiError(400, 'VALIDATION_ERROR', 'Password must be 72 bytes or fewer.');
  }

  const exists = await UserModel.exists({ email });
  if (exists) throw new ApiError(409, 'EMAIL_ALREADY_REGISTERED', 'An account with this email already exists.');

  const passwordHash = await bcrypt.hash(password, 12);
  let user;
  try {
    user = await UserModel.create({ name, email, passwordHash });
  } catch (error) {
    if (typeof error === 'object' && error !== null && 'code' in error && error.code === 11000) {
      throw new ApiError(409, 'EMAIL_ALREADY_REGISTERED', 'An account with this email already exists.');
    }
    throw error;
  }

  const session = await createSession(user.id);
  res.status(201).json({ user: publicUser(user), ...session });
});

authRouter.post('/login', async (req: Request, res: Response) => {
  const { email, password } = parseBody(loginSchema, req.body);
  const user = await UserModel.findOne({ email }).select('+passwordHash');
  const validPassword = user ? await bcrypt.compare(password, user.passwordHash) : false;
  if (!user || !validPassword) {
    throw new ApiError(401, 'INVALID_CREDENTIALS', 'Email or password is incorrect.');
  }

  const session = await createSession(user.id);
  res.json({ user: publicUser(user), ...session });
});

authRouter.post('/refresh', async (req: Request, res: Response) => {
  const { refreshToken } = parseBody(refreshSchema, req.body);
  const now = new Date();
  const existing = await RefreshSessionModel.findOneAndUpdate(
    { tokenHash: hashRefreshToken(refreshToken), revokedAt: null, expiresAt: { $gt: now } },
    { $set: { revokedAt: now } },
    { new: false },
  );
  if (!existing) throw new ApiError(401, 'INVALID_SESSION', 'Your session has expired. Please sign in again.');

  const user = await UserModel.findById(existing.userId);
  if (!user) throw new ApiError(401, 'INVALID_SESSION', 'Your session is no longer available. Please sign in again.');

  const session = await createSession(user.id);
  res.json({ user: publicUser(user), ...session });
});

authRouter.post('/logout', async (req: Request, res: Response) => {
  const parsed = refreshSchema.safeParse(req.body);
  if (parsed.success) {
    await RefreshSessionModel.updateOne(
      { tokenHash: hashRefreshToken(parsed.data.refreshToken), revokedAt: null },
      { $set: { revokedAt: new Date() } },
    );
  }
  res.status(204).end();
});

authRouter.get('/me', async (req: Request, res: Response) => {
  const user = await UserModel.findById(req.authUserId);
  if (!user) throw new ApiError(401, 'UNAUTHORIZED', 'Please sign in again.');
  res.json({ user: publicUser(user) });
});
