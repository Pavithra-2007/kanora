import assert from 'node:assert/strict';
import test from 'node:test';
import { APIConnectionError, APIConnectionTimeoutError, AuthenticationError, RateLimitError } from 'openai';

import { buildGroqRequest, getGroqError, readGroqAnswerText } from '../src/services/sensei-provider.js';

test('Groq request sends all conversation turns and only supported response options', () => {
  const messages = [
    { role: 'user' as const, content: 'Teach me a greeting' },
    { role: 'assistant' as const, content: 'こんにちは means hello.' },
    { role: 'user' as const, content: 'When should I use it?' },
  ];
  const request = buildGroqRequest({ model: 'openai/gpt-oss-20b', instructions: 'Tutor instructions', messages });

  assert.deepEqual(request.input, messages);
  assert.equal(request.model, 'openai/gpt-oss-20b');
  assert.deepEqual(request.reasoning, { effort: 'low' });
  assert.equal(request.max_output_tokens, 1_600);
  assert.equal(request.include_reasoning, false);
  for (const unsupported of ['previous_response_id', 'store', 'truncation', 'include', 'safety_identifier', 'prompt_cache_key', 'prompt']) {
    assert.equal(unsupported in request, false, `${unsupported} must not be sent to Groq`);
  }
});

test('Groq errors map to safe API errors', () => {
  const rateLimit = getGroqError(new RateLimitError(429, {}, 'private provider message', new Headers()));
  assert.equal(rateLimit.statusCode, 503);
  assert.equal(rateLimit.code, 'AI_BUSY');
  assert.doesNotMatch(rateLimit.message, /private provider message/);

  const badKey = getGroqError(new AuthenticationError(401, {}, 'secret detail', new Headers()));
  assert.equal(badKey.statusCode, 503);
  assert.equal(badKey.code, 'AI_CONFIGURATION_ERROR');
  assert.doesNotMatch(badKey.message, /secret detail/);

  const timeout = getGroqError(new APIConnectionTimeoutError());
  assert.equal(timeout.statusCode, 504);
  assert.equal(timeout.code, 'AI_TIMEOUT');

  const connection = getGroqError(new APIConnectionError({ message: 'private connection detail' }));
  assert.equal(connection.statusCode, 502);
  assert.equal(connection.code, 'AI_UNAVAILABLE');
  assert.doesNotMatch(connection.message, /private connection detail/);

  const unexpected = getGroqError(new Error('private unexpected detail'));
  assert.equal(unexpected.statusCode, 502);
  assert.equal(unexpected.code, 'AI_REQUEST_FAILED');
  assert.doesNotMatch(unexpected.message, /private unexpected detail/);
});

test('missing, empty, or non-text output is handled as an empty answer', () => {
  assert.equal(readGroqAnswerText('  Sakura reply  '), 'Sakura reply');
  assert.equal(readGroqAnswerText('  '), null);
  assert.equal(readGroqAnswerText(undefined), null);
  assert.equal(readGroqAnswerText({ reasoning: 'not answer text' }), null);
});
