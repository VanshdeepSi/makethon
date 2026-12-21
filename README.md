# MAKEATHON 9.0

React, TypeScript and Vite power the 30–31 January 2027 event page for MLSC TIET.

## Local development

Use Node.js 22.12+ and run `npm ci` followed by `npm run dev`. The Google Fonts families are bundled locally through Fontsource. The production server only needs the contents of `dist/`.

## Media

The optimized MP4s and posters live in `public/loader/`. Regeneration is optional. Put the source at `loader/video_1.mp4.mp4` or `loader/video_1.mp4` and run `npm run media` with FFmpeg, FFprobe and Python on PATH. Install the Python packages numpy and opencv-python. The pipeline uses the source-specific measurements in docs/intro-reference/crt-bounds.json, repairs the small corner locally, and replaces the source schematic with a dark glass plate. The mobile version extends the room above and the table below the camera gate. The script checks encoding, output dimensions, fast-start metadata and poster sizes.

The [2027 trust badge](https://s3.amazonaws.com/logged-assets/trust-badge/2027/mlh-trust-badge-2027-white.svg) and [MLSC emblem](https://mlsctiet.com/mlsc-logo.webp) are local copies. The CAD illustrations and arcade sprites are drawn in React.

## Production checks

```sh
npx tsc --noEmit
npm run build
npm run preview -- --port 4173 --strictPort
```

With that server running and Chrome installed, use a second terminal for `npm run qa` and `node scripts/resilience.mjs`. The Playwright checks save local screenshots and sample passes in `.qa/`. Every refresh starts the intro again. The portrait and landscape encodes each contain 216 frames at 60 fps (3.6 seconds). The media script smooths the CRT track, interpolates local motion after camera registration, and writes the exact camera positions to `src/components/loader/camera.json`. Keep that file, both MP4s and the matching posters together when regenerating the intro. A curved aperture in DeskPortalLoader reveals the live first viewport. Resize and orientation changes preserve playback progress. Reduced motion uses a short reveal.

Run `node scripts/check-playback.mjs` to measure cold and warm Chrome playback separately from screen capture. The check logs playback events, frame intervals, decoder drops, beam visibility and zoom reversals. It saves traces in `.qa/`. The first poster is visible while the browser prepares the video, mask and lettering. The active playback timings start at the first playing event.

Use `node scripts/record.mjs --intro` to capture the desktop and phone intros in 60 fps containers under `recordings/`. Run `python scripts/verify-intro.py` to check ignition contrast, the blue reveal and handoff in those recordings. Capture can miss refreshes and adds load, so use the playback traces for frame pacing.

Use node scripts/record.mjs to capture both viewport sizes from the production preview. The script records real-time Chrome frames, sends scroll gestures, and exports H.264 files to recordings/. It saves sample timings, dropped frames and handoff measurements in .qa/. The output container runs at 30 fps. Capture speed depends on the GPU, browser and host load.

## Event details to confirm before launch

- Confirm the proposed prize split and track bounties in PrizesSection and TracksSection, and the milestone times in ScheduleSection.
- The partner matrix lists only the organizer, host and MLH. The sponsorship link opens an email addressed to the public MLSC contact.
- HackerPassModal generates a local PNG. Its QR code opens the supplied GitHub profile. No applicant data is transmitted or persisted. The pass serial is a local identifier. Connect the official application workflow before using passes as admission credentials.
