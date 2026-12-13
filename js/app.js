/**
 * EstudiaPue — Main Application Controller
 * Gamified Duolingo-style PWA for IA Unidad III (Prompting, LCEL, Chatbots & Agents)
 */

import { Storage, RANKS, ACHIEVEMENTS } from './storage.js';
import { SoundEngine } from './sound.js';
import { escapeHtml, highlightPython, formatPromptText } from './highlighter.js';
import {
  DEFAULT_COURSE_ID,
  IMPORTED_COURSE_ID,
  getAllCourses,
  getCourseById,
  getLabsForCourse,
  getAllLabs,
  getLabById,
  getAllQuestions,
  getQuestionsBySection,
  getAllFlashcards,
  getAllCheatsheet,
  getCourseStats,
  getFillSubtype,
  checkFillAnswer,
  validateCustomPack,
} from './data/index.js';

/* ==========================================================================
   1. UTILITIES & HELPERS
   ========================================================================== */

const SECTION_ICONS = ['⚡', '💬', '🧩', '🔥', '🛠️', '🚀', '🧠', '🎯'];
const CONFETTI_COLORS = ['#58cc02', '#1cb0f6', '#ce82ff', '#ff9600', '#ffc800', '#ff4b4b'];

function getQuestionText(q) {
  return q?.prompt || q?.question || '';
}

function getFillAccepted(q) {
  if (!q) return [];
  if (Array.isArray(q.acceptedAnswers) && q.acceptedAnswers.length) return q.acceptedAnswers;
  if (Array.isArray(q.accepted) && q.accepted.length) return q.accepted;
  if (typeof q.accepted === 'string' && q.accepted) return [q.accepted];
  if (q.answer !== undefined && q.answer !== null) return [String(q.answer)];
  return [];
}

function getQuestionTypeLabel(qOrType) {
  const isObj = qOrType && typeof qOrType === 'object';
  const type = isObj ? qOrType.type : qOrType;
  if (type === 'fill') {
    const subtype = isObj ? getFillSubtype(qOrType) : 'theory';
    return subtype === 'theory' ? '✍️ Completar Teoría' : '💻 Completar Código';
  }
  const map = {
    mcq: 'Opción múltiple',
    code: 'Análisis de código',
    tf: 'Verdadero / Falso',
    order: 'Ordenar pasos',
    match: 'Emparejar',
  };
  return map[type] || 'Pregunta';
}

function getQuestionTypeChipClass(q) {
  if (!q || q.type !== 'fill') return '';
  return getFillSubtype(q) === 'theory' ? 'chip-fill-theory' : 'chip-fill-code';
}

function getCurrentCourse() {
  const courses = getAllCourses();
  const savedId = Storage.getActiveCourseId();
  return courses.find((c) => c.id === savedId) || courses[0] || null;
}

function getActiveCourseId() {
  return getCurrentCourse()?.id || DEFAULT_COURSE_ID;
}

function getActiveCourseMistakeIds() {
  const courseId = getActiveCourseId();
  const validIds = new Set(getAllQuestions('all', courseId).map((q) => q.id));
  return Storage.getMistakeIds().filter((id) => validIds.has(id));
}

function getResolvedExamFormat(courseId = getActiveCourseId()) {
  if (AppState.exam.format) return AppState.exam.format;
  const theoryCount = getExamQuestionPool('all', 'written-theory', courseId).length;
  return theoryCount > 0 ? 'written-theory' : 'mixed';
}

