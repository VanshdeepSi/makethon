# MAKEATHON 9.0 — enter through the monitor

Act as the creative director, motion designer and senior React engineer for the existing MAKEATHON 9.0 site in `D:\makethon`. Implement, tune and verify this upgrade in the workspace. Deliver working code, optimized media, and desktop and mobile recordings. Keep the current visual identity, content, interactive keycaps, CAD artwork, official marks, responsive navigation, pass generator, muted-by-default audio, and React / TypeScript / Vite / Tailwind / GSAP / Lenis stack.

**The audience should see the website turn on inside a real monitor, move toward it, and find themselves using that very same page.** At half speed, a viewer should be able to follow the pink M key from the CRT to its final position without ever seeing it disappear, duplicate, stretch, or jump.

## Start with the actual shot

Open these files before editing.

- `docs/intro-reference/portal-storyboard.jpg` shows six concept frames made from this footage and the real site. Use it for art direction. Keep the captions and corner marks out of the finished experience.
- `docs/intro-reference/crt-study.jpg` and `crt-bounds.json` show the visible screen in the **raw** video. The JSON contains one approximate bounding box per frame. Refine it into a rounded mask. The CRT extends beyond the top and bottom late in the move, so derive the full glass height from its earlier proportions instead of clamping the content to the visible box.
- `loader/video_1.mp4.mp4` is the original 1920×1080 shot, 72 frames at 24 fps. The original screen already shows a technical drawing. Replace that area from the poster onward.
- Inspect `scripts/media.mjs`, `src/App.tsx`, `DeskPortalLoader.tsx`, `HeroSection.tsx`, `src/hero.css`, `src/lib/scroll.ts`, both transition components, and the QA scripts. Capture the current problem before changing it.

## Direct a single continuous shot

Aim for roughly **3.6 seconds**. These are presentation times. Retime the three-second source or add a brief opening hold and a controlled final settle. Keep one continuous camera velocity through the optical and digital parts of the move.

| Time | What the visitor sees |
| --- | --- |
| 0.00–0.45 s | A warm, wide view of the desk. Hold long enough to register the green lamp, radio, camera, globe, keyboard, CRT, tower, mug and fairy lights. The room is alive. The glass is dark charcoal with faint reflections. Keep the monitor centered, with the desk edge visible. |
| 0.45–0.85 s | The power switch clicks if sound is enabled. A tiny off-white spark opens into a horizontal line, then expands vertically into cobalt. Confine the bloom to the glass with a very slight blue spill on the beige lip. No full-screen flash. |
| 0.85–1.55 s | **The actual MAKEATHON hero appears inside the glass while the desk is still visible.** The colored letters land left to right, the gold 9.0 stamps, and the date and buttons resolve. The grid follows the glass. Give the eye a moment to recognize the page before accelerating. |
| 1.55–2.85 s | Follow the original dolly straight toward the screen. Maintain the shot’s optical center and natural perspective. The desk leaves the composition progressively. Keep the keys readable, with subtle glass curvature, scanlines and edge reflections. Avoid camera roll, shake, exaggerated lens distortion, or an abrupt second zoom. |
| 2.85–3.45 s | Let the bezel pass beyond **all four** viewport edges. Ease the glass curvature, reflections and scanlines to zero as the page reaches its exact final dimensions. Decelerate into place. The same letters, artwork, date, controls and grid remain in view. |
| 3.45–3.60 s | The hero is already live at its final coordinates. Remove the invisible loader, release scroll, and enable pointer and keyboard control. Keep the hero still across this boundary. No second entrance animation. |

## Make the illusion hold

1. **Restore the framing.** Re-encode from the original. The previous desktop crop used only 76% of each dimension and the portrait crop used about 32% of the original width. Eliminate that initial magnification. Preserve the raw composition at 16:9 and use deliberate framing at 16:10. Resolve the small corner mark locally in the media pass without sacrificing the desk. Generate matching first-frame WebP posters with dark glass, muted H.264 MP4s and fast-start metadata.
2. **Use one visual source for the hero.** Prefer a shared presentational first viewport rendered at the current viewport's final dimensions, uniformly scaled into the tracked glass. One workable structure is an inert, aria-hidden portal view built from the same presentational components as the live page, sharing a single animation clock. Mount the real page underneath. The portal view must have no duplicate IDs, listeners, scroll triggers, focus targets, timers or independent random glyph sequences. Alternatively use a tracked opening in the desk layer over the real hero. Keep fixed navigation, dock, modal and loader as siblings of main. Never transform html, body or the app root.
3. **Track the glass.** Sync to decoded video frames using requestVideoFrameCallback and mediaTime with a currentTime fallback. Apply the same source-to-output crop, scale, offset and final push to footage and screen geometry. Use a curved mask that covers the old blueprint right up to the inner bezel. Preserve natural highlights without letting the old diagram bleed through. Interpolate the track smoothly. Do not guess a fixed zoom percentage.
4. **Solve the aspect ratio deliberately.** Fit the hero uniformly in the 4:3 CRT, extend the cobalt grid into spare space and keep the wordmark centered. Ease the inner layout toward the actual viewport as the bezel clears. Match the live page's grid origin, font metrics, spacing and nav position. Load fonts and emblems early. Transfer only once the two views align. A crossfade between the desk footage and a newly appearing hero fails this brief.
5. **Compose mobile as a portrait shot.** At 390×844 and 375×812 the opening must show the whole beige monitor, its stand, keyboard and surrounding room. Preserve identifiable side props where possible. Recompose the original shot with a matching portrait background extension above and below if needed. No stretched CRT, blurred duplicate bars, or narrow center slice. Show the existing 4 + 5 key arrangement inside the CRT with extra grid around it. Increase its scale continuously as the camera enters. Land exactly on the mobile hero, with the safe-area dock and ribbon in place. Use the same sequence on tablets and landscape phones with measured geometry.
6. **Keep the HUD quiet.** Remove the prominent BIOS line and large progress bar. Retain a discreet, readable Skip intro control with a generous hit area and Escape support. An optional power-on sound must respect the existing audio preference.

