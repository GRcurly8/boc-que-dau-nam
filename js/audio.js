/**
 * Âm thanh nghi thức Tết tổng hợp bằng Web Audio API (0 dependency, siêu nhẹ cho mobile)
 * - Tiếng lắc ống xăm tre gỗ (rattle)
 * - Tiếng chuông ngũ cung khai xuân khi hiện quẻ (pentatonic chime)
 */

class TetAudioEngine {
  constructor() {
    this.ctx = null;
    this.enabled = true;
    try {
      const saved = localStorage.getItem('tet_que_sound');
      if (saved === 'off') this.enabled = false;
    } catch {
      // Ignore storage access errors in private browsing
    }
  }

  isEnabled() {
    return this.enabled;
  }

  toggle() {
    this.enabled = !this.enabled;
    try {
      localStorage.setItem('tet_que_sound', this.enabled ? 'on' : 'off');
    } catch {
      // Ignore
    }
    if (this.enabled) {
      this.playTap();
    }
    return this.enabled;
  }

  ensureContext() {
    if (!this.enabled) return null;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  playTap() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(320, now + 0.06);
    gain.gain.setValueAtTime(0.06, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.07);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.075);
  }

  /**
   * Mô phỏng tiếng thẻ tre va nhẹ trong ống xăm
   */
  playBambooClack(offsetSec = 0, pitchShift = 1) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const t = ctx.currentTime + offsetSec;

    // Tạo tiếng gõ tre rỗng bằng 2 cộng hưởng bandpass + sóng tam giác ngắn
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc.type = 'triangle';
    const baseFreq = 680 * pitchShift;
    osc.frequency.setValueAtTime(baseFreq, t);
    osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.58, t + 0.045);

    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1150 * pitchShift, t);
    filter.Q.setValueAtTime(4.5, t);

    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(0.14, t + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.055);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc.start(t);
    osc.stop(t + 0.06);
  }

  playShakeSequence() {
    if (!this.enabled) return;
    const pattern = [
      [0.02, 0.95],
      [0.11, 1.12],
      [0.21, 0.88],
      [0.32, 1.08],
      [0.41, 1.18],
      [0.53, 0.92],
      [0.64, 1.05],
      [0.75, 1.16],
      [0.86, 0.97],
      [0.97, 1.22],
    ];
    pattern.forEach(([time, pitch]) => this.playBambooClack(time, pitch));
  }

  /**
   * Chuỗi âm ngũ cung (C5 - D5 - E5 - G5 - A5 - C6) thanh thoát ngày Tết
   */
  playRevealChime(isTopTier = false) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const notes = isTopTier
      ? [523.25, 659.25, 783.99, 880.0, 1046.5] // Ngũ cung rạng rỡ
      : [440.0, 523.25, 659.25, 783.99]; // Ngũ cung ấm áp

    notes.forEach((freq, i) => {
      const start = ctx.currentTime + i * 0.085;
      const osc = ctx.createOscillator();
      const harmonic = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, start);

      harmonic.type = 'triangle';
      harmonic.frequency.setValueAtTime(freq * 2, start);

      const harmGain = ctx.createGain();
      harmGain.gain.setValueAtTime(0.02, start);
      harmGain.gain.exponentialRampToValueAtTime(0.0001, start + 0.45);

      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(0.09, start + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.95);

      osc.connect(gain);
      harmonic.connect(harmGain);
      harmGain.connect(gain);
      gain.connect(ctx.destination);

      osc.start(start);
      harmonic.start(start);
      osc.stop(start + 1.0);
      harmonic.stop(start + 0.5);
    });
  }
}

export const audioEngine = new TetAudioEngine();