function getDifficultyLabel(diff) {
  if (diff === 'easy') return 'Fácil';
  if (diff === 'hard') return 'Difícil';
  return 'Media';
}

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function darkenHex(hex, amount = 32) {
  if (typeof hex !== 'string' || !/^#[0-9a-fA-F]{6}$/.test(hex)) return '#46a302';
  const num = parseInt(hex.slice(1), 16);
  const r = Math.max(0, ((num >> 16) & 255) - amount);
  const g = Math.max(0, ((num >> 8) & 255) - amount);
  const b = Math.max(0, (num & 255) - amount);
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
}

function formatDuration(totalSec) {
  const s = Math.max(0, Math.round(Number(totalSec) || 0));
  const mins = Math.floor(s / 60);
  const secs = s % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function formatDateShort(iso) {
  if (!iso) return '';
  try {
    const d = new Date(iso);
    return d.toLocaleDateString('es-PE', {
      day: '2-digit',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return '';
  }
}

function getCorrectAnswerSummary(q) {
  if (!q) return '';
  if (q.type === 'mcq' || q.type === 'code') {
    const idx = Number(q.answer);
    return Array.isArray(q.options) && q.options[idx] !== undefined ? q.options[idx] : '';
  }
  if (q.type === 'tf') {
    return Boolean(q.answer) ? 'Verdadero' : 'Falso';
  }
  if (q.type === 'fill') {
    const acc = getFillAccepted(q);
    return acc[0] || '';
  }
  if (q.type === 'order') {
    return Array.isArray(q.items)
      ? q.items.map((item, i) => `${i + 1}. ${item}`).join(' → ')
      : '';
  }
  if (q.type === 'match') {
    return Array.isArray(q.pairs)
      ? q.pairs.map((p) => `${p.left} ↔ ${p.right}`).join(' · ')
      : '';
  }
  return '';
}

function renderCodeBlock(code, { copyable = false, label = 'Python · LangChain' } = {}) {
  if (!code) return '';
  const encoded = copyable ? escapeHtml(encodeURIComponent(code)) : '';
  return `
    <div class="code-block-wrap">
      <div class="code-block-header">
        <span>${escapeHtml(label)}</span>
        ${
          copyable
            ? `<button type="button" class="code-copy-btn" data-copy-code="${encoded}">📋 Copiar código</button>`
            : ''
        }
      </div>
      <pre class="code-block"><code>${highlightPython(code)}</code></pre>
    </div>
  `;
}

/**
 * Reactive 3D Fox Mascot: EstudiaPue Fox (happy | excited | thinking | oops)
 * Pass `{ face: true }` for the cropped head close-up used next to the ESTUDIAPUE wordmark.
 */
export function renderPueBot(mood = 'happy', size = 64, { face = false } = {}) {
  const safeMood = ['happy', 'excited', 'thinking', 'oops'].includes(mood) ? mood : 'happy';
  if (face) {
    return `<img src="icons/mascot-fox-face.png" alt="Zorro EstudiaPue" class="fox-mascot fox-face-logo" width="${size}" height="${size}" loading="eager" decoding="async" />`;
  }
  let badges = '';
  if (safeMood === 'excited') {
    badges = `
      <span class="fox-fx fox-fx-sparkle-1" aria-hidden="true">✨</span>
      <span class="fox-fx fox-fx-sparkle-2" aria-hidden="true">⭐</span>
    `;
  } else if (safeMood === 'thinking') {
    badges = `<span class="fox-fx fox-fx-thought" aria-hidden="true">💭</span>`;
  } else if (safeMood === 'oops') {
    badges = `<span class="fox-fx fox-fx-sweat" aria-hidden="true">💧</span>`;
  }
  return `
    <span class="fox-stage fox-stage-${safeMood}" style="--fox-size:${size}px">
      <img src="icons/mascot-fox.png" alt="Zorro EstudiaPue" class="fox-mascot fox-mood-${safeMood}" width="${size}" height="${size}" loading="eager" decoding="async" />
      ${badges}
    </span>
  `;
}

function showToast(message, type = 'success', icon = '✨') {
  const stack = document.getElementById('toastStack');
  if (!stack) return;
  const el = document.createElement('div');
  el.className = `toast-item toast-${type}`;
  el.innerHTML = `<span>${icon}</span><span>${escapeHtml(message)}</span>`;
  stack.appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(-6px)';
    el.style.transition = 'opacity 0.25s ease, transform 0.25s ease';
    setTimeout(() => el.remove(), 260);
  }, 3400);
}

function announceAchievements(unlocked = []) {
  if (!Array.isArray(unlocked) || unlocked.length === 0) return;
  SoundEngine.playAchievement();
  for (const ach of unlocked) {
    showToast(`¡Logro desbloqueado! ${ach.title}`, 'gold', ach.icon || '🏆');
  }
}

/* ==========================================================================
   2. MODAL HELPER
   ========================================================================== */

function openModal({ title, bodyHtml, actions = [] }) {
  const root = document.getElementById('modalRoot');
  if (!root) return;

  const actionsHtml = actions
    .map(
      (a, idx) =>
        `<button type="button" class="btn ${a.cls || 'btn-surface'}" data-modal-action="${idx}">${escapeHtml(a.label)}</button>`
    )
    .join('');

  root.innerHTML = `
    <div class="modal-card">
      <div class="modal-header">
        <h3 class="modal-title">${escapeHtml(title)}</h3>
        <button type="button" class="lesson-close-btn" data-modal-close aria-label="Cerrar">✕</button>
      </div>
      <div class="modal-body">${bodyHtml}</div>
      <div class="modal-actions">${actionsHtml}</div>
    </div>
  `;

  root.classList.remove('hidden');
  root.setAttribute('aria-hidden', 'false');

  root.onclick = (e) => {
    if (e.target === root || e.target.closest('[data-modal-close]')) {
      closeModal();
      return;
    }
    const actBtn = e.target.closest('[data-modal-action]');
    if (actBtn) {
      const idx = Number(actBtn.dataset.modalAction);
      const act = actions[idx];
      if (act && typeof act.onClick === 'function') {
        act.onClick();
      }
      if (!act?.keepOpen) closeModal();
    }
  };
}

function closeModal() {
  const root = document.getElementById('modalRoot');
  if (!root) return;
  root.classList.add('hidden');
  root.setAttribute('aria-hidden', 'true');
  root.innerHTML = '';
  root.onclick = null;
}

/* ==========================================================================
   3. APPLICATION STATE
   ========================================================================== */

const AppState = {
  currentView: 'path',
  pathScope: null, // null -> auto-select first/recommended unit; 'all' -> all units; or specific lab.id
  pathDropdownOpen: false,
  quickStudyOpen: false,

  lesson: null,
  results: null,

  rapid: {
    lab: 'all',
    difficulty: 'all',
    type: 'all',
    search: '',
    hideChips: null, // null = follow Storage.getSettings().strictWritten
    chipsRevealed: new Set(),
    fillDrafts: {}, // qId -> draft string
    answers: {}, // qId -> { status: 'correct'|'wrong'|'skipped', ... }
    orderState: {}, // qId -> { bank: [], placed: [] }
    matchState: {}, // qId -> { leftOrder, rightOrder, selectedLeft, matched: Set, wrongPair, errors }
    hintsOpen: new Set(),
    startedAt: Date.now(),
  },

  exam: {
    phase: 'config', // 'config' | 'active' | 'report'
    customizeOpen: false,
    format: null, // null -> auto ('written-theory' if available else 'mixed'); or 'written-theory' | 'written-code' | 'mixed'
    scope: 'all',
    length: 15,
    minutes: 15,
    questions: [],
    currentIndex: 0,
    answers: {}, // qId -> user answer payload
    flagged: new Set(),
    orderBank: {}, // qId -> shuffled indices
    matchMeta: {}, // qId -> { rightOrder: [...] }
    remainingSec: 900,
    startedAt: 0,
    timerId: null,
    report: null,
    reviewFilter: 'all', // 'all' | 'wrong'
  },

  flashcards: {
    lab: 'all',
    filterStatus: 'all', // 'all' | 'review' | 'known'
    cards: [],
    index: 0,
    flipped: false,
  },

  cheatsheet: {
    lab: 'all',
    search: '',
  },

  swWaiting: null,
};

/* ==========================================================================
   4. GLOBAL CHROME, THEME, SOUND, HEARTS & SIDEBAR
   ========================================================================== */

function applySettingsToDom() {
  const settings = Storage.getSettings();
  document.documentElement.setAttribute('data-theme', settings.theme);
  SoundEngine.setEnabled(settings.sound);

  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.setAttribute('content', settings.theme === 'dark' ? '#0f172a' : '#ff5a36');
  }

  const isDark = settings.theme === 'dark';
  const themeIcon = isDark ? '☀️' : '🌙';
  const soundIcon = settings.sound ? '🔊' : '🔇';

  const setTxt = (id, txt) => {
    const el = document.getElementById(id);
    if (el) el.textContent = txt;
  };

  setTxt('btnThemeMobile', themeIcon);
  setTxt('btnSoundMobile', soundIcon);
  setTxt('mobHearts', settings.heartsMode ? '5' : '∞');

  const btnHeartsMobile = document.getElementById('btnHeartsMobile');
  if (btnHeartsMobile) btnHeartsMobile.classList.toggle('active-mode', settings.heartsMode);

  // Sync Settings modal if currently open
  renderSettingsModalContent();
}

function renderSettingsModalContent() {
  const body = document.getElementById('settingsModalBody');
  if (!body) return;
  const s = Storage.getSettings();
  const isDark = s.theme === 'dark';

  body.innerHTML = `
    <div class="settings-list">
      <div class="settings-row">
        <div class="settings-row-info">
          <div class="settings-row-title">${isDark ? '☀️' : '🌙'} Tema visual</div>
          <div class="settings-row-sub">Alterna entre el fondo papel claro y el modo oscuro.</div>
        </div>
        <button type="button" class="settings-pill-btn ${isDark ? 'is-on' : ''}" data-toggle-theme>
          ${isDark ? 'Oscuro' : 'Claro'}
        </button>
      </div>

      <div class="settings-row">
        <div class="settings-row-info">
          <div class="settings-row-title">${s.sound ? '🔊' : '🔇'} Efectos de sonido</div>
          <div class="settings-row-sub">Sonidos suaves al acertar, fallar o completar lecciones.</div>
        </div>
        <button type="button" class="settings-pill-btn ${s.sound ? 'is-on' : ''}" data-toggle-sound>
          ${s.sound ? 'ON' : 'OFF'}
        </button>
      </div>

      <div class="settings-row">
        <div class="settings-row-info">
          <div class="settings-row-title">❤️ Modo Desafío (Vidas)</div>
          <div class="settings-row-sub">Practica con 5 vidas por lección o con vidas infinitas.</div>
        </div>
        <button type="button" class="settings-pill-btn ${s.heartsMode ? 'is-on' : ''}" data-toggle-hearts>
          ${s.heartsMode ? '5 vidas' : '∞ Infinitas'}
        </button>
      </div>

      <div class="settings-row">
        <div class="settings-row-info">
          <div class="settings-row-title">✍️ Modo Escrito (sin fichas)</div>
          <div class="settings-row-sub">Oculta el banco de palabras en preguntas de completar.</div>
        </div>
        <button type="button" class="settings-pill-btn ${s.strictWritten ? 'is-on' : ''}" data-toggle-strict>
          ${s.strictWritten ? 'ON' : 'OFF'}
        </button>
      </div>
    </div>

    <div class="settings-data-row">
      <button type="button" class="btn btn-surface btn-sm" data-export-progress>⬇️ Exportar progreso JSON</button>
      <button type="button" class="btn btn-surface btn-sm" data-import-progress>⬆️ Importar progreso JSON</button>
    </div>
  `;
}

function openSettingsModal() {
  openModal({
    title: '⚙️ Ajustes',
    bodyHtml: '<div id="settingsModalBody"></div>',
    actions: [{ label: 'Listo', cls: 'btn-coral' }],
  });
  renderSettingsModalContent();
}

function syncCourseChrome() {
  const course = getCurrentCourse();
  if (!course) return;

  const shortLabel = course.shortLabel || course.subtitle || course.title;

  const deskIcon = document.getElementById('desktopCourseIcon');
  const deskName = document.getElementById('desktopCourseName');
  if (deskIcon) deskIcon.textContent = course.icon || '📚';
  if (deskName) deskName.textContent = course.title || shortLabel;

  const mobIcon = document.getElementById('mobileCourseIcon');
  const mobName = document.getElementById('mobileCourseName');
  if (mobIcon) mobIcon.textContent = course.icon || '📚';
  const mobLabel =
    course.mobileLabel ||
    shortLabel
      .replace(/\bUnidad\s+III\b/i, 'U3')
      .replace(/\bUnidad\s+II\b/i, 'U2')
      .replace(/\bUnidad\s+I\b/i, 'U1')
      .replace(/\bUnidad\s+(\d+)\b/i, 'U$1');
  if (mobName) mobName.textContent = mobLabel.length > 10 ? `${mobLabel.slice(0, 9)}…` : mobLabel;

  document.title = `EstudiaPue — ${course.title}`;
}

function buildCourseMenuHtml() {
  const courses = getAllCourses();
  const activeId = Storage.getActiveCourseId();
  const items = courses
    .map((c) => {
      const stats = getCourseStats(c.id);
      const prog = Storage.getCourseProgress(c);
      const isCur = c.id === activeId;
      return `
        <button
          type="button"
          class="course-menu-item ${isCur ? 'is-active' : ''}"
          role="option"
          aria-selected="${isCur ? 'true' : 'false'}"
          data-quick-switch-course="${escapeHtml(c.id)}"
        >
          <span class="course-menu-icon" aria-hidden="true">${escapeHtml(c.icon || '📚')}</span>
          <span class="course-menu-body">
            <span class="course-menu-title">${escapeHtml(c.title)}</span>
            <span class="course-menu-meta">${stats.totalQuestions} preg. · ${prog.percent}% dominado</span>
          </span>
          ${isCur ? '<span class="course-menu-check" aria-hidden="true">✓</span>' : ''}
        </button>
      `;
    })
    .join('');

  return `
    <div class="course-menu-header">CAMBIAR CURSO</div>
    <div class="course-menu-list">${items}</div>
    <div class="course-menu-divider"></div>
    <button type="button" class="course-menu-item course-menu-manage" data-nav="courses">
      <span class="course-menu-icon" aria-hidden="true">📚</span>
      <span class="course-menu-body">
        <span class="course-menu-title">Ver todos / Importar JSON</span>
      </span>
    </button>
  `;
}

function closeCourseMenus() {
  for (const which of ['desktop', 'mobile']) {
    const menu = document.getElementById(which === 'desktop' ? 'desktopCourseMenu' : 'mobileCourseMenu');
    const pill = document.getElementById(which === 'desktop' ? 'desktopCoursePill' : 'mobileCoursePill');
    if (menu) menu.classList.add('hidden');
    if (pill) {
      pill.classList.remove('is-open');
      pill.setAttribute('aria-expanded', 'false');
    }
  }
}

function toggleCourseMenu(which) {
  const menuId = which === 'desktop' ? 'desktopCourseMenu' : 'mobileCourseMenu';
  const pillId = which === 'desktop' ? 'desktopCoursePill' : 'mobileCoursePill';
  const menu = document.getElementById(menuId);
  const pill = document.getElementById(pillId);
  if (!menu || !pill) return;

  const wasOpen = !menu.classList.contains('hidden');
  closeCourseMenus();
  if (!wasOpen) {
    menu.innerHTML = buildCourseMenuHtml();
    menu.classList.remove('hidden');
    pill.classList.add('is-open');
    pill.setAttribute('aria-expanded', 'true');
  }
}

function selectCourse(courseId, { goToPath = true, silent = false } = {}) {
  const target = getCourseById(courseId) || getAllCourses()[0];
  if (!target) return;

  Storage.setActiveCourseId(target.id);
  AppState.pathScope = null;
  AppState.pathDropdownOpen = false;
  AppState.quickStudyOpen = false;
  AppState.rapid.lab = 'all';
  AppState.exam.scope = 'all';
  AppState.exam.format = null;
  AppState.exam.customizeOpen = false;
  if (AppState.exam.phase === 'active') {
    stopExamTimer();
    AppState.exam.phase = 'config';
  } else if (AppState.exam.phase === 'report') {
    AppState.exam.phase = 'config';
    AppState.exam.report = null;
  }
  AppState.flashcards.lab = 'all';
  AppState.flashcards.cards = [];
  AppState.flashcards.index = 0;
  AppState.flashcards.flipped = false;
  AppState.cheatsheet.lab = 'all';

  syncCourseChrome();
  syncGlobalStats();

  if (!silent) {
    showToast(`Curso activo: ${target.title}`, 'success', target.icon || '📚');
  }
  if (goToPath) {
    navigateTo('path');
  }
}

function syncGlobalStats() {
  const state = Storage.getState();
  const mistakesCount = getActiveCourseMistakeIds().length;

  syncCourseChrome();

  const mobStreak = document.getElementById('mobStreak');
  const mobXp = document.getElementById('mobXp');
  if (mobStreak) mobStreak.textContent = String(state.streak || 0);
  if (mobXp) mobXp.textContent = String(state.xp || 0);

  for (const id of ['navMistakesBadge', 'mobMistakesBadge']) {
    const badge = document.getElementById(id);
    if (!badge) continue;
    badge.textContent = String(mistakesCount);
    badge.classList.toggle('hidden', mistakesCount === 0);
  }

  renderSidebarStats();
}

function renderSidebarStats() {
  const container = document.getElementById('gamifyRailContent');
  if (!container) return;

  const state = Storage.getState();
  const settings = state.settings;
  const rankProg = Storage.getNextRankProgress();
  const course = getCurrentCourse();
  const courseId = course?.id || DEFAULT_COURSE_ID;
  const mistakesCount = getActiveCourseMistakeIds().length;
  const courseStats = getCourseStats(courseId);

  const dailyGoal = settings.dailyGoal || 100;
  const dailyXp = state.dailyXp || 0;
  const dailyPct = Math.min(100, Math.round((dailyXp / dailyGoal) * 100));

  const hasTheoryFill = courseStats.theoryFillCount > 0;
  const primaryKicker = hasTheoryFill ? '✍️ EXAMEN ESCRITO' : '🎯 PRÁCTICA RÁPIDA';
  const primaryTitle = hasTheoryFill
    ? '¡Practica sin fichas!'
    : mistakesCount > 0
      ? '¡Refuerza tus errores!'
      : '¡Entrena al instante!';
  const primarySub = hasTheoryFill
    ? `${courseStats.theoryFillCount} preguntas de teoría pura para completar.`
    : mistakesCount > 0
      ? `${mistakesCount} ${mistakesCount === 1 ? 'pregunta pendiente' : 'preguntas pendientes'} en tu cola de errores.`
      : 'Sesión rápida de 20 preguntas aleatorias del curso.';
  const primaryAction = hasTheoryFill
    ? 'written-drill'
    : mistakesCount > 0
      ? 'practice-mistakes'
      : 'random-20';

  container.innerHTML = `
    <div class="rail-top-strip">
      <div class="rail-inline-stats">
        <span class="rail-inline-stat ${state.streak > 0 ? 'is-streak' : ''}" title="Racha diaria">
          🔥 <strong>${state.streak || 0}</strong>
        </span>
        <span class="rail-inline-stat is-xp" title="XP Total">
          ⚡ <strong>${state.xp || 0}</strong>
        </span>
        <button
          type="button"
          class="rail-inline-stat rail-inline-heart ${settings.heartsMode ? 'is-challenge' : ''}"
          data-toggle-hearts
          title="${settings.heartsMode ? 'Modo Desafío: 5 vidas (clic para infinitas)' : 'Práctica infinita (clic para 5 vidas)'}"
        >
          ❤️ <strong>${settings.heartsMode ? '5' : '∞'}</strong>
        </button>
      </div>
    </div>

    <div class="rail-card rail-action-card">
      <div class="rail-action-kicker">${primaryKicker}</div>
      <div class="rail-action-title">${primaryTitle}</div>
      <p class="rail-action-sub">${primarySub}</p>
      <button type="button" class="btn btn-coral btn-block" data-quick-action="${primaryAction}">
        PRACTICAR AHORA
      </button>
    </div>

    <div class="rail-card rail-rank-card">
      <div class="rail-rank-head">
        <span class="rail-rank-badge">${rankProg.currentRank.icon}</span>
        <div class="rail-rank-info">
          <div class="rank-title">${escapeHtml(rankProg.currentRank.title)}</div>
          <div class="rank-sub">
            ${
              rankProg.isMax
                ? 'Nivel máximo alcanzado'
                : `${rankProg.xpToNext} XP para ${escapeHtml(rankProg.nextRank.title)}`
            }
          </div>
        </div>
      </div>
      <div class="progress-track progress-slim">
        <div class="progress-fill" style="width:${rankProg.percent}%;background:${rankProg.currentRank.color}"></div>
      </div>

      <div class="rail-daily-row">
        <span class="rail-daily-label">Meta diaria</span>
        <span class="rail-daily-nums">${dailyXp} / ${dailyGoal} XP</span>
      </div>
      <div class="progress-track progress-slim">
        <div class="progress-fill" style="width:${dailyPct}%;background:var(--green)"></div>
      </div>
    </div>

    <div class="rail-card rail-tools-card">
      <div class="rail-tools-title">Herramientas de Estudio</div>
      <div class="rail-tools-list">
        <button type="button" class="rail-tool-row" data-nav="flashcards">
          <span class="rail-tool-left"><span aria-hidden="true">🃏</span> Flashcards 3D</span>
          <span class="rail-tool-pill">${courseStats.flashcardCount}</span>
        </button>
        <button type="button" class="rail-tool-row" data-nav="cheatsheet">
          <span class="rail-tool-left"><span aria-hidden="true">📖</span> Guía Rápida &amp; Trampas</span>
          <span class="rail-tool-pill">${courseStats.cheatsheetCount}</span>
        </button>
        <button type="button" class="rail-tool-row" data-nav="mistakes">
          <span class="rail-tool-left"><span aria-hidden="true">🩹</span> Cola de Errores</span>
          <span class="rail-tool-pill ${mistakesCount > 0 ? 'is-danger' : ''}">${mistakesCount}</span>
        </button>
      </div>
    </div>
  `;
}

function toggleTheme() {
  const cur = Storage.getSettings().theme;
  Storage.updateSettings({ theme: cur === 'dark' ? 'light' : 'dark' });
  applySettingsToDom();
  SoundEngine.playTap();
}

function toggleSound() {
  const next = !Storage.getSettings().sound;
  Storage.updateSettings({ sound: next });
  applySettingsToDom();
  if (next) SoundEngine.playTap();
}

function toggleHeartsMode() {
  const next = !Storage.getSettings().heartsMode;
  Storage.updateSettings({ heartsMode: next });
  applySettingsToDom();
  syncGlobalStats();
  SoundEngine.playTap();
  showToast(
    next ? 'Modo Desafío activado: 5 vidas por lección' : 'Modo Práctica activado: vidas infinitas',
    'success',
    '❤️'
  );
}

function toggleStrictWrittenMode() {
  const next = !Storage.getSettings().strictWritten;
  Storage.updateSettings({ strictWritten: next });
  AppState.rapid.hideChips = null;
  AppState.rapid.chipsRevealed.clear();
  applySettingsToDom();
  syncGlobalStats();
  SoundEngine.playTap();
  showToast(
    next
      ? 'Modo Escrito Estricto ON: fichas ocultas en preguntas de completar'
      : 'Modo Escrito Estricto OFF: banco de palabras visible',
    'success',
    '✍️'
  );
  if (AppState.currentView === 'lesson' && AppState.lesson) {
    renderLessonView();
  } else if (AppState.currentView === 'rapid') {
    renderRapidView();
  } else if (AppState.currentView === 'exam') {
    renderExamView();
  }
}

/* ==========================================================================
   5. NAVIGATION ROUTER
   ========================================================================== */

const VALID_VIEWS = new Set([
  'courses',
  'path',
  'lesson',
  'results',
  'rapid',
  'exam',
  'mistakes',
  'flashcards',
  'cheatsheet',
  'profile',
]);

function navigateTo(viewName, { skipSound = false } = {}) {
  if (!VALID_VIEWS.has(viewName)) viewName = 'path';

  if (AppState.currentView === 'exam' && viewName !== 'exam' && AppState.exam.phase === 'active') {
    stopExamTimer();
  }

  AppState.currentView = viewName;

  document.querySelectorAll('.view').forEach((v) => {
    v.classList.toggle('active', v.id === `view-${viewName}`);
  });

  const shell = document.getElementById('appShell');
  if (shell) {
    shell.classList.toggle('in-lesson', viewName === 'lesson' || viewName === 'results');
    shell.classList.toggle('in-courses', viewName === 'courses');
  }

  document.querySelectorAll('[data-nav]').forEach((btn) => {
    const isNav = btn.classList.contains('nav-item') || btn.classList.contains('tab-item');
    if (isNav) {
      btn.classList.toggle('active', btn.dataset.nav === viewName);
    }
  });

  if (!skipSound) SoundEngine.playTap();

  switch (viewName) {
    case 'courses':
      renderCoursesView();
      break;
    case 'path':
      renderPathView();
      break;
    case 'lesson':
      renderLessonView();
      break;
    case 'results':
      renderResultsView();
      break;
    case 'rapid':
      renderRapidView();
      break;
    case 'exam':
      renderExamView();
      break;
    case 'mistakes':
      renderMistakesView();
      break;
    case 'flashcards':
      renderFlashcardsView();
      break;
    case 'cheatsheet':
      renderCheatsheetView();
      break;
    case 'profile':
      renderProfileView();
      break;
  }

  syncGlobalStats();
  window.scrollTo({ top: 0, behavior: 'instant' });
}

/* ==========================================================================
   6A. VIEW 0 — MIS CURSOS (MULTI-COURSE REGISTRY)
   ========================================================================== */

function renderCoursesView() {
  const container = document.getElementById('view-courses');
  if (!container) return;

  const courses = getAllCourses();
  const activeCourseId = getActiveCourseId();

  const courseCardsHtml = courses
    .map((course) => {
      const isActive = course.id === activeCourseId;
      const stats = getCourseStats(course.id);
      const prog = Storage.getCourseProgress(course);
      const cColor = course.color || '#ff5a36';
      const canRemove = Boolean(course.isCustom && !course.isVirtualImported);

      const metaParts = [
        `${stats.totalQuestions} preg.`,
        stats.theoryFillCount > 0
          ? `${stats.theoryFillCount} escritas`
          : `${stats.labCount} ${course.unitLabel || (stats.labCount === 1 ? 'unidad' : 'unidades')}`,
      ];
      if (stats.flashcardCount > 0) metaParts.push(`${stats.flashcardCount} cartas`);

      return `
        <article class="course-card ${isActive ? 'is-active' : ''}" style="--course-color:${cColor};">
          <div class="course-card-head">
            <span class="course-icon-bubble" aria-hidden="true">${escapeHtml(course.icon || '📚')}</span>
            <div class="course-badges">
              ${isActive ? `<span class="course-active-badge">Activo</span>` : ''}
              ${course.tag ? `<span class="course-tag-badge">${escapeHtml(course.tag)}</span>` : ''}
            </div>
          </div>

          <div class="course-card-copy">
            <h2 class="course-card-title">${escapeHtml(course.title)}</h2>
            ${course.subtitle ? `<p class="course-card-sub">${escapeHtml(course.subtitle)}</p>` : ''}
          </div>

          <div class="course-meta-line">${escapeHtml(metaParts.join(' · '))}</div>

          <div class="course-progress-block">
            <div class="course-progress-meta">
              <span>Progreso</span>
              <span>${prog.percent}%</span>
            </div>
            <div class="progress-track progress-slim">
              <div class="progress-fill" style="width:${prog.percent}%;background:${cColor};"></div>
            </div>
          </div>

          <div class="course-card-footer">
            <button
              type="button"
              class="btn ${isActive ? 'btn-coral' : 'btn-surface'} btn-block"
              data-select-course="${escapeHtml(course.id)}"
            >
              Entrar →
            </button>
            ${
              canRemove
                ? `<button type="button" class="btn btn-surface btn-sm" style="color:var(--red-text);" data-remove-course="${escapeHtml(course.id)}" title="Eliminar curso importado" aria-label="Eliminar curso ${escapeHtml(course.title)}">🗑️</button>`
                : ''
            }
          </div>
        </article>
      `;
    })
    .join('');

  const addCourseCardHtml = `
    <article class="course-add-card">
      <div class="course-add-icon" aria-hidden="true">+</div>
      <h2 class="course-card-title">Importar curso JSON</h2>
      <p class="course-card-sub">Agrega cualquier materia nueva al instante desde un archivo JSON o descarga la plantilla base.</p>
      <div class="course-add-actions">
        <button type="button" class="btn btn-coral btn-sm btn-block" data-import-course-json>
          📤 Importar JSON
        </button>
        <button type="button" class="btn btn-surface btn-sm btn-block" data-download-course-template>
          📥 Descargar plantilla
        </button>
      </div>
    </article>
  `;

  const state = Storage.getState();

  container.innerHTML = `
    <header class="courses-hub-topbar">
      <div class="courses-hub-topbar-inner">
        <div class="courses-hub-brand">
          <span class="brand-wordmark brand-wordmark-sm">ESTUDIAPUE</span>
          ${renderPueBot('happy', 40, { face: true })}
        </div>
        <div class="courses-hub-actions">
          <span class="hub-stat-pill" title="Racha diaria">🔥 ${state.streak || 0}</span>
          <span class="hub-stat-pill" title="XP Total">⚡ ${state.xp || 0}</span>
          <button type="button" class="hub-settings-btn" data-open-settings aria-label="Abrir ajustes">
            <span aria-hidden="true">⚙️</span>
            <span>Ajustes</span>
          </button>
        </div>
      </div>
    </header>

    <div class="courses-hub-body">
      <div class="courses-hub-hero">
        <div class="courses-hub-mascot">${renderPueBot('happy', 104)}</div>
        <h1 class="courses-hub-hero-title">¡Hola! ¿Qué curso estudiamos hoy?</h1>
        <p class="courses-hub-hero-sub">Elige tu materia para continuar tu ruta de aprendizaje, practicar exámenes escritos o repasar con simulacros.</p>
      </div>

      <div class="courses-grid">
        ${courseCardsHtml}
        ${addCourseCardHtml}
      </div>
    </div>
  `;
}

/* ==========================================================================
   6. VIEW 1 — RUTA DE APRENDIZAJE (MINIMALIST SKILL PATH)
   ========================================================================== */

function findNextRecommendedSection() {
  const courseId = getActiveCourseId();
  const labs = getLabsForCourse(courseId);
  for (const lab of labs) {
    const sections = Array.isArray(lab.sections) ? lab.sections : [];
    for (const sec of sections) {
      const qs = getQuestionsBySection(lab.id, sec.id, courseId);
      if (qs.length === 0) continue;
      const mastery = Storage.getSectionMastery(qs);
      if (mastery.percent < 100) {
        return { lab, section: sec, questions: qs, mastery };
      }
    }
  }
  const firstLab = labs[0];
  const firstSec = firstLab?.sections?.[0];
  return firstLab && firstSec
    ? {
        lab: firstLab,
        section: firstSec,
        questions: getQuestionsBySection(firstLab.id, firstSec.id, courseId),
        mastery: Storage.getSectionMastery(getQuestionsBySection(firstLab.id, firstSec.id, courseId)),
      }
    : null;
}

function renderPawTrail(direction = 1) {
  const tilt = direction >= 0 ? 12 : -12;
  return `
    <div class="path-paw-trail" aria-hidden="true">
      <svg class="paw-dot" style="transform:rotate(${tilt}deg)" width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
        <circle cx="7" cy="9" r="2.3"/><circle cx="12" cy="6.5" r="2.3"/><circle cx="17" cy="9" r="2.3"/>
        <path d="M12 12c-3 0-5 2.2-5 4.4 0 1.5 1.3 2.6 2.8 2.6 1 0 1.6-.4 2.2-.4s1.2.4 2.2.4c1.5 0 2.8-1.1 2.8-2.6 0-2.2-2-4.4-5-4.4z"/>
      </svg>
      <svg class="paw-dot paw-dot-mid" style="transform:rotate(${tilt}deg)" width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
        <circle cx="7" cy="9" r="2.3"/><circle cx="12" cy="6.5" r="2.3"/><circle cx="17" cy="9" r="2.3"/>
        <path d="M12 12c-3 0-5 2.2-5 4.4 0 1.5 1.3 2.6 2.8 2.6 1 0 1.6-.4 2.2-.4s1.2.4 2.2.4c1.5 0 2.8-1.1 2.8-2.6 0-2.2-2-4.4-5-4.4z"/>
      </svg>
      <svg class="paw-dot" style="transform:rotate(${tilt}deg)" width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
        <circle cx="7" cy="9" r="2.3"/><circle cx="12" cy="6.5" r="2.3"/><circle cx="17" cy="9" r="2.3"/>
        <path d="M12 12c-3 0-5 2.2-5 4.4 0 1.5 1.3 2.6 2.8 2.6 1 0 1.6-.4 2.2-.4s1.2.4 2.2.4c1.5 0 2.8-1.1 2.8-2.6 0-2.2-2-4.4-5-4.4z"/>
      </svg>
    </div>
  `;
}

function renderPathView() {
  const container = document.getElementById('view-path');
  if (!container) return;

  const course = getCurrentCourse();
  const courseId = course?.id || DEFAULT_COURSE_ID;
  const labs = getLabsForCourse(courseId);
  const nextRec = findNextRecommendedSection();

  // Default to the recommended/first unit for a calm, focused Ingresa.pe experience
  if (
    !AppState.pathScope ||
    (AppState.pathScope !== 'all' && !labs.some((l) => l.id === AppState.pathScope))
  ) {
    AppState.pathScope = nextRec?.lab?.id || labs[0]?.id || 'all';
  }

  const visibleLabs =
    AppState.pathScope === 'all'
      ? labs
      : labs.filter((l) => l.id === AppState.pathScope);

  const totalQuestions = getAllQuestions('all', courseId).length;
  const unitNoun = (course?.unitLabel || 'Lab').replace(/s$/i, '').toUpperCase();

  const buildSwitcherMenu = (currentLabId) => {
    const items = labs
      .map((l, idx) => {
        const p = Storage.getLabProgress(l);
        const isCur = AppState.pathScope === l.id;
        return `
          <button type="button" class="unit-menu-item ${isCur ? 'is-active' : ''}" data-path-scope="${escapeHtml(l.id)}">
            <span class="unit-menu-icon">${escapeHtml(l.icon || '📘')}</span>
            <span class="unit-menu-copy">
              <span class="unit-menu-name">${escapeHtml(l.shortTitle || `${unitNoun} ${idx + 1}`)}</span>
              <span class="unit-menu-sub">${escapeHtml(l.title)}</span>
            </span>
            <span class="unit-menu-pct">${p.percent}%</span>
          </button>
        `;
      })
      .join('');

    return `
      <div class="unit-switcher-menu" role="menu">
        ${items}
        <div class="unit-menu-divider"></div>
        <button type="button" class="unit-menu-item ${AppState.pathScope === 'all' ? 'is-active' : ''}" data-path-scope="all">
          <span class="unit-menu-icon">🌟</span>
          <span class="unit-menu-copy">
            <span class="unit-menu-name">Ver todos los labs</span>
            <span class="unit-menu-sub">${totalQuestions} preguntas en total</span>
          </span>
        </button>
        <button type="button" class="unit-menu-item unit-menu-import" data-open-pack-modal>
          <span class="unit-menu-icon">➕</span>
          <span class="unit-menu-copy">
            <span class="unit-menu-name">Importar pack JSON</span>
          </span>
        </button>
      </div>
    `;
  };

  let calloutPlaced = false;
  const unitsHtml = visibleLabs
    .map((lab, vIdx) => {
      const labIndex = Math.max(0, labs.findIndex((l) => l.id === lab.id));
      const unitColor = lab.color || '#ff5a36';
      const unitDark = lab.colorDark || darkenHex(unitColor, 34);
      const prog = Storage.getLabProgress(lab);
      const sections = Array.isArray(lab.sections) ? lab.sections : [];
      const isPrimaryBanner = vIdx === 0;

      const nodesHtml = sections
        .map((sec, idx) => {
          const qs = getQuestionsBySection(lab.id, sec.id, courseId);
          const mastery = Storage.getSectionMastery(qs);
          const posClass = `pos-${idx % 7}`;
          const radius = 40;
          const circ = 2 * Math.PI * radius;
          const offset = circ * (1 - mastery.percent / 100);
          const icon = sec.icon || SECTION_ICONS[idx % SECTION_ICONS.length];

          let showCallout = false;
          if (!calloutPlaced && mastery.percent < 100 && qs.length > 0) {
            showCallout = true;
            calloutPlaced = true;
          }

          const starsHtml = [1, 2, 3]
            .map((s) => `<span class="${mastery.stars >= s ? 'star-on' : 'star-off'}">★</span>`)
            .join('');

          const trailDir = idx % 2 === 0 ? -1 : 1;

          return `
            <div class="path-node-row ${posClass}" style="--node-color:${unitColor};--node-dark:${unitDark};">
              <div class="path-node-wrap">
                ${showCallout ? `<span class="node-start-callout">EMPEZAR</span>` : ''}
                <svg class="node-ring-svg" viewBox="0 0 92 92">
                  <circle class="node-ring-track" cx="46" cy="46" r="${radius}" />
                  <circle class="node-ring-progress" cx="46" cy="46" r="${radius}"
                    stroke-dasharray="${circ.toFixed(1)}"
                    stroke-dashoffset="${offset.toFixed(1)}" />
                </svg>
                <button
                  type="button"
                  class="path-node-btn"
                  data-launch-section="${escapeHtml(lab.id)}::${escapeHtml(sec.id)}"
                  title="${escapeHtml(sec.description || sec.title)}"
                  aria-label="Iniciar lección ${escapeHtml(sec.title)}"
                >
                  ${escapeHtml(icon)}
                </button>
              </div>
              <div class="node-side-label">
                <div class="node-kicker">TEMA ${idx + 1}</div>
                <div class="node-label">${escapeHtml(sec.title)}</div>
                <div class="node-sub-row">
                  <span class="node-stars" aria-label="${mastery.stars} de 3 estrellas">${starsHtml}</span>
                  <span class="node-count">${mastery.mastered}/${mastery.total}</span>
                </div>
              </div>
            </div>
            ${renderPawTrail(trailDir)}
          `;
        })
        .join('');

      const bossPosClass = `pos-${sections.length % 7}`;
      const bossHtml = `
        <div class="path-node-row ${bossPosClass}" style="--node-color:#ffc800;--node-dark:#e5a800;">
          <div class="path-node-wrap">
            <svg class="node-ring-svg" viewBox="0 0 92 92">
              <circle class="node-ring-track" cx="46" cy="46" r="40" />
              <circle class="node-ring-progress" cx="46" cy="46" r="40"
                stroke-dasharray="${(2 * Math.PI * 40).toFixed(1)}"
                stroke-dashoffset="${(2 * Math.PI * 40 * (1 - prog.percent / 100)).toFixed(1)}" />
            </svg>
            <button
              type="button"
              class="path-node-btn node-boss"
              data-launch-boss="${escapeHtml(lab.id)}"
              title="Reto Final mixto del ${escapeHtml(lab.shortTitle)}"
              aria-label="Reto Final del ${escapeHtml(lab.shortTitle)}"
            >
              🏆
            </button>
          </div>
          <div class="node-side-label">
            <div class="node-kicker">RETO FINAL</div>
            <div class="node-label">🏆 Reto Final</div>
            <div class="node-count">Mix · ${escapeHtml(lab.shortTitle)}</div>
          </div>
        </div>
      `;

      const kickerLabel = `${unitNoun} ${labIndex + 1} DE ${labs.length}`;

      return `
        <article class="unit-block">
          <div class="unit-banner" style="--unit-color:${unitColor};--unit-dark:${unitDark};">
            <div class="unit-banner-info">
              ${
                isPrimaryBanner
                  ? `
                <div class="unit-switcher-wrap">
                  <button
                    type="button"
                    class="unit-kicker unit-kicker-btn"
                    data-toggle-unit-menu
                    aria-expanded="${AppState.pathDropdownOpen ? 'true' : 'false'}"
                  >
                    <span>${escapeHtml(AppState.pathScope === 'all' ? `${kickerLabel} · TODOS` : kickerLabel)}</span>
                    <span class="unit-kicker-caret" aria-hidden="true">▾</span>
                  </button>
                  ${AppState.pathDropdownOpen ? buildSwitcherMenu(lab.id) : ''}
                </div>
              `
                  : `<span class="unit-kicker">${escapeHtml(kickerLabel)}</span>`
              }
              <h2 class="unit-title">${escapeHtml(lab.title)}</h2>
              <div class="unit-progress-row">
                <div class="unit-progress-track">
                  <div class="unit-progress-fill" style="width:${prog.percent}%"></div>
                </div>
                <span class="unit-progress-text">${prog.percent}%</span>
              </div>
            </div>
            <div class="unit-banner-mascot" aria-hidden="true">
              ${renderPueBot(prog.percent >= 100 ? 'excited' : 'happy', 112)}
            </div>
          </div>

          <div class="skill-path">
            ${nodesHtml}
            ${bossHtml}
          </div>
        </article>
      `;
    })
    .join('');

  const activeLab = visibleLabs[0];
  const activeLabTheoryCount = activeLab
    ? getAllQuestions(activeLab.id, courseId).filter(
        (q) => q.type === 'fill' && getFillSubtype(q) === 'theory'
      ).length
    : 0;

  const quickStudyFabHtml = `
    <div class="quick-study-fab-wrap">
      ${
        AppState.quickStudyOpen
          ? `
        <div class="quick-study-popover" role="menu">
          <div class="quick-study-pop-title">Estudio Rápido</div>
          <button type="button" class="quick-study-item" data-nav="cheatsheet">
            <span>📖</span><span>Guía Rápida &amp; Trampas</span>
          </button>
          <button type="button" class="quick-study-item" data-nav="flashcards">
            <span>🃏</span><span>Flashcards 3D</span>
          </button>
          ${
            activeLab
              ? `<button type="button" class="quick-study-item" data-launch-lab="${escapeHtml(activeLab.id)}">
                  <span>▶️</span><span>Practicar todo ${escapeHtml(activeLab.shortTitle)}</span>
                </button>`
              : ''
          }
          ${
            activeLab && activeLabTheoryCount > 0
              ? `<button type="button" class="quick-study-item" data-launch-lab-written="${escapeHtml(activeLab.id)}">
                  <span>✍️</span><span>Escrito Teoría (${activeLabTheoryCount})</span>
                </button>`
              : ''
          }
        </div>
      `
          : ''
      }
      <button
        type="button"
        class="quick-study-fab ${AppState.quickStudyOpen ? 'is-open' : ''}"
        data-toggle-quick-study
        title="Guía Rápida y Flashcards"
        aria-label="Abrir accesos de estudio rápido"
        aria-expanded="${AppState.quickStudyOpen ? 'true' : 'false'}"
      >
        📖
      </button>
    </div>
  `;

  container.innerHTML = `
    <div class="path-arena">
      ${unitsHtml}
      ${quickStudyFabHtml}
    </div>
  `;
}

/* ==========================================================================
   7. VIEW 2 — LECCIÓN GAMIFICADA 1 A 1 (ALL 5 QUESTION TYPES)
   ========================================================================== */

function initQuestionRuntime(q) {
  const rt = {
    selectedOption: null,
    fillValue: '',
    orderBank: [],
    orderPlaced: [],
    matchLeft: [],
    matchRight: [],
    matchSelectedLeft: null,
    matchMatchedLeft: new Set(),
    matchMatchedRight: new Set(),
    matchWrongPair: null,
    matchErrors: 0,
    revealWordBank: false,
    hintOpen: false,
    checked: false,
    isCorrect: false,
    xpDelta: 0,
  };

  if (q.type === 'order' && Array.isArray(q.items)) {
    const indices = q.items.map((_, idx) => idx);
    let shuffled = shuffleArray(indices);
    if (shuffled.length > 1 && shuffled.every((v, i) => v === i)) {
      [shuffled[0], shuffled[1]] = [shuffled[1], shuffled[0]];
    }
    rt.orderBank = shuffled;
  }

  if (q.type === 'match' && Array.isArray(q.pairs)) {
    rt.matchLeft = q.pairs.map((p, idx) => ({ idx, text: p.left }));
    let rightShuffled = shuffleArray(q.pairs.map((p, idx) => ({ idx, text: p.right })));
    if (rightShuffled.length > 1 && rightShuffled.every((item, i) => item.idx === i)) {
      [rightShuffled[0], rightShuffled[1]] = [rightShuffled[1], rightShuffled[0]];
    }
    rt.matchRight = rightShuffled;
  }

  return rt;
}

function startLesson({
  questions,
  mode = 'lesson',
  scopeId = 'all',
  scopeLabel = 'Lección',
  replayConfig = null,
  strictWritten = false,
}) {
  if (!Array.isArray(questions) || questions.length === 0) {
    showToast('No hay preguntas disponibles para esta selección.', 'error', '⚠️');
    return;
  }

  const settings = Storage.getSettings();
  const queue = questions.map((q) => ({ ...q }));

  AppState.lesson = {
    mode,
    scopeId,
    scopeLabel,
    strictWritten: Boolean(strictWritten),
    replayConfig: replayConfig || { questions: queue, mode, scopeId, scopeLabel, strictWritten: Boolean(strictWritten) },
    questions: queue,
    index: 0,
    correct: 0,
    wrong: 0,
    skipped: 0,
    combo: 0,
    maxCombo: 0,
    xpEarned: 0,
    heartsMode: settings.heartsMode,
    hearts: 5,
    startedAt: Date.now(),
    unlockedAchievements: [],
    rt: initQuestionRuntime(queue[0]),
  };

  navigateTo('lesson');
}

function computeQuestionXp(q, comboAfter) {
  const base = 10;
  const diffBonus = q.difficulty === 'hard' ? 10 : q.difficulty === 'medium' ? 5 : 0;
  const comboBonus = Math.min(Math.max(0, comboAfter - 1), 5) * 2;
  return base + diffBonus + comboBonus;
}

function renderLessonQuestionInput(q, rt) {
  if (q.type === 'mcq' || q.type === 'code') {
    const options = Array.isArray(q.options) ? q.options : [];
    const correctIdx = Number(q.answer);
    return `
      <div class="options-grid">
        ${options
          .map((opt, idx) => {
            let cls = 'option-card';
            if (rt.checked) {
              if (idx === correctIdx) cls += ' is-correct';
              else if (idx === rt.selectedOption) cls += ' is-wrong';
            } else if (rt.selectedOption === idx) {
              cls += ' selected';
            }
            return `
              <button type="button" class="${cls}" data-lesson-option="${idx}" ${rt.checked ? 'disabled' : ''}>
                <span class="key-badge">${idx + 1}</span>
                <span class="option-text">${formatPromptText(opt)}</span>
              </button>
            `;
          })
          .join('')}
      </div>
    `;
  }

  if (q.type === 'tf') {
    const correctVal = Boolean(q.answer);
    const items = [
      { val: true, key: '1', label: '✅ Verdadero' },
      { val: false, key: '2', label: '❌ Falso' },
    ];
    return `
      <div class="options-grid tf-grid">
        ${items
          .map((it) => {
            let cls = 'option-card tf-card';
            if (rt.checked) {
              if (it.val === correctVal) cls += ' is-correct';
              else if (rt.selectedOption === it.val) cls += ' is-wrong';
            } else if (rt.selectedOption === it.val) {
              cls += ' selected';
            }
            return `
              <button type="button" class="${cls}" data-lesson-tf="${it.val}" ${rt.checked ? 'disabled' : ''}>
                <span class="key-badge">${it.key}</span>
                <span>${it.label}</span>
              </button>
            `;
          })
          .join('')}
      </div>
    `;
  }

  if (q.type === 'fill') {
    const fillSubtype = getFillSubtype(q);
    const isTheory = fillSubtype === 'theory';
    const inputCls = `${isTheory ? 'fill-input is-theory' : 'fill-input'}${
      rt.checked ? (rt.isCorrect ? ' is-correct' : ' is-wrong') : ''
    }`;
    const wordBank = Array.isArray(q.wordBank) ? q.wordBank : [];
    const strictActive = Boolean(AppState.lesson?.strictWritten || Storage.getSettings().strictWritten);
    const showChips = wordBank.length > 0 && (!strictActive || rt.revealWordBank);
    const placeholder =
      strictActive && !rt.revealWordBank
        ? isTheory
          ? 'Escribe el concepto de memoria (como en tu examen escrito)...'
          : 'Escribe la sintaxis/código de memoria (sin fichas)...'
        : 'Escribe tu respuesta aquí o toca un chip...';
    return `
      <div class="fill-arena">
        ${
          strictActive
            ? `
          <div class="strict-written-bar">
            <span class="strict-written-badge">${isTheory ? '✍️ Examen Escrito · Teoría (sin fichas)' : '💻 Examen Escrito · Código (sin fichas)'}</span>
            ${
              wordBank.length > 0 && !rt.checked
                ? `<button type="button" class="strict-reveal-btn" data-lesson-toggle-bank>
                    ${rt.revealWordBank ? '🙈 Ocultar fichas' : '🧩 Mostrar fichas de ayuda'}
                   </button>`
                : ''
            }
          </div>
        `
            : ''
        }
        <input
          type="text"
          id="lessonFillInput"
          class="${inputCls}"
          value="${escapeHtml(rt.fillValue)}"
          placeholder="${placeholder}"
          autocomplete="off"
          spellcheck="false"
          ${rt.checked ? 'disabled' : ''}
        />
        ${
          showChips
            ? `
          <div class="word-bank">
            <div class="wordbank-label">Banco de palabras (toca para completar):</div>
            <div class="wordbank-chips" style="margin-top:8px;">
              ${wordBank
                .map((word) => {
                  const isSel = rt.fillValue.trim() === String(word).trim();
                  return `
                    <button
                      type="button"
                      class="word-chip ${isSel ? 'selected' : ''}"
                      data-lesson-word="${escapeHtml(word)}"
                      ${rt.checked ? 'disabled' : ''}
                    >
                      ${escapeHtml(word)}
                    </button>
                  `;
                })
                .join('')}
            </div>
          </div>
        `
            : ''
        }
      </div>
    `;
  }

  if (q.type === 'order') {
    const items = Array.isArray(q.items) ? q.items : [];
    const placedSet = new Set(rt.orderPlaced);
    return `
      <div class="order-arena">
        <div class="order-actions-row">
          <span class="wordbank-label">Tu secuencia (${rt.orderPlaced.length}/${items.length}):</span>
          ${
            !rt.checked && rt.orderPlaced.length > 0
              ? `<button type="button" class="btn btn-ghost btn-sm" data-lesson-order-reset>↺ Reiniciar orden</button>`
              : ''
          }
        </div>
        <div class="order-slots-box">
          ${
            rt.orderPlaced.length === 0
              ? `<div class="order-empty-hint">Toca los pasos de abajo en el orden correcto para armar el flujo.</div>`
              : rt.orderPlaced
                  .map((origIdx, pos) => {
                    let cls = 'order-tile is-placed';
                    if (rt.checked) {
                      cls += origIdx === pos ? ' is-correct' : ' is-wrong';
                    }
                    return `
                      <button type="button" class="${cls}" data-lesson-order-remove="${pos}" ${rt.checked ? 'disabled' : ''}>
                        <span class="order-num">${pos + 1}</span>
                        <span>${formatPromptText(items[origIdx])}</span>
                      </button>
                    `;
                  })
                  .join('')
          }
        </div>

        <div class="wordbank-label">Pasos disponibles:</div>
        <div class="order-bank">
          ${rt.orderBank
            .map((origIdx) => {
              const used = placedSet.has(origIdx);
              return `
                <button
                  type="button"
                  class="order-tile ${used ? 'is-used' : ''}"
                  data-lesson-order-add="${origIdx}"
                  ${used || rt.checked ? 'disabled' : ''}
                >
                  <span>${formatPromptText(items[origIdx])}</span>
                </button>
              `;
            })
            .join('')}
        </div>
      </div>
    `;
  }

  if (q.type === 'match') {
    const totalPairs = rt.matchLeft.length;
    const matchedCount = rt.matchMatchedLeft.size;
    return `
      <div class="match-arena">
        <div class="match-status-row">
          <span>Emparejados: <strong>${matchedCount} / ${totalPairs}</strong></span>
          <span>${
            rt.matchErrors === 0
              ? '✨ Sin fallos aún'
              : `⚠️ Fallos en emparejamiento: ${rt.matchErrors}`
          }</span>
        </div>
        <div class="match-columns">
          <div class="match-col">
            <div class="match-col-title">Concepto / API</div>
            ${rt.matchLeft
              .map((item) => {
                const isMatched = rt.matchMatchedLeft.has(item.idx);
                const isSelected = rt.matchSelectedLeft === item.idx;
                const isWrong = rt.matchWrongPair && rt.matchWrongPair.left === item.idx;
                const cls = `match-card ${isMatched ? 'matched' : ''} ${isSelected ? 'selected' : ''} ${isWrong ? 'wrong-pulse' : ''}`;
                return `
                  <button type="button" class="${cls}" data-lesson-match-left="${item.idx}" ${isMatched || rt.checked ? 'disabled' : ''}>
                    ${formatPromptText(item.text)}
                  </button>
                `;
              })
              .join('')}
          </div>
          <div class="match-col">
            <div class="match-col-title">Descripción / Función</div>
            ${rt.matchRight
              .map((item) => {
                const isMatched = rt.matchMatchedRight.has(item.idx);
                const isWrong = rt.matchWrongPair && rt.matchWrongPair.right === item.idx;
                const cls = `match-card ${isMatched ? 'matched' : ''} ${isWrong ? 'wrong-pulse' : ''}`;
                return `
                  <button type="button" class="${cls}" data-lesson-match-right="${item.idx}" ${isMatched || rt.checked ? 'disabled' : ''}>
                    ${formatPromptText(item.text)}
                  </button>
                `;
              })
              .join('')}
          </div>
        </div>
      </div>
    `;
  }

  return '';
}

function canCheckCurrentLessonQuestion() {
  const L = AppState.lesson;
  if (!L || L.rt.checked) return false;
  const q = L.questions[L.index];
  const rt = L.rt;

  if (q.type === 'mcq' || q.type === 'code') return rt.selectedOption !== null;
  if (q.type === 'tf') return rt.selectedOption !== null;
  if (q.type === 'fill') return rt.fillValue.trim().length > 0;
  if (q.type === 'order') return rt.orderPlaced.length === (q.items?.length || 0);
  if (q.type === 'match') return rt.matchMatchedLeft.size === (q.pairs?.length || 0);
  return false;
}

function renderLessonView() {
  const container = document.getElementById('view-lesson');
  const L = AppState.lesson;
  if (!container || !L) return;

  const q = L.questions[L.index];
  const rt = L.rt;
  const total = L.questions.length;
  const pct = Math.round(((L.index + (rt.checked ? 1 : 0)) / total) * 100);
  const heartsFull = L.heartsMode
    ? '❤️'.repeat(Math.max(0, L.hearts)) + '🤍'.repeat(Math.max(0, 5 - L.hearts))
    : '❤️ ∞';
  const heartsCompact = L.heartsMode ? `❤️ ${Math.max(0, L.hearts)}` : '❤️ ∞';
  const heartsDisplay = `<span class="hearts-full">${heartsFull}</span><span class="hearts-compact">${heartsCompact}</span>`;
  const strictSession = Boolean(L.strictWritten || Storage.getSettings().strictWritten);

  const canCheck = canCheckCurrentLessonQuestion();

  const drawerHtml = rt.checked
    ? `
      <div class="feedback-drawer ${rt.isCorrect ? 'is-correct' : 'is-wrong'}" role="status">
        <div class="feedback-inner">
          <div class="feedback-content">
            <div class="feedback-mascot-col">${renderPueBot(rt.isCorrect ? 'excited' : 'oops', 64)}</div>
            <div>
              <div class="feedback-heading">
                <span>${rt.isCorrect ? '¡Excelente!' : '¡Casi! Revisa la solución'}</span>
                ${rt.isCorrect ? `<span class="feedback-xp-tag">+${rt.xpDelta} XP</span>` : ''}
                ${rt.isCorrect && L.combo >= 3 ? `<span class="hud-pill hud-combo">🔥 Combo x${L.combo}</span>` : ''}
              </div>
              ${
                !rt.isCorrect
                  ? `<div class="feedback-correct-answer">✅ Respuesta correcta: ${formatPromptText(getCorrectAnswerSummary(q))}</div>`
                  : ''
              }
              ${
                q.explanation
                  ? `<div class="feedback-explanation">${formatPromptText(q.explanation)}</div>`
                  : ''
              }
              <div class="feedback-source">📚 ${escapeHtml(q.labShortTitle || '')} · ${escapeHtml(q.sectionTitle || '')}</div>
            </div>
          </div>
          <div class="feedback-cta">
            <button type="button" class="btn ${rt.isCorrect ? 'btn-green' : 'btn-red'} btn-lg" data-lesson-next>
              ${L.index + 1 >= total ? 'Ver Resultados 🎉' : 'Continuar (Enter) →'}
            </button>
          </div>
        </div>
      </div>
    `
    : `
      <div class="lesson-footer">
        <div class="lesson-footer-inner">
          <div class="lesson-footer-left">
            ${
              q.hint
                ? `<button type="button" class="btn btn-surface btn-sm" data-lesson-hint>
                    💡 ${rt.hintOpen ? 'Ocultar pista' : 'Ver pista (H)'}
                   </button>`
                : ''
            }
            <button type="button" class="btn btn-ghost btn-sm" data-lesson-skip>
              Saltar (S)
            </button>
          </div>
          ${
            q.type !== 'match'
              ? `<button type="button" class="btn btn-green btn-lg" data-lesson-check ${canCheck ? '' : 'disabled'}>
                  Comprobar (Enter)
                 </button>`
              : `<span style="font-size:0.84rem;font-weight:800;color:var(--text-muted)">Empareja todas las parejas para continuar</span>`
          }
        </div>
      </div>
    `;

  container.innerHTML = `
    <div class="lesson-shell">
      <header class="lesson-topbar">
        <div class="lesson-topbar-inner">
          <button type="button" class="lesson-close-btn" data-lesson-exit title="Salir (Esc)" aria-label="Salir de la lección">✕</button>
          <div class="lesson-progress-track" aria-label="Progreso ${L.index + 1} de ${total}">
            <div class="lesson-progress-fill" style="width:${pct}%"></div>
          </div>
          <div class="lesson-hud">
            ${
              strictSession
                ? `<span class="hud-pill hud-strict" title="Modo Escrito Estricto activo">✍️ Escrito</span>`
                : ''
            }
            ${
              L.combo >= 2
                ? `<span class="hud-pill hud-combo">${L.combo >= 5 ? '⚡' : '🔥'} x${L.combo}</span>`
                : ''
            }
            <span class="hud-pill hud-xp">⚡ ${L.xpEarned} XP</span>
            <span class="hud-pill hud-hearts" title="Vidas">${heartsDisplay}</span>
          </div>
        </div>
      </header>

      <div class="lesson-body">
        <div class="question-meta-row">
          <span class="meta-chip">${L.index + 1} / ${total}</span>
          <span class="meta-chip ${getQuestionTypeChipClass(q)}">${escapeHtml(getQuestionTypeLabel(q))}</span>
          <span class="meta-chip diff-${escapeHtml(q.difficulty || 'medium')}">${escapeHtml(getDifficultyLabel(q.difficulty))}</span>
          <span class="meta-chip">${escapeHtml(q.labShortTitle || '')}</span>
        </div>

        <div class="question-prompt-row">
          <h2 class="question-prompt-text">${formatPromptText(getQuestionText(q))}</h2>
        </div>

        ${q.code ? renderCodeBlock(q.code) : ''}

        ${
          rt.hintOpen && q.hint
            ? `<div class="hint-banner"><span>💡</span><div><strong>Pista:</strong> ${formatPromptText(q.hint)}</div></div>`
            : ''
        }

        ${renderLessonQuestionInput(q, rt)}
      </div>

      ${drawerHtml}
    </div>
  `;

  if (q.type === 'fill' && !rt.checked) {
    const inputEl = document.getElementById('lessonFillInput');
    if (inputEl) {
      inputEl.addEventListener('input', (e) => {
        L.rt.fillValue = e.target.value;
        const checkBtn = container.querySelector('[data-lesson-check]');
        if (checkBtn) checkBtn.disabled = !canCheckCurrentLessonQuestion();
      });
      if (strictSession) {
        requestAnimationFrame(() => {
          inputEl.focus({ preventScroll: true });
          const len = inputEl.value.length;
          try {
            inputEl.setSelectionRange(len, len);
          } catch {}
        });
      }
    }
  }
}

function evaluateAndRecordLessonAnswer(forcedResult = null) {
  const L = AppState.lesson;
  if (!L || L.rt.checked) return;

  const q = L.questions[L.index];
  const rt = L.rt;
  let isCorrect = false;

  if (forcedResult !== null) {
    isCorrect = Boolean(forcedResult);
  } else if (q.type === 'mcq' || q.type === 'code') {
    isCorrect = Number(rt.selectedOption) === Number(q.answer);
  } else if (q.type === 'tf') {
    isCorrect = Boolean(rt.selectedOption) === Boolean(q.answer);
  } else if (q.type === 'fill') {
    isCorrect = checkFillAnswer(rt.fillValue, getFillAccepted(q));
  } else if (q.type === 'order') {
    isCorrect =
      rt.orderPlaced.length === (q.items?.length || 0) &&
      rt.orderPlaced.every((origIdx, pos) => origIdx === pos);
  } else if (q.type === 'match') {
    isCorrect = rt.matchErrors === 0;
  }

  rt.checked = true;
  rt.isCorrect = isCorrect;

  if (isCorrect) {
    L.correct++;
    L.combo++;
    L.maxCombo = Math.max(L.maxCombo, L.combo);
    const xp = computeQuestionXp(q, L.combo);
    rt.xpDelta = xp;
    L.xpEarned += xp;
    SoundEngine.playCorrect(L.combo);
    const newly = Storage.recordAnswer(q.id, true, xp, { labId: q.labId });
    if (newly.length) {
      L.unlockedAchievements.push(...newly);
      announceAchievements(newly);
    }
  } else {
    L.wrong++;
    L.combo = 0;
    rt.xpDelta = 0;
    SoundEngine.playWrong();
    Storage.recordAnswer(q.id, false, 0, { labId: q.labId });

    if (L.heartsMode) {
      L.hearts = Math.max(0, L.hearts - 1);
    }
  }

  renderLessonView();

  if (L.heartsMode && L.hearts === 0) {
    openOutOfHeartsModal();
  }
}

function openOutOfHeartsModal() {
  openModal({
    title: '💔 ¡Te quedaste sin vidas!',
    bodyHtml: `
      <div style="display:flex;align-items:center;gap:14px;">
        ${renderPueBot('oops', 66)}
        <p>En el Modo Desafío tienes 5 vidas por lección. Puedes cambiar a <strong>Práctica ∞</strong> para continuar justo donde estabas o volver a la Ruta.</p>
      </div>
    `,
    actions: [
      {
        label: 'Volver a la Ruta',
        cls: 'btn-surface',
        onClick: () => {
          AppState.lesson = null;
          navigateTo('path');
        },
      },
      {
        label: '❤️ Cambiar a Práctica ∞ y seguir',
        cls: 'btn-green',
        onClick: () => {
          if (AppState.lesson) {
            AppState.lesson.heartsMode = false;
            Storage.updateSettings({ heartsMode: false });
            applySettingsToDom();
            renderLessonView();
          }
        },
      },
    ],
  });
}

function advanceLesson() {
  const L = AppState.lesson;
  if (!L) return;

  if (L.index + 1 >= L.questions.length) {
    finishLesson();
    return;
  }

  L.index++;
  L.rt = initQuestionRuntime(L.questions[L.index]);
  SoundEngine.playTap();
  renderLessonView();
}

function skipLessonQuestion() {
  const L = AppState.lesson;
  if (!L || L.rt.checked) return;

  L.skipped++;
  L.combo = 0;
  advanceLesson();
}

function finishLesson() {
  const L = AppState.lesson;
  if (!L) return;

  const answered = L.correct + L.wrong;
  const total = L.questions.length;
  const accuracy = total > 0 ? Math.round((L.correct / total) * 100) : 0;
  const durationSec = Math.round((Date.now() - L.startedAt) / 1000);
  const bonusXp = answered > 0 ? 25 : 0;
  const totalXp = L.xpEarned + bonusXp;

  const newly = Storage.recordSession({
    mode: L.mode,
    scopeId: L.scopeId,
    scopeLabel: L.scopeLabel,
    score: accuracy,
    correct: L.correct,
    total,
    xpEarned: totalXp,
    bonusXp,
    durationSec,
    maxCombo: L.maxCombo,
  });

  const allUnlocked = [...L.unlockedAchievements, ...newly].filter(
    (ach, idx, arr) => arr.findIndex((x) => x.id === ach.id) === idx
  );

  SoundEngine.playFanfare();
  if (newly.length) announceAchievements(newly);

  AppState.results = {
    scopeLabel: L.scopeLabel,
    accuracy,
    correct: L.correct,
    total,
    skipped: L.skipped,
    xpEarned: totalXp,
    bonusXp,
    maxCombo: L.maxCombo,
    durationSec,
    unlocked: allUnlocked,
    replayConfig: L.replayConfig,
  };

  AppState.lesson = null;
  navigateTo('results', { skipSound: true });
}

function handleLessonMatchClick(side, idx) {
  const L = AppState.lesson;
  if (!L || L.rt.checked) return;
  const rt = L.rt;

  if (side === 'left') {
    if (rt.matchMatchedLeft.has(idx)) return;
    rt.matchSelectedLeft = rt.matchSelectedLeft === idx ? null : idx;
    SoundEngine.playTap();
    renderLessonView();
    return;
  }

  if (side === 'right') {
    if (rt.matchMatchedRight.has(idx)) return;
    if (rt.matchSelectedLeft === null) {
      showToast('Primero selecciona un concepto de la columna izquierda.', 'success', '👈');
      return;
    }

    const leftIdx = rt.matchSelectedLeft;
    if (leftIdx === idx) {
      rt.matchMatchedLeft.add(leftIdx);
      rt.matchMatchedRight.add(idx);
      rt.matchSelectedLeft = null;
      SoundEngine.playCorrect(rt.matchMatchedLeft.size);

      if (rt.matchMatchedLeft.size === rt.matchLeft.length) {
        evaluateAndRecordLessonAnswer(rt.matchErrors === 0);
      } else {
        renderLessonView();
      }
    } else {
      rt.matchErrors++;
      rt.matchWrongPair = { left: leftIdx, right: idx };
      rt.matchSelectedLeft = null;
      SoundEngine.playWrong();
      renderLessonView();
      setTimeout(() => {
        if (AppState.lesson && AppState.lesson.rt === rt) {
          rt.matchWrongPair = null;
          renderLessonView();
        }
      }, 480);
    }
  }
}

/* ==========================================================================
   8. VIEW 3 — CELEBRATORY RESULTS SCREEN
   ========================================================================== */

function renderResultsView() {
  const container = document.getElementById('view-results');
  const R = AppState.results;
  if (!container || !R) {
    navigateTo('path', { skipSound: true });
    return;
  }

  const mistakesCount = getActiveCourseMistakeIds().length;

  const confettiHtml = Array.from({ length: 28 }, (_, i) => {
    const left = (i * 3.7) % 100;
    const delay = ((i % 7) * 0.35).toFixed(2);
    const dur = (2.6 + (i % 5) * 0.45).toFixed(2);
    const color = CONFETTI_COLORS[i % CONFETTI_COLORS.length];
    return `<span class="confetti-piece" style="left:${left}%;background:${color};--delay:${delay}s;--dur:${dur}s;"></span>`;
  }).join('');

  const headline =
    R.accuracy === 100
      ? '¡Lección Perfecta! 💎'
      : R.accuracy >= 70
        ? '¡Lección Completada! 🎉'
        : '¡Buen intento! Sigue practicando 💪';

  container.innerHTML = `
    <div class="results-shell">
      <div class="confetti-layer" aria-hidden="true">${confettiHtml}</div>
      <div class="results-card">
        <div class="results-mascot">${renderPueBot(R.accuracy >= 70 ? 'excited' : 'happy', 96)}</div>
        <h1 class="results-title">${headline}</h1>
        <p class="results-subtitle">
          ${escapeHtml(R.scopeLabel)} · ${R.correct}/${R.total} correctas en ${formatDuration(R.durationSec)}
        </p>

        <div class="results-stats-grid">
          <div class="result-stat-box box-xp">
            <div class="result-stat-val">+${R.xpEarned}</div>
            <div class="result-stat-lbl">XP Ganados</div>
          </div>
          <div class="result-stat-box box-acc">
            <div class="result-stat-val">${R.accuracy}%</div>
            <div class="result-stat-lbl">Precisión</div>
          </div>
          <div class="result-stat-box box-combo">
            <div class="result-stat-val">🔥 x${R.maxCombo}</div>
            <div class="result-stat-lbl">Mejor Combo</div>
          </div>
        </div>

        ${
          R.unlocked.length > 0
            ? `
          <div class="results-unlocked">
            <div class="results-unlocked-title">🏆 Nuevos logros desbloqueados</div>
            ${R.unlocked
              .map(
                (a) => `
              <div class="unlocked-row">
                <span>${escapeHtml(a.icon)}</span>
                <span>${escapeHtml(a.title)} — <small style="font-weight:700;color:var(--text-muted)">${escapeHtml(a.desc)}</small></span>
              </div>
            `
              )
              .join('')}
          </div>
        `
            : ''
        }

        <div class="results-actions">
          <button type="button" class="btn btn-green btn-lg btn-block" data-nav="path">
            🗺️ Volver a la Ruta
          </button>
          ${
            mistakesCount > 0
              ? `<button type="button" class="btn btn-red btn-block" data-quick-action="practice-mistakes">
                  🩹 Repasar Errores (${mistakesCount})
                 </button>`
              : ''
          }
          <button type="button" class="btn btn-surface btn-block" data-results-replay>
            🔄 Practicar de nuevo
          </button>
        </div>
      </div>
    </div>
  `;
}

/* ==========================================================================
   9. VIEW 4 — MODO RÁPIDO (TODAS A LA VEZ)
   ========================================================================== */

function getFilteredRapidQuestions() {
  const R = AppState.rapid;
  const courseId = getActiveCourseId();
  let list = getAllQuestions(R.lab, courseId);
  if (R.difficulty !== 'all') {
    list = list.filter((q) => (q.difficulty || 'medium') === R.difficulty);
  }
  if (R.type === 'fill-theory') {
    list = list.filter((q) => q.type === 'fill' && getFillSubtype(q) === 'theory');
  } else if (R.type === 'fill-code') {
    list = list.filter((q) => q.type === 'fill' && getFillSubtype(q) === 'code');
  } else if (R.type !== 'all') {
    list = list.filter((q) => q.type === R.type);
  }
  if (R.search.trim()) {
    const term = R.search.trim().toLowerCase();
    list = list.filter((q) => {
      const hay = `${getQuestionText(q)} ${q.code || ''} ${q.explanation || ''} ${(q.tags || []).join(' ')} ${q.sectionTitle || ''}`.toLowerCase();
      return hay.includes(term);
    });
  }
  return list;
}

function ensureRapidOrderState(q) {
  if (!AppState.rapid.orderState[q.id]) {
    const idxs = (q.items || []).map((_, i) => i);
    let shuffled = shuffleArray(idxs);
    if (shuffled.length > 1 && shuffled.every((v, i) => v === i)) {
      [shuffled[0], shuffled[1]] = [shuffled[1], shuffled[0]];
    }
    AppState.rapid.orderState[q.id] = { bank: shuffled, placed: [] };
  }
  return AppState.rapid.orderState[q.id];
}

function ensureRapidMatchState(q) {
  if (!AppState.rapid.matchState[q.id]) {
    const left = (q.pairs || []).map((p, idx) => ({ idx, text: p.left }));
    let right = shuffleArray((q.pairs || []).map((p, idx) => ({ idx, text: p.right })));
    if (right.length > 1 && right.every((it, i) => it.idx === i)) {
      [right[0], right[1]] = [right[1], right[0]];
    }
    AppState.rapid.matchState[q.id] = {
      left,
      right,
      selectedLeft: null,
      matched: new Set(),
      wrongPair: null,
      errors: 0,
    };
  }
  return AppState.rapid.matchState[q.id];
}

function isRapidHideChips() {
  return AppState.rapid.hideChips !== null
    ? AppState.rapid.hideChips
    : Storage.getSettings().strictWritten;
}

function renderRapidQuestionBody(q, ans) {
  const locked = Boolean(ans);

  if (q.type === 'mcq' || q.type === 'code') {
    const correctIdx = Number(q.answer);
    return `
      <div class="options-grid">
        ${(q.options || [])
          .map((opt, idx) => {
            let cls = 'option-card';
            if (locked) {
              if (idx === correctIdx) cls += ' is-correct';
              else if (ans.selected === idx) cls += ' is-wrong';
            }
            return `
              <button type="button" class="${cls}" data-rapid-mcq="${escapeHtml(q.id)}::${idx}" ${locked ? 'disabled' : ''}>
                <span class="key-badge">${idx + 1}</span>
                <span class="option-text">${formatPromptText(opt)}</span>
              </button>
            `;
          })
          .join('')}
      </div>
    `;
  }

  if (q.type === 'tf') {
    const correctVal = Boolean(q.answer);
    return `
      <div class="options-grid tf-grid">
        ${[
          { val: true, label: '✅ Verdadero' },
          { val: false, label: '❌ Falso' },
        ]
          .map((it) => {
            let cls = 'option-card tf-card';
            if (locked) {
              if (it.val === correctVal) cls += ' is-correct';
              else if (ans.selected === it.val) cls += ' is-wrong';
            }
            return `
              <button type="button" class="${cls}" data-rapid-tf="${escapeHtml(q.id)}::${it.val}" ${locked ? 'disabled' : ''}>
                <span>${it.label}</span>
              </button>
            `;
          })
          .join('')}
      </div>
    `;
  }

  if (q.type === 'fill') {
    const val = locked ? (ans?.value || '') : (AppState.rapid.fillDrafts[q.id] || '');
    const isTheory = getFillSubtype(q) === 'theory';
    const cls = `${isTheory ? 'fill-input is-theory' : 'fill-input'}${
      locked ? (ans.status === 'correct' ? ' is-correct' : ' is-wrong') : ''
    }`;
    const wordBank = Array.isArray(q.wordBank) ? q.wordBank : [];
    const hideChips = isRapidHideChips();
    const revealed = AppState.rapid.chipsRevealed.has(q.id);
    const showChips = wordBank.length > 0 && !locked && (!hideChips || revealed);
    return `
      <div class="fill-arena">
        ${
          hideChips && !locked
            ? `
          <div class="strict-written-bar">
            <span class="strict-written-badge">${isTheory ? '✍️ Escrito Teoría (sin fichas)' : '💻 Escrito Código (sin fichas)'}</span>
            ${
              wordBank.length > 0
                ? `<button type="button" class="strict-reveal-btn" data-rapid-reveal-bank="${escapeHtml(q.id)}">
                    ${revealed ? '🙈 Ocultar fichas' : '🧩 Mostrar fichas de ayuda'}
                   </button>`
                : ''
            }
          </div>
        `
            : ''
        }
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <input
            type="text"
            class="${cls}"
            style="flex:1;min-width:200px;"
            data-rapid-fill-input="${escapeHtml(q.id)}"
            value="${escapeHtml(val)}"
            placeholder="${hideChips && !revealed ? 'Escribe de memoria y pulsa Enter...' : 'Escribe tu respuesta...'}"
            autocomplete="off"
            spellcheck="false"
            ${locked ? 'disabled' : ''}
          />
          ${
            !locked
              ? `<button type="button" class="btn btn-green" data-rapid-fill-check="${escapeHtml(q.id)}">Comprobar</button>`
              : ''
          }
        </div>
        ${
          showChips
            ? `<div class="word-bank wordbank-chips">
                ${wordBank
                  .map(
                    (w) =>
                      `<button type="button" class="word-chip" data-rapid-fill-word="${escapeHtml(q.id)}::${escapeHtml(w)}">${escapeHtml(w)}</button>`
                  )
                  .join('')}
              </div>`
            : ''
        }
      </div>
    `;
  }

  if (q.type === 'order') {
    const st = ensureRapidOrderState(q);
    const items = q.items || [];
    const placedSet = new Set(st.placed);
    return `
      <div class="order-arena">
        <div class="order-slots-box">
          ${
            st.placed.length === 0
              ? `<div class="order-empty-hint">Toca los pasos en orden...</div>`
              : st.placed
                  .map((origIdx, pos) => {
                    let cls = 'order-tile is-placed';
                    if (locked) cls += origIdx === pos ? ' is-correct' : ' is-wrong';
                    return `
                      <button type="button" class="${cls}" data-rapid-order-rm="${escapeHtml(q.id)}::${pos}" ${locked ? 'disabled' : ''}>
                        <span class="order-num">${pos + 1}</span>
                        <span>${formatPromptText(items[origIdx])}</span>
                      </button>
                    `;
                  })
                  .join('')
          }
        </div>
        ${
          !locked
            ? `
          <div class="order-bank">
            ${st.bank
              .map((origIdx) => {
                const used = placedSet.has(origIdx);
                return `
                  <button type="button" class="order-tile ${used ? 'is-used' : ''}" data-rapid-order-add="${escapeHtml(q.id)}::${origIdx}" ${used ? 'disabled' : ''}>
                    <span>${formatPromptText(items[origIdx])}</span>
                  </button>
                `;
              })
              .join('')}
          </div>
          <div class="order-actions-row">
            <button type="button" class="btn btn-ghost btn-sm" data-rapid-order-reset="${escapeHtml(q.id)}">↺ Reiniciar</button>
            <button type="button" class="btn btn-green btn-sm" data-rapid-order-check="${escapeHtml(q.id)}" ${st.placed.length === items.length ? '' : 'disabled'}>
              Comprobar orden
            </button>
          </div>
        `
            : ''
        }
      </div>
    `;
  }

  if (q.type === 'match') {
    const st = ensureRapidMatchState(q);
    return `
      <div class="match-arena">
        <div class="match-status-row">
          <span>Emparejados: <strong>${st.matched.size}/${st.left.length}</strong></span>
          <span>${st.errors === 0 ? '✨ Sin fallos' : `⚠️ Fallos: ${st.errors}`}</span>
        </div>
        <div class="match-columns">
          <div class="match-col">
            ${st.left
              .map((it) => {
                const isM = st.matched.has(it.idx);
                const isSel = st.selectedLeft === it.idx;
                const isW = st.wrongPair && st.wrongPair.left === it.idx;
                return `
                  <button type="button" class="match-card ${isM ? 'matched' : ''} ${isSel ? 'selected' : ''} ${isW ? 'wrong-pulse' : ''}"
                    data-rapid-match-l="${escapeHtml(q.id)}::${it.idx}" ${isM || locked ? 'disabled' : ''}>
                    ${formatPromptText(it.text)}
                  </button>
                `;
              })
              .join('')}
          </div>
          <div class="match-col">
            ${st.right
              .map((it) => {
                const isM = st.matched.has(it.idx);
                const isW = st.wrongPair && st.wrongPair.right === it.idx;
                return `
                  <button type="button" class="match-card ${isM ? 'matched' : ''} ${isW ? 'wrong-pulse' : ''}"
                    data-rapid-match-r="${escapeHtml(q.id)}::${it.idx}" ${isM || locked ? 'disabled' : ''}>
                    ${formatPromptText(it.text)}
                  </button>
                `;
              })
              .join('')}
          </div>
        </div>
      </div>
    `;
  }

  return '';
}

function renderRapidView() {
  const container = document.getElementById('view-rapid');
  if (!container) return;

  const R = AppState.rapid;
  const courseId = getActiveCourseId();
  const labs = getLabsForCourse(courseId);
  if (R.lab !== 'all' && !labs.some((l) => l.id === R.lab)) {
    R.lab = 'all';
  }
  const questions = getFilteredRapidQuestions();

  let okCount = 0;
  let badCount = 0;
  let leftCount = 0;
  for (const q of questions) {
    const a = R.answers[q.id];
    if (!a) leftCount++;
    else if (a.status === 'correct') okCount++;
    else if (a.status === 'wrong') badCount++;
  }

  const cardsHtml =
    questions.length === 0
      ? `
      <div class="empty-state">
        ${renderPueBot('thinking', 72)}
        <div class="empty-title">No hay preguntas con esos filtros</div>
        <div class="empty-sub">Prueba limpiando la búsqueda o seleccionando otro laboratorio o dificultad.</div>
      </div>
    `
      : questions
          .map((q, idx) => {
            const ans = R.answers[q.id];
            const cardState = ans ? `state-${ans.status}` : '';
            const hintOpen = R.hintsOpen.has(q.id);
            return `
              <article class="rapid-q-card ${cardState}" data-rapid-card="${escapeHtml(q.id)}">
                <div class="question-meta-row">
                  <span class="meta-chip">#${idx + 1}</span>
                  <span class="meta-chip">${escapeHtml(q.labShortTitle || '')}</span>
                  <span class="meta-chip ${getQuestionTypeChipClass(q)}">${escapeHtml(getQuestionTypeLabel(q))}</span>
                  <span class="meta-chip diff-${escapeHtml(q.difficulty || 'medium')}">${escapeHtml(getDifficultyLabel(q.difficulty))}</span>
                </div>

                <h3 class="question-prompt-text" style="font-size:1.06rem;margin-bottom:10px;">
                  ${formatPromptText(getQuestionText(q))}
                </h3>

                ${q.code ? renderCodeBlock(q.code) : ''}

                ${
                  hintOpen && q.hint
                    ? `<div class="hint-banner"><span>💡</span><div><strong>Pista:</strong> ${formatPromptText(q.hint)}</div></div>`
                    : ''
                }

                ${renderRapidQuestionBody(q, ans)}

                ${
                  ans
                    ? `
                  <div class="inline-feedback ${ans.status === 'correct' ? 'is-correct' : 'is-wrong'}">
                    <div class="inline-feedback-title">
                      ${
                        ans.status === 'correct'
                          ? '✅ ¡Correcto! +10 XP'
                          : ans.status === 'skipped'
                            ? '⏭️ Saltada'
                            : '❌ Incorrecto'
                      }
                    </div>
                    ${
                      ans.status !== 'correct'
                        ? `<div style="margin-bottom:4px;"><strong>Respuesta correcta:</strong> ${formatPromptText(getCorrectAnswerSummary(q))}</div>`
                        : ''
                    }
                    ${q.explanation ? `<div>${formatPromptText(q.explanation)}</div>` : ''}
                  </div>
                `
                    : `
                  <div class="rapid-q-footer">
                    <div>
                      ${
                        q.hint
                          ? `<button type="button" class="btn btn-surface btn-sm" data-rapid-hint="${escapeHtml(q.id)}">
                              💡 ${hintOpen ? 'Ocultar pista' : 'Ver pista'}
                             </button>`
                          : ''
                      }
                    </div>
                    <button type="button" class="btn btn-ghost btn-sm" data-rapid-skip="${escapeHtml(q.id)}">
                      Saltar ⏭️
                    </button>
                  </div>
                `
                }
              </article>
            `;
          })
          .join('');

  container.innerHTML = `
    <div class="view-header">
      <h1 class="view-title">⚡ Modo Rápido — Todas a la vez</h1>
      <p class="view-subtitle">Filtra por Lab, dificultad o tipo y responde con corrección instantánea.</p>
    </div>

    <div class="rapid-sticky-bar">
      <div class="rapid-controls-row">
        <select class="control-select" id="rapidLabSel" aria-label="Filtrar por Laboratorio">
          <option value="all" ${R.lab === 'all' ? 'selected' : ''}>Todos los Labs</option>
          ${labs
            .map(
              (l) =>
                `<option value="${escapeHtml(l.id)}" ${R.lab === l.id ? 'selected' : ''}>${escapeHtml(l.shortTitle || l.title)}</option>`
            )
            .join('')}
        </select>
        <select class="control-select" id="rapidDiffSel" aria-label="Filtrar por Dificultad">
          <option value="all" ${R.difficulty === 'all' ? 'selected' : ''}>Todas las dificultades</option>
          <option value="easy" ${R.difficulty === 'easy' ? 'selected' : ''}>Fácil</option>
          <option value="medium" ${R.difficulty === 'medium' ? 'selected' : ''}>Media</option>
          <option value="hard" ${R.difficulty === 'hard' ? 'selected' : ''}>Difícil</option>
        </select>
        <select class="control-select" id="rapidTypeSel" aria-label="Filtrar por Tipo">
          <option value="all" ${R.type === 'all' ? 'selected' : ''}>Todos los tipos</option>
          <option value="fill-theory" ${R.type === 'fill-theory' ? 'selected' : ''}>✍️ Completar Teoría</option>
          <option value="fill-code" ${R.type === 'fill-code' ? 'selected' : ''}>💻 Completar Código</option>
          <option value="mcq" ${R.type === 'mcq' ? 'selected' : ''}>Opción múltiple</option>
          <option value="code" ${R.type === 'code' ? 'selected' : ''}>Análisis de código</option>
          <option value="tf" ${R.type === 'tf' ? 'selected' : ''}>Verdadero / Falso</option>
          <option value="order" ${R.type === 'order' ? 'selected' : ''}>Ordenar pasos</option>
          <option value="match" ${R.type === 'match' ? 'selected' : ''}>Emparejar</option>
        </select>
        <input
          type="search"
          class="control-input"
          id="rapidSearchInp"
          value="${escapeHtml(R.search)}"
          placeholder="Buscar tema, API o palabra..."
          aria-label="Buscar preguntas"
        />
      </div>

      <div class="rapid-scorebar">
        <div class="rapid-counters">
          <span class="cnt-ok">✓ Correctas: ${okCount}</span>
          <span class="cnt-bad">✗ Incorrectas: ${badCount}</span>
          <span class="cnt-left">• Restantes: ${leftCount}</span>
          <label class="rapid-strict-toggle ${isRapidHideChips() ? 'is-on' : ''}" title="Oculta el banco de palabras en preguntas de completar">
            <input type="checkbox" id="rapidStrictChk" ${isRapidHideChips() ? 'checked' : ''} />
            <span>✍️ Sin fichas (escrito)</span>
          </label>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" class="btn btn-surface btn-sm" data-rapid-reset>↺ Limpiar</button>
          <button type="button" class="btn btn-green btn-sm" data-rapid-finish ${okCount + badCount === 0 ? 'disabled' : ''}>
            💾 Terminar y Guardar
          </button>
        </div>
      </div>
    </div>

    <div class="rapid-list">${cardsHtml}</div>
  `;

  // Wire filter controls cleanly
  document.getElementById('rapidLabSel')?.addEventListener('change', (e) => {
    AppState.rapid.lab = e.target.value;
    renderRapidView();
  });
  document.getElementById('rapidDiffSel')?.addEventListener('change', (e) => {
    AppState.rapid.difficulty = e.target.value;
    renderRapidView();
  });
  document.getElementById('rapidTypeSel')?.addEventListener('change', (e) => {
    AppState.rapid.type = e.target.value;
    renderRapidView();
  });
  document.getElementById('rapidStrictChk')?.addEventListener('change', (e) => {
    AppState.rapid.hideChips = Boolean(e.target.checked);
    AppState.rapid.chipsRevealed.clear();
    SoundEngine.playTap();
    renderRapidView();
  });
  const searchEl = document.getElementById('rapidSearchInp');
  if (searchEl) {
    searchEl.addEventListener('input', (e) => {
      const pos = e.target.selectionStart;
      AppState.rapid.search = e.target.value;
      renderRapidView();
      const nextEl = document.getElementById('rapidSearchInp');
      if (nextEl) {
        nextEl.focus();
        nextEl.setSelectionRange(pos, pos);
      }
    });
  }
}

function recordRapidAnswer(q, isCorrect, extra = {}) {
  const xp = isCorrect ? 10 : 0;
  AppState.rapid.answers[q.id] = {
    status: isCorrect ? 'correct' : 'wrong',
    ...extra,
  };
  if (isCorrect) SoundEngine.playCorrect(1);
  else SoundEngine.playWrong();

  const newly = Storage.recordAnswer(q.id, isCorrect, xp, { labId: q.labId });
  if (newly.length) announceAchievements(newly);
  syncGlobalStats();
  renderRapidView();
}

function finishRapidSession() {
  const entries = Object.values(AppState.rapid.answers).filter(
    (a) => a.status === 'correct' || a.status === 'wrong'
  );
  if (entries.length === 0) return;

  const correct = entries.filter((a) => a.status === 'correct').length;
  const total = entries.length;
  const score = Math.round((correct / total) * 100);
  const durationSec = Math.round((Date.now() - AppState.rapid.startedAt) / 1000);
  const course = getCurrentCourse();
  const scopeLab = AppState.rapid.lab === 'all' ? null : getLabById(AppState.rapid.lab, course?.id);
  const scopeLabel = `Modo Rápido · ${scopeLab ? scopeLab.shortTitle : (course?.shortLabel || course?.title || 'Curso')}`;

  const newly = Storage.recordSession({
    mode: 'rapid',
    scopeId: AppState.rapid.lab,
    scopeLabel,
    score,
    correct,
    total,
    xpEarned: correct * 10 + 15,
    bonusXp: 15,
    durationSec,
    maxCombo: 0,
  });

  SoundEngine.playFanfare();
  if (newly.length) announceAchievements(newly);

  showToast(`Sesión guardada: ${correct}/${total} (${score}%) +15 XP bonus`, 'success', '💾');
  AppState.rapid.answers = {};
  AppState.rapid.orderState = {};
  AppState.rapid.matchState = {};
  AppState.rapid.chipsRevealed.clear();
  AppState.rapid.fillDrafts = {};
  AppState.rapid.startedAt = Date.now();
  syncGlobalStats();
  renderRapidView();
}

/* ==========================================================================
   10. VIEW 5 — SIMULACRO CRONOMETRADO DE EXAMEN
   ========================================================================== */

function stopExamTimer() {
  if (AppState.exam.timerId) {
    clearInterval(AppState.exam.timerId);
    AppState.exam.timerId = null;
  }
}

function getExamQuestionPool(scope, format = 'mixed', courseId = getActiveCourseId()) {
  const all = getAllQuestions(scope, courseId);
  if (format === 'written-theory' || format === 'written') {
    return all.filter((q) => q.type === 'fill' && getFillSubtype(q) === 'theory');
  }
  if (format === 'written-code') {
    return all.filter((q) => q.type === 'fill' && getFillSubtype(q) === 'code');
  }
  return all;
}

function isWrittenExamFormat(format) {
  return format === 'written-theory' || format === 'written-code' || format === 'written';
}

function startExamSession() {
  const E = AppState.exam;
  const courseId = getActiveCourseId();
  const activeFormat = getResolvedExamFormat(courseId);
  E.format = activeFormat;
  const pool = shuffleArray(getExamQuestionPool(E.scope, activeFormat, courseId));
  if (pool.length === 0) {
    showToast(
      activeFormat === 'written-theory'
        ? 'No hay preguntas escritas de teoría en este alcance.'
        : activeFormat === 'written-code'
          ? 'No hay preguntas escritas de código en este alcance.'
          : 'No hay preguntas en este alcance.',
      'error',
      '⚠️'
    );
    return;
  }

  const picked = pool.slice(0, Math.min(E.length, pool.length));
  E.questions = picked;
  E.currentIndex = 0;
  E.answers = {};
  E.flagged = new Set();
  E.orderBank = {};
  E.matchMeta = {};
  E.remainingSec = E.minutes * 60;
  E.startedAt = Date.now();
  E.report = null;
  E.reviewFilter = 'all';
  E.phase = 'active';

  for (const q of picked) {
    if (q.type === 'order' && Array.isArray(q.items)) {
      let sh = shuffleArray(q.items.map((_, i) => i));
      if (sh.length > 1 && sh.every((v, i) => v === i)) [sh[0], sh[1]] = [sh[1], sh[0]];
      E.orderBank[q.id] = sh;
    }
    if (q.type === 'match' && Array.isArray(q.pairs)) {
      let right = shuffleArray(q.pairs.map((p, idx) => ({ idx, text: p.right })));
      if (right.length > 1 && right.every((it, i) => it.idx === i)) {
        [right[0], right[1]] = [right[1], right[0]];
      }
      E.matchMeta[q.id] = { right };
    }
  }

  stopExamTimer();
  E.timerId = setInterval(() => {
    if (AppState.exam.phase !== 'active') {
      stopExamTimer();
      return;
    }
    AppState.exam.remainingSec = Math.max(0, AppState.exam.remainingSec - 1);
    const timerEl = document.getElementById('examTimerDisplay');
    if (timerEl) {
      timerEl.textContent = `⏱️ ${formatDuration(AppState.exam.remainingSec)}`;
      timerEl.classList.toggle('warn-orange', AppState.exam.remainingSec <= 300 && AppState.exam.remainingSec > 60);
      timerEl.classList.toggle('warn-red', AppState.exam.remainingSec <= 60);
    }
    if (AppState.exam.remainingSec <= 0) {
      stopExamTimer();
      showToast('⏰ ¡Tiempo agotado! Entregando examen...', 'gold', '⏰');
      submitExam();
    }
  }, 1000);

  SoundEngine.playTap();
  renderExamView();
}

function isExamQuestionAnswered(q) {
  const ans = AppState.exam.answers[q.id];
  if (ans === undefined || ans === null) return false;
  if (q.type === 'fill') return String(ans).trim().length > 0;
  if (q.type === 'order') return Array.isArray(ans) && ans.length === (q.items?.length || 0);
  if (q.type === 'match') {
    return typeof ans === 'object' && Object.keys(ans).length === (q.pairs?.length || 0);
  }
  return true;
}

function evaluateExamAnswer(q, ans) {
  if (ans === undefined || ans === null) return false;
  if (q.type === 'mcq' || q.type === 'code') return Number(ans) === Number(q.answer);
  if (q.type === 'tf') return Boolean(ans) === Boolean(q.answer);
  if (q.type === 'fill') return checkFillAnswer(String(ans), getFillAccepted(q));
  if (q.type === 'order') {
    return (
      Array.isArray(ans) &&
      ans.length === (q.items?.length || 0) &&
      ans.every((origIdx, pos) => origIdx === pos)
    );
  }
  if (q.type === 'match') {
    if (typeof ans !== 'object') return false;
    const pairs = q.pairs || [];
    return pairs.every((_, idx) => Number(ans[idx]) === idx);
  }
  return false;
}

function formatUserExamAnswer(q, ans) {
  if (ans === undefined || ans === null || ans === '') return 'Sin responder';
  if (q.type === 'mcq' || q.type === 'code') {
    return q.options?.[Number(ans)] ?? 'Sin responder';
  }
  if (q.type === 'tf') return Boolean(ans) ? 'Verdadero' : 'Falso';
  if (q.type === 'fill') return String(ans);
  if (q.type === 'order') {
    if (!Array.isArray(ans) || ans.length === 0) return 'Sin responder';
    return ans.map((origIdx, pos) => `${pos + 1}. ${q.items?.[origIdx] || ''}`).join(' → ');
  }
  if (q.type === 'match') {
    if (typeof ans !== 'object' || Object.keys(ans).length === 0) return 'Sin responder';
    return (q.pairs || [])
      .map((p, idx) => {
        const chosenRightIdx = ans[idx];
        const chosenText =
          chosenRightIdx !== undefined ? q.pairs?.[chosenRightIdx]?.right || '?' : '(sin emparejar)';
        return `${p.left} ↔ ${chosenText}`;
      })
      .join(' · ');
  }
  return String(ans);
}

function submitExam() {
  stopExamTimer();
  const E = AppState.exam;
  const total = E.questions.length;
  const durationSec = Math.round((Date.now() - E.startedAt) / 1000);

  let correct = 0;
  const labStats = {};
  const details = [];

  for (const q of E.questions) {
    const ans = E.answers[q.id];
    const ok = evaluateExamAnswer(q, ans);
    if (ok) correct++;

    const lId = q.labId || 'general';
    if (!labStats[lId]) {
      labStats[lId] = {
        labId: lId,
        label: q.labShortTitle || q.labTitle || lId,
        color: q.labColor || '#1cb0f6',
        correct: 0,
        total: 0,
      };
    }
    labStats[lId].total++;
    if (ok) labStats[lId].correct++;

    Storage.recordAnswer(q.id, ok, ok ? 10 : 0, { labId: q.labId });
    details.push({
      q,
      userAnswer: ans,
      isCorrect: ok,
    });
  }

  const score = total > 0 ? Math.round((correct / total) * 100) : 0;
  const passed = score >= 70;
  const bonusXp = passed ? 40 : 15;
  const course = getCurrentCourse();
  const scopeLab = E.scope === 'all' ? null : getLabById(E.scope, course?.id);
  const examPrefix =
    E.format === 'written-theory' || E.format === 'written'
      ? 'Simulacro Escrito (Teoría)'
      : E.format === 'written-code'
        ? 'Simulacro Escrito (Código)'
        : 'Simulacro';
  const scopeLabel = `${examPrefix} · ${scopeLab ? scopeLab.shortTitle : (course?.shortLabel || course?.title || 'Curso')}`;

  const newly = Storage.recordSession({
    mode: 'exam',
    scopeId: E.scope,
    scopeLabel,
    score,
    correct,
    total,
    xpEarned: correct * 10 + bonusXp,
    bonusXp,
    durationSec,
    maxCombo: 0,
  });

  if (passed) SoundEngine.playFanfare();
  else SoundEngine.playWrong();
  if (newly.length) announceAchievements(newly);

  E.report = {
    score,
    passed,
    correct,
    total,
    durationSec,
    xpEarned: correct * 10 + bonusXp,
    labBreakdown: Object.values(labStats),
    details,
  };
  E.phase = 'report';
  syncGlobalStats();
  renderExamView();
}

function renderExamQuestionInput(q) {
  const E = AppState.exam;
  const ans = E.answers[q.id];

  if (q.type === 'mcq' || q.type === 'code') {
    return `
      <div class="options-grid">
        ${(q.options || [])
          .map(
            (opt, idx) => `
          <button type="button" class="option-card ${ans === idx ? 'selected' : ''}" data-exam-mcq="${idx}">
            <span class="key-badge">${idx + 1}</span>
            <span class="option-text">${formatPromptText(opt)}</span>
          </button>
        `
          )
          .join('')}
      </div>
    `;
  }

  if (q.type === 'tf') {
    return `
      <div class="options-grid tf-grid">
        ${[
          { val: true, label: '✅ Verdadero' },
          { val: false, label: '❌ Falso' },
        ]
          .map(
            (it) => `
          <button type="button" class="option-card tf-card ${ans === it.val ? 'selected' : ''}" data-exam-tf="${it.val}">
            <span>${it.label}</span>
          </button>
        `
          )
          .join('')}
      </div>
    `;
  }

  if (q.type === 'fill') {
    const val = typeof ans === 'string' ? ans : '';
    const wordBank = Array.isArray(q.wordBank) ? q.wordBank : [];
    const isTheory = getFillSubtype(q) === 'theory';
    const hideChips = isWrittenExamFormat(E.format) || Storage.getSettings().strictWritten;
    return `
      <div class="fill-arena">
        ${
          hideChips
            ? `
          <div class="strict-written-bar">
            <span class="strict-written-badge">${isTheory ? '✍️ Examen Escrito · Teoría — responde de memoria (sin fichas)' : '💻 Examen Escrito · Código — responde de memoria (sin fichas)'}</span>
          </div>
        `
            : ''
        }
        <input
          type="text"
          id="examFillInput"
          class="${isTheory ? 'fill-input is-theory' : 'fill-input'}"
          value="${escapeHtml(val)}"
          placeholder="${hideChips ? (isTheory ? 'Escribe el concepto de memoria...' : 'Escribe la sintaxis/código de memoria...') : 'Escribe tu respuesta aquí...'}"
          autocomplete="off"
          spellcheck="false"
        />
        ${
          !hideChips && wordBank.length > 0
            ? `<div class="word-bank wordbank-chips">
                ${wordBank
                  .map(
                    (w) =>
                      `<button type="button" class="word-chip ${val.trim() === String(w).trim() ? 'selected' : ''}" data-exam-fill-word="${escapeHtml(w)}">${escapeHtml(w)}</button>`
                  )
                  .join('')}
              </div>`
            : ''
        }
      </div>
    `;
  }

  if (q.type === 'order') {
    const placed = Array.isArray(ans) ? ans : [];
    const placedSet = new Set(placed);
    const bank = E.orderBank[q.id] || (q.items || []).map((_, i) => i);
    const items = q.items || [];
    return `
      <div class="order-arena">
        <div class="order-actions-row">
          <span class="wordbank-label">Tu orden (${placed.length}/${items.length}):</span>
          ${placed.length > 0 ? `<button type="button" class="btn btn-ghost btn-sm" data-exam-order-reset>↺ Reiniciar</button>` : ''}
        </div>
        <div class="order-slots-box">
          ${
            placed.length === 0
              ? `<div class="order-empty-hint">Selecciona los pasos abajo en el orden correcto.</div>`
              : placed
                  .map(
                    (origIdx, pos) => `
                  <button type="button" class="order-tile is-placed" data-exam-order-rm="${pos}">
                    <span class="order-num">${pos + 1}</span>
                    <span>${formatPromptText(items[origIdx])}</span>
                  </button>
                `
                  )
                  .join('')
          }
        </div>
        <div class="order-bank">
          ${bank
            .map((origIdx) => {
              const used = placedSet.has(origIdx);
              return `
                <button type="button" class="order-tile ${used ? 'is-used' : ''}" data-exam-order-add="${origIdx}" ${used ? 'disabled' : ''}>
                  <span>${formatPromptText(items[origIdx])}</span>
                </button>
              `;
            })
            .join('')}
        </div>
      </div>
    `;
  }

  if (q.type === 'match') {
    const map = typeof ans === 'object' && ans !== null ? ans : {};
    const rightOptions = E.matchMeta[q.id]?.right || (q.pairs || []).map((p, i) => ({ idx: i, text: p.right }));
    return `
      <div style="display:flex;flex-direction:column;gap:12px;margin-top:12px;">
        ${(q.pairs || [])
          .map((pair, leftIdx) => {
            const selectedRight = map[leftIdx];
            return `
              <div style="padding:12px;border-radius:14px;background:var(--surface-alt);border:2px solid var(--border);display:flex;flex-direction:column;gap:8px;">
                <div style="font-weight:800;color:var(--text-strong);">${formatPromptText(pair.left)}</div>
                <select class="control-select" data-exam-match-select="${leftIdx}">
                  <option value="">-- Selecciona su función --</option>
                  ${rightOptions
                    .map(
                      (r) =>
                        `<option value="${r.idx}" ${Number(selectedRight) === r.idx ? 'selected' : ''}>${escapeHtml(r.text)}</option>`
                    )
                    .join('')}
                </select>
              </div>
            `;
          })
          .join('')}
      </div>
    `;
  }

  return '';
}

function renderExamView() {
  const container = document.getElementById('view-exam');
  if (!container) return;

  const E = AppState.exam;
  const course = getCurrentCourse();
  const courseId = course?.id || DEFAULT_COURSE_ID;
  const courseLabel = course?.shortLabel || course?.title || 'Curso';
  const labs = getLabsForCourse(courseId);

  if (E.phase === 'config') {
    if (E.scope !== 'all' && !labs.some((l) => l.id === E.scope)) {
      E.scope = 'all';
    }
    const activeFormat = getResolvedExamFormat(courseId);
    const availableCount = getExamQuestionPool(E.scope, activeFormat, courseId).length;
    const actualCount = Math.min(E.length, availableCount);
    const totalAllForFormat = getExamQuestionPool('all', activeFormat, courseId).length;
    const totalMixed = getAllQuestions('all', courseId).length;
    const totalTheory = getExamQuestionPool('all', 'written-theory', courseId).length;
    const totalCode = getExamQuestionPool('all', 'written-code', courseId).length;

    const presets = [];
    if (totalTheory > 0) {
      presets.push({
        badge: 'TEORÍA',
        badgeCls: 'badge-coral',
        title: 'Examen Escrito · Teoría',
        meta: `${Math.min(15, totalTheory)} Pregs. · 15 min`,
        format: 'written-theory',
        length: Math.min(15, totalTheory),
        minutes: 15,
      });
    } else {
      presets.push({
        badge: 'RÁPIDO',
        badgeCls: 'badge-coral',
        title: 'Simulacro Rápido',
        meta: `${Math.min(15, totalMixed)} Pregs. · 15 min`,
        format: 'mixed',
        length: Math.min(15, totalMixed),
        minutes: 15,
      });
    }

    if (totalCode > 0) {
      presets.push({
        badge: 'CÓDIGO',
        badgeCls: 'badge-amber',
        title: 'Examen Escrito · Código',
        meta: `${Math.min(15, totalCode)} Pregs. · 15 min`,
        format: 'written-code',
        length: Math.min(15, totalCode),
        minutes: 15,
      });
    } else {
      presets.push({
        badge: 'ESTÁNDAR',
        badgeCls: 'badge-amber',
        title: 'Simulacro Estándar',
        meta: `${Math.min(25, totalMixed)} Pregs. · 25 min`,
        format: 'mixed',
        length: Math.min(25, totalMixed),
        minutes: 25,
      });
    }

    presets.push({
      badge: 'MIXTO',
      badgeCls: 'badge-green',
      title: 'Simulacro Completo',
      meta: `${Math.min(40, totalMixed)} Pregs. · 40 min`,
      format: 'mixed',
      length: Math.min(40, totalMixed),
      minutes: 40,
    });

    const recentExams = (Storage.getState().history || [])
      .filter((h) => h.mode === 'exam')
      .slice(0, 5);

    const recentExamsHtml =
      recentExams.length === 0
        ? `<p class="exam-recent-empty">Aún no has dado ningún simulacro.</p>`
        : `
          <div class="exam-recent-list">
            ${recentExams
              .map((h) => {
                const passed = (h.accuracy || 0) >= 70;
                return `
                  <div class="exam-recent-row">
                    <div class="exam-recent-left">
                      <span class="exam-recent-dot ${passed ? 'is-pass' : 'is-fail'}"></span>
                      <div>
                        <div class="exam-recent-scope">${escapeHtml(h.scopeLabel || 'Simulacro')}</div>
                        <div class="exam-recent-date">${escapeHtml(formatDateShort(h.date))} · ${formatDuration(h.durationSec)}</div>
                      </div>
                    </div>
                    <div class="exam-recent-right">
                      <span class="exam-recent-score ${passed ? 'is-pass' : 'is-fail'}">${h.accuracy}%</span>
                      <span class="exam-recent-frac">${h.correct}/${h.total}</span>
                    </div>
                  </div>
                `;
              })
              .join('')}
          </div>
        `;

    const formatSummaryLabel =
      activeFormat === 'written-theory'
        ? 'escritas de teoría'
        : activeFormat === 'written-code'
          ? 'escritas de código'
          : 'aleatorias mixtas';

    container.innerHTML = `
      <div class="exam-arena">
        <div class="view-header">
          <h1 class="view-title">Simulacro de Examen</h1>
          <p class="view-subtitle">Evalúate en condiciones reales para <strong>${escapeHtml(course?.title || 'tu curso')}</strong> con reloj en vivo y reporte detallado.</p>
        </div>

        <div class="exam-preset-grid">
          ${presets
            .map(
              (p) => `
            <article class="exam-preset-card">
              <span class="exam-preset-badge ${p.badgeCls}">${p.badge}</span>
              <h2 class="exam-preset-title">${escapeHtml(p.title)}</h2>
              <div class="exam-preset-meta">${escapeHtml(p.meta)}</div>
              <button
                type="button"
                class="btn btn-surface btn-sm btn-block exam-preset-cta"
                data-exam-preset="${escapeHtml(p.format)}|${p.length}|${p.minutes}"
                ${p.length === 0 ? 'disabled' : ''}
              >
                INICIAR
              </button>
            </article>
          `
            )
            .join('')}
        </div>

        <div class="exam-custom-wrap">
          <button
            type="button"
            class="exam-custom-toggle ${E.customizeOpen ? 'is-open' : ''}"
            data-exam-toggle-custom
            aria-expanded="${E.customizeOpen ? 'true' : 'false'}"
          >
            <span>⚙️ Personalizar simulacro (formato, lab, tiempo)</span>
            <span class="exam-custom-caret" aria-hidden="true">${E.customizeOpen ? '▴' : '▾'}</span>
          </button>

          ${
            E.customizeOpen
              ? `
            <div class="exam-config-card">
              <div>
                <div class="config-group-label">1. Formato</div>
                <div class="choice-pills">
                  ${
                    totalTheory > 0
                      ? `<button type="button" class="choice-pill ${activeFormat === 'written-theory' ? 'active' : ''}" data-exam-format="written-theory">✍️ Escrito Teoría (${totalTheory})</button>`
                      : ''
                  }
                  ${
                    totalCode > 0
                      ? `<button type="button" class="choice-pill ${activeFormat === 'written-code' ? 'active' : ''}" data-exam-format="written-code">💻 Escrito Código (${totalCode})</button>`
                      : ''
                  }
                  <button type="button" class="choice-pill ${activeFormat === 'mixed' ? 'active' : ''}" data-exam-format="mixed">🎯 Mixto (${totalMixed})</button>
                </div>
              </div>

              <div>
                <div class="config-group-label">2. Alcance</div>
                <div class="choice-pills">
                  <button type="button" class="choice-pill ${E.scope === 'all' ? 'active' : ''}" data-exam-scope="all">
                    🌟 Todo ${escapeHtml(courseLabel)} (${totalAllForFormat})
                  </button>
                  ${labs
                    .map((l) => {
                      const cnt = getExamQuestionPool(l.id, activeFormat, courseId).length;
                      return `
                    <button type="button" class="choice-pill ${E.scope === l.id ? 'active' : ''}" data-exam-scope="${escapeHtml(l.id)}">
                      ${escapeHtml(l.icon || '📘')} ${escapeHtml(l.shortTitle)} (${cnt})
                    </button>
                  `;
                    })
                    .join('')}
                </div>
              </div>

              <div class="exam-custom-split">
                <div>
                  <div class="config-group-label">3. Preguntas</div>
                  <div class="choice-pills">
                    ${[15, 25, 40]
                      .map(
                        (n) => `
                      <button type="button" class="choice-pill ${E.length === n ? 'active' : ''}" data-exam-length="${n}">
                        ${n} preg.
                      </button>
                    `
                      )
                      .join('')}
                  </div>
                </div>

                <div>
                  <div class="config-group-label">4. Tiempo Límite</div>
                  <div class="choice-pills">
                    ${[15, 25, 40]
                      .map(
                        (m) => `
                      <button type="button" class="choice-pill ${E.minutes === m ? 'active' : ''}" data-exam-minutes="${m}">
                        ⏱️ ${m} min
                      </button>
                    `
                      )
                      .join('')}
                  </div>
                </div>
              </div>

              <div class="exam-custom-footer">
                <span class="exam-custom-summary">
                  <strong>${actualCount}</strong> preguntas ${formatSummaryLabel} · Aprobatorio: <strong>70%</strong>
                </span>
                <button type="button" class="btn btn-coral" data-exam-start ${actualCount === 0 ? 'disabled' : ''}>
                  Iniciar Simulacro (${actualCount})
                </button>
              </div>
            </div>
          `
              : ''
          }
        </div>

        <section class="exam-recent-box" aria-label="Mis intentos recientes">
          <div class="exam-recent-kicker">MIS INTENTOS RECIENTES</div>
          ${recentExamsHtml}
        </section>
      </div>
    `;
    return;
  }

  if (E.phase === 'active') {
    const q = E.questions[E.currentIndex];
    const answeredCount = E.questions.filter((item) => isExamQuestionAnswered(item)).length;
    const isFlagged = E.flagged.has(q.id);
    const warnCls =
      E.remainingSec <= 60 ? 'warn-red' : E.remainingSec <= 300 ? 'warn-orange' : '';

    container.innerHTML = `
      <div class="exam-active-header">
        <div>
          <div style="font-size:1.05rem;font-weight:900;color:var(--text-strong);display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <span>Pregunta ${E.currentIndex + 1} de ${E.questions.length}</span>
            ${
              E.format === 'written-theory' || E.format === 'written'
                ? `<span class="hud-pill hud-strict">✍️ Escrito · Teoría</span>`
                : E.format === 'written-code'
                  ? `<span class="hud-pill hud-strict">💻 Escrito · Código</span>`
                  : ''
            }
          </div>
          <div style="font-size:0.8rem;font-weight:800;color:var(--text-muted);">
            Respondidas: <span id="examAnsweredCount">${answeredCount}</span>/${E.questions.length} · Marcadas: ${E.flagged.size}
          </div>
        </div>
        <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
          <span id="examTimerDisplay" class="exam-timer ${warnCls}">⏱️ ${formatDuration(E.remainingSec)}</span>
          <button type="button" class="btn btn-red btn-sm" data-exam-submit-ask>Entregar Examen</button>
        </div>
      </div>

      <div class="exam-nav-grid" aria-label="Navegador de preguntas">
        ${E.questions
          .map((item, idx) => {
            const cls = [
              'exam-q-pill',
              idx === E.currentIndex ? 'is-current' : '',
              isExamQuestionAnswered(item) ? 'is-answered' : '',
              E.flagged.has(item.id) ? 'is-flagged' : '',
            ].join(' ');
            return `<button type="button" class="${cls}" data-exam-jump="${idx}">${idx + 1}</button>`;
          })
          .join('')}
      </div>

      <div class="exam-question-card">
        <div class="question-meta-row">
          <span class="meta-chip">${escapeHtml(q.labShortTitle || '')}</span>
          <span class="meta-chip ${getQuestionTypeChipClass(q)}">${escapeHtml(getQuestionTypeLabel(q))}</span>
          <span class="meta-chip diff-${escapeHtml(q.difficulty || 'medium')}">${escapeHtml(getDifficultyLabel(q.difficulty))}</span>
        </div>

        <h2 class="question-prompt-text" style="margin-bottom:12px;">${formatPromptText(getQuestionText(q))}</h2>
        ${q.code ? renderCodeBlock(q.code) : ''}
        ${renderExamQuestionInput(q)}

        <div class="exam-nav-footer">
          <button type="button" class="btn btn-surface btn-sm" data-exam-prev ${E.currentIndex === 0 ? 'disabled' : ''}>
            ← Anterior
          </button>
          <button type="button" class="btn ${isFlagged ? 'btn-orange' : 'btn-surface'} btn-sm" data-exam-flag>
            🚩 ${isFlagged ? 'Marcada para revisar' : 'Marcar para revisar'}
          </button>
          ${
            E.currentIndex + 1 >= E.questions.length
              ? `<button type="button" class="btn btn-green btn-sm" data-exam-submit-ask>Entregar Examen ✓</button>`
              : `<button type="button" class="btn btn-blue btn-sm" data-exam-next>Siguiente →</button>`
          }
        </div>
      </div>
    `;

    // Bind input/select events for active exam question
    const fillInp = document.getElementById('examFillInput');
    if (fillInp) {
      fillInp.addEventListener('input', (e) => {
        E.answers[q.id] = e.target.value;
        const curPill = container.querySelector(`[data-exam-jump="${E.currentIndex}"]`);
        if (curPill) curPill.classList.toggle('is-answered', isExamQuestionAnswered(q));
        const cntEl = document.getElementById('examAnsweredCount');
        if (cntEl) {
          cntEl.textContent = String(E.questions.filter((item) => isExamQuestionAnswered(item)).length);
        }
      });
      if (isWrittenExamFormat(E.format) || Storage.getSettings().strictWritten) {
        requestAnimationFrame(() => {
          fillInp.focus({ preventScroll: true });
          const len = fillInp.value.length;
          try {
            fillInp.setSelectionRange(len, len);
          } catch {}
        });
      }
    }
    container.querySelectorAll('[data-exam-match-select]').forEach((sel) => {
      sel.addEventListener('change', (e) => {
        const leftIdx = Number(sel.dataset.examMatchSelect);
        const cur = typeof E.answers[q.id] === 'object' && E.answers[q.id] ? { ...E.answers[q.id] } : {};
        if (e.target.value === '') delete cur[leftIdx];
        else cur[leftIdx] = Number(e.target.value);
        E.answers[q.id] = cur;
        renderExamView();
      });
    });
    return;
  }

  // Report Phase
  const R = E.report;
  if (!R) return;
  const filteredDetails =
    E.reviewFilter === 'wrong'
      ? R.details.filter((d) => !d.isCorrect)
      : R.details;

  container.innerHTML = `
    <div class="exam-report-hero">
      <div style="display:flex;justify-content:center;margin-bottom:10px;">
        ${renderPueBot(R.passed ? 'excited' : 'oops', 86)}
      </div>
      <div class="exam-stamp ${R.passed ? 'stamp-pass' : 'stamp-fail'}">
        ${R.passed ? '✅ APROBADO' : '❌ POR REFORZAR'}
      </div>
      <h1 class="results-title">${R.score}% (${R.correct}/${R.total})</h1>
      <p class="results-subtitle">
        Tiempo usado: ${formatDuration(R.durationSec)} · XP ganados: +${R.xpEarned} XP
      </p>
      <div style="margin-top:18px;display:flex;justify-content:center;gap:10px;flex-wrap:wrap;">
        <button type="button" class="btn btn-green" data-exam-new>🔄 Nuevo Simulacro</button>
        <button type="button" class="btn btn-red" data-quick-action="practice-mistakes">🩹 Repasar Errores</button>
        <button type="button" class="btn btn-surface" data-nav="path">🗺️ Volver a la Ruta</button>
      </div>
    </div>

    <div class="breakdown-card">
      <h3 style="font-size:1.05rem;font-weight:900;color:var(--text-strong);">📊 Rendimiento por Laboratorio</h3>
      ${R.labBreakdown
        .map((row) => {
          const pct = row.total > 0 ? Math.round((row.correct / row.total) * 100) : 0;
          return `
            <div class="breakdown-row">
              <div class="breakdown-head">
                <span>${escapeHtml(row.label)}</span>
                <span>${row.correct}/${row.total} (${pct}%)</span>
              </div>
              <div class="progress-track">
                <div class="progress-fill" style="width:${pct}%;background:${row.color}"></div>
              </div>
            </div>
          `;
        })
        .join('')}
    </div>

    <div class="breakdown-card">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:14px;">
        <h3 style="font-size:1.05rem;font-weight:900;color:var(--text-strong);">🔍 Revisión de Respuestas</h3>
        <div class="filter-bar" style="margin-bottom:0;">
          <button type="button" class="filter-pill ${E.reviewFilter === 'all' ? 'active' : ''}" data-exam-rev-filter="all">
            Todas (${R.details.length})
          </button>
          <button type="button" class="filter-pill ${E.reviewFilter === 'wrong' ? 'active' : ''}" data-exam-rev-filter="wrong">
            Falladas (${R.details.filter((d) => !d.isCorrect).length})
          </button>
        </div>
      </div>

      ${
        filteredDetails.length === 0
          ? `<p style="font-weight:800;color:var(--green-text);">¡Sin errores que revisar! Dominio total 💎</p>`
          : filteredDetails
              .map(
                (item, i) => `
            <details class="review-item ${item.isCorrect ? 'rev-correct' : 'rev-wrong'}" ${!item.isCorrect ? 'open' : ''}>
              <summary style="cursor:pointer;font-weight:800;color:var(--text-strong);">
                ${item.isCorrect ? '✅' : '❌'} #${i + 1} · ${escapeHtml(item.q.labShortTitle || '')} — ${formatPromptText(getQuestionText(item.q))}
              </summary>
              <div style="margin-top:10px;font-size:0.9rem;font-weight:700;">
                ${item.q.code ? renderCodeBlock(item.q.code) : ''}
                <p><strong>Tu respuesta:</strong> ${formatPromptText(formatUserExamAnswer(item.q, item.userAnswer))}</p>
                ${
                  !item.isCorrect
                    ? `<p style="color:var(--green-text);margin-top:4px;"><strong>Respuesta correcta:</strong> ${formatPromptText(getCorrectAnswerSummary(item.q))}</p>`
                    : ''
                }
                ${
                  item.q.explanation
                    ? `<p style="margin-top:6px;color:var(--text-muted);">${formatPromptText(item.q.explanation)}</p>`
                    : ''
                }
              </div>
            </details>
          `
              )
              .join('')
      }
    </div>
  `;
}

/* ==========================================================================
   11. VIEW 6 — REPASAR ERRORES (2-HIT GRADUATION QUEUE)
   ========================================================================== */

function renderMistakesView() {
  const container = document.getElementById('view-mistakes');
  if (!container) return;

  const course = getCurrentCourse();
  const courseId = course?.id || DEFAULT_COURSE_ID;
  const mistakeIds = getActiveCourseMistakeIds();
  const state = Storage.getState();
  const allQs = getAllQuestions('all', courseId);
  const qMap = new Map(allQs.map((q) => [q.id, q]));
  const mistakeQs = mistakeIds.map((id) => qMap.get(id)).filter(Boolean);

  if (mistakeQs.length === 0) {
    container.innerHTML = `
      <div class="view-header">
        <h1 class="view-title">🩹 Cola de Errores</h1>
        <p class="view-subtitle">Cada pregunta fallada llega aquí hasta que la aciertes 2 veces seguidas.</p>
      </div>
      <div class="empty-state">
        ${renderPueBot('excited', 88)}
        <div class="empty-title">¡Cola de errores limpia! 🎉</div>
        <div class="empty-sub">No tienes preguntas pendientes por reforzar. Sigue practicando en la Ruta o prueba un Simulacro de Examen.</div>
        <button type="button" class="btn btn-green" style="margin-top:8px;" data-nav="path">🗺️ Ir a la Ruta</button>
      </div>
    `;
    return;
  }

  // Group by Lab
  const groups = new Map();
  for (const q of mistakeQs) {
    const key = q.labShortTitle || q.labTitle || 'General';
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(q);
  }

  const groupsHtml = [...groups.entries()]
    .map(
      ([labLabel, qs]) => `
      <h3 class="mistake-group-title">📘 ${escapeHtml(labLabel)} (${qs.length})</h3>
      ${qs
        .map((q) => {
          const rec = state.questions[q.id] || {};
          const hits = rec.reviewHits || 0;
          return `
            <article class="mistake-card">
              <div class="mistake-card-head">
                <span class="meta-chip ${getQuestionTypeChipClass(q)}">${escapeHtml(q.sectionTitle || '')} · ${escapeHtml(getQuestionTypeLabel(q))}</span>
                <div class="hit-dots" title="Responde bien 2 veces para graduar esta pregunta">
                  <span>Dominio:</span>
                  <span class="hit-dot ${hits >= 1 ? 'filled' : ''}"></span>
                  <span class="hit-dot ${hits >= 2 ? 'filled' : ''}"></span>
                  <span>(${hits}/2)</span>
                </div>
              </div>
              <p style="font-weight:800;color:var(--text-strong);margin-bottom:8px;">
                ${formatPromptText(getQuestionText(q))}
              </p>
              <details>
                <summary style="cursor:pointer;font-size:0.84rem;font-weight:800;color:var(--blue-text);">
                  👁️ Ver solución y explicación
                </summary>
                <div style="margin-top:8px;font-size:0.88rem;font-weight:700;">
                  ${q.code ? renderCodeBlock(q.code) : ''}
                  <p style="color:var(--green-text);"><strong>Correcta:</strong> ${formatPromptText(getCorrectAnswerSummary(q))}</p>
                  ${q.explanation ? `<p style="margin-top:4px;color:var(--text-muted);">${formatPromptText(q.explanation)}</p>` : ''}
                </div>
              </details>
            </article>
          `;
        })
        .join('')}
    `
    )
    .join('');

  container.innerHTML = `
    <div class="view-header">
      <h1 class="view-title">🩹 Repasar Errores (${mistakeQs.length})</h1>
      <p class="view-subtitle">Regla de graduación: responde bien <strong>2 veces</strong> una pregunta para dominarla y sacarla de esta cola.</p>
    </div>

    <div class="mistakes-banner">
      <div style="display:flex;align-items:center;gap:14px;">
        ${renderPueBot('thinking', 64)}
        <div>
          <div style="font-size:1.1rem;font-weight:900;color:var(--red-text);">
            ${mistakeQs.length} ${mistakeQs.length === 1 ? 'pregunta esperando revancha' : 'preguntas esperando revancha'}
          </div>
          <div style="font-size:0.88rem;font-weight:700;color:var(--text-strong);">
            Ya has limpiado ${state.stats?.mistakesCleared || 0} errores en total.
          </div>
        </div>
      </div>
      <button type="button" class="btn btn-red btn-lg" data-quick-action="practice-mistakes">
        🔥 Practicar mis errores
      </button>
    </div>

    ${groupsHtml}
  `;
}

/* ==========================================================================
   12. VIEW 7 — FLASHCARDS 3D
   ========================================================================== */

function refreshFlashcardDeck(keepShuffle = false) {
  const F = AppState.flashcards;
  const courseId = getActiveCourseId();
  let cards = getAllFlashcards(F.lab, courseId);

  if (F.filterStatus === 'known') {
    cards = cards.filter((c) => Storage.getFlashcardStatus(c.id) === 'known');
  } else if (F.filterStatus === 'review') {
    cards = cards.filter((c) => Storage.getFlashcardStatus(c.id) !== 'known');
  }

  F.cards = keepShuffle ? shuffleArray(cards) : cards;
  F.index = Math.min(F.index, Math.max(0, F.cards.length - 1));
  F.flipped = false;
}

function renderFlashcardsView() {
  const container = document.getElementById('view-flashcards');
  if (!container) return;

  const F = AppState.flashcards;
  const courseId = getActiveCourseId();
  const labs = getLabsForCourse(courseId);
  if (F.lab !== 'all' && !labs.some((l) => l.id === F.lab)) {
    F.lab = 'all';
    F.cards = [];
  }
  const allScopeCards = getAllFlashcards(F.lab, courseId);
  const knownCount = allScopeCards.filter((c) => Storage.getFlashcardStatus(c.id) === 'known').length;
  const reviewCount = allScopeCards.length - knownCount;

  if (F.cards.length === 0 && allScopeCards.length > 0) {
    refreshFlashcardDeck(false);
  }

  const card = F.cards[F.index];
  const cardStatus = card ? Storage.getFlashcardStatus(card.id) : 'unseen';
  const pct = F.cards.length > 0 ? Math.round(((F.index + 1) / F.cards.length) * 100) : 0;

  container.innerHTML = `
    <div class="view-header">
      <h1 class="view-title">🃏 Flashcards 3D</h1>
      <p class="view-subtitle">Voltea con clic o <kbd class="inline-code">Espacio</kbd> · Navega con <kbd class="inline-code">←</kbd> <kbd class="inline-code">→</kbd>.</p>
    </div>

    <div class="filter-bar">
      <button type="button" class="filter-pill ${F.lab === 'all' ? 'active' : ''}" data-fc-lab="all">Todos los Labs</button>
      ${labs
        .map(
          (l) =>
            `<button type="button" class="filter-pill ${F.lab === l.id ? 'active' : ''}" data-fc-lab="${escapeHtml(l.id)}">${escapeHtml(l.icon || '📘')} ${escapeHtml(l.shortTitle)}</button>`
        )
        .join('')}
    </div>

    <div class="fc-toolbar">
      <div class="fc-stats">
        <span style="color:var(--green-text)">✅ Dominadas: ${knownCount}</span>
        <span style="color:var(--orange-text)">🔄 Por repasar: ${reviewCount}</span>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <button type="button" class="filter-pill ${F.filterStatus === 'all' ? 'active' : ''}" data-fc-status="all">Todas</button>
        <button type="button" class="filter-pill ${F.filterStatus === 'review' ? 'active' : ''}" data-fc-status="review">Por repasar</button>
        <button type="button" class="filter-pill ${F.filterStatus === 'known' ? 'active' : ''}" data-fc-status="known">Dominadas</button>
        <button type="button" class="btn btn-surface btn-sm" data-fc-shuffle>🔀 Mezclar</button>
      </div>
    </div>

    ${
      !card
        ? `
      <div class="empty-state">
        ${renderPueBot('happy', 76)}
        <div class="empty-title">No hay tarjetas en este filtro</div>
        <div class="empty-sub">Cambia el filtro de estado o selecciona otro laboratorio para seguir estudiando.</div>
      </div>
    `
        : `
      <div style="display:flex;align-items:center;justify-content:space-between;font-size:0.84rem;font-weight:800;color:var(--text-muted);margin-bottom:6px;">
        <span>Carta ${F.index + 1} de ${F.cards.length}</span>
        <span>${cardStatus === 'known' ? '✅ Dominada' : cardStatus === 'review' ? '🔄 En repaso' : '✨ Nueva'}</span>
      </div>
      <div class="progress-track">
        <div class="progress-fill" style="width:${pct}%"></div>
      </div>

      <div class="fc-scene">
        <div class="fc-card ${F.flipped ? 'is-flipped' : ''}" data-fc-flip role="button" tabindex="0" aria-label="Voltear flashcard">
          <div class="fc-face fc-front">
            <div class="fc-face-top">
              <span class="meta-chip">${escapeHtml(card.labShortTitle || '')}</span>
              ${card.tag ? `<span class="meta-chip">${escapeHtml(card.tag)}</span>` : ''}
            </div>
            <div class="fc-front-text">${formatPromptText(card.front)}</div>
            <div class="fc-flip-hint">👆 Toca o pulsa Espacio para ver la respuesta</div>
          </div>

          <div class="fc-face fc-back">
            <div class="fc-face-top">
              <span class="meta-chip" style="background:var(--blue-soft);color:var(--blue-text);">Respuesta</span>
              <span class="meta-chip">${escapeHtml(card.labShortTitle || '')}</span>
            </div>
            <div>
              <div class="fc-back-text">${formatPromptText(card.back)}</div>
              ${card.code ? renderCodeBlock(card.code) : ''}
            </div>
            <div class="fc-flip-hint">👆 Toca para volver al frente</div>
          </div>
        </div>
      </div>

      <div class="fc-controls">
        <button type="button" class="btn btn-surface" data-fc-prev ${F.index === 0 ? 'disabled' : ''}>← Anterior</button>
        <div class="fc-rate-group">
          <button type="button" class="btn btn-orange" data-fc-rate="review">🔄 Repasar luego</button>
          <button type="button" class="btn btn-green" data-fc-rate="known">✅ ¡La sé!</button>
        </div>
        <button type="button" class="btn btn-surface" data-fc-next ${F.index + 1 >= F.cards.length ? 'disabled' : ''}>Siguiente →</button>
      </div>
    `
    }
  `;
}

/* ==========================================================================
   13. VIEW 8 — GUÍA RÁPIDA & GLOSARIO (CHEATSHEET)
   ========================================================================== */

function renderCheatsheetView() {
  const container = document.getElementById('view-cheatsheet');
  if (!container) return;

  const C = AppState.cheatsheet;
  const course = getCurrentCourse();
  const courseId = course?.id || DEFAULT_COURSE_ID;
  const labs = getLabsForCourse(courseId);
  if (C.lab !== 'all' && !labs.some((l) => l.id === C.lab)) {
    C.lab = 'all';
  }
  let items = getAllCheatsheet(C.lab, courseId);

  if (C.search.trim()) {
    const term = C.search.trim().toLowerCase();
    items = items.filter((it) => {
      const hay = `${it.title || ''} ${it.category || ''} ${it.summary || ''} ${it.code || ''} ${it.pitfall || ''} ${(it.bullets || []).join(' ')}`.toLowerCase();
      return hay.includes(term);
    });
  }

  container.innerHTML = `
    <div class="view-header">
      <h1 class="view-title">📖 Guía Rápida &amp; Glosario</h1>
      <p class="view-subtitle">Sintaxis clave de Python, LangChain LCEL, Chatbots, Agentes y trampas frecuentes de examen.</p>
    </div>

    <div class="filter-bar">
      <button type="button" class="filter-pill ${C.lab === 'all' ? 'active' : ''}" data-cs-lab="all">Todos los Labs</button>
      ${labs
        .map(
          (l) =>
            `<button type="button" class="filter-pill ${C.lab === l.id ? 'active' : ''}" data-cs-lab="${escapeHtml(l.id)}">${escapeHtml(l.icon || '📘')} ${escapeHtml(l.shortTitle)}</button>`
        )
        .join('')}
    </div>

    <div style="margin-bottom:18px;">
      <input
        type="search"
        id="csSearchInput"
        class="control-input"
        value="${escapeHtml(C.search)}"
        placeholder="🔎 Buscar RunnableParallel, @tool, getpass, partial, AQI..."
        aria-label="Buscar en guía rápida"
      />
    </div>

    <div class="cheatsheet-grid">
      ${
        items.length === 0
          ? `
        <div class="empty-state">
          ${renderPueBot('thinking', 72)}
          <div class="empty-title">Sin coincidencias</div>
          <div class="empty-sub">Intenta con otro término como "batch", "LCEL", "system" o "Pydantic".</div>
        </div>
      `
          : items
              .map(
                (it) => `
          <article class="cs-card">
            <div class="cs-card-head">
              <h3 class="cs-title">
                ${it.icon ? `<span>${escapeHtml(it.icon)}</span>` : ''}
                <span>${escapeHtml(it.title)}</span>
              </h3>
              <div style="display:flex;gap:6px;flex-wrap:wrap;">
                ${it.category ? `<span class="meta-chip">${escapeHtml(it.category)}</span>` : ''}
                <span class="meta-chip" style="border-color:${it.labColor};color:var(--text-strong);">${escapeHtml(it.labShortTitle || '')}</span>
              </div>
            </div>

            ${it.summary ? `<p class="cs-summary">${formatPromptText(it.summary)}</p>` : ''}

            ${
              Array.isArray(it.bullets) && it.bullets.length > 0
                ? `<ul class="cs-bullets">${it.bullets.map((b) => `<li>${formatPromptText(b)}</li>`).join('')}</ul>`
                : ''
            }

            ${it.code ? renderCodeBlock(it.code, { copyable: true }) : ''}

            ${
              it.pitfall
                ? `
              <div class="pitfall-box">
                <span class="pitfall-label">⚠️ Trampa de examen</span>
                <div>${formatPromptText(it.pitfall)}</div>
              </div>
            `
                : ''
            }
          </article>
        `
              )
              .join('')
      }
    </div>
  `;

  const searchEl = document.getElementById('csSearchInput');
  if (searchEl) {
    searchEl.addEventListener('input', (e) => {
      const pos = e.target.selectionStart;
      AppState.cheatsheet.search = e.target.value;
      renderCheatsheetView();
      const nextEl = document.getElementById('csSearchInput');
      if (nextEl) {
        nextEl.focus();
        nextEl.setSelectionRange(pos, pos);
      }
    });
  }
}

/* ==========================================================================
   14. VIEW 9 — PERFIL, LOGROS, HISTORIAL Y DATOS
   ========================================================================== */

function downloadTextFile(filename, content, mime = 'application/json') {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function getCustomCourseTemplateJson() {
  return JSON.stringify(
    {
      type: 'course',
      id: 'sistemas-operativos',
      title: 'Sistemas Operativos',
      subtitle: 'Unidad I · Procesos, Hilos, Planificación y Memoria',
      shortLabel: 'SO · Unidad I',
      icon: '🖥️',
      color: '#1cb0f6',
      tag: '1 Unidad Demo',
      labs: [
        {
          id: 'so-u1-procesos',
          title: 'Unidad 1: Procesos y Planificación de CPU',
          shortTitle: 'U1 · Procesos',
          subtitle: 'Estados de un proceso, PCB, cambio de contexto y algoritmos de planificación',
          icon: '⚙️',
          color: '#1cb0f6',
          sections: [
            {
              id: 'so-s1',
              title: 'Estados y PCB',
              icon: '⚙️',
              description: 'Ciclo de vida de un proceso y Bloque de Control de Proceso.',
              questions: [
                {
                  id: 'so-q01',
                  type: 'fill',
                  subtype: 'theory',
                  difficulty: 'easy',
                  prompt: 'La estructura de datos que almacena el estado, registros y contador de programa de cada proceso se llama ________ (siglas en inglés).',
                  acceptedAnswers: ['PCB', 'Process Control Block', 'Bloque de Control de Proceso'],
                  wordBank: ['PCB', 'CPU', 'RAM', 'PID'],
                  hint: 'Sus siglas en inglés significan Process Control Block.',
                  explanation: 'El PCB (Process Control Block) guarda toda la información necesaria para suspender y reanudar un proceso durante un cambio de contexto.',
                },
                {
                  id: 'so-q02',
                  type: 'mcq',
                  difficulty: 'easy',
                  prompt: '¿Qué algoritmo de planificación asigna un cuanto de tiempo fijo (*quantum*) a cada proceso en forma circular?',
                  options: ['FCFS', 'Round Robin', 'SJF no expulsivo', 'LIFO'],
                  answer: 1,
                  explanation: 'Round Robin asigna un quantum fijo de CPU a cada proceso en la cola de listos para garantizar tiempos de respuesta justos.',
                },
              ],
            },
          ],
          flashcards: [
            {
              id: 'so-f01',
              tag: 'Procesos',
              front: '¿Qué es un cambio de contexto (context switch)?',
              back: 'Es el proceso mediante el cual el SO guarda el estado del proceso actual en su PCB y carga el estado guardado del siguiente proceso a ejecutar.',
            },
          ],
          cheatsheet: [
            {
              id: 'so-c01',
              title: 'Estados clásicos de un proceso',
              category: 'Fundamentos',
              summary: 'Nuevo → Listo → Ejecución → (Bloqueado / Espera) → Terminado.',
              pitfall: 'Un proceso bloqueado por E/S pasa primero a Listo cuando termina la E/S, NO directamente a Ejecución.',
            },
          ],
        },
      ],
    },
    null,
    2
  );
}

function getCustomPackTemplateJson() {
  return JSON.stringify(
    {
      id: 'unidad4-rag',
      title: 'Parte 6: RAG y Bases Vectoriales',
      shortTitle: 'Lab 6 · RAG',
      subtitle: 'Embeddings, ChromaDB, retrievers y generación aumentada',
      icon: '🧲',
      color: '#1cb0f6',
      sections: [
        {
          id: 'rag-s1',
          title: 'Fundamentos de RAG',
          icon: '🧲',
          description: 'Cómo conectar documentos externos a un LLM.',
          questions: [
            {
              id: 'rag-q01',
              type: 'fill',
              subtype: 'theory',
              difficulty: 'easy',
              prompt: 'La técnica que recupera fragmentos relevantes de una base de conocimiento externa y los inyecta en el prompt antes de generar la respuesta se conoce por las siglas ________.',
              acceptedAnswers: ['RAG', 'Retrieval-Augmented Generation', 'Generación Aumentada por Recuperación'],
              wordBank: ['RAG', 'LCEL', 'JSON', 'Fine-tuning'],
              hint: 'Retrieval-Augmented Generation.',
              explanation: 'RAG combina recuperación semántica de documentos con la generación del LLM para reducir alucinaciones.',
            },
            {
              id: 'rag-q02',
              type: 'mcq',
              difficulty: 'easy',
              prompt: '¿Qué significan las siglas **RAG** en aplicaciones con LLMs?',
              options: [
                'Retrieval-Augmented Generation',
                'Random Attention Graph',
                'Recursive Agent Gateway',
                'Runtime API Generator',
              ],
              answer: 0,
              hint: 'Combina recuperación de información + generación.',
              explanation:
                'RAG (Retrieval-Augmented Generation) recupera fragmentos relevantes de una base de conocimiento y los inyecta en el prompt del LLM.',
            },
            {
              id: 'rag-q03',
              type: 'tf',
              difficulty: 'easy',
              prompt: 'Los embeddings representan textos como vectores numéricos que capturan similitud semántica.',
              answer: true,
              explanation: 'Verdadero. Textos con significado similar quedan cercanos en el espacio vectorial.',
            },
          ],
        },
      ],
      flashcards: [
        {
          id: 'rag-f01',
          tag: 'RAG',
          front: '¿Para qué sirve un Vector Store en RAG?',
          back: 'Indexa embeddings de fragmentos de texto y permite buscar rápidamente los documentos más similares a la pregunta del usuario.',
        },
      ],
      cheatsheet: [
        {
          id: 'rag-c01',
          title: 'Pipeline básico de RAG',
          category: 'Arquitectura',
          summary: 'Carga -> Divide (chunks) -> Embeddings -> Vector Store -> Retriever -> Prompt + LLM.',
          code: 'docs = retriever.invoke("¿Qué es LCEL?")',
          pitfall: 'Usar chunks demasiado grandes o sin solapamiento puede degradar la recuperación.',
        },
      ],
    },
    null,
    2
  );
}

function openCustomPackModal() {
  openModal({
    title: '📦 Importar nuevo Curso o Pack JSON',
    bodyHtml: `
      <p style="margin-bottom:10px;">
        Puedes importar un <strong>Curso completo</strong> (con múltiples unidades/labs que aparecerá en <em>📚 Mis Cursos</em>) o un <strong>Lab/Unidad individual</strong>.
      </p>
      <p style="font-size:0.84rem;color:var(--text-muted);margin-bottom:14px;">
        Descarga una plantilla JSON para ver la estructura exacta (incluye preguntas escritas de teoría con <code>subtype: "theory"</code>) y luego sube tu archivo <code>.json</code>.
      </p>
    `,
    actions: [
      {
        label: '📥 Plantilla Curso JSON',
        cls: 'btn-surface',
        keepOpen: true,
        onClick: () => {
          downloadTextFile('estudiapue-curso-plantilla.json', getCustomCourseTemplateJson());
          showToast('Plantilla de Curso JSON descargada', 'success', '📥');
        },
      },
      {
        label: '📄 Plantilla Lab JSON',
        cls: 'btn-surface',
        keepOpen: true,
        onClick: () => {
          downloadTextFile('estudiapue-pack-plantilla.json', getCustomPackTemplateJson());
          showToast('Plantilla de Lab JSON descargada', 'success', '📄');
        },
      },
      {
        label: '📤 Seleccionar archivo JSON',
        cls: 'btn-green',
        onClick: () => {
          document.getElementById('fileImportPack')?.click();
        },
      },
    ],
  });
}

function formatLocalDateKey(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function buildPerformanceChartSvg(entries) {
  const W = 640;
  const H = 164;
  const padL = 38;
  const padR = 20;
  const padT = 18;
  const padB = 28;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;
  const count = entries.length;

  const points = entries.map((entry, idx) => {
    const score = Math.max(0, Math.min(100, Number(entry.score) || 0));
    const x = count === 1 ? padL + plotW / 2 : padL + (idx / (count - 1)) * plotW;
    const y = padT + plotH - (score / 100) * plotH;
    return { x, y, score, entry, idx };
  });

  const lineCoords = points.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
  const areaCoords =
    count > 1
      ? `${points[0].x.toFixed(1)},${(padT + plotH).toFixed(1)} ${lineCoords} ${points[count - 1].x.toFixed(1)},${(padT + plotH).toFixed(1)}`
      : '';

  const gridLines = [100, 50, 0]
    .map((val) => {
      const y = (padT + plotH - (val / 100) * plotH).toFixed(1);
      return `
        <line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" class="perf-grid-line" />
        <text x="${padL - 8}" y="${Number(y) + 4}" text-anchor="end" class="perf-axis-label">${val}%</text>
      `;
    })
    .join('');

  const dotsHtml = points
    .map((p) => {
      const dateLbl = formatDateShort(p.entry.date);
      const shortLbl = `#${p.idx + 1}`;
      return `
        <g class="perf-dot-group">
          <circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="4.5" class="perf-dot">
            <title>${escapeHtml(p.entry.scopeLabel || 'Práctica')}: ${p.score}% (${escapeHtml(dateLbl)})</title>
          </circle>
          <text x="${p.x.toFixed(1)}" y="${(p.y - 9).toFixed(1)}" text-anchor="middle" class="perf-val-label">${p.score}%</text>
          <text x="${p.x.toFixed(1)}" y="${H - 6}" text-anchor="middle" class="perf-axis-label">${shortLbl}</text>
        </g>
      `;
    })
    .join('');

  return `
    <div class="perf-chart-wrap">
      <svg viewBox="0 0 ${W} ${H}" class="perf-chart-svg" role="img" aria-label="Gráfico de desempeño de los últimos simulacros">
        <defs>
          <linearGradient id="perfAreaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="var(--accent)" stop-opacity="0.22" />
            <stop offset="100%" stop-color="var(--accent)" stop-opacity="0.01" />
          </linearGradient>
        </defs>
        ${gridLines}
        ${areaCoords ? `<polygon points="${areaCoords}" fill="url(#perfAreaGrad)" />` : ''}
        ${count > 1 ? `<polyline points="${lineCoords}" fill="none" class="perf-line" />` : ''}
        ${dotsHtml}
      </svg>
    </div>
  `;
}

function renderProfileView() {
  const container = document.getElementById('view-profile');
  if (!container) return;

  const state = Storage.getState();
  const rankProg = Storage.getNextRankProgress();
  const course = getCurrentCourse();
  const courseId = course?.id || DEFAULT_COURSE_ID;
  const labs = getLabsForCourse(courseId);
  const customPacks = Storage.getCustomPacks();
  const unlockedSet = new Set(state.achievements || []);
  const activityDates = state.activityDates || {};
  const history = Array.isArray(state.history) ? state.history : [];

  const modeLabels = {
    lesson: 'Lección',
    written: 'Examen Escrito',
    boss: 'Reto Final',
    rapid: 'Modo Rápido',
    exam: 'Simulacro',
    mistakes: 'Repaso Errores',
  };

  // Row 1 & 2 metrics
  const bestScore =
    history.length > 0 ? Math.max(...history.map((h) => Math.max(0, Number(h.score) || 0))) : null;
  const totalAnswered = Object.values(state.questions || {}).reduce(
    (sum, rec) => sum + (Number(rec?.seen) || 0),
    0
  );
  const streakCount = state.streak || 0;
  const simulacrosCount = Math.max(history.length, Number(state.stats?.sessionsCompleted) || 0);

  // Row 3: Weekly streak (DOM .. SÁB for current week)
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const todayDow = today.getDay(); // 0 = Sunday .. 6 = Saturday
  const weekStart = new Date(today);
  weekStart.setDate(today.getDate() - todayDow);
  const weekDayLabels = ['DOM', 'LUN', 'MAR', 'MIÉ', 'JUE', 'VIE', 'SÁB'];

  const weekColsHtml = weekDayLabels
    .map((lbl, idx) => {
      const d = new Date(weekStart);
      d.setDate(weekStart.getDate() + idx);
      const key = formatLocalDateKey(d);
      const active = (activityDates[key] || 0) > 0;
      const isToday = idx === todayDow;
      const isPast = idx < todayDow;

      let dotClass = 'week-dot';
      let dotSymbol = '';
      if (active) {
        dotClass += ' is-done';
        dotSymbol = '✓';
      } else if (isPast) {
        dotClass += ' is-missed';
        dotSymbol = '×';
      } else {
        dotClass += ' is-future';
      }
      if (isToday) dotClass += ' is-today';

      return `
        <div class="week-col ${isToday ? 'is-today' : ''}">
          <span class="week-day-label">${lbl}</span>
          <span class="${dotClass}" title="${key}${active ? ` · ${activityDates[key]} actividades` : ''}" aria-label="${lbl}${active ? ' completado' : ''}">${dotSymbol}</span>
        </div>
      `;
    })
    .join('');

  // Row 4: Performance chart & compact history
  const chartEntries = history.slice(0, 10).reverse();
  const perfContentHtml =
    history.length === 0
      ? `
        <div class="perf-empty">
          <p class="perf-empty-text">Aún no hay historial de simulacros.</p>
        </div>
        <div class="perf-tip-bar">
          Rinde simulacros para ver tu progreso sesión a sesión.
        </div>
      `
      : `
        ${buildPerformanceChartSvg(chartEntries)}
        <div class="history-list history-list-compact">
          ${history
            .slice(0, 8)
            .map((h) => {
              const sCls = h.score >= 80 ? 'score-high' : h.score >= 60 ? 'score-mid' : 'score-low';
              return `
                <div class="history-row">
                  <div class="history-row-info">
                    <div class="history-row-title">${escapeHtml(h.scopeLabel || 'Práctica')}</div>
                    <div class="history-row-meta">
                      ${escapeHtml(modeLabels[h.mode] || h.mode)} · ${h.correct}/${h.total} · ⚡ +${h.xpEarned} XP · ${formatDateShort(h.date)}
                    </div>
                  </div>
                  <span class="history-score-pill ${sCls}">${h.score}%</span>
                </div>
              `;
            })
            .join('')}
        </div>
      `;

  // Row 5: 3-Month Heatmap (14 weeks × 7 days, Lun..Dom)
  const MONTH_NAMES = ['ENE', 'FEB', 'MAR', 'ABR', 'MAY', 'JUN', 'JUL', 'AGO', 'SEP', 'OCT', 'NOV', 'DIC'];
  const ROW_LABELS = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];
  const NUM_WEEKS = 14;
  const monOffset = (today.getDay() + 6) % 7; // 0 = Mon .. 6 = Sun
  const thisMonday = new Date(today);
  thisMonday.setDate(today.getDate() - monOffset);
  const startMonday = new Date(thisMonday);
  startMonday.setDate(thisMonday.getDate() - (NUM_WEEKS - 1) * 7);

  let activeDaysInWindow = 0;
  const weekColumns = [];
  let lastMonthIdx = -1;

  for (let w = 0; w < NUM_WEEKS; w++) {
    const colStart = new Date(startMonday);
    colStart.setDate(startMonday.getDate() + w * 7);
    const mIdx = colStart.getMonth();
    const monthLabel = mIdx !== lastMonthIdx ? MONTH_NAMES[mIdx] : '';
    lastMonthIdx = mIdx;

    const cells = [];
    for (let r = 0; r < 7; r++) {
      const cellDate = new Date(startMonday);
      cellDate.setDate(startMonday.getDate() + w * 7 + r);
      const key = formatLocalDateKey(cellDate);
      const isFuture = cellDate > today;
      const count = isFuture ? 0 : activityDates[key] || 0;
      if (!isFuture && count > 0) activeDaysInWindow++;

      let level = 0;
      if (count >= 13) level = 3;
      else if (count >= 5) level = 2;
      else if (count >= 1) level = 1;

      cells.push({ key, count, level, isFuture });
    }
    weekColumns.push({ monthLabel, cells });
  }

  const heatmapMonthsHtml = weekColumns
    .map((col) => `<span class="heatmap-month-cell">${col.monthLabel}</span>`)
    .join('');

  const heatmapGridHtml = weekColumns
    .map(
      (col) => `
      <div class="heatmap-week-col">
        ${col.cells
          .map((cell) =>
            cell.isFuture
              ? `<span class="heatmap-cell is-future" aria-hidden="true"></span>`
              : `<span class="heatmap-cell level-${cell.level}" title="${cell.key}: ${cell.count} ${cell.count === 1 ? 'actividad' : 'actividades'}"></span>`
          )
          .join('')}
      </div>
    `
    )
    .join('');

  container.innerHTML = `
    <div class="profile-wrap">
      <!-- ROW 1: 2 HERO CARDS -->
      <div class="profile-hero-grid">
        <div class="profile-card profile-hero-card">
          <div class="profile-hero-top">
            <span class="profile-kicker">RANGO ACTUAL</span>
            <span class="profile-hero-badge" aria-hidden="true">${rankProg.currentRank.icon}</span>
          </div>
          <div class="profile-hero-value">${escapeHtml(rankProg.currentRank.title)}</div>
          <div class="profile-hero-sub">
            ${state.xp} XP · ${unlockedSet.size}/${ACHIEVEMENTS.length} logros
          </div>
          <div class="progress-track progress-slim" style="margin-top:10px;">
            <div class="progress-fill" style="width:${rankProg.percent}%;background:${rankProg.currentRank.color}"></div>
          </div>
        </div>

        <div class="profile-card profile-hero-card profile-record-card">
          <div class="profile-hero-top">
            <span class="profile-kicker">RÉCORD</span>
          </div>
          <div class="profile-hero-value profile-record-score">${bestScore !== null ? `${bestScore}%` : '—'}</div>
          <div class="profile-hero-sub">${bestScore !== null ? 'Mejor puntaje' : 'Sin simulacros aún'}</div>
          <span class="profile-crown-watermark" aria-hidden="true">👑</span>
        </div>
      </div>

      <!-- ROW 2: 3 KPI STAT CARDS -->
      <div class="profile-kpi-grid">
        <div class="profile-card profile-kpi-card">
          <span class="profile-kpi-icon" aria-hidden="true">🎯</span>
          <strong class="profile-kpi-num">${totalAnswered}</strong>
          <span class="profile-kpi-label">PREGUNTAS</span>
        </div>
        <div class="profile-card profile-kpi-card">
          <span class="profile-kpi-icon" aria-hidden="true">🔥</span>
          <strong class="profile-kpi-num">${streakCount}</strong>
          <span class="profile-kpi-label">RACHA</span>
        </div>
        <div class="profile-card profile-kpi-card">
          <span class="profile-kpi-icon" aria-hidden="true">📝</span>
          <strong class="profile-kpi-num">${simulacrosCount}</strong>
          <span class="profile-kpi-label">SIMULACROS</span>
        </div>
      </div>

      <!-- ROW 3: WEEKLY STREAK -->
      <section class="profile-card">
        <div class="profile-card-head">
          <h2 class="profile-card-title">🔥 Racha semanal</h2>
          <span class="streak-status ${streakCount > 0 ? 'is-active' : ''}">
            ${streakCount > 0 ? `Racha de ${streakCount} ${streakCount === 1 ? 'día' : 'días'}` : 'Sin racha activa'}
          </span>
        </div>
        <div class="week-strip">
          ${weekColsHtml}
        </div>
      </section>

      <!-- ROW 4: PERFORMANCE CHART & RECENT ATTEMPTS -->
      <section class="profile-card">
        <div class="profile-card-head">
          <h2 class="profile-card-title">📈 Desempeño</h2>
          <div class="profile-card-head-right">
            <span class="profile-pill-badge">SIMULACROS</span>
            ${
              history.length > 0
                ? `<button type="button" class="btn btn-ghost btn-sm" data-clear-history>Limpiar</button>`
                : ''
            }
          </div>
        </div>
        ${perfContentHtml}
      </section>

      <!-- ROW 5: 3-MONTH ACTIVITY HEATMAP -->
      <section class="profile-card">
        <div class="profile-card-head">
          <h2 class="profile-card-title">⚡ Actividad</h2>
          <span class="profile-pill-badge">${activeDaysInWindow} ${activeDaysInWindow === 1 ? 'DÍA' : 'DÍAS'} EN 3 MESES</span>
        </div>
        <div class="heatmap-scroll">
          <div class="heatmap-inner">
            <div class="heatmap-months-row">
              <span class="heatmap-day-spacer" aria-hidden="true"></span>
              <div class="heatmap-months-track">${heatmapMonthsHtml}</div>
            </div>
            <div class="heatmap-body">
              <div class="heatmap-day-labels">
                ${ROW_LABELS.map((lbl, i) => `<span class="heatmap-day-label">${i % 2 === 0 ? lbl : ''}</span>`).join('')}
              </div>
              <div class="heatmap-grid">${heatmapGridHtml}</div>
            </div>
          </div>
        </div>
        <div class="heatmap-legend">
          <span>Menos</span>
          <span class="heatmap-cell level-0" aria-hidden="true"></span>
          <span class="heatmap-cell level-1" aria-hidden="true"></span>
          <span class="heatmap-cell level-2" aria-hidden="true"></span>
          <span class="heatmap-cell level-3" aria-hidden="true"></span>
          <span>Más</span>
        </div>
      </section>

      <!-- ROW 6: LOGROS, DOMINIO DEL CURSO, META DIARIA & RESPALDO -->
      <section class="profile-card">
        <div class="profile-card-head">
          <h2 class="profile-card-title">🏆 Logros</h2>
          <span class="profile-pill-badge">${unlockedSet.size}/${ACHIEVEMENTS.length}</span>
        </div>
        <div class="achievements-grid">
          ${ACHIEVEMENTS.map((ach) => {
            const isUnlocked = unlockedSet.has(ach.id);
            return `
              <div class="ach-card ${isUnlocked ? 'unlocked' : 'locked'}">
                <div class="ach-icon">${escapeHtml(ach.icon)}</div>
                <div class="ach-title">${escapeHtml(ach.title)}</div>
                <div class="ach-desc">${escapeHtml(ach.desc)}</div>
              </div>
            `;
          }).join('')}
        </div>
      </section>

      <section class="profile-card">
        <div class="profile-card-head">
          <h2 class="profile-card-title">📘 Dominio del curso</h2>
          <span class="profile-pill-badge">${escapeHtml(course?.shortLabel || course?.title || '')}</span>
        </div>
        <div class="profile-mastery-list">
          ${labs
            .map((lab) => {
              const p = Storage.getLabProgress(lab);
              return `
                <div class="breakdown-row">
                  <div class="breakdown-head">
                    <span>${escapeHtml(lab.icon || '📘')} ${escapeHtml(lab.shortTitle || lab.title)}</span>
                    <span>${p.mastered}/${p.total} (${p.percent}%)</span>
                  </div>
                  <div class="progress-track progress-slim">
                    <div class="progress-fill" style="width:${p.percent}%;background:${lab.color || 'var(--accent)'}"></div>
                  </div>
                </div>
              `;
            })
            .join('')}
        </div>
      </section>

      <section class="profile-card">
        <div class="profile-card-head">
          <h2 class="profile-card-title">⚙️ Meta diaria y respaldo</h2>
        </div>

        <div class="profile-goal-row">
          <span class="profile-goal-label">🎯 Meta diaria de XP</span>
          <div class="choice-pills">
            ${[50, 100, 200]
              .map(
                (goal) => `
              <button type="button" class="choice-pill ${state.settings.dailyGoal === goal ? 'active' : ''}" data-set-daily-goal="${goal}">
                ${goal} XP
              </button>
            `
              )
              .join('')}
          </div>
        </div>

        <div class="profile-backup-block">
          <div class="profile-kicker" style="margin-bottom:10px;">RESPALDO JSON Y PACKS</div>
          <div class="data-actions-grid">
            <button type="button" class="btn btn-surface btn-sm" data-export-progress>⬇️ Exportar JSON</button>
            <button type="button" class="btn btn-surface btn-sm" data-import-progress>⬆️ Importar JSON</button>
            <button type="button" class="btn btn-surface btn-sm" data-open-pack-modal>📦 Importar curso/pack</button>
            <button type="button" class="btn btn-ghost btn-sm profile-reset-btn" data-reset-all>🗑️ Reiniciar progreso</button>
          </div>
        </div>

        ${
          customPacks.length > 0
            ? `
          <div style="margin-top:16px;padding-top:14px;border-top:1px solid var(--border);">
            <div class="profile-kicker" style="margin-bottom:8px;">PACKS PERSONALIZADOS INSTALADOS</div>
            ${customPacks
              .map(
                (pack) => `
              <div class="custom-pack-item">
                <div>
                  <strong>${escapeHtml(pack.icon || '📦')} ${escapeHtml(pack.title)}</strong>
                  <div style="font-size:0.78rem;color:var(--text-muted);">${pack.type === 'course' || Array.isArray(pack.labs) ? 'Curso completo' : 'Unidad / Lab'} · ID: ${escapeHtml(pack.id)}</div>
                </div>
                <button type="button" class="btn btn-ghost btn-sm" style="color:var(--red-text);" data-remove-pack="${escapeHtml(pack.id)}">
                  Eliminar
                </button>
              </div>
            `
              )
              .join('')}
          </div>
        `
            : ''
        }
      </section>
    </div>
  `;
}

/* ==========================================================================
   15. GLOBAL DELEGATED EVENT LISTENERS & KEYBOARD SHORTCUTS
   ========================================================================== */

function handleGlobalClick(e) {
  const target = e.target;

  // 0. Close open path popovers & course switcher menus if clicking outside them
  if (!target.closest('.rail-course-wrap, .mobile-course-wrap')) {
    closeCourseMenus();
  }
  if (
    AppState.currentView === 'path' &&
    (AppState.pathDropdownOpen || AppState.quickStudyOpen) &&
    !target.closest('.unit-switcher-wrap') &&
    !target.closest('.quick-study-fab-wrap')
  ) {
    AppState.pathDropdownOpen = false;
    AppState.quickStudyOpen = false;
    renderPathView();
  }

  // 0a. Toggle quick course-switcher dropdown (desktop / mobile)
  const toggleCourseBtn = target.closest('[data-toggle-course-menu]');
  if (toggleCourseBtn) {
    SoundEngine.playTap();
    toggleCourseMenu(toggleCourseBtn.dataset.toggleCourseMenu);
    return;
  }

  const quickSwitchBtn = target.closest('[data-quick-switch-course]');
  if (quickSwitchBtn) {
    const newId = quickSwitchBtn.dataset.quickSwitchCourse;
    closeCourseMenus();
    SoundEngine.playTap();
    const keepViews = new Set(['path', 'exam', 'rapid', 'mistakes', 'flashcards', 'cheatsheet', 'profile']);
    const targetView = keepViews.has(AppState.currentView) ? AppState.currentView : 'path';
    if (newId !== Storage.getActiveCourseId()) {
      selectCourse(newId, { goToPath: false });
      navigateTo(targetView);
    }
    return;
  }

  // 0b. Open Settings modal
  if (target.closest('[data-open-settings]')) {
    SoundEngine.playTap();
    openSettingsModal();
    return;
  }

  // 1. Copy code button (Cheatsheet / Code blocks)
  const copyBtn = target.closest('[data-copy-code]');
  if (copyBtn) {
    const raw = decodeURIComponent(copyBtn.dataset.copyCode || '');
    navigator.clipboard?.writeText(raw).then(
      () => {
        copyBtn.textContent = '✅ ¡Copiado!';
        SoundEngine.playTap();
        setTimeout(() => {
          copyBtn.textContent = '📋 Copiar código';
        }, 1800);
      },
      () => showToast('No se pudo copiar al portapapeles.', 'error', '⚠️')
    );
    return;
  }

  // 2. Navigation buttons
  const navBtn = target.closest('[data-nav]');
  if (navBtn) {
    navigateTo(navBtn.dataset.nav);
    return;
  }

  // 3. Global preference toggles (Courses Hub & right rail)
  if (target.closest('[data-toggle-theme]')) {
    toggleTheme();
    return;
  }

  if (target.closest('[data-toggle-sound]')) {
    toggleSound();
    return;
  }

  if (target.closest('[data-toggle-hearts]')) {
    toggleHeartsMode();
    return;
  }

  if (target.closest('[data-toggle-strict]')) {
    toggleStrictWrittenMode();
    return;
  }

  // 4. Quick actions
  const quickBtn = target.closest('[data-quick-action]');
  if (quickBtn) {
    const act = quickBtn.dataset.quickAction;
    const course = getCurrentCourse();
    const courseId = course?.id || DEFAULT_COURSE_ID;
    const courseLabel = course?.shortLabel || course?.title || 'Curso';

    if (act === 'written-drill') {
      const scope = quickBtn.dataset.writtenScope || AppState.pathScope || 'all';
      const fillQs = shuffleArray(
        getAllQuestions(scope, courseId).filter(
          (q) => q.type === 'fill' && getFillSubtype(q) === 'theory'
        )
      );
      if (fillQs.length === 0) {
        showToast(
          'Este alcance aún no tiene preguntas escritas de teoría. Prueba "Simulacro" → "Solo Escrito — Código".',
          'error',
          '⚠️'
        );
        return;
      }
      const scopeLab = scope === 'all' ? null : getLabById(scope, courseId);
      startLesson({
        questions: fillQs,
        mode: 'written',
        scopeId: scope,
        scopeLabel: `✍️ Examen Escrito (Teoría) · ${scopeLab ? scopeLab.shortTitle : courseLabel} (${fillQs.length})`,
        strictWritten: true,
      });
    } else if (act === 'random-20') {
      const qs = shuffleArray(getAllQuestions('all', courseId)).slice(0, 20);
      startLesson({
        questions: qs,
        mode: 'lesson',
        scopeId: 'all',
        scopeLabel: `Práctica Aleatoria · ${courseLabel} (${qs.length})`,
      });
    } else if (act === 'practice-mistakes') {
      const ids = getActiveCourseMistakeIds();
      const map = new Map(getAllQuestions('all', courseId).map((q) => [q.id, q]));
      const qs = ids.map((id) => map.get(id)).filter(Boolean);
      if (qs.length === 0) {
        showToast('¡No tienes errores pendientes en este curso!', 'success', '🎉');
        navigateTo('mistakes');
        return;
      }
      startLesson({
        questions: shuffleArray(qs),
        mode: 'mistakes',
        scopeId: 'mistakes',
        scopeLabel: `Repaso de Errores · ${courseLabel} (${qs.length})`,
      });
    }
    return;
  }

  // 5. COURSES VIEW actions & Open Custom Pack Modal
  const selectCourseBtn = target.closest('[data-select-course]');
  if (selectCourseBtn) {
    selectCourse(selectCourseBtn.dataset.selectCourse, { goToPath: true });
    return;
  }

  const removeCourseBtn = target.closest('[data-remove-course]');
  if (removeCourseBtn) {
    const cId = removeCourseBtn.dataset.removeCourse;
    const targetCourse = getCourseById(cId);
    openModal({
      title: '🗑️ ¿Eliminar curso importado?',
      bodyHtml: `<p>Se eliminará <strong>${escapeHtml(targetCourse?.title || cId)}</strong> de tu lista de cursos. Tu XP y logros generales se mantienen intactos.</p>`,
      actions: [
        { label: 'Cancelar', cls: 'btn-surface' },
        {
          label: 'Sí, eliminar curso',
          cls: 'btn-red',
          onClick: () => {
            Storage.removeCustomPack(cId);
            if (Storage.getActiveCourseId() === cId) {
              selectCourse(DEFAULT_COURSE_ID, { goToPath: false, silent: true });
            }
            SoundEngine.playTap();
            syncGlobalStats();
            renderCoursesView();
            showToast('Curso importado eliminado', 'success', '🗑️');
          },
        },
      ],
    });
    return;
  }

  if (target.closest('[data-download-course-template]')) {
    downloadTextFile('estudiapue-curso-plantilla.json', getCustomCourseTemplateJson());
    SoundEngine.playTap();
    showToast('Plantilla de Curso JSON descargada', 'success', '📥');
    return;
  }

  if (target.closest('[data-import-course-json]')) {
    document.getElementById('fileImportPack')?.click();
    return;
  }

  if (target.closest('[data-open-pack-modal]')) {
    openCustomPackModal();
    return;
  }

  // 6. PATH VIEW actions
  if (target.closest('[data-toggle-unit-menu]')) {
    AppState.pathDropdownOpen = !AppState.pathDropdownOpen;
    AppState.quickStudyOpen = false;
    SoundEngine.playTap();
    renderPathView();
    return;
  }

  if (target.closest('[data-toggle-quick-study]')) {
    AppState.quickStudyOpen = !AppState.quickStudyOpen;
    AppState.pathDropdownOpen = false;
    SoundEngine.playTap();
    renderPathView();
    return;
  }

  const pathScopeBtn = target.closest('[data-path-scope]');
  if (pathScopeBtn) {
    AppState.pathScope = pathScopeBtn.dataset.pathScope;
    AppState.pathDropdownOpen = false;
    SoundEngine.playTap();
    renderPathView();
    return;
  }

  const secBtn = target.closest('[data-launch-section]');
  if (secBtn) {
    const courseId = getActiveCourseId();
    const [labId, secId] = secBtn.dataset.launchSection.split('::');
    const lab = getLabById(labId, courseId);
    const sec = lab?.sections?.find((s) => s.id === secId);
    const qs = getQuestionsBySection(labId, secId, courseId);
    startLesson({
      questions: qs,
      mode: 'lesson',
      scopeId: labId,
      scopeLabel: `${lab?.shortTitle || labId} · ${sec?.title || secId}`,
    });
    return;
  }

  const labBtn = target.closest('[data-launch-lab]');
  if (labBtn) {
    const courseId = getActiveCourseId();
    const labId = labBtn.dataset.launchLab;
    const lab = getLabById(labId, courseId);
    const qs = shuffleArray(getAllQuestions(labId, courseId));
    startLesson({
      questions: qs,
      mode: 'lesson',
      scopeId: labId,
      scopeLabel: `${lab?.shortTitle || labId} · Todo el Lab`,
    });
    return;
  }

  const labWrittenBtn = target.closest('[data-launch-lab-written]');
  if (labWrittenBtn) {
    const courseId = getActiveCourseId();
    const labId = labWrittenBtn.dataset.launchLabWritten;
    const lab = getLabById(labId, courseId);
    const qs = shuffleArray(
      getAllQuestions(labId, courseId).filter(
        (q) => q.type === 'fill' && getFillSubtype(q) === 'theory'
      )
    );
    if (qs.length === 0) {
      showToast('Este laboratorio aún no tiene preguntas escritas de teoría.', 'error', '⚠️');
      return;
    }
    startLesson({
      questions: qs,
      mode: 'written',
      scopeId: labId,
      scopeLabel: `✍️ Escrito Teoría · ${lab?.shortTitle || labId} (${qs.length})`,
      strictWritten: true,
    });
    return;
  }

  const labWrittenCodeBtn = target.closest('[data-launch-lab-written-code]');
  if (labWrittenCodeBtn) {
    const courseId = getActiveCourseId();
    const labId = labWrittenCodeBtn.dataset.launchLabWrittenCode;
    const lab = getLabById(labId, courseId);
    const qs = shuffleArray(
      getAllQuestions(labId, courseId).filter(
        (q) => q.type === 'fill' && getFillSubtype(q) === 'code'
      )
    );
    if (qs.length === 0) {
      showToast('Este laboratorio no tiene preguntas escritas de código.', 'error', '⚠️');
      return;
    }
    startLesson({
      questions: qs,
      mode: 'written',
      scopeId: labId,
      scopeLabel: `💻 Escrito Código · ${lab?.shortTitle || labId} (${qs.length})`,
      strictWritten: true,
    });
    return;
  }

  const bossBtn = target.closest('[data-launch-boss]');
  if (bossBtn) {
    const courseId = getActiveCourseId();
    const labId = bossBtn.dataset.launchBoss;
    const lab = getLabById(labId, courseId);
    const qs = shuffleArray(getAllQuestions(labId, courseId)).slice(0, 12);
    startLesson({
      questions: qs,
      mode: 'boss',
      scopeId: labId,
      scopeLabel: `👑 Reto Final · ${lab?.shortTitle || labId}`,
    });
    return;
  }

  // 7. LESSON VIEW actions
  if (AppState.currentView === 'lesson' && AppState.lesson) {
    const L = AppState.lesson;
    const rt = L.rt;

    if (target.closest('[data-lesson-exit]')) {
      openModal({
        title: '¿Salir de la lección?',
        bodyHtml: '<p>Tu progreso de las preguntas ya respondidas se guarda automáticamente, pero esta sesión quedará incompleta.</p>',
        actions: [
          { label: 'Seguir estudiando', cls: 'btn-green' },
          {
            label: 'Salir a la Ruta',
            cls: 'btn-surface',
            onClick: () => {
              AppState.lesson = null;
              navigateTo('path');
            },
          },
        ],
      });
      return;
    }

    const optBtn = target.closest('[data-lesson-option]');
    if (optBtn && !rt.checked) {
      rt.selectedOption = Number(optBtn.dataset.lessonOption);
      SoundEngine.playTap();
      renderLessonView();
      return;
    }

    const tfBtn = target.closest('[data-lesson-tf]');
    if (tfBtn && !rt.checked) {
      rt.selectedOption = tfBtn.dataset.lessonTf === 'true';
      SoundEngine.playTap();
      renderLessonView();
      return;
    }

    const wordBtn = target.closest('[data-lesson-word]');
    if (wordBtn && !rt.checked) {
      rt.fillValue = wordBtn.dataset.lessonWord || '';
      SoundEngine.playTap();
      renderLessonView();
      return;
    }

    if (target.closest('[data-lesson-toggle-bank]') && !rt.checked) {
      rt.revealWordBank = !rt.revealWordBank;
      SoundEngine.playTap();
      renderLessonView();
      return;
    }

    const addOrd = target.closest('[data-lesson-order-add]');
    if (addOrd && !rt.checked) {
      const idx = Number(addOrd.dataset.lessonOrderAdd);
      if (!rt.orderPlaced.includes(idx)) {
        rt.orderPlaced.push(idx);
        SoundEngine.playTap();
        renderLessonView();
      }
      return;
    }

    const rmOrd = target.closest('[data-lesson-order-remove]');
    if (rmOrd && !rt.checked) {
      const pos = Number(rmOrd.dataset.lessonOrderRemove);
      rt.orderPlaced.splice(pos, 1);
      SoundEngine.playTap();
      renderLessonView();
      return;
    }

    if (target.closest('[data-lesson-order-reset]') && !rt.checked) {
      rt.orderPlaced = [];
      SoundEngine.playTap();
      renderLessonView();
      return;
    }

    const matchL = target.closest('[data-lesson-match-left]');
    if (matchL) {
      handleLessonMatchClick('left', Number(matchL.dataset.lessonMatchLeft));
      return;
    }

    const matchR = target.closest('[data-lesson-match-right]');
    if (matchR) {
      handleLessonMatchClick('right', Number(matchR.dataset.lessonMatchRight));
      return;
    }

    if (target.closest('[data-lesson-hint]')) {
      rt.hintOpen = !rt.hintOpen;
      SoundEngine.playTap();
      renderLessonView();
      return;
    }

    if (target.closest('[data-lesson-skip]')) {
      skipLessonQuestion();
      return;
    }

    if (target.closest('[data-lesson-check]')) {
      if (canCheckCurrentLessonQuestion()) evaluateAndRecordLessonAnswer();
      return;
    }

    if (target.closest('[data-lesson-next]')) {
      advanceLesson();
      return;
    }
  }

  // 8. RESULTS REPLAY
  if (target.closest('[data-results-replay]') && AppState.results?.replayConfig) {
    const cfg = AppState.results.replayConfig;
    startLesson({
      ...cfg,
      questions: shuffleArray(cfg.questions),
    });
    return;
  }

  // 9. RAPID MODE actions
  if (AppState.currentView === 'rapid') {
    const qLookup = (qid) =>
      getAllQuestions('all', getActiveCourseId()).find((x) => x.id === qid) ||
      getAllQuestions('all').find((x) => x.id === qid);

    const rMcq = target.closest('[data-rapid-mcq]');
    if (rMcq) {
      const [qid, idxStr] = rMcq.dataset.rapidMcq.split('::');
      const q = qLookup(qid);
      if (q && !AppState.rapid.answers[qid]) {
        const idx = Number(idxStr);
        recordRapidAnswer(q, idx === Number(q.answer), { selected: idx });
      }
      return;
    }

    const rTf = target.closest('[data-rapid-tf]');
    if (rTf) {
      const [qid, valStr] = rTf.dataset.rapidTf.split('::');
      const q = qLookup(qid);
      if (q && !AppState.rapid.answers[qid]) {
        const val = valStr === 'true';
        recordRapidAnswer(q, val === Boolean(q.answer), { selected: val });
      }
      return;
    }

    const rFillWord = target.closest('[data-rapid-fill-word]');
    if (rFillWord) {
      const sep = rFillWord.dataset.rapidFillWord.indexOf('::');
      const qid = rFillWord.dataset.rapidFillWord.slice(0, sep);
      const word = rFillWord.dataset.rapidFillWord.slice(sep + 2);
      const inp = document.querySelector(`[data-rapid-fill-input="${CSS.escape(qid)}"]`);
      if (inp) inp.value = word;
      AppState.rapid.fillDrafts[qid] = word;
      SoundEngine.playTap();
      return;
    }

    const rRevealBank = target.closest('[data-rapid-reveal-bank]');
    if (rRevealBank) {
      const qid = rRevealBank.dataset.rapidRevealBank;
      if (AppState.rapid.chipsRevealed.has(qid)) AppState.rapid.chipsRevealed.delete(qid);
      else AppState.rapid.chipsRevealed.add(qid);
      SoundEngine.playTap();
      renderRapidView();
      return;
    }

    const rFillCheck = target.closest('[data-rapid-fill-check]');
    if (rFillCheck) {
      const qid = rFillCheck.dataset.rapidFillCheck;
      const q = qLookup(qid);
      const inp = document.querySelector(`[data-rapid-fill-input="${CSS.escape(qid)}"]`);
      const val = inp ? inp.value.trim() : '';
      if (!val) {
        showToast('Escribe o elige una respuesta primero.', 'error', '✏️');
        return;
      }
      if (q && !AppState.rapid.answers[qid]) {
        recordRapidAnswer(q, checkFillAnswer(val, getFillAccepted(q)), { value: val });
      }
      return;
    }

    const rOrdAdd = target.closest('[data-rapid-order-add]');
    if (rOrdAdd) {
      const [qid, idxStr] = rOrdAdd.dataset.rapidOrderAdd.split('::');
      const st = AppState.rapid.orderState[qid];
      const idx = Number(idxStr);
      if (st && !st.placed.includes(idx)) {
        st.placed.push(idx);
        SoundEngine.playTap();
        renderRapidView();
      }
      return;
    }

    const rOrdRm = target.closest('[data-rapid-order-rm]');
    if (rOrdRm) {
      const [qid, posStr] = rOrdRm.dataset.rapidOrderRm.split('::');
      const st = AppState.rapid.orderState[qid];
      if (st) {
        st.placed.splice(Number(posStr), 1);
        SoundEngine.playTap();
        renderRapidView();
      }
      return;
    }

    const rOrdReset = target.closest('[data-rapid-order-reset]');
    if (rOrdReset) {
      const st = AppState.rapid.orderState[rOrdReset.dataset.rapidOrderReset];
      if (st) {
        st.placed = [];
        SoundEngine.playTap();
        renderRapidView();
      }
      return;
    }

    const rOrdCheck = target.closest('[data-rapid-order-check]');
    if (rOrdCheck) {
      const qid = rOrdCheck.dataset.rapidOrderCheck;
      const q = qLookup(qid);
      const st = AppState.rapid.orderState[qid];
      if (q && st && !AppState.rapid.answers[qid]) {
        const ok = st.placed.length === q.items.length && st.placed.every((v, i) => v === i);
        recordRapidAnswer(q, ok);
      }
      return;
    }

    const rMatchL = target.closest('[data-rapid-match-l]');
    if (rMatchL) {
      const [qid, idxStr] = rMatchL.dataset.rapidMatchL.split('::');
      const st = AppState.rapid.matchState[qid];
      const idx = Number(idxStr);
      if (st && !st.matched.has(idx)) {
        st.selectedLeft = st.selectedLeft === idx ? null : idx;
        SoundEngine.playTap();
        renderRapidView();
      }
      return;
    }

    const rMatchR = target.closest('[data-rapid-match-r]');
    if (rMatchR) {
      const [qid, idxStr] = rMatchR.dataset.rapidMatchR.split('::');
      const q = qLookup(qid);
      const st = AppState.rapid.matchState[qid];
      const rIdx = Number(idxStr);
      if (!q || !st || st.matched.has(rIdx)) return;
      if (st.selectedLeft === null) {
        showToast('Selecciona primero un concepto a la izquierda.', 'success', '👈');
        return;
      }
      const lIdx = st.selectedLeft;
      if (lIdx === rIdx) {
        st.matched.add(lIdx);
        st.selectedLeft = null;
        SoundEngine.playCorrect(st.matched.size);
        if (st.matched.size === st.left.length) {
          recordRapidAnswer(q, st.errors === 0);
        } else {
          renderRapidView();
        }
      } else {
        st.errors++;
        st.wrongPair = { left: lIdx, right: rIdx };
        st.selectedLeft = null;
        SoundEngine.playWrong();
        renderRapidView();
        setTimeout(() => {
          if (AppState.rapid.matchState[qid]) {
            AppState.rapid.matchState[qid].wrongPair = null;
            renderRapidView();
          }
        }, 450);
      }
      return;
    }

    const rHint = target.closest('[data-rapid-hint]');
    if (rHint) {
      const qid = rHint.dataset.rapidHint;
      if (AppState.rapid.hintsOpen.has(qid)) AppState.rapid.hintsOpen.delete(qid);
      else AppState.rapid.hintsOpen.add(qid);
      SoundEngine.playTap();
      renderRapidView();
      return;
    }

    const rSkip = target.closest('[data-rapid-skip]');
    if (rSkip) {
      AppState.rapid.answers[rSkip.dataset.rapidSkip] = { status: 'skipped' };
      SoundEngine.playTap();
      renderRapidView();
      return;
    }

    if (target.closest('[data-rapid-reset]')) {
      AppState.rapid.answers = {};
      AppState.rapid.orderState = {};
      AppState.rapid.matchState = {};
      AppState.rapid.hintsOpen.clear();
      AppState.rapid.chipsRevealed.clear();
      AppState.rapid.fillDrafts = {};
      AppState.rapid.startedAt = Date.now();
      SoundEngine.playTap();
      renderRapidView();
      return;
    }

    if (target.closest('[data-rapid-finish]')) {
      finishRapidSession();
      return;
    }
  }

  // 10. EXAM MODE actions
  if (AppState.currentView === 'exam') {
    const E = AppState.exam;

    const exFormat = target.closest('[data-exam-format]');
    if (exFormat) {
      const fmt = exFormat.dataset.examFormat;
      E.format =
        fmt === 'written-theory' || fmt === 'written-code' || fmt === 'mixed'
          ? fmt
          : 'mixed';
      SoundEngine.playTap();
      renderExamView();
      return;
    }

    const exScope = target.closest('[data-exam-scope]');
    if (exScope) {
      E.scope = exScope.dataset.examScope;
      SoundEngine.playTap();
      renderExamView();
      return;
    }

    const exPreset = target.closest('[data-exam-preset]');
    if (exPreset) {
      const [fmt, lenStr, minStr] = (exPreset.dataset.examPreset || '').split('|');
      E.format = fmt || 'mixed';
      E.scope = 'all';
      E.length = Number(lenStr) || 15;
      E.minutes = Number(minStr) || 15;
      startExamSession();
      return;
    }

    if (target.closest('[data-exam-toggle-custom]')) {
      E.customizeOpen = !E.customizeOpen;
      SoundEngine.playTap();
      renderExamView();
      return;
    }

    const exLen = target.closest('[data-exam-length]');
    if (exLen) {
      E.length = Number(exLen.dataset.examLength);
      SoundEngine.playTap();
      renderExamView();
      return;
    }

    const exMin = target.closest('[data-exam-minutes]');
    if (exMin) {
      E.minutes = Number(exMin.dataset.examMinutes);
      SoundEngine.playTap();
      renderExamView();
      return;
    }

    if (target.closest('[data-exam-start]')) {
      startExamSession();
      return;
    }

    if (target.closest('[data-exam-new]')) {
      E.phase = 'config';
      E.report = null;
      SoundEngine.playTap();
      renderExamView();
      return;
    }

    const revFilter = target.closest('[data-exam-rev-filter]');
    if (revFilter) {
      E.reviewFilter = revFilter.dataset.examRevFilter;
      renderExamView();
      return;
    }

    if (E.phase === 'active') {
      const q = E.questions[E.currentIndex];

      const jumpBtn = target.closest('[data-exam-jump]');
      if (jumpBtn) {
        E.currentIndex = Number(jumpBtn.dataset.examJump);
        SoundEngine.playTap();
        renderExamView();
        return;
      }

      if (target.closest('[data-exam-prev]') && E.currentIndex > 0) {
        E.currentIndex--;
        SoundEngine.playTap();
        renderExamView();
        return;
      }

      if (target.closest('[data-exam-next]') && E.currentIndex + 1 < E.questions.length) {
        E.currentIndex++;
        SoundEngine.playTap();
        renderExamView();
        return;
      }

      if (target.closest('[data-exam-flag]')) {
        if (E.flagged.has(q.id)) E.flagged.delete(q.id);
        else E.flagged.add(q.id);
        SoundEngine.playTap();
        renderExamView();
        return;
      }

      const exMcq = target.closest('[data-exam-mcq]');
      if (exMcq) {
        E.answers[q.id] = Number(exMcq.dataset.examMcq);
        SoundEngine.playTap();
        renderExamView();
        return;
      }

      const exTf = target.closest('[data-exam-tf]');
      if (exTf) {
        E.answers[q.id] = exTf.dataset.examTf === 'true';
        SoundEngine.playTap();
        renderExamView();
        return;
      }

      const exWord = target.closest('[data-exam-fill-word]');
      if (exWord) {
        E.answers[q.id] = exWord.dataset.examFillWord || '';
        SoundEngine.playTap();
        renderExamView();
        return;
      }

      const exOrdAdd = target.closest('[data-exam-order-add]');
      if (exOrdAdd) {
        const cur = Array.isArray(E.answers[q.id]) ? [...E.answers[q.id]] : [];
        const idx = Number(exOrdAdd.dataset.examOrderAdd);
        if (!cur.includes(idx)) {
          cur.push(idx);
          E.answers[q.id] = cur;
          SoundEngine.playTap();
          renderExamView();
        }
        return;
      }

      const exOrdRm = target.closest('[data-exam-order-rm]');
      if (exOrdRm) {
        const cur = Array.isArray(E.answers[q.id]) ? [...E.answers[q.id]] : [];
        cur.splice(Number(exOrdRm.dataset.examOrderRm), 1);
        E.answers[q.id] = cur;
        SoundEngine.playTap();
        renderExamView();
        return;
      }

      if (target.closest('[data-exam-order-reset]')) {
        E.answers[q.id] = [];
        SoundEngine.playTap();
        renderExamView();
        return;
      }

      if (target.closest('[data-exam-submit-ask]')) {
        const answered = E.questions.filter((item) => isExamQuestionAnswered(item)).length;
        const missing = E.questions.length - answered;
        openModal({
          title: '📝 ¿Entregar Simulacro?',
          bodyHtml: `<p>Has respondido <strong>${answered} de ${E.questions.length}</strong> preguntas${
            missing > 0 ? ` (quedan <strong>${missing}</strong> sin responder)` : ''
          }. Al entregar verás tu calificación y revisión completa.</p>`,
          actions: [
            { label: 'Seguir revisando', cls: 'btn-surface' },
            { label: '✅ Entregar ahora', cls: 'btn-green', onClick: () => submitExam() },
          ],
        });
        return;
      }
    }
  }

  // 11. FLASHCARDS actions
  if (AppState.currentView === 'flashcards') {
    const F = AppState.flashcards;

    const fcLab = target.closest('[data-fc-lab]');
    if (fcLab) {
      F.lab = fcLab.dataset.fcLab;
      F.index = 0;
      refreshFlashcardDeck(false);
      SoundEngine.playTap();
      renderFlashcardsView();
      return;
    }

    const fcStatus = target.closest('[data-fc-status]');
    if (fcStatus) {
      F.filterStatus = fcStatus.dataset.fcStatus;
      F.index = 0;
      refreshFlashcardDeck(false);
      SoundEngine.playTap();
      renderFlashcardsView();
      return;
    }

    if (target.closest('[data-fc-shuffle]')) {
      F.index = 0;
      refreshFlashcardDeck(true);
      SoundEngine.playTap();
      renderFlashcardsView();
      return;
    }

    if (target.closest('[data-fc-flip]')) {
      F.flipped = !F.flipped;
      SoundEngine.playTap();
      renderFlashcardsView();
      return;
    }

    if (target.closest('[data-fc-prev]') && F.index > 0) {
      F.index--;
      F.flipped = false;
      SoundEngine.playTap();
      renderFlashcardsView();
      return;
    }

    if (target.closest('[data-fc-next]') && F.index + 1 < F.cards.length) {
      F.index++;
      F.flipped = false;
      SoundEngine.playTap();
      renderFlashcardsView();
      return;
    }

    const rateBtn = target.closest('[data-fc-rate]');
    if (rateBtn && F.cards[F.index]) {
      const status = rateBtn.dataset.fcRate;
      const card = F.cards[F.index];
      Storage.setFlashcardStatus(card.id, status);
      if (status === 'known') SoundEngine.playCorrect(2);
      else SoundEngine.playTap();

      if (F.index + 1 < F.cards.length) {
        F.index++;
      }
      F.flipped = false;
      if (F.filterStatus !== 'all') {
        refreshFlashcardDeck(false);
      }
      renderFlashcardsView();
      return;
    }
  }

  // 12. CHEATSHEET actions
  const csLab = target.closest('[data-cs-lab]');
  if (csLab) {
    AppState.cheatsheet.lab = csLab.dataset.csLab;
    SoundEngine.playTap();
    renderCheatsheetView();
    return;
  }

  // 13. PROFILE actions
  const goalBtn = target.closest('[data-set-daily-goal]');
  if (goalBtn) {
    Storage.updateSettings({ dailyGoal: Number(goalBtn.dataset.setDailyGoal) });
    SoundEngine.playTap();
    syncGlobalStats();
    renderProfileView();
    showToast('Meta diaria actualizada', 'success', '🎯');
    return;
  }

  if (target.closest('[data-clear-history]')) {
    const state = Storage.getState();
    state.history = [];
    Storage.save();
    SoundEngine.playTap();
    renderProfileView();
    showToast('Historial limpiado', 'success', '🧹');
    return;
  }

  if (target.closest('[data-export-progress]')) {
    downloadTextFile(
      `estudiapue-respaldo-${new Date().toISOString().slice(0, 10)}.json`,
      Storage.exportJSON()
    );
    SoundEngine.playTap();
    showToast('Respaldo JSON exportado', 'success', '⬇️');
    return;
  }

  if (target.closest('[data-import-progress]')) {
    document.getElementById('fileImportProgress')?.click();
    return;
  }

  const rmPack = target.closest('[data-remove-pack]');
  if (rmPack) {
    const packId = rmPack.dataset.removePack;
    Storage.removeCustomPack(packId);
    if (AppState.pathScope === packId) AppState.pathScope = 'all';
    if (!getCourseById(Storage.getActiveCourseId())) {
      selectCourse(DEFAULT_COURSE_ID, { goToPath: false, silent: true });
    }
    SoundEngine.playTap();
    syncGlobalStats();
    renderProfileView();
    showToast('Pack personalizado eliminado', 'success', '🗑️');
    return;
  }

  if (target.closest('[data-reset-all]')) {
    openModal({
      title: '⚠️ ¿Reiniciar todo el progreso?',
      bodyHtml:
        '<p>Esto borrará tu XP, racha, logros, historial, cola de errores y flashcards guardadas. Esta acción no se puede deshacer.</p>',
      actions: [
        { label: 'Cancelar', cls: 'btn-surface' },
        {
          label: 'Sí, reiniciar todo',
          cls: 'btn-red',
          onClick: () => {
            Storage.resetAll();
            applySettingsToDom();
            syncGlobalStats();
            renderProfileView();
            showToast('Progreso reiniciado desde cero', 'success', '✨');
          },
        },
      ],
    });
  }
}

function handleKeyboardShortcuts(e) {
  const modalOpen = !document.getElementById('modalRoot')?.classList.contains('hidden');
  if (modalOpen) {
    if (e.key === 'Escape') closeModal();
    return;
  }

  if (e.key === 'Escape') {
    const anyCourseMenuOpen =
      !document.getElementById('desktopCourseMenu')?.classList.contains('hidden') ||
      !document.getElementById('mobileCourseMenu')?.classList.contains('hidden');
    if (anyCourseMenuOpen) {
      closeCourseMenus();
      return;
    }
  }

  const tag = (document.activeElement?.tagName || '').toLowerCase();
  const isTyping = tag === 'input' || tag === 'textarea' || tag === 'select';

  // Lesson View Shortcuts
  if (AppState.currentView === 'lesson' && AppState.lesson) {
    const L = AppState.lesson;
    const q = L.questions[L.index];
    const rt = L.rt;

    if (e.key === 'Enter') {
      if (rt.checked) {
        e.preventDefault();
        advanceLesson();
        return;
      }
      if (canCheckCurrentLessonQuestion()) {
        e.preventDefault();
        evaluateAndRecordLessonAnswer();
        return;
      }
    }

    if (isTyping) return;

    if (e.key === 'Escape') {
      e.preventDefault();
      document.querySelector('[data-lesson-exit]')?.click();
      return;
    }

    if (!rt.checked) {
      if (e.key.toLowerCase() === 'h' && q.hint) {
        e.preventDefault();
        rt.hintOpen = !rt.hintOpen;
        SoundEngine.playTap();
        renderLessonView();
        return;
      }
      if (e.key.toLowerCase() === 's') {
        e.preventDefault();
        skipLessonQuestion();
        return;
      }
      if ((q.type === 'mcq' || q.type === 'code') && ['1', '2', '3', '4'].includes(e.key)) {
        const idx = Number(e.key) - 1;
        if (q.options && idx < q.options.length) {
          rt.selectedOption = idx;
          SoundEngine.playTap();
          renderLessonView();
        }
        return;
      }
      if (q.type === 'tf' && (e.key === '1' || e.key === '2')) {
        rt.selectedOption = e.key === '1';
        SoundEngine.playTap();
        renderLessonView();
        return;
      }
    }
    return;
  }

  // Rapid Mode: pressing Enter in a fill input checks that question immediately
  if (AppState.currentView === 'rapid' && e.key === 'Enter' && tag === 'input') {
    const qid = document.activeElement?.dataset?.rapidFillInput;
    if (qid) {
      e.preventDefault();
      document.querySelector(`[data-rapid-fill-check="${CSS.escape(qid)}"]`)?.click();
      return;
    }
  }

  if (isTyping) return;

  // Flashcards View Shortcuts
  if (AppState.currentView === 'flashcards') {
    const F = AppState.flashcards;
    if (F.cards.length === 0) return;

    if (e.code === 'Space') {
      e.preventDefault();
      F.flipped = !F.flipped;
      SoundEngine.playTap();
      renderFlashcardsView();
    } else if (e.key === 'ArrowRight' && F.index + 1 < F.cards.length) {
      e.preventDefault();
      F.index++;
      F.flipped = false;
      SoundEngine.playTap();
      renderFlashcardsView();
    } else if (e.key === 'ArrowLeft' && F.index > 0) {
      e.preventDefault();
      F.index--;
      F.flipped = false;
      SoundEngine.playTap();
      renderFlashcardsView();
    }
  }
}

/* ==========================================================================
   16. FILE IMPORTS & SERVICE WORKER REGISTRATION
   ========================================================================== */

function wireFileImports() {
  const progInput = document.getElementById('fileImportProgress');
  if (progInput) {
    progInput.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      progInput.value = '';
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        const res = Storage.importJSON(String(reader.result || ''));
        if (res.ok) {
          applySettingsToDom();
          syncGlobalStats();
          renderProfileView();
          SoundEngine.playFanfare();
          showToast('¡Progreso importado correctamente!', 'success', '🎉');
        } else {
          SoundEngine.playWrong();
          showToast(res.error || 'Archivo inválido.', 'error', '❌');
        }
      };
      reader.readAsText(file);
    });
  }

  const packInput = document.getElementById('fileImportPack');
  if (packInput) {
    packInput.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      packInput.value = '';
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result || ''));
          const check = validateCustomPack(parsed);
          if (!check.valid) {
            SoundEngine.playWrong();
            openModal({
              title: '❌ Errores en el pack JSON',
              bodyHtml: `<ul style="padding-left:18px;color:var(--red-text);">${check.errors
                .map((err) => `<li>${escapeHtml(err)}</li>`)
                .join('')}</ul>`,
              actions: [{ label: 'Entendido', cls: 'btn-surface' }],
            });
            return;
          }
          if (check.kind === 'course') {
            Storage.addCustomPack(check.pack);
            SoundEngine.playFanfare();
            selectCourse(check.pack.id, { goToPath: AppState.currentView !== 'courses', silent: true });
            showToast(`Curso "${check.pack.title}" importado a Mis Cursos`, 'gold', check.pack.icon || '📚');
            if (AppState.currentView === 'courses') renderCoursesView();
            else if (AppState.currentView === 'profile') renderProfileView();
          } else {
            const packToSave = {
              ...check.pack,
              targetCourseId:
                check.pack.targetCourseId ||
                (AppState.currentView === 'path' ? getActiveCourseId() : IMPORTED_COURSE_ID),
            };
            Storage.addCustomPack(packToSave);
            SoundEngine.playFanfare();
            const destCourse = getCourseById(packToSave.targetCourseId);
            showToast(
              `Pack "${packToSave.title}" agregado a ${destCourse ? destCourse.title : 'Cursos Importados'}`,
              'gold',
              '📦'
            );
            if (AppState.currentView === 'courses') renderCoursesView();
            else if (AppState.currentView === 'path') renderPathView();
            else if (AppState.currentView === 'profile') renderProfileView();
          }
          syncGlobalStats();
        } catch (err) {
          SoundEngine.playWrong();
          showToast(`JSON inválido: ${err.message}`, 'error', '❌');
        }
      };
      reader.readAsText(file);
    });
  }
}

