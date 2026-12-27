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

test('speech uses a Tamil-specific voice and newer model', async () => {
  const oldKey = process.env.SARVAM_API_KEY;
  const oldFetch = global.fetch;
  process.env.SARVAM_API_KEY = 'test-only';
  let request;
  global.fetch = async (_url, options) => {
    request = JSON.parse(options.body);
    return { ok: true, json: async () => ({ audios: ['UklGRg=='] }) };
  };
  try {
    const res = response();
    await handler({ method: 'POST', body: { text: 'வா தங்கம்', person: 'thatha' } }, res);
    assert.equal(res.code, 200);
    assert.equal(request.model, 'bulbul:v4-flash');
    assert.match(request.speaker, /_ta_/);
  } finally {
    global.fetch = oldFetch;
    if (oldKey === undefined) delete process.env.SARVAM_API_KEY;
    else process.env.SARVAM_API_KEY = oldKey;
  }
});
