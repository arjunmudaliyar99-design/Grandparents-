# Handover: talking family photos (Tamil)

You are taking over this project. The attached talking-photos.zip holds the current code and photos.
Read this, then the code, then continue. Tell me plainly when something can't be done.

## What I want
A private link for my mum and dad. They pick a grandparent's photo, talk in Tamil, and the
photo answers in Tamil with its lips and mouth moving in sync, like a real conversation.

## My requirements, in the order I gave them
1. Use free AI services (I mentioned Grok or similar).
2. Everything free, and everything working properly.
3. It should look like the original photos.
4. Tamil.
5. Everything in sync: lips and mouth speaking to the person.
6. The first UI didn't look good, and I don't want to press a mic button to talk.
7. I want the full advanced version.

## People
- thatha (photos/thatha.jpg): my mum's father
- ammamma (photos/ammamma.jpg): my mum's mother
- appayi (photos/appayi.jpg): my dad's mother
The IDs are only file names. The page shows தாத்தா / பாட்டி with the relation.
The photos are crops of phone pictures of framed prints. They have glare and pottu marks on the glass.
Retaking them in daylight, without flash and slightly tilted, would help.

## Built so far
- index.html: card list to choose a person; full-screen photo; greets, then listens by itself
  (browser speech recognition, ta-IN), pauses the mic while replying; typing as a fallback
- replies.json: 8 ready-made Tamil replies (drafts written by an AI, not my family's words)
- api/match.js: keyword match happens in the page first; otherwise Groq picks the closest reply
- middleware.js: passcode for the whole site (PASSCODE variable)
- README.md: Vercel setup (GROQ_API_KEY, PASSCODE)
- Plays clips/<person>/<reply id>.mp4 if present, else still photo plus the phone's Tamil voice

## Tested
Desktop Chromium at phone size with a simulated microphone: choose a person, greeting,
one heard question, reply, mic reopens, end button.

## Not tested or not built
Real phone, real microphone, Tamil voice output, Groq call, passcode, Vercel deployment,
video clips (none exist), live lip sync (not built), answers beyond the 8 ready-made ones.

## Next: the advanced version
1. Live lip sync for any answer. Candidate: Simli. Third-party reviews say about 50 free
   minutes a month, but disagree on whether custom faces from a photo are free. Check the
   official pricing and docs first.
2. Free-form replies from an LLM (Groq or Gemini free tier), one persona per grandparent,
   in natural spoken Tamil.
3. A Tamil text-to-speech service whose audio can drive the lip sync (the browser voice
   can't). It needs a male voice for thatha.
4. If live lip sync with my photos isn't free, say so, and use pre-made lip-synced clips.

## Rules
- Keep API keys in the hosting settings, never in chat or in the page code.
- Don't redraw or retouch the faces beyond the mouth and natural movement.
- Keep the note on the page that replies are computer generated.

## Ask me for
Each grandparent's nicknames for my mum and dad, sayings, habits, village and memories,
and any voice recordings.
