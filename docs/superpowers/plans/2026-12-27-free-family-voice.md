# Free family voice app plan

## Goal
Ship the existing Tamil family photo app without exposing family photos or API keys. Do not claim live lip sync until tested.

## Files
- `middleware.js`: require a configured passcode before serving any route.
- `api/speech.js`: optional Sarvam Tamil speech endpoint with bounded input.
- `index.html`: play generated audio, falling back to device speech; preserve clip playback.
- `.gitignore`: exclude family photos, generated clips, local secrets.
- `README.md`: document free limits and private deployment.
- `tests/security.test.js`: verify passcode and speech request boundaries.

## Steps
1. Add failing tests for missing passcode and invalid speech requests.
2. Implement the middleware and optional speech endpoint; run tests.
3. Connect audio playback to the app; check syntax and run the app in a browser.
4. Verify public repository content excludes photos and secrets before pushing.
5. Deploy privately, then test on a real phone. Record any unverified behavior.

## Lip sync boundary
MuseTalk may produce prepared clips from images and audio, but the available computer has no NVIDIA GPU. No live lip sync claim until actual output is produced and inspected.
