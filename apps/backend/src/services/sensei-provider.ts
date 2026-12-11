import OpenAI, {
  APIConnectionTimeoutError,
  APIError,
} from 'openai';
import type { ResponseCreateParamsNonStreaming } from 'openai/resources/responses/responses.js';

import { env } from '../config/env.js';
import { ApiError } from '../utils/errors.js';

export type SenseiProviderMessage = { role: 'user' | 'assistant'; content: string };

export function buildGroqRequest(input: {
  model: string;
  instructions: string;
  messages: SenseiProviderMessage[];
}) {
  return {
    model: input.model,
    instructions: input.instructions,
    input: input.messages,
    stream: false,
    max_output_tokens: 1_600,
    reasoning: { effort: 'low' },
  };
}

export function readGroqAnswerText(value: unknown) {
  return typeof value === 'string' ? value.trim() || null : null;
}

export function getGroqError(error: unknown): ApiError {
  const status = error instanceof APIError ? error.status : undefined;
  const name = error instanceof Error ? error.name : 'UnknownError';
  const code = error instanceof APIError && typeof error.code === 'string' ? error.code : undefined;
  const providerType = error instanceof APIError ? error.type : undefined;
  const providerParam = error instanceof APIError ? error.param : undefined;
  console.warn('[sensei] Groq request failed', { name, status, code, type: providerType, param: providerParam });

  if (error instanceof APIConnectionTimeoutError) {
    return new ApiError(504, 'AI_TIMEOUT', 'Sakura took too long to respond. Please try again.');
  }
  if (status === 429) {
    return new ApiError(503, 'AI_BUSY', 'Sakura is busy right now. Please try again shortly.');
  }
  if (status === 401 || status === 403) {
    return new ApiError(503, 'AI_CONFIGURATION_ERROR', 'Sakura is temporarily unavailable. Please contact app support.');
  }
  if (error instanceof APIError && status === undefined) {
    return new ApiError(502, 'AI_UNAVAILABLE', 'Sakura could not reach the AI service. Check your connection and try again.');
  }
  return new ApiError(502, 'AI_REQUEST_FAILED', 'Sakura could not complete that response. Please try again.');
}

export async function requestSenseiReply(input: {
  instructions: string;
  messages: SenseiProviderMessage[];
}) {
  if (!env.GROQ_API_KEY) {
    throw new ApiError(503, 'AI_NOT_CONFIGURED', 'Sakura Sensei is not ready yet. The app owner needs to configure the AI service.');
  }

  const client = new OpenAI({
    baseURL: 'https://api.groq.com/openai/v1',
    apiKey: env.GROQ_API_KEY,
    timeout: 30_000,
    maxRetries: 0,
  });

  let response;
  try {
    // Groq's Responses API accepts include_reasoning, although it is not yet in
    // the OpenAI SDK's shared type. The model's reasoning is never returned to clients.
    const request = buildGroqRequest({
      model: env.GROQ_MODEL,
      instructions: input.instructions,
      messages: input.messages,
    }) as ResponseCreateParamsNonStreaming;
    response = await client.responses.create(request);
  } catch (error) {
    throw getGroqError(error);
  }

  const reply = readGroqAnswerText(response.output_text);
  if (!reply) {
    throw new ApiError(502, 'AI_EMPTY_RESPONSE', 'Sakura could not form a reply. Please try again.');
  }
  return reply;
}
