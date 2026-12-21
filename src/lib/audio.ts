let ac: AudioContext | undefined,
  enabled = false;
export function toggleAudio() {
  if (!ac) ac = new AudioContext();
  enabled = !enabled;
  if (enabled) {
    void ac.resume();
    sfx("boot");
  } else void ac.suspend();
  return enabled;
}
const notes = {
  key: [1400],
  chomp: [640, 470],
  up: [523, 659, 784, 1047, 1318],
  boot: [60, 120, 240, 480],
  dead: [650, 510, 390, 300, 200, 125, 60],
};
export function sfx(name: keyof typeof notes) {
  if (!enabled || !ac) return;
  const ctx = ac,
    duration = name === "key" ? 0.028 : name === "chomp" ? 0.035 : 0.085;
  notes[name].forEach((hz, i) => {
    const osc = ctx.createOscillator(),
      level = ctx.createGain(),
      t = ctx.currentTime + i * duration;
    osc.type = name === "boot" ? "triangle" : "square";
    osc.frequency.setValueAtTime(hz, t);
    osc.frequency.exponentialRampToValueAtTime(
      name === "key" ? 85 : hz * 0.94,
      t + duration,
    );
    level.gain.setValueAtTime(0.045, t);
    level.gain.exponentialRampToValueAtTime(0.0001, t + duration);
    osc.connect(level).connect(ctx.destination);
    osc.start(t);
    osc.stop(t + duration);
  });
}
