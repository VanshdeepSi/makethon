import camera from "./camera.json";
export function ease(t: number, from: number, to: number) {
  const n = Math.max(0, Math.min(1, (t - from) / (to - from)));
  return n * n * (3 - 2 * n);
}
// Normalized inside edge of the curved phosphor. The video itself remains
// dark underneath this aperture, so a subpixel error cannot show old artwork.
function rim(cx: number, cy: number, w: number, h: number) {
  const p = (x: number, y: number) =>
    (cx + w * (x - 0.5)).toFixed(2) + " " + (cy + h * (y - 0.5)).toFixed(2);
  return (
    "M" +
    p(0.046, 0.036) +
    "Q" +
    p(0.5, -0.008) +
    " " +
    p(0.954, 0.036) +
    "Q" +
    p(0.976, 0.037) +
    " " +
    p(0.977, 0.068) +
    "Q" +
    p(1.005, 0.5) +
    " " +
    p(0.977, 0.935) +
    "Q" +
    p(0.975, 0.965) +
    " " +
    p(0.952, 0.968) +
    "Q" +
    p(0.5, 1.002) +
    " " +
    p(0.048, 0.968) +
    "Q" +
    p(0.022, 0.967) +
    " " +
    p(0.021, 0.938) +
    "Q" +
    p(-0.003, 0.5) +
    " " +
    p(0.021, 0.068) +
    "Q" +
    p(0.023, 0.037) +
    " " +
    p(0.046, 0.036) +
    "Z"
  );
}
export const glassMask = 'path("' + rim(500, 375, 1000, 750) + '")';
export const frameDuration = 1 / camera.fps;
// Each row comes from the same camera pass as the two encoded videos.
// The physical plate remains fixed in the viewport. Only the live DOM and
// the opening in the glass need to move while the browser decodes the shot.
export function projection(width: number, height: number, portrait: boolean) {
  const cover = Math.max(
    width / (portrait ? 1440 : 1920),
    height / (portrait ? 3000 : 1080),
  );
  // On portrait phones, the baked under-desk black void begins at y=2445/3000.
  // Scale the entire loader coordinate system uniformly so the wooden desk runs
  // flush to the bottom pixel on tall screens while keeping the CRT glass locked.
  const z = portrait
    ? Math.max(1.56, Math.min(1.78, height / 2 / (935 * cover)))
    : 1;
  const fit = Math.max(width, height / 0.75);
  const column = portrait ? 1 : 0;
  const outer = "M-2 -2H" + (width + 2) + "V" + (height + 2) + "H-2Z";

  return (t: number) => {
    const position = Math.min(
      camera.views.length - 1,
      Math.max(t, 0) * camera.fps,
    );
    const index = Math.floor(position);
    const a = camera.views[index],
      b = camera.views[index + 1] ?? a;
    const sample = (k: number) => a[k] + (b[k] - a[k]) * (position - index);
    const offset = (1 - sample(2)) * cover;
    // Unscaled desk-plate coordinates (aperture rim matches video pixels 1:1)
    const lx = width / 2 - 6 * offset,
      ly = height / 2 - 37 * offset;
    const lg = sample(column) * cover;
    // Screen-space glass center and width after uniform portrait crop zoom z
    const x = width / 2 + (lx - width / 2) * z;
    const y = height / 2 + (ly - height / 2) * z;
    const g = lg * z;
    // Fit hero strictly 1:1 inside the CRT aperture (zero 10% blue-grid shrink gap)
    const ratio = Math.min(1, g / fit);
    const u = (ratio - 0.84) / 0.16;
    const s = ratio < 0.84 ? ratio : 1 - 0.16 * (1 - u) ** 2 * (1 + u);
    const px = x - (s * width) / 2,
      py = y - (s * height) / 2;
    const expand = ease(t, 0.56, 0.76);
    const open =
      'path(evenodd,"' + outer + rim(lx, ly, lg, lg * 0.75 * expand) + '")';
    return { x, y, g, px, py, s, z, open, expand };
  };
}
