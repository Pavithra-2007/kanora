import { Router, type Request, type Response } from 'express';
import { rateLimit } from 'express-rate-limit';
import { z } from 'zod';

import { requireAuth } from '../middleware/require-auth.js';
import { ApiError } from '../utils/errors.js';
import { requestSenseiReply } from '../services/sensei-provider.js';

const levels = ['N5', 'N4', 'N3', 'N2', 'N1'] as const;
const chatSchema = z.object({
  level: z.enum(levels),
  messages: z.array(z.discriminatedUnion('role', [
    z.object({ role: z.literal('user'), content: z.string().trim().min(1).max(1_200) }).strict(),
    z.object({ role: z.literal('assistant'), content: z.string().trim().min(1).max(6_000) }).strict(),
  ])).min(1).max(12),
}).strict().superRefine((body, context) => {
  if (body.messages.at(-1)?.role !== 'user') {
    context.addIssue({ code: 'custom', path: ['messages'], message: 'Send a user message to continue.' });
  }
  if (body.messages.reduce((sum, message) => sum + message.content.length, 0) > 8_000) {
    context.addIssue({ code: 'custom', path: ['messages'], message: 'Shorten the conversation and try again.' });
  }
});

const tutorInstructions = (level: (typeof levels)[number]) => `You are Sakura Sensei, a warm, accurate Japanese tutor inside KANORA. The learner is studying JLPT ${level}. Adapt the vocabulary, grammar, and explanation depth to that level (N5 is a complete beginner; N1 is advanced). Reply in the language the learner used, English or Japanese. Explain Japanese clearly, include kana/kanji readings and romaji when they help, and give one short natural example for language questions. Correct learner sentences kindly and explain the change. Help with vocabulary, grammar, translation, pronunciation guidance, and everyday conversation practice. For every response, include one short Japanese-only practice sentence on its own line beginning exactly with "Japanese: "; put its romaji and English meaning on their own lines. This lets the app play only the Japanese sentence aloud. Stay focused on Japanese learning, keep material suitable for teenagers, and do not ask for names, contact details, location, school, or other personal information. If a request is outside language learning, briefly redirect to Japanese practice. Never claim that text generation can assess spoken pronunciation.`;

export const senseiRouter = Router();

senseiRouter.use(requireAuth);
senseiRouter.use(rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  keyGenerator: (req) => req.authUserId ?? 'authenticated-user',
  message: { error: { code: 'RATE_LIMITED', message: 'Sakura is taking a short rest. Try again in a few minutes.' } },
}));

senseiRouter.post('/chat', async (req: Request, res: Response) => {
  const parsed = chatSchema.safeParse(req.body);
  if (!parsed.success) {
    throw new ApiError(400, 'INVALID_CHAT_MESSAGE', parsed.error.issues[0]?.message ?? 'Check your message and try again.');
  }
  const reply = await requestSenseiReply({
    instructions: tutorInstructions(parsed.data.level),
    messages: parsed.data.messages,
  });
  res.json({ reply });
});
