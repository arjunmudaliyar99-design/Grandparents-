// Optional Tamil speech. The key remains on the server; device speech is the fallback.
const voices = { thatha: 'arun_ta_customer', ammamma: 'nila_ta_customer', appayi: 'thenmozhi_ta_customer' };

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'method' });
  const text = typeof req.body?.text === 'string' ? req.body.text.trim() : '';
  const person = req.body?.person;
  if (!text || text.length > 500 || !Object.hasOwn(voices, person)) {
    return res.status(400).json({ error: 'input' });
  }
  if (!process.env.SARVAM_API_KEY) return res.status(503).json({ error: 'unavailable' });

  try {
    const response = await fetch('https://api.sarvam.ai/text-to-speech', {
      method: 'POST',
      headers: { 'api-subscription-key': process.env.SARVAM_API_KEY, 'content-type': 'application/json' },
      body: JSON.stringify({ text, language_code: 'ta-IN', model: 'bulbul:v4-flash', speaker: voices[person], pace: 0.92 }),
      signal: AbortSignal.timeout(12000),
    });
    if (!response.ok) return res.status(502).json({ error: 'provider' });
    const body = await response.json();
    const audio = body.audios?.[0];
    if (typeof audio !== 'string' || audio.length > 3_000_000) {
      return res.status(502).json({ error: 'provider' });
    }
    res.status(200).json({ audio, format: 'wav' });
  } catch {
    res.status(502).json({ error: 'provider' });
  }
}
