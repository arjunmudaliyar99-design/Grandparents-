import test from 'node:test';
import assert from 'node:assert/strict';
import handler from '../api/chat.js';

function response() { return { status(code) { this.code = code; return this; }, json(body) { this.body = body; return this; } }; }

test('chat rejects unknown person', async () => {
  const res = response();
  await handler({ method: 'POST', body: { person: 'other', q: 'vanakkam' } }, res);
  assert.equal(res.code, 400);
});

test('chat is unavailable without a Groq key', async () => {
  const old = process.env.GROQ_API_KEY;
  delete process.env.GROQ_API_KEY;
  const res = response();
  await handler({ method: 'POST', body: { person: 'thatha', q: 'vanakkam' } }, res);
  assert.equal(res.code, 503);
  if (old) process.env.GROQ_API_KEY = old;
});
