/**
 * Scroll sound: soft glass-pad notes that gently follow your scrolling, in the
 * spirit of shivanimatlapudi.com's dot grid.
 *
 * Each note is two slightly detuned sine waves with a slow attack, a low-pass
 * and a long, quiet decay, washed in a soft reverb. Notes walk up and down a
 * minor pentatonic scale, so any notes that overlap always sit well together.
 * It is deliberately quiet and sparse: ambience that sits under the page, not
 * music on top of it.
 *
 * Trigger logic follows nam-dang.com: a note fires each time you travel a fixed
 * distance, only while you are really scrolling with wheel, keys or touch.
 * Everything is synthesized live with Web Audio (no audio files). No React
 * state and no scroll listeners: a rAF loop reads scrollY only while sound is on.
 */

const SCALE = [0, 3, 5, 7, 10]; // minor pentatonic: A C D E G
const NOTES = 10; // two octaves
const BASE_HZ = 220; // A3
const STEP_PX = 480; // distance scrolled per note
const MIN_GAP_MS = 1000; // space between notes
const INPUT_WINDOW_MS = 1200; // sound only follows real scroll input (wheel/keys/touch)
const MAX_VOICES = 3;
const PEAK = 0.045; // very soft
const ATTACK_S = 0.24;
const DECAY_S = 4.2;

const FREQS = Array.from(
  { length: NOTES },
  (_, i) => BASE_HZ * Math.pow(2, (12 * Math.floor(i / SCALE.length) + SCALE[i % SCALE.length]) / 12),
);

// A walker position folds into the scale like a ball bouncing between its ends.
const PERIOD = 2 * (NOTES - 1);
export const noteIndexAt = (pos: number) => {
  const p = ((pos % PERIOD) + PERIOD) % PERIOD;
  return p < NOTES ? p : PERIOD - p;
};

type Voice = { gain: GainNode };

export type ScrollSound = {
  running: () => boolean;
  start: () => void;
  stop: () => void;
  destroy: () => void;
};

