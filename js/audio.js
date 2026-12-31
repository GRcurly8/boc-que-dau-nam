/**
 * Bộ phát âm thanh ổn định cho cả điện thoại (iOS Safari, Android Chrome, Zalo/IG WebView) & máy tính:
 * - Tải sẵn file nhạc nhẹ assets/shake-music.m4a (~54 KB, chỉ chứa âm thanh AAC 44.1kHz)
 * - Giải mã sớm vào Web Audio AudioBuffer ngay khi khách chạm lần đầu (độ trễ 0ms, không bị chặn autoplay)
 * - Dự phòng tự động bằng thẻ <audio preload="auto"> nếu buffer chưa kịp giải mã
 */

const SHAKE_AUDIO_URL = './assets/shake-music.m4a';

class TetAudioEngine {
  constructor() {
    this.ctx = null;
    this.enabled = true;

    this.rawAudioPromise = null;
    this.rawAudioBytes = null;
    this.shakeBuffer = null;
    this.decodingPromise = null;

    this.activeBufferSource = null;
    this.activeGainNode = null;
    this.htmlAudioEl = null;
    this.fadeInterval = null;
    this.stopTimer = null;

    try {
      const saved = localStorage.getItem('tet_que_sound');
      if (saved === 'off') this.enabled = false;
    } catch {
      // Ignore storage access errors
    }

    this.initPreload();
  }

  initPreload() {
    // Tải trước 54KB nhạc M4A ngay khi mở trang để lúc bấm lắc phát ngay lập tức
    if (typeof window === 'undefined' || typeof fetch !== 'function') return;
    this.rawAudioPromise = fetch(SHAKE_AUDIO_URL)
      .then((res) => (res.ok ? res.arrayBuffer() : null))
      .then((buf) => {
        if (buf && buf.byteLength > 0) {
          this.rawAudioBytes = buf;
        }
        return this.rawAudioBytes;
      })
      .catch(() => null);

    // Mở khóa AudioContext & giải mã sẵn ngay ở cú chạm đầu tiên của khách (chọn chủ đề / tình huống)
    const unlockOnce = () => {
      if (this.enabled) {
        this.ensureContext();
        this.prepareDecodedBuffer();
      }
      window.removeEventListener('pointerdown', unlockOnce, true);
      window.removeEventListener('touchstart', unlockOnce, true);
      window.removeEventListener('keydown', unlockOnce, true);
    };
    window.addEventListener('pointerdown', unlockOnce, { capture: true, passive: true });
    window.addEventListener('touchstart', unlockOnce, { capture: true, passive: true });
    window.addEventListener('keydown', unlockOnce, { capture: true, passive: true });
  }

  getHtmlAudioEl() {
    if (!this.htmlAudioEl) {
      this.htmlAudioEl = document.getElementById('shake-audio');
      if (!this.htmlAudioEl) {
        this.htmlAudioEl = new Audio(SHAKE_AUDIO_URL);
        this.htmlAudioEl.preload = 'auto';
        this.htmlAudioEl.playsInline = true;
      }
    }
    return this.htmlAudioEl;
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
      this.ensureContext();
      this.prepareDecodedBuffer();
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

  prepareDecodedBuffer() {
    if (this.shakeBuffer || this.decodingPromise) return this.decodingPromise;
    const ctx = this.ensureContext();
    if (!ctx) return null;

    this.decodingPromise = (this.rawAudioBytes
      ? Promise.resolve(this.rawAudioBytes)
      : this.rawAudioPromise || Promise.resolve(null)
    )
      .then((buf) => {
        if (!buf) return null;
        // Clone ArrayBuffer vì decodeAudioData sẽ detach buffer gốc
        const copy = buf.slice(0);
        return new Promise((resolve) => {
          const maybePromise = ctx.decodeAudioData(
            copy,
            (decoded) => resolve(decoded),
            () => resolve(null)
          );
          if (maybePromise && typeof maybePromise.then === 'function') {
            maybePromise.then(resolve).catch(() => resolve(null));
          }
        });
      })
      .then((decoded) => {
        if (decoded) {
          this.shakeBuffer = decoded;
        }
        this.decodingPromise = null;
        return decoded;
      })
      .catch(() => {
        this.decodingPromise = null;
        return null;
      });

    return this.decodingPromise;
  }

  playTap() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(560, now);
    osc.frequency.exponentialRampToValueAtTime(360, now + 0.06);
    gain.gain.setValueAtTime(0.09, now);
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
    gain.gain.linearRampToValueAtTime(0.18, t + 0.004);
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
    if (this.activeBufferSource) {
      try {
        this.activeBufferSource.stop();
        this.activeBufferSource.disconnect();
      } catch {
        // Ignore already stopped
      }
      this.activeBufferSource = null;
    }
    if (this.activeGainNode) {
      try {
        this.activeGainNode.disconnect();
      } catch {
        // Ignore
      }
      this.activeGainNode = null;
    }
    const el = this.htmlAudioEl;
    if (el) {
      try {
        el.pause();
        if (el.readyState >= 1) {
          el.currentTime = 0;
        }
      } catch {
        // Ignore
      }
    }
  }

  /**
   * Phát đoạn nhạc Cute Circus (~4 giây) khi lắc ống xăm
   * Ưu tiên HTML5 <audio> (54 KB M4A) để phát ra loa ngay cả khi iPhone bật nút gạt im lặng;
   * chỉ dùng Web Audio AudioBuffer / tiếng tre dự phòng nếu thẻ <audio> bị chặn.
   */
  playShakeMusic(durationMs = 4000) {
    this.stopShakeMusic();
    if (!this.enabled) return;

    this.ensureContext();
    this.prepareDecodedBuffer();

    const playWebAudioFallback = () => {
      const ctx = this.ensureContext();
      const durationSec = durationMs / 1000;
      if (ctx && this.shakeBuffer) {
        try {
          const source = ctx.createBufferSource();
          const gain = ctx.createGain();
          source.buffer = this.shakeBuffer;

          const now = ctx.currentTime;
          const fadeStart = now + Math.max(0.5, durationSec - 0.55);
          gain.gain.setValueAtTime(0.95, now);
          gain.gain.setValueAtTime(0.95, fadeStart);
          gain.gain.linearRampToValueAtTime(0.001, now + durationSec);

          source.connect(gain);
          gain.connect(ctx.destination);
          source.start(now, 0, durationSec + 0.05);

          this.activeBufferSource = source;
          this.activeGainNode = gain;
          source.onended = () => {
            if (this.activeBufferSource === source) {
              this.activeBufferSource = null;
              this.activeGainNode = null;
            }
          };
          return;
        } catch {
          // Fall through to synthesized clack
        }
      }
      this.playShakeFallback();
    };

    try {
      const el = this.getHtmlAudioEl();
      el.muted = false;
      el.volume = 0.95;
      if (el.readyState >= 1) {
        el.currentTime = 0;
      }

      const playPromise = el.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          playWebAudioFallback();
        });
      }

      const fadeStartMs = Math.max(500, durationMs - 550);
      this.stopTimer = setTimeout(() => {
        const steps = 10;
        let step = 0;
        const startVol = el.volume || 0.95;
        this.fadeInterval = setInterval(() => {
          step += 1;
          el.volume = Math.max(0, startVol * (1 - step / steps));
          if (step >= steps) {
            this.stopShakeMusic();
          }
        }, 55);
      }, fadeStartMs);
    } catch {
      playWebAudioFallback();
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
      gain.gain.linearRampToValueAtTime(0.16, start + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.9);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.95);
    });
  }
}

export const audioEngine = new TetAudioEngine();
