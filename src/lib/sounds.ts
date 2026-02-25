// Professional, subtle UI sound effects using Web Audio API
const audioCtx = () => {
  if (!(window as any).__audioCtx) {
    (window as any).__audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
  }
  return (window as any).__audioCtx as AudioContext;
};

const play = (fn: (ctx: AudioContext) => void) => {
  try { fn(audioCtx()); } catch {}
};

/** Subtle tick for sub-step transitions */
export const playSubStepTransition = () => play((ctx) => {
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.type = "sine";
  o.frequency.setValueAtTime(1200, ctx.currentTime);
  o.frequency.exponentialRampToValueAtTime(800, ctx.currentTime + 0.06);
  g.gain.setValueAtTime(0.04, ctx.currentTime);
  g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);
  o.connect(g).connect(ctx.destination);
  o.start(); o.stop(ctx.currentTime + 0.08);
});

/** Refined two-note completion tone */
export const playAccomplishmentSound = () => play((ctx) => {
  [0, 0.15].forEach((delay, i) => {
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = "sine";
    o.frequency.setValueAtTime(i === 0 ? 440 : 554, ctx.currentTime + delay);
    g.gain.setValueAtTime(0.06, ctx.currentTime + delay);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + delay + 0.25);
    o.connect(g).connect(ctx.destination);
    o.start(ctx.currentTime + delay);
    o.stop(ctx.currentTime + delay + 0.25);
  });
});

/** Soft reverse tick for going back */
export const playPrevSound = () => play((ctx) => {
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.type = "sine";
  o.frequency.setValueAtTime(800, ctx.currentTime);
  o.frequency.exponentialRampToValueAtTime(1200, ctx.currentTime + 0.05);
  g.gain.setValueAtTime(0.03, ctx.currentTime);
  g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.07);
  o.connect(g).connect(ctx.destination);
  o.start(); o.stop(ctx.currentTime + 0.07);
});

/** Clean confirmation tone for correct answer */
export const playCorrectSound = () => play((ctx) => {
  [0, 0.12].forEach((delay, i) => {
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = "sine";
    o.frequency.setValueAtTime(i === 0 ? 520 : 660, ctx.currentTime + delay);
    g.gain.setValueAtTime(0.05, ctx.currentTime + delay);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + delay + 0.18);
    o.connect(g).connect(ctx.destination);
    o.start(ctx.currentTime + delay);
    o.stop(ctx.currentTime + delay + 0.18);
  });
});

/** Muted low tone for incorrect answer */
export const playIncorrectSound = () => play((ctx) => {
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.type = "sine";
  o.frequency.setValueAtTime(280, ctx.currentTime);
  o.frequency.exponentialRampToValueAtTime(220, ctx.currentTime + 0.15);
  g.gain.setValueAtTime(0.04, ctx.currentTime);
  g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.2);
  o.connect(g).connect(ctx.destination);
  o.start(); o.stop(ctx.currentTime + 0.2);
});
