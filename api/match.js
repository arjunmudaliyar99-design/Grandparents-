// Picks the closest ready-made reply with Groq's free tier. The key stays on the server.
import data from '../replies.json' with { type: 'json' };

export default async function handler(req, res) {
  const q = String(req.body?.q || '').slice(0, 300);
  const list = data.replies.map(r => `${r.id}: ${r.text}`).join('\n');
  try {
    const r = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: { authorization: `Bearer ${process.env.GROQ_API_KEY}`, 'content-type': 'application/json' },
      body: JSON.stringify({
        model: process.env.GROQ_MODEL || 'llama-3.3-70b-versatile',
        temperature: 0,
        messages: [
          { role: 'system', content: `Choose the reply that best answers the Tamil message. Answer with its id only. If none fits, answer theriyala.\n${list}` },
          { role: 'user', content: q },
        ],
      }),
    });
    const out = (await r.json()).choices?.[0]?.message?.content || '';
    res.status(200).json({ id: data.replies.find(x => out.includes(x.id))?.id || 'theriyala' });
  } catch {
    res.status(200).json({ id: 'theriyala' });
  }
}
