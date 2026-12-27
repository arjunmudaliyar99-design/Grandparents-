const people = {
  thatha: 'the mother’s father; she called you Appa',
  ammamma: 'the mother’s mother; she called you Amma',
  appayi: 'the father’s mother; he called you Amma',
};

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'method' });
  const q = typeof req.body?.q === 'string' ? req.body.q.trim() : '';
  const person = req.body?.person;
  if (!q || q.length > 400 || !Object.hasOwn(people, person)) return res.status(400).json({ error: 'input' });
  if (!process.env.GROQ_API_KEY) return res.status(503).json({ error: 'unavailable' });
  try {
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: { authorization: `Bearer ${process.env.GROQ_API_KEY}`, 'content-type': 'application/json' },
      body: JSON.stringify({
        model: process.env.GROQ_MODEL || 'openai/gpt-oss-120b',
        temperature: 0.7,
        response_format: { type: 'json_object' },
        messages: [
          { role: 'system', content: `You are creating a fictional, computer-generated family remembrance reply in warm everyday Tamil. The selected person is ${people[person]}. Use natural conversational wording familiar to a family from the Tirunelveli region, without exaggerated dialect or stereotypes. Address the listener affectionately as "தங்கம்" (thangam), not "கண்ணு". Avoid formal, literary, announcer-like phrases. Never claim to actually be the deceased person or to remember events you were not told. Do not invent names, villages, sayings, or specific memories. Keep the answer to 1-2 short sentences. Return JSON with "tamil" (Tamil script) and "roman" (the same Tamil words written in English letters, not an English translation).` },
          { role: 'user', content: q },
        ],
      }),
      signal: AbortSignal.timeout(10000),
    });
    if (!response.ok) return res.status(502).json({ error: 'provider', upstreamStatus: response.status });
    const body = await response.json();
    const answer = JSON.parse(body.choices?.[0]?.message?.content || '{}');
    if (typeof answer.tamil !== 'string' || typeof answer.roman !== 'string' ||
        !answer.tamil.trim() || !answer.roman.trim() || answer.tamil.length > 500 || answer.roman.length > 1000) {
      return res.status(502).json({ error: 'provider' });
    }
    return res.status(200).json({ text: answer.tamil, display: answer.roman });
  } catch {
    return res.status(502).json({ error: 'provider' });
  }
}
