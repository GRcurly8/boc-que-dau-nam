import { HEXAGRAMS, HAO_INSIGHTS, drawRandomHexagram, getHexagramById } from './hexagrams.js';
import { analyzeBirthProfile, buildFullOverviewReading } from './interpreter.js';
import { audioEngine } from './audio.js';
import { renderFortuneCardBlob } from './card-export.js';

const STORAGE_HISTORY_KEY = 'us_tarot_tet_history_v3';
const MAX_HISTORY_ITEMS = 30;

const state = {
  activeTab: 'draw',
  visitorName: '',
  birth: { day: '', month: '', year: '' },
  isDrawing: false,
  drawTimers: [],
  currentReading: null, // { hexagram, movingLine, visitorName, birth, drawnAt, overviewData }
  libraryFilter: 'all',
  libraryQuery: '',
  history: [],
};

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

  visitorNameInput: document.getElementById('visitor-name'),
  dobDayInput: document.getElementById('dob-day'),
  dobMonthInput: document.getElementById('dob-month'),
  dobYearInput: document.getElementById('dob-year'),
  dobPreviewHint: document.getElementById('dob-preview-hint'),

  tubeBtn: document.getElementById('tube-trigger-btn'),
  drawnStickPill: document.getElementById('drawn-stick-pill'),
  drawnStickText: document.getElementById('drawn-stick-text'),
  ritualStatus: document.getElementById('ritual-status'),
  drawCtaBtn: document.getElementById('draw-cta-btn'),
  drawCtaLabel: document.getElementById('draw-cta-label'),

  resultContainer: document.getElementById('result-container'),
  resCode: document.getElementById('res-code'),
  resRatingBadge: document.getElementById('res-rating-badge'),
  resName: document.getElementById('res-name'),
  resContextLine: document.getElementById('res-context-line'),
  resHexLines: document.getElementById('res-hex-lines'),
  resUpperTrigram: document.getElementById('res-upper-trigram'),
  resLowerTrigram: document.getElementById('res-lower-trigram'),
  resOverview: document.getElementById('res-overview'),
  resAspectsStream: document.getElementById('res-aspects-stream'),
  resTimingLine: document.getElementById('res-timing-line'),
  resAdvice: document.getElementById('res-advice'),
  resPoem: document.getElementById('res-poem'),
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

  hexPreviewModal: document.getElementById('hex-preview-modal'),
  previewMeta: document.getElementById('preview-meta'),
  previewBadge: document.getElementById('preview-badge'),
  previewTitle: document.getElementById('preview-title'),
  previewTrigrams: document.getElementById('preview-trigrams'),
  previewHexLines: document.getElementById('preview-hex-lines'),
  previewPoem: document.getElementById('preview-poem'),
  previewSummary: document.getElementById('preview-summary'),
  previewAdvice: document.getElementById('preview-advice'),
  previewCloseBtn: document.getElementById('preview-close-btn'),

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
  }, 3000);
}

/* ==========================================================================
   DATE OF BIRTH INPUT HELPER (AUTO-ADVANCE + LIVE PROFILE PREVIEW)
   ========================================================================== */

function readBirthInputs() {
  return {
    day: dom.dobDayInput.value.replace(/\D/g, ''),
    month: dom.dobMonthInput.value.replace(/\D/g, ''),
    year: dom.dobYearInput.value.replace(/\D/g, ''),
  };
}

function updateDobHint() {
  state.birth = readBirthInputs();
  const profile = analyzeBirthProfile(state.birth);
  if (profile.badgeText) {
    dom.dobPreviewHint.textContent = `Đã nhận diện: ${profile.badgeText}`;
    dom.dobPreviewHint.hidden = false;
  } else {
    dom.dobPreviewHint.hidden = true;
  }
}

/* ==========================================================================
   NAVIGATION & HISTORY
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
    // Ignore storage quota issues
  }
  updateHistoryBadge();
}

function addHistoryEntry(reading) {
  state.history.unshift({
    hexagramId: reading.hexagram.id,
    movingPos: reading.movingLine.pos,
    visitorName: reading.visitorName || '',
    birth: reading.birth || { day: '', month: '', year: '' },
    contextLine: reading.overviewData.contextLine,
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
   FULL OVERVIEW READING RENDERER
   ========================================================================== */

