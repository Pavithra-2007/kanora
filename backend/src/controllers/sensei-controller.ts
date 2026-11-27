import { Router, type Request, type Response } from 'express';
import { rateLimit } from 'express-rate-limit';
import { z } from 'zod';

import { env } from '../config/env.js';
import { requireAuth } from '../middleware/require-auth.js';
import { ApiError } from '../utils/errors.js';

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

type ProviderResponse = {
  output_text?: unknown;
  output?: Array<{ type?: unknown; content?: Array<{ type?: unknown; text?: unknown }> }>;
};

function readResponseText(body: ProviderResponse) {
  if (typeof body.output_text === 'string' && body.output_text.trim()) return body.output_text.trim();
  const text = body.output?.flatMap((item) => item.content ?? [])
    .filter((part) => part.type === 'output_text' && typeof part.text === 'string')
    .map((part) => part.text as string)
    .join('\n')
    .trim();
  return text || null;
}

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
  if (!env.OPENAI_API_KEY) {
    throw new ApiError(503, 'AI_NOT_CONFIGURED', 'Sakura Sensei is not ready yet. The app owner needs to configure the AI service.');
  }

  let providerResponse: globalThis.Response;
  try {
    providerResponse = await fetch('https://api.openai.com/v1/responses', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env.OPENAI_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: env.OPENAI_MODEL,
        instructions: tutorInstructions(parsed.data.level),
        input: parsed.data.messages.map(({ role, content }) => ({ role, content })),
        max_output_tokens: 700,
        store: false,
      }),
      signal: AbortSignal.timeout(30_000),
    });
  } catch (error) {
    const timedOut = error instanceof Error && error.name === 'TimeoutError';
    throw new ApiError(502, timedOut ? 'AI_TIMEOUT' : 'AI_UNAVAILABLE', timedOut
      ? 'Sakura took too long to respond. Please try again.'
      : 'Sakura could not reach the AI service. Check your connection and try again.');
  }

  if (!providerResponse.ok) {
    console.warn('[sensei] provider request failed', { status: providerResponse.status });
    if (providerResponse.status === 429) {
      throw new ApiError(503, 'AI_BUSY', 'Sakura is busy right now. Please try again shortly.');
    }
    if (providerResponse.status === 401 || providerResponse.status === 403) {
      throw new ApiError(503, 'AI_CONFIGURATION_ERROR', 'Sakura is temporarily unavailable. Please contact app support.');
    }
    throw new ApiError(502, 'AI_REQUEST_FAILED', 'Sakura could not complete that response. Please try again.');
  }

  let body: ProviderResponse;
  try {
    body = await providerResponse.json() as ProviderResponse;
  } catch {
    throw new ApiError(502, 'AI_INVALID_RESPONSE', 'Sakura returned an unreadable response. Please try again.');
  }

  const reply = readResponseText(body);
  if (!reply) throw new ApiError(502, 'AI_EMPTY_RESPONSE', 'Sakura could not form a reply. Please try again.');
  res.json({ reply });
});