function registerServiceWorker() {
  if (!('serviceWorker' in navigator)) return;

  const showSwBanner = (worker) => {
    AppState.swWaiting = worker;
    const toast = document.getElementById('swUpdateToast');
    if (toast) toast.classList.remove('hidden');
  };

  navigator.serviceWorker
    .register('./service-worker.js')
    .then((reg) => {
      if (reg.waiting) {
        showSwBanner(reg.waiting);
      }
      reg.addEventListener('updatefound', () => {
        const newWorker = reg.installing;
        if (!newWorker) return;
        newWorker.addEventListener('statechange', () => {
          if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
            showSwBanner(newWorker);
          }
        });
      });
    })
    .catch(() => {
      // Service worker registration skipped on unsupported origins (e.g., file://)
    });

  let refreshing = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (refreshing) return;
    refreshing = true;
    window.location.reload();
  });

  document.getElementById('btnSwUpdate')?.addEventListener('click', () => {
    if (AppState.swWaiting) {
      AppState.swWaiting.postMessage({ type: 'SKIP_WAITING' });
    }
  });

  document.getElementById('btnSwDismiss')?.addEventListener('click', () => {
    document.getElementById('swUpdateToast')?.classList.add('hidden');
  });
}

/* ==========================================================================
   17. BOOTSTRAP
   ========================================================================== */