function createMiniHexHtml(lines) {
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
  const { hexagram, movingLine, overviewData } = reading;

  dom.resCode.textContent = `Quẻ ${hexagram.code} / 64 · ${hexagram.han} · Hành ${hexagram.element}`;
  dom.resRatingBadge.className = `status-tag tag-${hexagram.rating}`;
  dom.resRatingBadge.textContent = hexagram.ratingMeta.label;

  dom.resName.textContent = hexagram.name;
  dom.resContextLine.textContent = overviewData.contextLine;

  // Render 6 lines (Hào 6 top -> Hào 1 bottom)
  dom.resHexLines.setAttribute(
    'aria-label',
    `Tượng quẻ ${hexagram.name}, trên ${hexagram.upperTrigram.name}, dưới ${hexagram.lowerTrigram.name}`
  );
  let linesHtml = '';
  for (let idx = 5; idx >= 0; idx--) {
    const isYang = hexagram.lines[idx] === 1;
    const isMoving = movingLine && movingLine.pos === idx + 1;
    linesHtml += `
      <div class="hex-line-row${isMoving ? ' is-moving' : ''}">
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

  dom.resUpperTrigram.textContent = `Trên: ${hexagram.upperTrigram.name} (${hexagram.upperTrigram.nature})`;
  dom.resLowerTrigram.textContent = `Dưới: ${hexagram.lowerTrigram.name} (${hexagram.lowerTrigram.nature})`;
  dom.resOverview.textContent = overviewData.overview;

  // Toàn bộ 4 phương diện hiện sẵn thành 1 tràng thông điệp
  dom.resAspectsStream.innerHTML = overviewData.aspects
    .map(
      (asp) => `
      <div class="note-row">
        <span class="note-dot ${asp.dot}" aria-hidden="true"></span>
        <div class="note-content">
          <span class="note-title">${asp.title}</span>
          <p class="note-text">${asp.text}</p>
        </div>
      </div>
    `
    )
    .join('');

  dom.resTimingLine.textContent = `${overviewData.timingLabel}: ${overviewData.timingNote}`;
  dom.resAdvice.textContent = `Lời quẻ dạy: ${overviewData.advice}`;

  dom.resPoem.innerHTML = hexagram.tho.map((line) => `<span>${line}</span>`).join('');

  dom.resLuckySwatch.style.backgroundColor = hexagram.lucky.colorHex;
  dom.resLuckyColor.textContent = hexagram.lucky.color;
  dom.resLuckyDir.textContent = hexagram.lucky.direction;
  dom.resLuckyNum.textContent = hexagram.lucky.numbers;

  dom.resultContainer.hidden = false;
  dom.resultContainer.style.animation = 'none';
  void dom.resultContainer.offsetWidth;
  dom.resultContainer.style.animation = '';

  if (updateUrl && window.history && window.history.replaceState) {
    const url = new URL(window.location.href);
    url.searchParams.set('que', String(hexagram.id));
    url.searchParams.delete('muc');
    url.searchParams.delete('tt');
    window.history.replaceState({}, '', url.toString());
  }

  if (scrollToCard) {
    setTimeout(() => {
      dom.resultContainer.scrollIntoView({
        behavior: prefersReducedMotion() ? 'auto' : 'smooth',
        block: 'start',
      });
    }, 80);
  }
}

/* ==========================================================================
   4-SECOND RANDOM DRAW RITUAL
   ========================================================================== */

function clearDrawTimers() {
  state.drawTimers.forEach((id) => clearTimeout(id));
  state.drawTimers = [];
}

function triggerDrawRitual() {
  clearDrawTimers();

  const visitorName = dom.visitorNameInput.value.trim();
  const birth = readBirthInputs();
  state.visitorName = visitorName;
  state.birth = birth;

  const { hexagram, movingLine, drawnAt } = drawRandomHexagram();
  const overviewData = buildFullOverviewReading({
    hexagram,
    movingLine,
    visitorName,
    birth,
  });

  const reading = {
    hexagram,
    movingLine,
    visitorName,
    birth,
    drawnAt,
    overviewData,
  };

  if (prefersReducedMotion()) {
    state.isDrawing = false;
    dom.tubeBtn.classList.remove('is-shaking');
    dom.drawnStickText.textContent = `Quẻ ${hexagram.code} · ${hexagram.shortName}`;
    dom.drawnStickPill.hidden = false;
    dom.ritualStatus.textContent = `Đã rút được Quẻ ${hexagram.code} · ${hexagram.name}`;
    audioEngine.playRevealChime(hexagram.rating === 'dai-cat' || hexagram.rating === 'thuong-cat');
    addHistoryEntry(reading);
    renderReading(reading, { scrollToCard: true });
    return;
  }

  state.isDrawing = true;
  dom.drawCtaBtn.disabled = true;
  dom.drawCtaLabel.textContent = 'Đang lắc ống xăm...';
  dom.ritualStatus.textContent = 'Mèo đang lắc ống xăm xin quẻ cho bạn (khoảng 4 giây)...';
  dom.drawnStickPill.hidden = true;
  dom.tubeBtn.classList.add('is-shaking');

  if (navigator.vibrate) {
    try {
      navigator.vibrate([25, 120, 25, 120, 25, 120, 35]);
    } catch {
      // Ignore
    }
  }

  audioEngine.playShakeMusic(3900);

  const t1 = setTimeout(() => {
    dom.tubeBtn.classList.remove('is-shaking');
    dom.drawnStickText.textContent = `Quẻ ${hexagram.code} · ${hexagram.shortName}`;
    dom.drawnStickPill.hidden = false;
    dom.ritualStatus.textContent = `Đã rút được Quẻ ${hexagram.code} · ${hexagram.name}`;
    audioEngine.playRevealChime(hexagram.rating === 'dai-cat' || hexagram.rating === 'thuong-cat');
  }, 3850);

  const t2 = setTimeout(() => {
    state.isDrawing = false;
    dom.drawCtaBtn.disabled = false;
    dom.drawCtaLabel.textContent = 'Gieo quẻ mới';
    addHistoryEntry(reading);
    renderReading(reading, { scrollToCard: true });
  }, 4300);

  state.drawTimers.push(t1, t2);
}

/* ==========================================================================
   64 HEXAGRAMS LIBRARY (SORTED BEST -> WORST + IN-PLACE QUICK PREVIEW MODAL)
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
  }).sort((a, b) => b.ratingMeta.score - a.ratingMeta.score || a.id - b.id);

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
        <span class="hex-card-badge tag-${h.rating}">${h.ratingMeta.label}</span>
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
      const sub = entry.contextLine || 'Tổng quan đầu năm';
      return `
        <button type="button" class="history-item" data-history-index="${idx}">
          <div class="history-left">
            ${createMiniHexHtml(hex.lines)}
            <div class="history-info">
              <span class="history-title">Quẻ ${hex.code} · ${hex.name}</span>
              <span class="history-meta">${sub} · Hào ${entry.movingPos || 5}</span>
            </div>
          </div>
          <div class="history-right">
            <span class="hex-card-badge tag-${hex.rating}">${hex.ratingMeta.label}</span>
            <span class="history-time">${formatDateTime(entry.drawnAt)}</span>
          </div>
        </button>
      `;
    })
    .join('');
}

/* ==========================================================================
   SAVE PNG CARD & SHARE
   ========================================================================== */

async function handleSaveCard() {
  if (!state.currentReading) return;
  const span = dom.saveCardBtn.querySelector('span');
  const prevText = span.textContent;
  dom.saveCardBtn.disabled = true;
  span.textContent = 'Đang tạo ảnh...';

  try {
    const { hexagram, movingLine, overviewData } = state.currentReading;
    const blob = await renderFortuneCardBlob({ hexagram, movingLine, overviewData });
    if (!blob) throw new Error('Không tạo được ảnh');

    const fileName = `us-tarot-que-${hexagram.code}-${normalizeVietnamese(hexagram.shortName).replace(/\s+/g, '-')}.png`;
    const file = new File([blob], fileName, { type: 'image/png' });

    if (
      navigator.canShare &&
      navigator.canShare({ files: [file] }) &&
      /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)
    ) {
      try {
        await navigator.share({
          files: [file],
          title: `US Tarot House · Quẻ ${hexagram.code}: ${hexagram.name}`,
          text: `Lá quẻ đầu năm của mình tại US Tarot House: ${hexagram.name} (${hexagram.ratingMeta.label})`,
        });
        showToast('Đã mở chia sẻ hoặc lưu ảnh lá quẻ');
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
    showToast('Đã tải ảnh lá quẻ US Tarot House về máy');
  } catch {
    showToast('Chưa thể tạo ảnh lúc này, bạn thử lại nhé');
  } finally {
    dom.saveCardBtn.disabled = false;
    span.textContent = prevText;
  }
}

async function handleShareReading() {
  if (!state.currentReading) return;
  const { hexagram, overviewData } = state.currentReading;
  const shareUrl = `${window.location.origin}${window.location.pathname}?que=${hexagram.id}`;

  const text = [
    `US Tarot House · Gieo quẻ đầu năm`,
    overviewData.contextLine,
    `Quẻ ${hexagram.code}/64: ${hexagram.name} (${hexagram.han}) · ${hexagram.ratingMeta.label}`,
    '',
    overviewData.overview,
    '',
    ...overviewData.aspects.map((a) => `• ${a.title}: ${a.text}`),
    '',
    `Lời quẻ dạy: ${overviewData.advice}`,
    `Gieo quẻ của bạn tại: ${shareUrl}`,
  ].join('\n');

  if (navigator.share) {
    try {
      await navigator.share({
        title: `US Tarot House · Quẻ ${hexagram.code}: ${hexagram.name}`,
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
    showToast('Đã sao chép trọn bộ lời luận và đường dẫn');
  } catch {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    ta.remove();
    showToast('Đã sao chép lời luận quẻ');
  }
}

/* ==========================================================================
   MODALS & EVENTS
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

function openHexPreviewModal(hex, opener) {
  lastModalOpener = opener || document.activeElement;
  dom.previewMeta.textContent = `Quẻ ${hex.code} / 64 · ${hex.han} · Hành ${hex.element}`;
  dom.previewBadge.className = `status-tag tag-${hex.rating}`;
  dom.previewBadge.textContent = hex.ratingMeta.label;
  dom.previewTitle.textContent = hex.name;
  dom.previewTrigrams.textContent = `Trên: ${hex.upperTrigram.name} (${hex.upperTrigram.nature}) · Dưới: ${hex.lowerTrigram.name} (${hex.lowerTrigram.nature})`;

  let linesHtml = '';
  for (let idx = 5; idx >= 0; idx--) {
    const isYang = hex.lines[idx] === 1;
    linesHtml += `
      <div class="hex-line-row">
        <div class="hex-bars">
          ${
            isYang
              ? '<span class="hex-bar hex-bar-solid"></span>'
              : '<span class="hex-bar hex-bar-broken"></span><span class="hex-bar hex-bar-broken"></span>'
          }
        </div>
      </div>
    `;
  }
  dom.previewHexLines.innerHTML = linesHtml;
  dom.previewPoem.innerHTML = hex.tho.map((line) => `<span>${line}</span>`).join('');
  dom.previewSummary.textContent = hex.tongQuan;
  dom.previewAdvice.textContent = `Lời quẻ dạy: ${hex.loiKhuyen}`;

  dom.hexPreviewModal.hidden = false;
  dom.previewCloseBtn.focus();
}

function closeHexPreviewModal() {
  dom.hexPreviewModal.hidden = true;
  if (lastModalOpener && typeof lastModalOpener.focus === 'function') {
    lastModalOpener.focus();
  }
}

function syncSoundButton() {
  const on = audioEngine.isEnabled();
  dom.toggleSoundBtn.setAttribute('aria-pressed', String(on));
  dom.iconSoundOn.hidden = !on;
  dom.iconSoundOff.hidden = on;
}

function initEvents() {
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

  dom.toggleSoundBtn.addEventListener('click', () => {
    const on = audioEngine.toggle();
    syncSoundButton();
    showToast(on ? 'Đã bật âm thanh ống xăm' : 'Đã tắt âm thanh');
  });

  // Auto-clean & auto-advance DOB fields for effortless mobile entry
  dom.dobDayInput.addEventListener('input', () => {
    dom.dobDayInput.value = dom.dobDayInput.value.replace(/\D/g, '').slice(0, 2);
    updateDobHint();
    if (dom.dobDayInput.value.length === 2) dom.dobMonthInput.focus();
  });

  dom.dobMonthInput.addEventListener('input', () => {
    dom.dobMonthInput.value = dom.dobMonthInput.value.replace(/\D/g, '').slice(0, 2);
    updateDobHint();
    if (dom.dobMonthInput.value.length === 2) dom.dobYearInput.focus();
  });

  dom.dobYearInput.addEventListener('input', () => {
    dom.dobYearInput.value = dom.dobYearInput.value.replace(/\D/g, '').slice(0, 4);
    updateDobHint();
  });

  dom.tubeBtn.addEventListener('click', triggerDrawRitual);
  dom.drawCtaBtn.addEventListener('click', triggerDrawRitual);

  [dom.visitorNameInput, dom.dobYearInput].forEach((inp) => {
    inp.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.isComposing && e.keyCode !== 229) {
        e.preventDefault();
        inp.blur();
        triggerDrawRitual();
      }
    });
  });

  dom.saveCardBtn.addEventListener('click', handleSaveCard);
  dom.shareReadingBtn.addEventListener('click', handleShareReading);
  dom.redrawBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  });

  // Library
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
    openHexPreviewModal(hex, card);
  });

  dom.previewCloseBtn.addEventListener('click', closeHexPreviewModal);
  dom.hexPreviewModal.addEventListener('click', (e) => {
    if (e.target === dom.hexPreviewModal) closeHexPreviewModal();
  });

  // History
  dom.goDrawBtn.addEventListener('click', () => switchTab('draw'));

  dom.historyList.addEventListener('click', (e) => {
    const btn = e.target.closest('.history-item');
    if (!btn) return;
    const entry = state.history[Number(btn.dataset.historyIndex)];
    if (!entry) return;
    const hex = getHexagramById(entry.hexagramId);
    if (!hex) return;
    audioEngine.playTap();

    const movingLine = HAO_INSIGHTS[(entry.movingPos || 5) - 1] || HAO_INSIGHTS[4];
    const overviewData = buildFullOverviewReading({
      hexagram: hex,
      movingLine,
      visitorName: entry.visitorName || '',
      birth: entry.birth || {},
    });

    dom.drawnStickText.textContent = `Quẻ ${hex.code} · ${hex.shortName}`;
    dom.drawnStickPill.hidden = false;
    dom.ritualStatus.textContent = `Xem lại Quẻ ${hex.code} · ${hex.name}`;
    switchTab('draw', false);
    renderReading(
      {
        hexagram: hex,
        movingLine,
        visitorName: entry.visitorName || '',
        birth: entry.birth || {},
        drawnAt: entry.drawnAt,
        overviewData,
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
    if (e.key === 'Escape') {
      if (!dom.hexPreviewModal.hidden) closeHexPreviewModal();
      if (!dom.confirmModal.hidden) closeConfirmModal();
    }
  });
}

function initDeepLink() {
  const params = new URLSearchParams(window.location.search);
  const queId = params.get('que');
  if (!queId) return;
  const hex = getHexagramById(queId);
  if (!hex) return;

  const movingLine = HAO_INSIGHTS[4];
  const overviewData = buildFullOverviewReading({
    hexagram: hex,
    movingLine,
    visitorName: '',
    birth: {},
  });
  dom.drawnStickText.textContent = `Quẻ ${hex.code} · ${hex.shortName}`;
  dom.drawnStickPill.hidden = false;
  dom.ritualStatus.textContent = `Quẻ ${hex.code} · ${hex.name}`;
  renderReading(
    {
      hexagram: hex,
      movingLine,
      visitorName: '',
      birth: {},
      drawnAt: new Date().toISOString(),
      overviewData,
    },
    { scrollToCard: true, updateUrl: false }
  );
}

function boot() {
  loadHistory();
  syncSoundButton();
  initEvents();
  initDeepLink();
}

boot();
