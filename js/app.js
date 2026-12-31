import { HEXAGRAMS, HAO_INSIGHTS, drawRandomHexagram, getHexagramById } from './hexagrams.js';
import { SURVEY_TOPICS, getTopicById, getSituationById, buildTailoredReading } from './interpreter.js';
import { audioEngine } from './audio.js';
import { renderFortuneCardBlob } from './card-export.js';

const STORAGE_HISTORY_KEY = 'us_tarot_tet_history_v2';
const MAX_HISTORY_ITEMS = 30;

const OTHER_ASPECTS_META = [
  { key: 'tinhDuyen', title: 'Tình duyên & gia đạo' },
  { key: 'suNghiep', title: 'Công việc & học tập' },
  { key: 'taiLoc', title: 'Tài chính & tiền bạc' },
  { key: 'sucKhoe', title: 'Sức khỏe & bình an' },
];

const state = {
  activeTab: 'draw',
  topicId: 'tinhDuyen',
  situationId: 'doc_than',
  visitorName: '',
  isDrawing: false,
  drawTimers: [],
  currentReading: null, // { hexagram, movingLine, topicId, situationId, visitorName, drawnAt, tailored }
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

  topicChips: document.getElementById('topic-chips'),
  situationLabel: document.getElementById('situation-group-label'),
  situationGrid: document.getElementById('situation-grid'),
  visitorNameInput: document.getElementById('visitor-name'),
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
  resVerdict: document.getElementById('res-verdict'),
  resHexLines: document.getElementById('res-hex-lines'),
  resUpperTrigram: document.getElementById('res-upper-trigram'),
  resLowerTrigram: document.getElementById('res-lower-trigram'),
  resWhy: document.getElementById('res-why'),
  resDoNow: document.getElementById('res-do-now'),
  resAvoid: document.getElementById('res-avoid'),
  resTimingLabel: document.getElementById('res-timing-label'),
  resTimingNote: document.getElementById('res-timing-note'),
  resPoem: document.getElementById('res-poem'),
  resAdvice: document.getElementById('res-advice'),
  resLuckySwatch: document.getElementById('res-lucky-swatch'),
  resLuckyColor: document.getElementById('res-lucky-color'),
  resLuckyDir: document.getElementById('res-lucky-dir'),
  resLuckyNum: document.getElementById('res-lucky-num'),
  moreAspectsDetails: document.getElementById('more-aspects-details'),
  resOtherAspects: document.getElementById('res-other-aspects'),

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
   2-STEP MINI SURVEY RENDERING
   ========================================================================== */

function renderTopicChips() {
  dom.topicChips.innerHTML = SURVEY_TOPICS.map((topic) => {
    const selected = topic.id === state.topicId;
    return `
      <button
        type="button"
        class="topic-chip${selected ? ' is-selected' : ''}"
        role="radio"
        aria-checked="${selected}"
        data-topic-id="${topic.id}"
      >${topic.label}</button>
    `;
  }).join('');
}

function renderSituationGrid() {
  const topic = getTopicById(state.topicId);
  dom.situationLabel.textContent = `2. ${topic.question}`;
  const validSit = getSituationById(topic.id, state.situationId);
  state.situationId = validSit.id;

  dom.situationGrid.innerHTML = topic.situations
    .map((sit) => {
      const selected = sit.id === state.situationId;
      return `
        <button
          type="button"
          class="situation-card${selected ? ' is-selected' : ''}"
          role="radio"
          aria-checked="${selected}"
          data-situation-id="${sit.id}"
        >
          <span class="sit-label">${sit.label}</span>
          <span class="sit-hint">${sit.hint}</span>
        </button>
      `;
    })
    .join('');
}

function refreshCurrentReadingIfOpen() {
  if (!state.currentReading || dom.resultContainer.hidden) return;
  const visitorName = dom.visitorNameInput.value.trim();
  const updated = {
    ...state.currentReading,
    topicId: state.topicId,
    situationId: state.situationId,
    visitorName,
  };
  updated.tailored = buildTailoredReading(updated);
  renderReading(updated, { scrollToCard: false, updateUrl: false });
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
    topicId: reading.topicId,
    situationId: reading.situationId,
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
   READING RESULT RENDERER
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
  const { hexagram, movingLine, visitorName, tailored } = reading;

  dom.resCode.textContent = `Quẻ ${hexagram.code} / 64 · ${hexagram.han} · Hành ${hexagram.element}`;
  dom.resRatingBadge.className = `status-tag tag-${hexagram.rating}`;
  dom.resRatingBadge.textContent = hexagram.ratingMeta.label;

  dom.resName.textContent = hexagram.name;
  dom.resContextLine.textContent = visitorName
    ? `${visitorName} · ${tailored.topic.label} · ${tailored.situation.label}`
    : `${tailored.topic.label} · ${tailored.situation.label}`;

  dom.resVerdict.textContent = tailored.verdict;

  // Render 6 lines (Hào 6 at top down to Hào 1 at bottom)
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
  dom.resWhy.textContent = tailored.whyThisHexagram;

  dom.resDoNow.textContent = tailored.doNow;
  dom.resAvoid.textContent = tailored.avoid;
  dom.resTimingLabel.textContent = tailored.timingLabel;
  dom.resTimingNote.textContent = tailored.timingNote;

  dom.resPoem.innerHTML = hexagram.tho.map((line) => `<span>${line}</span>`).join('');
  dom.resAdvice.textContent = `Lời dặn thêm: ${tailored.advice}`;

  dom.resLuckySwatch.style.backgroundColor = hexagram.lucky.colorHex;
  dom.resLuckyColor.textContent = hexagram.lucky.color;
  dom.resLuckyDir.textContent = hexagram.lucky.direction;
  dom.resLuckyNum.textContent = hexagram.lucky.numbers;

  // Populate collapsible other aspects (excluding the primary topic already covered in detail)
  const others = OTHER_ASPECTS_META.filter((item) => item.key !== tailored.topic.id);
  dom.moreAspectsDetails.open = false;
  dom.resOtherAspects.innerHTML = others
    .map(
      (item) => `
      <div class="other-aspect-item">
        <span class="other-aspect-title">${item.title}</span>
        <p class="other-aspect-text">${hexagram[item.key]}</p>
      </div>
    `
    )
    .join('');

  dom.resultContainer.hidden = false;
  dom.resultContainer.style.animation = 'none';
  void dom.resultContainer.offsetWidth;
  dom.resultContainer.style.animation = '';

  if (updateUrl && window.history && window.history.replaceState) {
    const url = new URL(window.location.href);
    url.searchParams.set('que', String(hexagram.id));
    url.searchParams.set('muc', tailored.topic.id);
    url.searchParams.set('tt', tailored.situation.id);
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
   DRAW RITUAL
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
  const tailored = buildTailoredReading({
    hexagram,
    movingLine,
    topicId: state.topicId,
    situationId: state.situationId,
    visitorName,
  });

  const reading = {
    hexagram,
    movingLine,
    topicId: state.topicId,
    situationId: state.situationId,
    visitorName,
    drawnAt,
    tailored,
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
   LIBRARY & HISTORY RENDERING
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
      const topic = getTopicById(entry.topicId);
      const sit = getSituationById(topic.id, entry.situationId);
      const who = entry.visitorName ? `${entry.visitorName} · ` : '';
      return `
        <button type="button" class="history-item" data-history-index="${idx}">
          <div class="history-left">
            ${createMiniHexHtml(hex.lines)}
            <div class="history-info">
              <span class="history-title">Quẻ ${hex.code} · ${hex.name}</span>
              <span class="history-meta">${who}${topic.label} · ${sit.label}</span>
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
    const { hexagram, movingLine, tailored, visitorName } = state.currentReading;
    const blob = await renderFortuneCardBlob({ hexagram, movingLine, tailored, visitorName });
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
  const { hexagram, tailored, visitorName } = state.currentReading;
  const shareUrl = `${window.location.origin}${window.location.pathname}?que=${hexagram.id}&muc=${tailored.topic.id}&tt=${tailored.situation.id}`;
  const who = visitorName ? `${visitorName} · ` : '';

  const text = [
    `US Tarot House · Gieo quẻ đầu năm`,
    `${who}${tailored.topic.label} (${tailored.situation.label})`,
    `Quẻ ${hexagram.code}/64: ${hexagram.name} (${hexagram.han}) · ${hexagram.ratingMeta.label}`,
    '',
    tailored.verdict,
    `Nên làm: ${tailored.doNow}`,
    `Nên tránh: ${tailored.avoid}`,
    '',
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
    showToast('Đã sao chép lời luận quẻ và đường dẫn');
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
   MODAL & EVENTS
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

  // Survey Step 1: Topic
  dom.topicChips.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-topic-id]');
    if (!btn) return;
    audioEngine.playTap();
    state.topicId = btn.dataset.topicId;
    const topic = getTopicById(state.topicId);
    state.situationId = topic.situations[0].id;
    renderTopicChips();
    renderSituationGrid();
    refreshCurrentReadingIfOpen();
  });

  // Survey Step 2: Situation
  dom.situationGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-situation-id]');
    if (!btn) return;
    audioEngine.playTap();
    state.situationId = btn.dataset.situationId;
    renderSituationGrid();
    refreshCurrentReadingIfOpen();
  });

  dom.tubeBtn.addEventListener('click', triggerDrawRitual);
  dom.drawCtaBtn.addEventListener('click', triggerDrawRitual);

  dom.visitorNameInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.isComposing && e.keyCode !== 229) {
      e.preventDefault();
      dom.visitorNameInput.blur();
      triggerDrawRitual();
    }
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

    state.topicId = getTopicById(entry.topicId).id;
    state.situationId = getSituationById(state.topicId, entry.situationId).id;
    renderTopicChips();
    renderSituationGrid();

    const movingLine = HAO_INSIGHTS[(entry.movingPos || 5) - 1] || HAO_INSIGHTS[4];
    const tailored = buildTailoredReading({
      hexagram: hex,
      movingLine,
      topicId: state.topicId,
      situationId: state.situationId,
      visitorName: entry.visitorName || '',
    });

    dom.drawnStickText.textContent = `Quẻ ${hex.code} · ${hex.shortName}`;
    dom.drawnStickPill.hidden = false;
    dom.ritualStatus.textContent = `Xem lại Quẻ ${hex.code} · ${hex.name}`;
    switchTab('draw', false);
    renderReading(
      {
        hexagram: hex,
        movingLine,
        topicId: state.topicId,
        situationId: state.situationId,
        visitorName: entry.visitorName || '',
        drawnAt: entry.drawnAt,
        tailored,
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

  const muc = params.get('muc');
  const tt = params.get('tt');
  if (muc) {
    state.topicId = getTopicById(muc).id;
    state.situationId = getSituationById(state.topicId, tt).id;
    renderTopicChips();
    renderSituationGrid();
  }

  const movingLine = HAO_INSIGHTS[4];
  const tailored = buildTailoredReading({
    hexagram: hex,
    movingLine,
    topicId: state.topicId,
    situationId: state.situationId,
    visitorName: '',
  });
  dom.drawnStickText.textContent = `Quẻ ${hex.code} · ${hex.shortName}`;
  dom.drawnStickPill.hidden = false;
  dom.ritualStatus.textContent = `Quẻ ${hex.code} · ${hex.name}`;
  renderReading(
    {
      hexagram: hex,
      movingLine,
      topicId: state.topicId,
      situationId: state.situationId,
      visitorName: '',
      drawnAt: new Date().toISOString(),
      tailored,
    },
    { scrollToCard: true, updateUrl: false }
  );
}

function boot() {
  renderTopicChips();
  renderSituationGrid();
  loadHistory();
  syncSoundButton();
  initEvents();
  initDeepLink();
}

boot();
