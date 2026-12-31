import { HEXAGRAMS, HAO_INSIGHTS, drawRandomHexagram, getHexagramById } from './hexagrams.js';
import { audioEngine } from './audio.js';
import { renderFortuneCardBlob } from './card-export.js';

const STORAGE_HISTORY_KEY = 'tet_kinh_dich_history_v1';
const STORAGE_PETALS_KEY = 'tet_kinh_dich_petals_v1';
const MAX_HISTORY_ITEMS = 30;

const FOCUS_META = {
  tongQuan: {
    label: 'Tổng Quan Năm Mới',
    short: 'Tổng Quan',
    prefix: 'Xét tổng hòa vận khí năm mới, lá quẻ này hé mở thông điệp cốt lõi dành cho bạn:',
  },
  suNghiep: {
    label: 'Công Danh & Sự Nghiệp',
    short: 'Công Danh',
    prefix: 'Hướng tâm về con đường công danh sự nghiệp năm nay, lá quẻ đặc biệt nhấn mạnh nhịp tiến bước của bạn:',
  },
  taiLoc: {
    label: 'Tài Lộc & Tiền Bạc',
    short: 'Tài Lộc',
    prefix: 'Gieo quẻ cầu tài lộc khai xuân, vận trình tiền bạc và cơ hội sinh lời của bạn hiện rõ như sau:',
  },
  tinhDuyen: {
    label: 'Tình Duyên & Gia Đạo',
    short: 'Tình Duyên',
    prefix: 'Với tâm nguyện cầu nhân duyên và gia đạo ấm êm, lá quẻ gửi đến bạn lời nhắn nhủ chân tình:',
  },
  sucKhoe: {
    label: 'Sức Khỏe & Bình An',
    short: 'Bình An',
    prefix: 'Cầu cho một năm thân khỏe tâm an, vạn sự bình yên — đây là điều lá quẻ căn dặn bạn:',
  },
};

