# MAKEATHON 9.0

React, TypeScript and Vite power the 30–31 January 2027 event page for MLSC TIET.

## Local development

Use Node.js 22.12+ and run `npm ci` followed by `npm run dev`. The Google Fonts families are bundled locally through Fontsource. The production server only needs the contents of `dist/`.

## Exploring the page

Hover over the wordmark or type MAKEATHON to play the keys. Drag the smiley to explore the page or use the arrows to jump between sections. The scroller runs horizontally on smaller screens. When it has focus, the arrow and page keys step between sections, and Home and End reach the limits.

The About window, file transfer and rocket flight follow scroll position in both directions. Choose a floppy disk in Tracks, use the left and right keys on a tab, or swipe the preview. Register opens the local Hacker Pass Studio with that track selected. Reduced motion keeps the illustrations, skips the camera flight and disables the scroll choreography.

## Media

The optimized MP4s and posters live in `public/loader/`. Regeneration is optional. Put the source at `loader/video_1.mp4.mp4` or `loader/video_1.mp4` and run `npm run media` with FFmpeg, FFprobe and Python on PATH. Install the Python packages numpy and opencv-python. The pipeline uses the source-specific measurements in docs/intro-reference/crt-bounds.json, repairs the small corner locally, and replaces the source schematic with a dark glass plate. The mobile version extends the room above and the table below the camera gate. The script checks encoding, output dimensions, fast-start metadata and poster sizes.

The [2027 trust badge](https://s3.amazonaws.com/logged-assets/trust-badge/2027/mlh-trust-badge-2027-white.svg) and [MLSC emblem](https://mlsctiet.com/mlsc-logo.webp) are local copies. The interactive wordmark and pixel illustrations are inline SVGs based on the [Makeathon 9 logo board](https://www.figma.com/design/8GH1xfUUcy5ZlwRh39r0t6/Makeathon-9-Logo?node-id=0-1).

## Production checks

```sh
npx tsc --noEmit
npm run build
npm run preview -- --port 4173 --strictPort
```

With that server running and Chrome installed, use a second terminal for `npm run qa` and `node scripts/resilience.mjs`. The Playwright checks save local screenshots and sample passes in `.qa/`. Every refresh starts the intro again.

The portrait and landscape originals contain 216 frames at 60 fps (3.6 seconds). When startup frame intervals indicate a slow display, the loader selects the corresponding 108-frame, 30 fps version under `public/loader/compact/`. Both use the same timeline. The media script smooths the CRT track, interpolates local motion after camera registration, and writes the exact camera positions to `src/components/loader/camera.json`. Keep that file, all four MP4s and the matching posters together when regenerating the intro. A curved aperture in DeskPortalLoader reveals the live first viewport. Resize and orientation changes preserve playback progress.

Run `node scripts/check-playback.mjs` to measure cold and warm Chrome playback separately from screen capture. The check logs playback events, frame intervals, decoder drops, beam visibility and zoom reversals. It saves traces in `.qa/`. The first poster is visible while the browser prepares the video, mask and lettering. The active playback timings start at the first playing event.

Use `node scripts/record.mjs --intro` to capture the desktop and phone intros in 60 fps containers under `recordings/`. Run `python scripts/verify-intro.py` to check ignition contrast, the light grid reveal and handoff in those recordings. Capture can miss refreshes and adds load, so use the playback traces for frame pacing.

Use node scripts/record.mjs to capture both viewport sizes from the production preview. The script records real-time Chrome frames, sends scroll gestures, and exports H.264 files to recordings/. It saves sample timings, dropped frames and handoff measurements in .qa/. The output container runs at 30 fps. Capture speed depends on the GPU, browser and host load.

## Event details to confirm before launch

- Confirm the proposed prize split and track bounties in PrizesSection and TracksSection, and the milestone times in ScheduleSection.
- The partner matrix lists only the organizer, host and MLH. The sponsorship link opens an email addressed to the public MLSC contact.
- HackerPassModal generates a local PNG. Its QR code opens the supplied GitHub profile. No applicant data is transmitted or persisted. The pass serial is a local identifier. Connect the official application workflow before using passes as admission credentials.