function bootstrap() {
  // Hydrate brand mascots
  const deskMascot = document.getElementById('brandMascotDesktop');
  const mobMascot = document.getElementById('brandMascotMobile');
  if (deskMascot) deskMascot.innerHTML = renderPueBot('happy', 42, { face: true });
  if (mobMascot) mobMascot.innerHTML = renderPueBot('happy', 34, { face: true });

  // Wire global chrome toggle buttons (mobile topbar)
  document.getElementById('btnThemeMobile')?.addEventListener('click', toggleTheme);
  document.getElementById('btnSoundMobile')?.addEventListener('click', toggleSound);
  document.getElementById('btnHeartsMobile')?.addEventListener('click', toggleHeartsMode);

  // Delegated click, input & keyboard handlers
  document.addEventListener('click', handleGlobalClick);
  document.addEventListener('input', (e) => {
    const qid = e.target?.dataset?.rapidFillInput;
    if (qid) {
      AppState.rapid.fillDrafts[qid] = e.target.value;
    }
  });
  document.addEventListener('keydown', handleKeyboardShortcuts);

  // File imports & SW
  wireFileImports();
  registerServiceWorker();

  // Apply saved theme/sound/hearts & active course chrome
  applySettingsToDom();
  syncCourseChrome();

  // Parse PWA URL deep-link (?mode=courses|exam|mistakes|flashcards|rapid|cheatsheet|profile)
  const params = new URLSearchParams(window.location.search);
  const deepMode = params.get('mode');
  const allowedDeepModes = new Set([
    'courses',
    'path',
    'rapid',
    'exam',
    'mistakes',
    'flashcards',
    'cheatsheet',
    'profile',
  ]);
  const initialView = deepMode && allowedDeepModes.has(deepMode) ? deepMode : 'courses';

  navigateTo(initialView, { skipSound: true });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootstrap);
} else {
  bootstrap();
}