## Reload, replay and resize

- Remove the `firstVisit()` and `sessionStorage.make9` gate in App. Play on every new document load, including normal refresh and hard reload. Start at the hero even if the browser previously scrolled to the footer. Resizing, opening DevTools, switching tabs and ordinary React renders must never restart it. Both replay controls reset the shot, hero animation and scroll position cleanly.
- Preserve blocked-autoplay tap-to-play, Skip, error recovery and stalled-playback recovery. Adjust the watchdog to the new duration with a buffer. Clean up every frame callback, timeout, media listener, GSAP timeline and scroll lock on all exit paths. Reduced motion gets a short power-on reveal with no rapid camera movement and a fully visible site.
- Reproduce the DevTools bug in **one live tab**, with motion enabled. Test 1440×900 → 390×844 → 844×390 → 1440×900, repeatedly during playback, on the hero, midway down the page and with a drawer open. The loader currently samples mobile width only at mount. Update measurements from the actual viewport, preserving normalized playback progress if the video source changes. Avoid source changes for minor address-bar resizes.
- Use scoped gsap.matchMedia contexts for breakpoint-specific transforms. Keep CSS layout rotations and GSAP motion on separate wrappers. Revert obsolete inline transforms before measuring again. Batch resize work after layout settles, resize Lenis and canvases, then refresh ScrollTrigger once. Preserve the current section and relative position. Ensure the mobile drawer releases its lock on desktop. Verify the rail, dock, ROM rack, hero, timeline and footer still work in both directions.

## Make scrolling feel mechanical

Choreograph visible entrances as the visitor scrolls. The important movement should happen **while its subject is in view**. Tie major transitions to scroll progress in both directions. Use short settling motions for impacts. Preserve natural wheel, touch and keyboard scrolling. Avoid generic fade-ups, arbitrary long pins and scroll hijacking.

- **Hero → About.** Turn the existing narrow pixel strip into a large arcade chomp transition. Use the project's original yellow Grabber and pixel bugs. As the keys separate in depth, the Grabber crosses a visible row of pellets. Its moving jaw becomes the leading edge of a stepped mask, replacing cobalt with drafting paper behind it. Make every bite coincide with a disappearing pellet and a new piece of the next section. Reverse it precisely on scroll-up.
- **About.** Draw the title bar, unfold the OS frame from its hinge, then engage the split flaps and ruler. Time the counters to their own visibility. Correct the question mark in the animated ₹5L+ value.
- **Tracks.** Reveal the slot before the cartridges rise into place in a staggered fan. Start the motion from the rack's viewport position. Keep hover, focus, click, swipe and selection independent of the entrance transforms.
- **Tracks → Prizes.** Have the four colored bugs chase the Grabber through a full-width lane. The last pellet triggers the midnight surface reveal. Draw the trophy rings into a cup and raise the podium from a shared baseline. Preserve drag rotation.
- **Schedule.** Draw the continuous circuit with scroll. Each solder pad lights exactly when the trace reaches it, then its milestone slides off the line. Keep unread items legible.
- **Partners, FAQ and footer.** Draw the silkscreen dividers, reveal partner marks, unfold FAQ sheets, and assemble the CAD title block. Preserve the existing footer collision, GAME OVER and upward 1UP revival. Keep mobile choreography equally deliberate at a shorter travel distance.

## Prove the result

Update `scripts/qa.mjs` and `scripts/resilience.mjs`. The old tests expect the loader to disappear on reload or bypass it through session storage. Replace those assumptions. Retain all existing checks for media, downloads and navigation.

Run `npx tsc --noEmit`, `npm run build`, the production preview and browser tests. Record a full uninterrupted intro and a real scrolling pass at 1440×900 and 390×844. Check 375px, 640px, 768px and 1024px breakpoints. Test normal and hard reload, both replays, rapid skip, blocked autoplay, failed and stalled media, reduced motion, and repeated device-mode round trips. Confirm zero horizontal overflow, duplicate triggers, stuck locks, console errors and build warnings.

Inspect the transition frame by frame. Compare the last composited frame and first interactive frame with the same animation state. Target under 2 CSS pixels of movement for the M, N, stamp and primary button at handoff. Verify no exposed old diagram, blank frame, font swap, double logo, stray bezel, or second key drop. Inspect actual frame timing and report limitations honestly. Iterate until the recordings demonstrate the result. Return the preview URL, recordings, changed files, verification results and any remaining limitations.
