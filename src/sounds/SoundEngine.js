import * as Tone from 'tone';

// ═══════════════════════════════════════════
// Motor de sonido — Tone.js
// Sonidos cortos y amigables para niños
// ═══════════════════════════════════════════

const sounds = {
  _started: false,

  async init() {
    if (this._started) return;
    await Tone.start();
    this._started = true;
  },

  click() {
    this.init();
    const s = new Tone.Synth({
      oscillator: { type: "sine" },
      envelope: { attack: 0.01, decay: 0.1, sustain: 0, release: 0.1 },
    }).toDestination();
    s.triggerAttackRelease("C5", "16n");
  },

  correct() {
    this.init();
    const s = new Tone.Synth({
      oscillator: { type: "triangle" },
      envelope: { attack: 0.01, decay: 0.15, sustain: 0.1, release: 0.2 },
    }).toDestination();
    const now = Tone.now();
    s.triggerAttackRelease("E5", "16n", now);
    s.triggerAttackRelease("G5", "16n", now + 0.12);
    s.triggerAttackRelease("C6", "8n", now + 0.24);
  },

  wrong() {
    this.init();
    const s = new Tone.Synth({
      oscillator: { type: "square" },
      envelope: { attack: 0.01, decay: 0.2, sustain: 0, release: 0.3 },
      volume: -12,
    }).toDestination();
    const now = Tone.now();
    s.triggerAttackRelease("E4", "16n", now);
    s.triggerAttackRelease("Eb4", "16n", now + 0.15);
  },

  win() {
    this.init();
    const s = new Tone.Synth({
      oscillator: { type: "triangle" },
      envelope: { attack: 0.01, decay: 0.15, sustain: 0.2, release: 0.3 },
    }).toDestination();
    const now = Tone.now();
    ["C5","E5","G5","C6","E6"].forEach((n, i) =>
      s.triggerAttackRelease(n, "16n", now + i * 0.1)
    );
  },

  pop() {
    this.init();
    const s = new Tone.NoiseSynth({
      noise: { type: "white" },
      envelope: { attack: 0.005, decay: 0.06, sustain: 0, release: 0.03 },
      volume: -18,
    }).toDestination();
    s.triggerAttackRelease("32n");
  },

  whoosh() {
    this.init();
    const s = new Tone.NoiseSynth({
      noise: { type: "pink" },
      envelope: { attack: 0.05, decay: 0.2, sustain: 0, release: 0.1 },
      volume: -20,
    }).toDestination();
    s.triggerAttackRelease("8n");
  },
};

export default sounds;