export function createScrollSound(): ScrollSound {
  let ctx: AudioContext | null = null;
  let dry: GainNode;
  let wet: ConvolverNode;
  let raf = 0;
  let running = false;
  let prevY = 0;
  let prevT = 0;
  let acc = 0;
  let pos = 0; // walker position along the scale
  let lastNote = -Infinity;
  let lastTick = -Infinity;
  let lastInput = -Infinity;
  const voices: Voice[] = [];

  const build = () => {
    const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    ctx = new Ctor();
    const c = ctx;

    const master = c.createGain();
    master.gain.value = 0.5;

    const limiter = c.createDynamicsCompressor();
    limiter.threshold.value = -6;
    limiter.knee.value = 6;
    limiter.ratio.value = 12;
    limiter.attack.value = 0.005;
    limiter.release.value = 0.3;

    // A soft, dark, spacious reverb.
    wet = c.createConvolver();
    const len = Math.floor(3.2 * c.sampleRate);
    const ir = c.createBuffer(2, len, c.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const d = ir.getChannelData(ch);
      let lp = 0;
      for (let i = 0; i < len; i++) {
        lp += ((Math.random() * 2 - 1) - lp) * 0.3;
        d[i] = lp * Math.pow(1 - i / len, 3);
      }
    }
    wet.buffer = ir;
    const wetGain = c.createGain();
    wetGain.gain.value = 0.55;
    dry = c.createGain();
    dry.gain.value = 0.6;

    wet.connect(wetGain);
    wetGain.connect(master);
    dry.connect(master);
    master.connect(limiter);
    limiter.connect(c.destination);
  };

  const trimVoices = (t: number) => {
    while (voices.length >= MAX_VOICES) {
      const v = voices.shift();
      if (v) {
        v.gain.gain.cancelScheduledValues(t);
        v.gain.gain.setTargetAtTime(0, t, 0.4);
      }
    }
  };

  const note = (freq: number, vel: number) => {
    if (!ctx) return;
    const c = ctx;
    const t = c.currentTime;
    trimVoices(t);

    const out = c.createGain();
    out.gain.setValueAtTime(0.0001, t);
    out.gain.linearRampToValueAtTime(PEAK * vel, t + ATTACK_S);
    out.gain.exponentialRampToValueAtTime(0.0001, t + DECAY_S);

    const lp = c.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 1400;

    // Two sines, a few cents apart: a slow, glassy shimmer.
    const a = c.createOscillator();
    const b = c.createOscillator();
    a.type = b.type = "sine";
    a.frequency.value = freq;
    b.frequency.value = freq;
    a.detune.value = -3;
    b.detune.value = 4;
    a.connect(out);
    b.connect(out);
    out.connect(lp);
    lp.connect(dry);
    lp.connect(wet);
    a.start(t);
    b.start(t);
    a.stop(t + DECAY_S + 0.1);
    b.stop(t + DECAY_S + 0.1);

    const voice: Voice = { gain: out };
    voices.push(voice);
    a.onended = () => {
      const i = voices.indexOf(voice);
      if (i >= 0) voices.splice(i, 1);
      out.disconnect();
      lp.disconnect();
    };
  };

  const input = () => {
    lastInput = performance.now();
  };
  const onKey = (e: KeyboardEvent) => {
    if (["ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End", " "].includes(e.key)) input();
  };

  const tick = (now: number) => {
    raf = requestAnimationFrame(tick);
    const y = window.scrollY;
    const dy = y - prevY;
    const dt = Math.max(now - prevT, 1);
    prevY = y;
    prevT = now;
    if (!dy) return;

    if (now - lastInput > INPUT_WINDOW_MS) {
      acc = 0; // page moved on its own (anchor jump, load): stay quiet
      return;
    }
    if (now - lastTick > 300) acc = STEP_PX * 0.7; // first note of a new scroll comes quickly
    lastTick = now;
    acc += Math.abs(dy);
    if (acc < STEP_PX || now - lastNote < MIN_GAP_MS) return;

    acc %= STEP_PX;
    lastNote = now;
    // Mostly one step along the scale, sometimes two or a repeat.
    const r = Math.random();
    const step = r < 0.2 ? 0 : r < 0.75 ? 1 : 2;
    pos += (dy > 0 ? 1 : -1) * step;
    const speed = Math.abs(dy) / dt; // px per ms
    const vel = (0.6 + 0.4 * Math.min(speed / 2, 1)) * (0.85 + Math.random() * 0.3);
    note(FREQS[noteIndexAt(pos)], vel);
  };

  return {
    running: () => running,
    start() {
      if (!ctx) build();
      void ctx?.resume();
      if (running) return;
      running = true;
      prevY = window.scrollY;
      prevT = performance.now();
      acc = 0;
      pos = Math.floor(window.scrollY / STEP_PX);
      window.addEventListener("wheel", input, { passive: true, capture: true });
      window.addEventListener("touchmove", input, { passive: true, capture: true });
      window.addEventListener("pointerdown", input, { capture: true });
      window.addEventListener("keydown", onKey, true);
      raf = requestAnimationFrame(tick);
      // One soft note so you know sound is on.
      note(FREQS[noteIndexAt(pos)], 0.8);
    },
    stop() {
      if (!running) return;
      running = false;
      cancelAnimationFrame(raf);
      window.removeEventListener("wheel", input, true);
      window.removeEventListener("touchmove", input, true);
      window.removeEventListener("pointerdown", input, true);
      window.removeEventListener("keydown", onKey, true);
      // Let the last notes fade, then sleep the audio thread.
      const c = ctx;
      if (c) window.setTimeout(() => !running && void c.suspend(), 5000);
    },
    destroy() {
      this.stop();
      void ctx?.close();
      ctx = null;
    },
  };
}
