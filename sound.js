// Original, synthesised "stadium radio" cues. No copyrighted audio is bundled:
// the jingles are generated with the Web Audio API at play time.
const STORAGE_KEY = 'deep-play-cric-sound-v1';

let ctx = null;
let enabled = false;

// Short motifs, in an AM-radio style: a filtered square/saw wave plus a touch
// of static, like a station ident between overs.
const CUES = {
  toggle: { notes: [440, 659.25], wave: 'square', step: 0.07, length: 0.1 },
  start: { notes: [392, 523.25, 659.25, 783.99], wave: 'square', step: 0.06, length: 0.11 },
  correct: { notes: [523.25, 659.25, 783.99], wave: 'square', step: 0.065, length: 0.13 },
  wrong: { notes: [329.63, 261.63, 196], wave: 'sawtooth', step: 0.09, length: 0.17 },
  finish: { notes: [523.25, 659.25, 783.99, 1046.5], wave: 'square', step: 0.085, length: 0.22 }
};

try {
  enabled = (() => {
    try { return localStorage.getItem(STORAGE_KEY) === 'on'; } catch { return false; }
  })();
} catch {}

function audioContext() {
  if (ctx) return ctx;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;
  try { ctx = new AudioCtx(); } catch { return null; }
  return ctx;
}

export function isSoundOn() {
  return enabled;
}

export function setSoundOn(value) {
  enabled = Boolean(value);
  try { localStorage.setItem(STORAGE_KEY, enabled ? 'on' : 'off'); } catch {}
  if (enabled) playCue('toggle');
  return enabled;
}

// A brief band-limited noise burst: vinyl crackle / radio static.
function staticBurst(context, at, length) {
  const frames = Math.ceil(context.sampleRate * length);
  const buffer = context.createBuffer(1, frames, context.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < frames; i += 1) data[i] = (Math.random() * 2 - 1) * 0.5;
  const source = context.createBufferSource();
  source.buffer = buffer;
  const filter = context.createBiquadFilter();
  filter.type = 'highpass';
  filter.frequency.value = 1800;
  const gain = context.createGain();
  gain.gain.setValueAtTime(0.012, at);
  gain.gain.exponentialRampToValueAtTime(0.0001, at + length);
  source.connect(filter).connect(gain).connect(context.destination);
  source.start(at);
  source.stop(at + length);
}

export function playCue(name) {
  if (!enabled) return;
  const cue = CUES[name] || CUES.toggle;
  const context = audioContext();
  if (!context) return;
  if (context.state === 'suspended') context.resume().catch(() => {});

  const now = context.currentTime + 0.01;
  staticBurst(context, now, 0.055);

  cue.notes.forEach((frequency, index) => {
    const at = now + index * cue.step;
    const oscillator = context.createOscillator();
    oscillator.type = cue.wave;
    oscillator.frequency.value = frequency;

    const band = context.createBiquadFilter();
    band.type = 'bandpass';
    band.frequency.value = Math.min(frequency * 1.8, 3200);
    band.Q.value = 1.1;

    const gain = context.createGain();
    gain.gain.setValueAtTime(0.0001, at);
    gain.gain.exponentialRampToValueAtTime(0.045, at + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + cue.length);

    oscillator.connect(band).connect(gain).connect(context.destination);
    oscillator.start(at);
    oscillator.stop(at + cue.length + 0.01);
  });
}
