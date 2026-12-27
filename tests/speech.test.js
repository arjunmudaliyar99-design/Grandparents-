import test from 'node:test';
import assert from 'node:assert/strict';
import handler from '../api/speech.js';

function response() {
  return { status(code) { this.code = code; return this; }, json(body) { this.body = body; return this; } };
}

test('speech rejects requests without Tamil text', async () => {
  const res = response();
  await handler({ method: 'POST', body: { text: '' } }, res);
  assert.equal(res.code, 400);
});

test('speech rejects oversized text before calling the provider', async () => {
  const res = response();
  await handler({ method: 'POST', body: { text: 'அ'.repeat(501), person: 'thatha' } }, res);
  assert.equal(res.code, 400);
});

test('speech reports unavailable when no key is configured', async () => {
  const old = process.env.SARVAM_API_KEY;
  delete process.env.SARVAM_API_KEY;
  const res = response();
  await handler({ method: 'POST', body: { text: 'வணக்கம்', person: 'thatha' } }, res);
  assert.equal(res.code, 503);
  if (old) process.env.SARVAM_API_KEY = old;
});
