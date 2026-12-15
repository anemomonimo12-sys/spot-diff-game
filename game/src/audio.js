// audio.js — tiny WebAudio synth: pops, chimes and a win arpeggio. No audio files.
let ctx = null;
let enabled = true;

function ensureContext() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, start, dur, type = 'sine', gain = 0.16, slideTo = null) {
  const ac = ensureContext();
  if (!ac || !enabled) return;
  const t0 = ac.currentTime + start;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
  amp.gain.setValueAtTime(0, t0);
  amp.gain.linearRampToValueAtTime(gain, t0 + 0.012);
  amp.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(amp).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

export function setSoundEnabled(on) {
  enabled = on;
  if (on) ensureContext();
}

export function soundEnabled() {
  return enabled;
}

// A satisfying "found it" pop that climbs with the streak.
export function playFound(streak = 1) {
  const base = 620 + Math.min(streak, 8) * 55;
  tone(base, 0, 0.16, 'sine', 0.2, base * 1.5);
  tone(base * 2, 0.05, 0.22, 'triangle', 0.12);
  tone(base * 3, 0.1, 0.18, 'sine', 0.05);
}

export function playWrong() {
  tone(190, 0, 0.22, 'sawtooth', 0.07, 130);
  tone(142, 0.02, 0.24, 'square', 0.045, 98);
}

export function playHint() {
  tone(880, 0, 0.3, 'sine', 0.1, 1320);
  tone(1320, 0.12, 0.34, 'sine', 0.08, 1760);
}

export function playTick() {
  tone(1050, 0, 0.06, 'square', 0.035);
}

export function playWin() {
  [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, i * 0.11, 0.42, 'triangle', 0.16));
  tone(1568, 0.58, 0.6, 'sine', 0.1);
}

export function playLose() {
  [392, 330, 262, 196].forEach((f, i) => tone(f, i * 0.16, 0.34, 'triangle', 0.13));
}

export function playClick() {
  tone(740, 0, 0.07, 'triangle', 0.07, 920);
}
