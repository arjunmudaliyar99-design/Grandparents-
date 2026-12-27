# Talking family photos (Tamil)

## Put it online (Vercel, free Hobby plan)
1. Create accounts at vercel.com and console.groq.com, and make a Groq API key.
2. Install Node.js, open a terminal in this folder and run: `npx vercel`
3. In the Vercel project: Settings > Environment Variables, add `GROQ_API_KEY` and `PASSCODE`. Optionally add `SARVAM_API_KEY` for Tamil audio; Sarvam's free signup credits are limited.
4. Run `npx vercel --prod` and share that link. Any user name works; the password is your PASSCODE.

## Add the talking clips
For each person and each line in `replies.json`, make a clip in a talking-photo service
using `photos/<person>.jpg` and the Tamil text (or a family member's recording).
Save it as `clips/<person>/<reply id>.mp4`, for example `clips/thatha/vanakkam.mp4`.
That is 3 people x 8 lines = 24 clips. Free trials may not cover all of them, so start
with `vanakkam` and `aasirvadham`. Then run `npx vercel --prod` again.
A missing clip shows the still photo and tries Sarvam Tamil speech if configured, then the phone's Tamil voice. These clips are not included yet, and the page does not provide live lip sync.

## Privacy
`photos/`, `clips/`, and local secrets are excluded from Git. Do not push the family photos to a public repository. A Git-connected Vercel deployment will not contain the photos unless they are added through a private deployment workflow. Do not share a link until its passcode and photo protection have been verified.
