/**
 * EstudiaPue — Zero-dependency Web Audio API Sound Engine
 * Generates crisp Duolingo-inspired gamified UI & feedback sounds.
 */

class SoundSynthesizer {
  constructor() {
    this._enabled = true;
    this._ctx = null;
  }

  _getContext() {
    if (!this._enabled) return null;
    if (typeof window === 'undefined') return null;

    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;

    try {
      if (!this._ctx) {
        this._ctx = new AudioCtx();
      }
      if (this._ctx.state === 'suspended') {
        const resumePromise = this._ctx.resume();
        if (resumePromise && typeof resumePromise.catch === 'function') {
          resumePromise.catch(() => {});
        }
      }
      return this._ctx;
    } catch {
      return null;
    }
  }

  _playTone(ctx, {
    freq = 440,
    endFreq = null,
    type = 'sine',
    start = 0,
    duration = 0.14,
    gain = 0.14,
    attack = 0.01,
  }) {
    const now = ctx.currentTime + start;
    const osc = ctx.createOscillator();
    const amp = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== null && endFreq !== freq) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + duration);
    }

    amp.gain.setValueAtTime(0.0001, now);
    amp.gain.linearRampToValueAtTime(gain, now + attack);
    amp.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(amp);
    amp.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  setEnabled(bool) {
    this._enabled = Boolean(bool);
  }

  isEnabled() {
    return this._enabled;
  }

  /**
   * Bright ascending Duolingo-style chime that rises gently in pitch with combo.
   * @param {number} combo
   */
  playCorrect(combo = 1) {
    const ctx = this._getContext();
    if (!ctx) return;

    try {
      const clampedCombo = Math.max(1, Math.min(Number(combo) || 1, 10));
      const semitoneBoost = (clampedCombo - 1) * 0.65;
      const pitchMult = Math.pow(2, semitoneBoost / 12);

      // Two-note ascending chime (C5 -> G5 shifted by combo)
      this._playTone(ctx, {
        freq: 523.25 * pitchMult,
        type: 'triangle',
        start: 0,
        duration: 0.13,
        gain: 0.16,
      });
      this._playTone(ctx, {
        freq: 783.99 * pitchMult,
        type: 'triangle',
        start: 0.085,
        duration: 0.22,
        gain: 0.18,
      });
      // Subtle bright harmonic sparkle
      this._playTone(ctx, {
        freq: 1567.98 * pitchMult,
        type: 'sine',
        start: 0.095,
        duration: 0.18,
        gain: 0.05,
      });
    } catch {
      // Ignore Web Audio autoplay or state errors safely
    }
  }

  /**
   * Gentle low soft-buzz for incorrect answers (friendly, non-harsh).
   */
  playWrong() {
    const ctx = this._getContext();
    if (!ctx) return;

    try {
      this._playTone(ctx, {
        freq: 210,
        endFreq: 175,
        type: 'triangle',
        start: 0,
        duration: 0.14,
        gain: 0.16,
      });
      this._playTone(ctx, {
        freq: 165,
        endFreq: 132,
        type: 'sawtooth',
        start: 0.11,
        duration: 0.22,
        gain: 0.075,
      });
    } catch {
      // Ignore safely
    }
  }

  /**
   * Crisp subtle UI pop for taps, toggles, and selections.
   */
  playTap() {
    const ctx = this._getContext();
    if (!ctx) return;

    try {
      this._playTone(ctx, {
        freq: 640,
        endFreq: 380,
        type: 'sine',
        start: 0,
        duration: 0.045,
        gain: 0.08,
        attack: 0.004,
      });
    } catch {
      // Ignore safely
    }
  }

  /**
   * Celebratory arpeggio + warm chord on lesson or exam completion.
   */
  playFanfare() {
    const ctx = this._getContext();
    if (!ctx) return;

    try {
      const notes = [
        { freq: 523.25, start: 0.0, duration: 0.16, gain: 0.14 },  // C5
        { freq: 659.25, start: 0.1, duration: 0.16, gain: 0.14 },  // E5
        { freq: 783.99, start: 0.2, duration: 0.18, gain: 0.15 },  // G5
        { freq: 1046.5, start: 0.31, duration: 0.42, gain: 0.17 }, // C6
      ];

      for (const n of notes) {
        this._playTone(ctx, { ...n, type: 'triangle' });
      }

      // Warm harmonic chord shimmer on final beat
      this._playTone(ctx, {
        freq: 659.25,
        type: 'sine',
        start: 0.31,
        duration: 0.4,
        gain: 0.08,
      });
      this._playTone(ctx, {
        freq: 783.99,
        type: 'sine',
        start: 0.31,
        duration: 0.4,
        gain: 0.08,
      });
    } catch {
      // Ignore safely
    }
  }

  /**
   * Sparkly badge unlock jingle for achievements.
   */
  playAchievement() {
    const ctx = this._getContext();
    if (!ctx) return;

    try {
      const notes = [
        { freq: 659.25, start: 0.0, duration: 0.11, gain: 0.12 },  // E5
        { freq: 830.61, start: 0.07, duration: 0.11, gain: 0.12 }, // G#5
        { freq: 987.77, start: 0.14, duration: 0.13, gain: 0.13 }, // B5
        { freq: 1318.5, start: 0.22, duration: 0.26, gain: 0.14 }, // E6
        { freq: 1661.2, start: 0.31, duration: 0.32, gain: 0.1 },  // G#6
      ];

      for (const n of notes) {
        this._playTone(ctx, { ...n, type: 'sine' });
        this._playTone(ctx, {
          freq: n.freq * 0.5,
          type: 'triangle',
          start: n.start,
          duration: n.duration,
          gain: n.gain * 0.45,
        });
      }
    } catch {
      // Ignore safely
    }
  }
}

export const SoundEngine = new SoundSynthesizer();
export default SoundEngine;