const ASPECT_CONFIG = [
  {
    key: 'suNghiep',
    title: 'Công Danh & Sự Nghiệp',
    icon: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" /><line x1="12" y1="12" x2="12" y2="12.01" /></svg>`,
  },
  {
    key: 'taiLoc',
    title: 'Tài Lộc & Tiền Bạc',
    icon: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><rect x="9.5" y="9.5" width="5" height="5" rx="0.8" /></svg>`,
  },
  {
    key: 'tinhDuyen',
    title: 'Tình Duyên & Gia Đạo',
    icon: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z" /></svg>`,
  },
  {
    key: 'sucKhoe',
    title: 'Sức Khỏe & Bình An',
    icon: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="M9 12l2 2 4-4" /></svg>`,
  },
];

const RATING_ICONS = {
  'dai-cat': `<svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true"><path d="M12 2l2.6 5.6L21 8.5l-4.6 4.4 1.1 6.3L12 16.2 6.5 19.2l1.1-6.3L3 8.5l6.4-.9L12 2z"/></svg>`,
  'thuong-cat': `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l2.2 6.2L20 12l-5.8 2.8L12 21l-2.2-6.2L4 12l5.8-2.8L12 3z"/></svg>`,
  'trung-cat': `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8"/><path d="M9 12l2 2 4-4"/></svg>`,
  'binh-hoa': `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8"/><line x1="8" y1="12" x2="16" y2="12"/></svg>`,
  'than-trong': `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7l8-4z"/></svg>`,
};

// State
const state = {
  activeTab: 'draw',
  selectedFocus: 'tongQuan',
  visitorName: '',
  isDrawing: false,
  drawTimers: [],
  currentReading: null, // { hexagram, movingLine, focus, visitorName, drawnAt }
  libraryFilter: 'all',
  libraryQuery: '',
  history: [],
  petalsEnabled: true,
};

// DOM References
const dom = {
  views: {
    draw: document.getElementById('view-draw'),
    library: document.getElementById('view-library'),
    history: document.getElementById('view-history'),
  },
  navItems: Array.from(document.querySelectorAll('.nav-item')),
  brandHomeBtn: document.getElementById('brand-home-btn'),
  toggleSoundBtn: document.getElementById('toggle-sound-btn'),
  iconSoundOn: document.querySelector('.icon-sound-on'),
  iconSoundOff: document.querySelector('.icon-sound-off'),
  togglePetalsBtn: document.getElementById('toggle-petals-btn'),
  petalsCanvas: document.getElementById('petals-canvas'),

  intentChips: Array.from(document.querySelectorAll('.intent-chip')),
  visitorNameInput: document.getElementById('visitor-name'),
  tubeBtn: document.getElementById('tube-trigger-btn'),
  risingStick: document.getElementById('rising-stick'),
  risingStickHan: document.getElementById('rising-stick-han'),
  risingStickCode: document.getElementById('rising-stick-code'),
  ritualStatus: document.getElementById('ritual-status'),
  drawCtaBtn: document.getElementById('draw-cta-btn'),
  drawCtaLabel: document.getElementById('draw-cta-label'),

  resultContainer: document.getElementById('result-container'),
  resCode: document.getElementById('res-code'),
  resRatingBadge: document.getElementById('res-rating-badge'),
  resRatingIcon: document.getElementById('res-rating-icon'),
  resRatingText: document.getElementById('res-rating-text'),
  resRecipient: document.getElementById('res-recipient'),
  resName: document.getElementById('res-name'),
  resHanSub: document.getElementById('res-han-sub'),
  resKeywords: document.getElementById('res-keywords'),
  resHexLines: document.getElementById('res-hex-lines'),
  resUpperTrigram: document.getElementById('res-upper-trigram'),
  resLowerTrigram: document.getElementById('res-lower-trigram'),
  resPoem: document.getElementById('res-poem'),
  resTongQuan: document.getElementById('res-tong-quan'),
  resAspectsGrid: document.getElementById('res-aspects-grid'),
  resMovingTitle: document.getElementById('res-moving-title'),
  resMovingText: document.getElementById('res-moving-text'),
  resAdviceText: document.getElementById('res-advice-text'),
  resLuckySwatch: document.getElementById('res-lucky-swatch'),
  resLuckyColor: document.getElementById('res-lucky-color'),
  resLuckyDir: document.getElementById('res-lucky-dir'),
  resLuckyNum: document.getElementById('res-lucky-num'),

  saveCardBtn: document.getElementById('save-card-btn'),
  shareReadingBtn: document.getElementById('share-reading-btn'),
  redrawBtn: document.getElementById('redraw-btn'),

  librarySearch: document.getElementById('library-search'),
  filterChips: Array.from(document.querySelectorAll('.filter-chip')),
  libraryGrid: document.getElementById('library-grid'),
  libraryEmpty: document.getElementById('library-empty'),
  resetFilterBtn: document.getElementById('reset-filter-btn'),

  historyList: document.getElementById('history-list'),
  historyEmpty: document.getElementById('history-empty'),
  historyBadge: document.getElementById('history-badge'),
  clearHistoryBtn: document.getElementById('clear-history-btn'),
  goDrawBtn: document.getElementById('go-draw-btn'),

  confirmModal: document.getElementById('confirm-modal'),
  confirmCancelBtn: document.getElementById('confirm-cancel-btn'),
  confirmOkBtn: document.getElementById('confirm-ok-btn'),
  toast: document.getElementById('toast'),
};

const prefersReducedMotion = () =>
  window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function normalizeVietnamese(str) {
  return String(str || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .trim();
}

let toastTimer = null;
function showToast(message) {
  if (toastTimer) clearTimeout(toastTimer);
  dom.toast.textContent = message;
  dom.toast.hidden = false;
  toastTimer = setTimeout(() => {
    dom.toast.hidden = true;
  }, 3200);
}

/* ==========================================================================
   FALLING HOA MAI & HOA ĐÀO PETALS (LIGHTWEIGHT CANVAS)
   ========================================================================== */

class BlossomPetals {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.petals = [];
    this.running = false;
    this.rafId = null;
    this.resize = this.resize.bind(this);
    this.tick = this.tick.bind(this);
    window.addEventListener('resize', this.resize, { passive: true });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        this.pauseLoop();
      } else if (state.petalsEnabled && !prefersReducedMotion()) {
        this.start();
      }
    });
    this.resize();
  }

  resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.w = window.innerWidth;
    this.h = window.innerHeight;
    this.canvas.width = Math.floor(this.w * dpr);
    this.canvas.height = Math.floor(this.h * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  createPetal(randomY = false) {
    const isMai = Math.random() > 0.44;
    return {
      x: Math.random() * this.w,
      y: randomY ? Math.random() * this.h : -16 - Math.random() * 40,
      size: 4.5 + Math.random() * 5,
      speedY: 0.45 + Math.random() * 0.85,
      speedX: (Math.random() - 0.5) * 0.55,
      swayPhase: Math.random() * Math.PI * 2,
      swaySpeed: 0.012 + Math.random() * 0.018,
      rot: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.03,
      color: isMai ? '#FACC15' : '#FDA4AF',
      alpha: 0.42 + Math.random() * 0.36,
    };
  }

  initPetals() {
    const count = this.w < 600 ? 16 : 26;
    this.petals = Array.from({ length: count }, () => this.createPetal(true));
  }

  burst() {
    if (!state.petalsEnabled || prefersReducedMotion()) return;
    for (let i = 0; i < 12; i++) {
      const p = this.createPetal(false);
      p.x = this.w * (0.25 + Math.random() * 0.5);
      p.y = this.h * (0.18 + Math.random() * 0.25);
      p.speedY = 0.9 + Math.random() * 1.4;
      p.alpha = 0.8;
      this.petals.push(p);
    }
    if (this.petals.length > 42) {
      this.petals.splice(0, this.petals.length - 42);
    }
  }

  start() {
    if (prefersReducedMotion()) {
      this.stop();
      return;
    }
    if (this.petals.length === 0) this.initPetals();
    if (this.running) return;
    this.running = true;
    this.rafId = requestAnimationFrame(this.tick);
  }

  pauseLoop() {
    this.running = false;
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  stop() {
    this.pauseLoop();
    this.ctx.clearRect(0, 0, this.w, this.h);
  }

  tick() {
    if (!this.running) return;
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.w, this.h);

    for (const p of this.petals) {
      p.swayPhase += p.swaySpeed;
      p.x += p.speedX + Math.sin(p.swayPhase) * 0.45;
      p.y += p.speedY;
      p.rot += p.rotSpeed;

      if (p.y > this.h + 24) {
        p.y = -18;
        p.x = Math.random() * this.w;
      }
      if (p.x < -20) p.x = this.w + 15;
      if (p.x > this.w + 20) p.x = -15;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.ellipse(0, 0, p.size, p.size * 0.62, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    this.rafId = requestAnimationFrame(this.tick);
  }
}

const petalsEngine = new BlossomPetals(dom.petalsCanvas);

/* ==========================================================================
   NAVIGATION & HISTORY STORAGE
   ========================================================================== */

function switchTab(tabName, scrollTop = true) {
  state.activeTab = tabName;
  Object.entries(dom.views).forEach(([key, el]) => {
    const active = key === tabName;
    el.hidden = !active;
    el.classList.toggle('is-active', active);
  });

  dom.navItems.forEach((btn) => {
    const active = btn.dataset.tab === tabName;
    btn.classList.toggle('is-active', active);
    if (active) {
      btn.setAttribute('aria-current', 'page');
    } else {
      btn.removeAttribute('aria-current');
    }
  });

  if (tabName === 'library') {
    renderLibrary();
  } else if (tabName === 'history') {
    renderHistory();
  }

  if (scrollTop) {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  }
}

function loadHistory() {
  try {
    const raw = localStorage.getItem(STORAGE_HISTORY_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    if (Array.isArray(parsed)) {
      state.history = parsed.filter((item) => item && getHexagramById(item.hexagramId));
    }
  } catch {
    state.history = [];
  }
  updateHistoryBadge();
}

function saveHistory() {
  try {
    localStorage.setItem(STORAGE_HISTORY_KEY, JSON.stringify(state.history.slice(0, MAX_HISTORY_ITEMS)));
  } catch {
    // Ignore quota errors
  }
  updateHistoryBadge();
}

function addHistoryEntry(reading) {
  state.history.unshift({
    hexagramId: reading.hexagram.id,
    movingPos: reading.movingLine.pos,
    focus: reading.focus,
    visitorName: reading.visitorName || '',
    drawnAt: reading.drawnAt,
  });
  state.history = state.history.slice(0, MAX_HISTORY_ITEMS);
  saveHistory();
}

function updateHistoryBadge() {
  const count = state.history.length;
  if (count > 0) {
    dom.historyBadge.textContent = count > 99 ? '99+' : String(count);
    dom.historyBadge.hidden = false;
  } else {
    dom.historyBadge.hidden = true;
  }
}

/* ==========================================================================
   RENDERING HEXAGRAM & INTERPRETATION
   ========================================================================== */

function createMiniHexHtml(lines) {
  // Vẽ từ hào 6 (trên cùng) xuống hào 1 (dưới cùng)
  let html = '<div class="mini-hex" aria-hidden="true">';
  for (let i = 5; i >= 0; i--) {
    if (lines[i] === 1) {
      html += '<div class="mini-line"><span class="mini-seg"></span></div>';
    } else {
      html += '<div class="mini-line"><span class="mini-seg"></span><span class="mini-seg"></span></div>';
    }
  }
  html += '</div>';
  return html;
}

function renderReading(reading, { scrollToCard = true, updateUrl = true } = {}) {
  state.currentReading = reading;
  const { hexagram, movingLine, focus, visitorName } = reading;
  const focusInfo = FOCUS_META[focus] || FOCUS_META.tongQuan;

  dom.resCode.textContent = `QUẺ SỐ ${hexagram.code} / 64`;
  dom.resRatingBadge.className = `rating-badge rating-${hexagram.rating}`;
  dom.resRatingIcon.innerHTML = RATING_ICONS[hexagram.rating] || '';
  dom.resRatingText.textContent = `${hexagram.ratingMeta.label} · ${hexagram.ratingMeta.subtitle}`;

  if (visitorName) {
    dom.resRecipient.textContent = `Kính tặng gia chủ ${visitorName} · Cầu ${focusInfo.short}`;
    dom.resRecipient.hidden = false;
  } else if (focus && focus !== 'tongQuan') {
    dom.resRecipient.textContent = `Tâm nguyện cầu xin: ${focusInfo.label}`;
    dom.resRecipient.hidden = false;
  } else {
    dom.resRecipient.hidden = true;
  }

  dom.resName.textContent = hexagram.name;
  dom.resHanSub.textContent = `${hexagram.han} · Ngũ hành ${hexagram.element}`;

  dom.resKeywords.innerHTML = hexagram.keywords
    .map((kw) => `<span class="keyword-pill">${kw}</span>`)
    .join('');

  // Render 6 lines (top = Hào 6 -> bottom = Hào 1) with staggered bottom-to-top entrance
  dom.resHexLines.setAttribute(
    'aria-label',
    `Biểu tượng quẻ ${hexagram.name}: trên ${hexagram.upperTrigram.name} (${hexagram.upperTrigram.nature}), dưới ${hexagram.lowerTrigram.name} (${hexagram.lowerTrigram.nature})`
  );
  let linesHtml = '';
  for (let idx = 5; idx >= 0; idx--) {
    const isYang = hexagram.lines[idx] === 1;
    const isMoving = movingLine && movingLine.pos === idx + 1;
    const delayMs = idx * 45;
    linesHtml += `
      <div class="hex-line-row${isMoving ? ' is-moving' : ''}" style="animation-delay:${delayMs}ms">
        <div class="hex-bars">
          ${
            isYang
              ? '<span class="hex-bar hex-bar-solid"></span>'
              : '<span class="hex-bar hex-bar-broken"></span><span class="hex-bar hex-bar-broken"></span>'
          }
        </div>
        <span class="hex-moving-dot" title="Hào ứng nghiệm"></span>
      </div>
    `;
  }
  dom.resHexLines.innerHTML = linesHtml;

  dom.resUpperTrigram.textContent = `${hexagram.upperTrigram.symbol} ${hexagram.upperTrigram.name} · ${hexagram.upperTrigram.nature}`;
  dom.resLowerTrigram.textContent = `${hexagram.lowerTrigram.symbol} ${hexagram.lowerTrigram.name} · ${hexagram.lowerTrigram.nature}`;

  dom.resPoem.innerHTML = hexagram.tho.map((line) => `<span>${line}</span>`).join('');
  dom.resTongQuan.textContent = `${focusInfo.prefix} ${hexagram.tongQuan}`;

  // Sắp xếp 4 phương diện: đưa phương diện khách chọn lên đầu với nhãn nổi bật
  const orderedAspects = [...ASPECT_CONFIG].sort((a, b) => {
    if (a.key === focus) return -1;
    if (b.key === focus) return 1;
    return 0;
  });

  dom.resAspectsGrid.innerHTML = orderedAspects
    .map((asp) => {
      const isPriority = asp.key === focus;
      return `
        <div class="aspect-card${isPriority ? ' is-priority' : ''}">
          <div class="aspect-top">
            <div class="aspect-head">
              <span class="aspect-icon">${asp.icon}</span>
              <h4 class="aspect-title">${asp.title}</h4>
            </div>
            ${isPriority ? '<span class="priority-pill">Trọng tâm</span>' : ''}
          </div>
          <p class="aspect-text">${hexagram[asp.key]}</p>
        </div>
      `;
    })
    .join('');

  dom.resMovingTitle.textContent = `Hào Ứng Nghiệm · ${movingLine.title}`;
  dom.resMovingText.textContent = movingLine.guidance;
  dom.resAdviceText.textContent = hexagram.loiKhuyen;

  dom.resLuckySwatch.style.backgroundColor = hexagram.lucky.colorHex;
  dom.resLuckyColor.textContent = hexagram.lucky.color;
  dom.resLuckyDir.textContent = hexagram.lucky.direction;
  dom.resLuckyNum.textContent = hexagram.lucky.numbers;

  // Trigger clean re-animation on reveal
  dom.resultContainer.hidden = false;
  dom.resultContainer.style.animation = 'none';
  void dom.resultContainer.offsetWidth;
  dom.resultContainer.style.animation = '';

  if (updateUrl && window.history && window.history.replaceState) {
    const url = new URL(window.location.href);
    url.searchParams.set('que', String(hexagram.id));
    window.history.replaceState({}, '', url.toString());
  }

  if (scrollToCard) {
    setTimeout(() => {
      dom.resultContainer.scrollIntoView({
        behavior: prefersReducedMotion() ? 'auto' : 'smooth',
        block: 'start',
      });
    }, 90);
  }
}

/* ==========================================================================
   RITUAL FLOW (SHAKE BAMBOO TUBE -> DRAW STICK -> INTERPRET)
   ========================================================================== */

function clearDrawTimers() {
  state.drawTimers.forEach((id) => clearTimeout(id));
  state.drawTimers = [];
}

function triggerDrawRitual() {
  clearDrawTimers();

  const visitorName = dom.visitorNameInput.value.trim();
  state.visitorName = visitorName;

  const { hexagram, movingLine, drawnAt } = drawRandomHexagram();
  const reading = {
    hexagram,
    movingLine,
    focus: state.selectedFocus,
    visitorName,
    drawnAt,
  };

  // Reduced motion: instant reveal, no shake delay
  if (prefersReducedMotion()) {
    state.isDrawing = false;
    dom.tubeBtn.classList.remove('is-shaking');
    dom.risingStickHan.textContent = hexagram.han.charAt(0);
    dom.risingStickCode.textContent = hexagram.code;
    dom.risingStick.classList.add('is-shown');
    dom.ritualStatus.textContent = `Đã xin được Quẻ số ${hexagram.code}: ${hexagram.name}!`;
    audioEngine.playRevealChime(hexagram.rating === 'dai-cat' || hexagram.rating === 'thuong-cat');
    addHistoryEntry(reading);
    renderReading(reading, { scrollToCard: true });
    return;
  }

  state.isDrawing = true;
  dom.drawCtaBtn.disabled = true;
  dom.drawCtaLabel.textContent = 'Đang Lắc Ống Xăm...';
  dom.ritualStatus.textContent = 'Thành tâm hướng nguyện · Ống xăm đang gieo quẻ...';
  dom.risingStick.classList.remove('is-shown');
  dom.tubeBtn.classList.add('is-shaking');

  // Haptic feedback nhẹ trên Android
  if (navigator.vibrate) {
    try {
      navigator.vibrate([25, 65, 25, 65, 35]);
    } catch {
      // Ignore
    }
  }

  audioEngine.playShakeSequence();

  // Giai đoạn 2: Thẻ quẻ trồi lên
  const t1 = setTimeout(() => {
    dom.tubeBtn.classList.remove('is-shaking');
    dom.risingStickHan.textContent = hexagram.han.charAt(0);
    dom.risingStickCode.textContent = hexagram.code;
    dom.risingStick.classList.add('is-shown');
    dom.ritualStatus.textContent = `Quẻ số ${hexagram.code} · ${hexagram.name} đã xuất hiện!`;
    audioEngine.playRevealChime(hexagram.rating === 'dai-cat' || hexagram.rating === 'thuong-cat');
    petalsEngine.burst();
    if (navigator.vibrate) {
      try {
        navigator.vibrate(40);
      } catch {
        // Ignore
      }
    }
  }, 1050);

  // Giai đoạn 3: Mở lá quẻ và luận giải chi tiết
  const t2 = setTimeout(() => {
    state.isDrawing = false;
    dom.drawCtaBtn.disabled = false;
    dom.drawCtaLabel.textContent = 'Gieo Quẻ Mới Ngay';
    addHistoryEntry(reading);
    renderReading(reading, { scrollToCard: true });
  }, 1480);

  state.drawTimers.push(t1, t2);
}

/* ==========================================================================
   LIBRARY (64 QUẺ) & HISTORY RENDERING
   ========================================================================== */

function renderLibrary() {
  const q = normalizeVietnamese(state.libraryQuery);
  const filtered = HEXAGRAMS.filter((h) => {
    if (state.libraryFilter !== 'all' && h.rating !== state.libraryFilter) return false;
    if (!q) return true;
    const hay = normalizeVietnamese(
      `${h.id} ${h.code} ${h.name} ${h.shortName} ${h.han} ${h.element} ${h.keywords.join(' ')}`
    );
    return hay.includes(q);
  });

  if (filtered.length === 0) {
    dom.libraryGrid.innerHTML = '';
    dom.libraryEmpty.hidden = false;
    return;
  }

  dom.libraryEmpty.hidden = true;
  dom.libraryGrid.innerHTML = filtered
    .map(
      (h) => `
      <button type="button" class="hex-card" data-hex-id="${h.id}">
        <div class="hex-card-top">
          <span class="hex-card-num">Quẻ ${h.code}</span>
          ${createMiniHexHtml(h.lines)}
        </div>
        <span class="hex-card-name">${h.name}</span>
        <span class="hex-card-han">${h.han} · ${h.element}</span>
        <span class="hex-card-badge rating-${h.rating}">${h.ratingMeta.label}</span>
      </button>
    `
    )
    .join('');
}

function formatDateTime(isoStr) {
  try {
    const d = new Date(isoStr);
    return d.toLocaleString('vi-VN', {
      hour: '2-digit',
      minute: '2-digit',
      day: '2-digit',
      month: '2-digit',
    });
  } catch {
    return '';
  }
}

function renderHistory() {
  if (state.history.length === 0) {
    dom.historyList.innerHTML = '';
    dom.historyEmpty.hidden = false;
    dom.clearHistoryBtn.hidden = true;
    return;
  }

  dom.historyEmpty.hidden = true;
  dom.clearHistoryBtn.hidden = false;
  dom.historyList.innerHTML = state.history
    .map((entry, idx) => {
      const hex = getHexagramById(entry.hexagramId);
      if (!hex) return '';
      const focusLabel = (FOCUS_META[entry.focus] || FOCUS_META.tongQuan).short;
      const who = entry.visitorName ? `${entry.visitorName} · ` : '';
      return `
        <button type="button" class="history-item" data-history-index="${idx}">
          <div class="history-left">
            ${createMiniHexHtml(hex.lines)}
            <div class="history-info">
              <span class="history-title">Quẻ ${hex.code} · ${hex.name}</span>
              <span class="history-meta">${who}Cầu ${focusLabel} · Hào ${entry.movingPos}</span>
            </div>
          </div>
          <div class="history-right">
            <span class="hex-card-badge rating-${hex.rating}">${hex.ratingMeta.label}</span>
            <span class="history-time">${formatDateTime(entry.drawnAt)}</span>
          </div>
        </button>
      `;
    })
    .join('');
}

/* ==========================================================================
   SAVE PNG CARD & SHARE / COPY
   ========================================================================== */

async function handleSaveCard() {
  if (!state.currentReading) return;
  const btnSpan = dom.saveCardBtn.querySelector('span');
  const originalLabel = btnSpan.textContent;
  dom.saveCardBtn.disabled = true;
  btnSpan.textContent = 'Đang tạo ảnh...';

  try {
    const { hexagram, movingLine, visitorName, focus } = state.currentReading;
    const focusLabel = (FOCUS_META[focus] || FOCUS_META.tongQuan).label;
    const blob = await renderFortuneCardBlob({ hexagram, movingLine, visitorName, focusLabel });
    if (!blob) throw new Error('Không tạo được ảnh');

    const fileName = `la-que-${hexagram.code}-${normalizeVietnamese(hexagram.shortName).replace(/\s+/g, '-')}.png`;
    const file = new File([blob], fileName, { type: 'image/png' });

    // Nếu điện thoại hỗ trợ Web Share với file ảnh thì ưu tiên chia sẻ/lưu trực tiếp tiện lợi
    if (navigator.canShare && navigator.canShare({ files: [file] }) && /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)) {
      try {
        await navigator.share({
          files: [file],
          title: `Quẻ ${hexagram.code}: ${hexagram.name} · Bốc Quẻ Đầu Năm`,
          text: `Mình vừa bốc được quẻ ${hexagram.name} (${hexagram.ratingMeta.label}) đầu xuân!`,
        });
        showToast('Đã mở chia sẻ / lưu ảnh Lá Quẻ!');
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }

    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
    showToast('Đã tải ảnh Lá Quẻ Đầu Xuân về máy!');
  } catch {
    showToast('Không thể tạo ảnh lúc này, vui lòng thử lại.');
  } finally {
    dom.saveCardBtn.disabled = false;
    btnSpan.textContent = originalLabel;
  }
}

async function handleShareReading() {
  if (!state.currentReading) return;
  const { hexagram, visitorName } = state.currentReading;
  const shareUrl = `${window.location.origin}${window.location.pathname}?que=${hexagram.id}`;
  const header = visitorName
    ? `LÁ QUẺ ĐẦU NĂM · Kính tặng ${visitorName}`
    : 'LÁ QUẺ ĐẦU NĂM · 64 QUẺ KINH DỊCH';

  const text = [
    header,
    `Quẻ số ${hexagram.code}/64: ${hexagram.name} (${hexagram.han}) — ${hexagram.ratingMeta.label}`,
    '',
    hexagram.tho.join('\n'),
    '',
    `Luận tổng quan: ${hexagram.tongQuan}`,
    `Quẻ dạy: ${hexagram.loiKhuyen}`,
    `Cát tường: Màu ${hexagram.lucky.color} · Hướng ${hexagram.lucky.direction} · Số ${hexagram.lucky.numbers}`,
    '',
    `Bốc quẻ đầu năm của bạn tại: ${shareUrl}`,
  ].join('\n');

  if (navigator.share) {
    try {
      await navigator.share({
        title: `Quẻ ${hexagram.code}: ${hexagram.name} (${hexagram.ratingMeta.label})`,
        text,
        url: shareUrl,
      });
      return;
    } catch (err) {
      if (err && err.name === 'AbortError') return;
    }
  }

  try {
    await navigator.clipboard.writeText(text);
    showToast('Đã sao chép lời luận quẻ và đường dẫn!');
  } catch {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    ta.remove();
    showToast('Đã sao chép lời luận quẻ!');
  }
}

/* ==========================================================================
   MODAL ACCESSIBILITY
   ========================================================================== */

let lastModalOpener = null;

function openConfirmModal(opener) {
  lastModalOpener = opener || document.activeElement;
  dom.confirmModal.hidden = false;
  dom.confirmCancelBtn.focus();
}

function closeConfirmModal() {
  dom.confirmModal.hidden = true;
  if (lastModalOpener && typeof lastModalOpener.focus === 'function') {
    lastModalOpener.focus();
  }
}

/* ==========================================================================
   EVENT BINDINGS & INITIALIZATION
   ========================================================================== */

function syncSoundButton() {
  const on = audioEngine.isEnabled();
  dom.toggleSoundBtn.setAttribute('aria-pressed', String(on));
  dom.iconSoundOn.hidden = !on;
  dom.iconSoundOff.hidden = on;
}

function syncPetalsButton() {
  const active = state.petalsEnabled && !prefersReducedMotion();
  dom.togglePetalsBtn.setAttribute('aria-pressed', String(active));
  if (active) {
    petalsEngine.start();
  } else {
    petalsEngine.stop();
  }
}

function initEvents() {
  // Bottom navigation
  dom.navItems.forEach((btn) => {
    btn.addEventListener('click', () => {
      audioEngine.playTap();
      switchTab(btn.dataset.tab);
    });
  });

  dom.brandHomeBtn.addEventListener('click', () => {
    audioEngine.playTap();
    switchTab('draw');
  });

  // Top toggles
  dom.toggleSoundBtn.addEventListener('click', () => {
    const on = audioEngine.toggle();
    syncSoundButton();
    showToast(on ? 'Đã bật âm thanh ống xăm' : 'Đã tắt âm thanh');
  });

  dom.togglePetalsBtn.addEventListener('click', () => {
    if (prefersReducedMotion()) {
      showToast('Thiết bị đang bật chế độ giảm chuyển động');
      return;
    }
    state.petalsEnabled = !state.petalsEnabled;
    try {
      localStorage.setItem(STORAGE_PETALS_KEY, state.petalsEnabled ? 'on' : 'off');
    } catch {
      // Ignore
    }
    syncPetalsButton();
    showToast(state.petalsEnabled ? 'Đã bật hoa mai đào rơi' : 'Đã tắt hoa xuân rơi');
  });

  // Intention chips
  dom.intentChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      audioEngine.playTap();
      state.selectedFocus = chip.dataset.focus;
      dom.intentChips.forEach((c) => {
        const selected = c === chip;
        c.classList.toggle('is-selected', selected);
        c.setAttribute('aria-checked', String(selected));
      });
      // Nếu đã có quẻ đang mở, cập nhật trọng tâm đọc ngay lập tức cho tiện!
      if (state.currentReading && !dom.resultContainer.hidden) {
        renderReading(
          { ...state.currentReading, focus: state.selectedFocus },
          { scrollToCard: false, updateUrl: false }
        );
      }
    });
  });

  // Trigger draw from bamboo tube OR main CTA button
  dom.tubeBtn.addEventListener('click', triggerDrawRitual);
  dom.drawCtaBtn.addEventListener('click', triggerDrawRitual);

  // Press Enter in name input triggers draw (respecting IME composition for Vietnamese Telex/VNI!)
  dom.visitorNameInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.isComposing && e.keyCode !== 229) {
      e.preventDefault();
      dom.visitorNameInput.blur();
      triggerDrawRitual();
    }
  });

  // Result actions
  dom.saveCardBtn.addEventListener('click', handleSaveCard);
  dom.shareReadingBtn.addEventListener('click', handleShareReading);
  dom.redrawBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    setTimeout(() => {
      triggerDrawRitual();
    }, prefersReducedMotion() ? 0 : 280);
  });

  // Library search & filters
  dom.librarySearch.addEventListener('input', (e) => {
    state.libraryQuery = e.target.value;
    renderLibrary();
  });

  dom.filterChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      audioEngine.playTap();
      state.libraryFilter = chip.dataset.rating;
      dom.filterChips.forEach((c) => {
        const active = c === chip;
        c.classList.toggle('is-active', active);
        c.setAttribute('aria-pressed', String(active));
      });
      renderLibrary();
    });
  });

  dom.resetFilterBtn.addEventListener('click', () => {
    state.libraryFilter = 'all';
    state.libraryQuery = '';
    dom.librarySearch.value = '';
    dom.filterChips.forEach((c) => {
      const active = c.dataset.rating === 'all';
      c.classList.toggle('is-active', active);
      c.setAttribute('aria-pressed', String(active));
    });
    renderLibrary();
  });

  dom.libraryGrid.addEventListener('click', (e) => {
    const card = e.target.closest('.hex-card');
    if (!card) return;
    const hex = getHexagramById(card.dataset.hexId);
    if (!hex) return;
    audioEngine.playTap();
    dom.risingStickHan.textContent = hex.han.charAt(0);
    dom.risingStickCode.textContent = hex.code;
    dom.risingStick.classList.add('is-shown');
    dom.ritualStatus.textContent = `Đang xem Quẻ số ${hex.code}: ${hex.name}`;
    switchTab('draw', false);
    renderReading(
      {
        hexagram: hex,
        movingLine: HAO_INSIGHTS[4], // Ngũ hào đắc vị khi tra cứu thư viện
        focus: state.selectedFocus,
        visitorName: dom.visitorNameInput.value.trim(),
        drawnAt: new Date().toISOString(),
      },
      { scrollToCard: true }
    );
  });

  // History actions
  dom.goDrawBtn.addEventListener('click', () => switchTab('draw'));

  dom.historyList.addEventListener('click', (e) => {
    const btn = e.target.closest('.history-item');
    if (!btn) return;
    const entry = state.history[Number(btn.dataset.historyIndex)];
    if (!entry) return;
    const hex = getHexagramById(entry.hexagramId);
    if (!hex) return;
    audioEngine.playTap();
    dom.risingStickHan.textContent = hex.han.charAt(0);
    dom.risingStickCode.textContent = hex.code;
    dom.risingStick.classList.add('is-shown');
    dom.ritualStatus.textContent = `Xem lại Quẻ số ${hex.code}: ${hex.name}`;
    switchTab('draw', false);
    renderReading(
      {
        hexagram: hex,
        movingLine: HAO_INSIGHTS[(entry.movingPos || 5) - 1] || HAO_INSIGHTS[4],
        focus: entry.focus || 'tongQuan',
        visitorName: entry.visitorName || '',
        drawnAt: entry.drawnAt,
      },
      { scrollToCard: true }
    );
  });

  dom.clearHistoryBtn.addEventListener('click', () => openConfirmModal(dom.clearHistoryBtn));
  dom.confirmCancelBtn.addEventListener('click', closeConfirmModal);
  dom.confirmOkBtn.addEventListener('click', () => {
    state.history = [];
    saveHistory();
    renderHistory();
    closeConfirmModal();
    showToast('Đã xóa toàn bộ lịch sử gieo quẻ');
  });

  dom.confirmModal.addEventListener('click', (e) => {
    if (e.target === dom.confirmModal) closeConfirmModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !dom.confirmModal.hidden) {
      closeConfirmModal();
    }
  });
}

function initDeepLink() {
  const params = new URLSearchParams(window.location.search);
  const queId = params.get('que');
  if (!queId) return;
  const hex = getHexagramById(queId);
  if (!hex) return;
  dom.risingStickHan.textContent = hex.han.charAt(0);
  dom.risingStickCode.textContent = hex.code;
  dom.risingStick.classList.add('is-shown');
  dom.ritualStatus.textContent = `Lá Quẻ số ${hex.code}: ${hex.name}`;
  renderReading(
    {
      hexagram: hex,
      movingLine: HAO_INSIGHTS[4],
      focus: 'tongQuan',
      visitorName: '',
      drawnAt: new Date().toISOString(),
    },
    { scrollToCard: true, updateUrl: false }
  );
}

function boot() {
  try {
    if (localStorage.getItem(STORAGE_PETALS_KEY) === 'off') {
      state.petalsEnabled = false;
    }
  } catch {
    // Ignore
  }

  loadHistory();
  syncSoundButton();
  syncPetalsButton();
  initEvents();
  initDeepLink();
}

boot();
