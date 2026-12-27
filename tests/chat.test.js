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

test('chat asks for Tirunelveli speech and Thangam', async () => {
  const oldKey = process.env.GROQ_API_KEY;
  const oldFetch = global.fetch;
  process.env.GROQ_API_KEY = 'test-only';
  let prompt = '';
  global.fetch = async (_url, options) => {
    prompt = JSON.parse(options.body).messages[0].content;
    return { ok: true, json: async () => ({ choices: [{ message: { content: JSON.stringify({ tamil: 'வா தங்கம்', roman: 'Vaa thangam' }) } }] }) };
  };
  try {
    const res = response();
    await handler({ method: 'POST', body: { person: 'thatha', q: 'Vanakkam' } }, res);
    assert.equal(res.code, 200);
    assert.match(prompt, /Tirunelveli/);
    assert.match(prompt, /தங்கம்/);
  } finally {
    global.fetch = oldFetch;
    if (oldKey === undefined) delete process.env.GROQ_API_KEY;
    else process.env.GROQ_API_KEY = oldKey;
  }
});
