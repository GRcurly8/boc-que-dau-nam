/**
 * Âm thanh nghi thức Tết cho US Tarot House:
 * - Đoạn nhạc vui nhộn (Cute Circus) phát 3.8–4s trong lúc lắc ống xăm
 * - Tiếng chuông ngũ cung khai xuân khi rút xong lá quẻ
 * - Fallback tiếng thẻ tre tổng hợp bằng Web Audio nếu trình duyệt chặn media
 */

class TetAudioEngine {
  constructor() {
    this.ctx = null;
    this.enabled = true;
    this.shakePlayer = null;
    this.fadeInterval = null;
    this.stopTimer = null;

    try {
      const saved = localStorage.getItem('tet_que_sound');
      if (saved === 'off') this.enabled = false;
    } catch {
      // Ignore storage access errors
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
    } else {
      this.stopShakeMusic();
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

  playBambooClack(offsetSec = 0, pitchShift = 1) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const t = ctx.currentTime + offsetSec;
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
    gain.gain.linearRampToValueAtTime(0.11, t + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.055);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc.start(t);
    osc.stop(t + 0.06);
  }

  playShakeFallback() {
    if (!this.enabled) return;
    const pattern = [
      [0.05, 0.95], [0.22, 1.12], [0.42, 0.9], [0.64, 1.08],
      [0.86, 1.16], [1.1, 0.94], [1.34, 1.06], [1.6, 1.14],
      [1.86, 0.96], [2.14, 1.1], [2.42, 0.92], [2.72, 1.16],
      [3.02, 0.98], [3.32, 1.12],
    ];
    pattern.forEach(([time, pitch]) => this.playBambooClack(time, pitch));
  }

  stopShakeMusic() {
    if (this.fadeInterval) {
      clearInterval(this.fadeInterval);
      this.fadeInterval = null;
    }
    if (this.stopTimer) {
      clearTimeout(this.stopTimer);
      this.stopTimer = null;
    }
    if (this.shakePlayer) {
      try {
        this.shakePlayer.pause();
        this.shakePlayer.currentTime = 0;
      } catch {
        // Ignore
      }
    }
  }

  /**
   * Phát đoạn nhạc ngắn (~4 giây) khi khách lắc ống xăm xin quẻ
   */
  playShakeMusic(durationMs = 4000) {
    this.stopShakeMusic();
    if (!this.enabled) return;

    try {
      if (!this.shakePlayer) {
        this.shakePlayer = new Audio('./assets/shake-music.mp4');
        this.shakePlayer.preload = 'auto';
        this.shakePlayer.playsInline = true;
      }
      this.shakePlayer.currentTime = 0;
      this.shakePlayer.volume = 0.72;

      const playPromise = this.shakePlayer.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          this.playShakeFallback();
        });
      }

      // Nhỏ dần âm lượng 550ms cuối để chuyển sang chuông quẻ thật mượt
      const fadeStart = Math.max(400, durationMs - 550);
      this.stopTimer = setTimeout(() => {
        const steps = 10;
        let step = 0;
        const startVol = this.shakePlayer ? this.shakePlayer.volume : 0.72;
        this.fadeInterval = setInterval(() => {
          step += 1;
          if (this.shakePlayer) {
            this.shakePlayer.volume = Math.max(0, startVol * (1 - step / steps));
          }
          if (step >= steps) {
            this.stopShakeMusic();
          }
        }, 55);
      }, fadeStart);
    } catch {
      this.playShakeFallback();
    }
  }

  playRevealChime(isTopTier = false) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const notes = isTopTier
      ? [523.25, 659.25, 783.99, 880.0, 1046.5]
      : [440.0, 523.25, 659.25, 783.99];

    notes.forEach((freq, i) => {
      const start = ctx.currentTime + i * 0.085;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(0.08, start + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.85);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.9);
    });
  }
}

export const audioEngine = new TetAudioEngine();
