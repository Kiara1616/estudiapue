/**
 * EstudiaPue — localStorage Persistence & Gamification Engine
 */

export const STORAGE_KEY = 'estudiapue_state_v1';

export const RANKS = [
  { id: 'curioso', minXp: 0, title: 'Curioso de Prompts', icon: '🌱', color: '#58cc02' },
  { id: 'aprendiz', minXp: 150, title: 'Aprendiz LCEL', icon: '⚡', color: '#1cb0f6' },
  { id: 'maestro', minXp: 400, title: 'Maestro de Chatbots', icon: '🤖', color: '#ce82ff' },
  { id: 'arquitecto', minXp: 800, title: 'Arquitecto de Agentes', icon: '🛠️', color: '#ff9600' },
  { id: 'leyenda', minXp: 1400, title: 'Leyenda IA', icon: '👑', color: '#ffc800' },
];

export const ACHIEVEMENTS = [
  {
    id: 'first_lesson',
    icon: '🎯',
    title: 'Primer Paso',
    desc: 'Completa tu primera sesión de práctica.',
  },
  {
    id: 'perfect_score',
    icon: '💎',
    title: 'Perfección Total',
    desc: 'Logra 100% de aciertos en una sesión (mín. 3 preguntas).',
  },
  {
    id: 'combo_5',
    icon: '🔥',
    title: 'En Racha x5',
    desc: 'Consigue un combo de 5 respuestas correctas seguidas.',
  },
  {
    id: 'combo_10',
    icon: '⚡',
    title: 'Imparable x10',
    desc: 'Consigue un combo de 10 respuestas correctas seguidas.',
  },
  {
    id: 'exam_ace',
    icon: '🏆',
    title: 'As del Simulacro',
    desc: 'Aprueba un Simulacro de Examen con 80% o más.',
  },
  {
    id: 'mistake_crusher',
    icon: '🩹',
    title: 'Cazador de Errores',
    desc: 'Domina y limpia 3 preguntas de tu cola de errores.',
  },
  {
    id: 'all_labs',
    icon: '🧭',
    title: 'Explorador Total',
    desc: 'Practica preguntas de los 4 laboratorios de la Unidad III.',
  },
  {
    id: 'daily_goal',
    icon: '🌟',
    title: 'Meta Diaria Cumplida',
    desc: 'Alcanza tu meta diaria de XP en un solo día.',
  },
];

const CORE_LAB_IDS = ['lab1', 'lab2', 'lab3', 'lab5'];

function getLocalDateStr(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getYesterdayDateStr(now = new Date()) {
  const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1);
  return getLocalDateStr(d);
}

function createDefaultState() {
  return {
    version: 1,
    xp: 0,
    dailyXp: 0,
    streak: 0,
    lastActiveDate: null,
    currentCombo: 0,
    settings: {
      theme: 'light',
      sound: true,
      heartsMode: false,
      strictWritten: false,
      dailyGoal: 100,
      activeCourseId: 'ia-u3',
    },
    questions: {},
    flashcards: {},
    achievements: [],
    history: [],
    activityDates: {},
    customPacks: [],
    stats: {
      sessionsCompleted: 0,
      bestCombo: 0,
      longestStreak: 0,
      mistakesCleared: 0,
      labsPracticed: [],
    },
  };
}

function inferLabIdFromQuestionId(questionId) {
  if (!questionId || typeof questionId !== 'string') return null;
  const direct = questionId.match(/^(lab\d+)/i);
  if (direct) return direct[1].toLowerCase();
  const shortMatch = questionId.match(/^l(\d+)[_-]/i);
  if (shortMatch) return `lab${shortMatch[1]}`;
  return null;
}

function extractLabQuestionIds(lab) {
  if (!lab || typeof lab !== 'object') return [];
  const seen = new Set();
  const ids = [];

  if (Array.isArray(lab.sections)) {
    for (const section of lab.sections) {
      if (Array.isArray(section.questions)) {
        for (const q of section.questions) {
          const qid = typeof q === 'string' ? q : q?.id;
          if (qid && !seen.has(qid)) {
            seen.add(qid);
            ids.push(qid);
          }
        }
      }
    }
  }

  if (Array.isArray(lab.questions)) {
    for (const q of lab.questions) {
      const qid = typeof q === 'string' ? q : q?.id;
      if (qid && !seen.has(qid)) {
        seen.add(qid);
        ids.push(qid);
      }
    }
  }

  return ids;
}

class StorageEngine {
  constructor() {
    this._state = this.load();
  }

  _normalizeState(raw) {
    const def = createDefaultState();
    if (!raw || typeof raw !== 'object') return def;

    const merged = {
      ...def,
      ...raw,
      xp: Number.isFinite(Number(raw.xp)) ? Math.max(0, Number(raw.xp)) : 0,
      dailyXp: Number.isFinite(Number(raw.dailyXp)) ? Math.max(0, Number(raw.dailyXp)) : 0,
      streak: Number.isFinite(Number(raw.streak)) ? Math.max(0, Number(raw.streak)) : 0,
      currentCombo: Number.isFinite(Number(raw.currentCombo)) ? Math.max(0, Number(raw.currentCombo)) : 0,
      lastActiveDate: typeof raw.lastActiveDate === 'string' ? raw.lastActiveDate : null,
      settings: {
        ...def.settings,
        ...(raw.settings && typeof raw.settings === 'object' ? raw.settings : {}),
      },
      questions: raw.questions && typeof raw.questions === 'object' ? { ...raw.questions } : {},
      flashcards: raw.flashcards && typeof raw.flashcards === 'object' ? { ...raw.flashcards } : {},
      achievements: Array.isArray(raw.achievements) ? [...new Set(raw.achievements)] : [],
      history: Array.isArray(raw.history) ? raw.history.slice(0, 30) : [],
      activityDates: {},
      customPacks: Array.isArray(raw.customPacks) ? [...raw.customPacks] : [],
      stats: {
        ...def.stats,
        ...(raw.stats && typeof raw.stats === 'object' ? raw.stats : {}),
        labsPracticed: Array.isArray(raw.stats?.labsPracticed)
          ? [...new Set(raw.stats.labsPracticed)]
          : [],
      },
    };

    if (merged.settings.theme !== 'dark' && merged.settings.theme !== 'light') {
      merged.settings.theme = 'light';
    }
    merged.settings.sound = Boolean(merged.settings.sound);
    merged.settings.heartsMode = Boolean(merged.settings.heartsMode);
    merged.settings.strictWritten = Boolean(merged.settings.strictWritten);
    merged.settings.dailyGoal = Math.max(10, Number(merged.settings.dailyGoal) || 100);
    merged.settings.activeCourseId =
      typeof merged.settings.activeCourseId === 'string' && merged.settings.activeCourseId.trim()
        ? merged.settings.activeCourseId.trim()
        : 'ia-u3';

    if (raw.activityDates && typeof raw.activityDates === 'object' && !Array.isArray(raw.activityDates)) {
      for (const [dateKey, count] of Object.entries(raw.activityDates)) {
        if (/^\d{4}-\d{2}-\d{2}$/.test(dateKey)) {
          const n = Math.max(0, Math.floor(Number(count) || 0));
          if (n > 0) merged.activityDates[dateKey] = n;
        }
      }
    }

    if (Object.keys(merged.activityDates).length === 0) {
      for (const entry of merged.history) {
        if (!entry || !entry.date) continue;
        const parsedDate = new Date(entry.date);
        if (Number.isNaN(parsedDate.getTime())) continue;
        const key = getLocalDateStr(parsedDate);
        const weight = Math.max(1, Number(entry.total) || 1);
        merged.activityDates[key] = (merged.activityDates[key] || 0) + weight;
      }
      if (merged.lastActiveDate && /^\d{4}-\d{2}-\d{2}$/.test(merged.lastActiveDate)) {
        merged.activityDates[merged.lastActiveDate] = Math.max(
          1,
          merged.activityDates[merged.lastActiveDate] || 0
        );
      }
    }

    return merged;
  }

  _syncCalendarRollover(state) {
    const today = getLocalDateStr();
    const yesterday = getYesterdayDateStr();

    if (state.lastActiveDate && state.lastActiveDate !== today) {
      state.dailyXp = 0;
      if (state.lastActiveDate !== yesterday) {
        state.streak = 0;
      }
    }
    return state;
  }

  load() {
    try {
      const raw = typeof localStorage !== 'undefined' ? localStorage.getItem(STORAGE_KEY) : null;
      if (!raw) {
        this._state = createDefaultState();
        return this._state;
      }
      const parsed = JSON.parse(raw);
      this._state = this._syncCalendarRollover(this._normalizeState(parsed));
      return this._state;
    } catch {
      this._state = createDefaultState();
      return this._state;
    }
  }

  save() {
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(this._state));
      }
      return true;
    } catch {
      return false;
    }
  }

  resetAll() {
    this._state = createDefaultState();
    this.save();
    return this._state;
  }

  getState() {
    this._syncCalendarRollover(this._state);
    return this._state;
  }

  getRank() {
    const xp = this._state.xp || 0;
    let current = RANKS[0];
    for (const rank of RANKS) {
      if (xp >= rank.minXp) {
        current = rank;
      }
    }
    return current;
  }

  getNextRankProgress() {
    const xp = this._state.xp || 0;
    let currentIndex = 0;
    for (let i = 0; i < RANKS.length; i++) {
      if (xp >= RANKS[i].minXp) {
        currentIndex = i;
      }
    }

    const currentRank = RANKS[currentIndex];
    const nextRank = RANKS[currentIndex + 1] || null;

    if (!nextRank) {
      return {
        currentRank,
        nextRank: null,
        currentXp: xp,
        xpInRank: xp - currentRank.minXp,
        xpNeeded: 0,
        xpToNext: 0,
        percent: 100,
        isMax: true,
      };
    }

    const xpInRank = xp - currentRank.minXp;
    const xpNeeded = nextRank.minXp - currentRank.minXp;
    const xpToNext = Math.max(0, nextRank.minXp - xp);
    const percent = Math.min(100, Math.max(0, Math.round((xpInRank / xpNeeded) * 100)));

    return {
      currentRank,
      nextRank,
      currentXp: xp,
      xpInRank,
      xpNeeded,
      xpToNext,
      percent,
      isMax: false,
    };
  }

  getSettings() {
    return { ...this._state.settings };
  }

  updateSettings(partial = {}) {
    if (!partial || typeof partial !== 'object') return this.getSettings();

    const next = { ...this._state.settings, ...partial };
    if (next.theme !== 'dark' && next.theme !== 'light') {
      next.theme = 'light';
    }
    next.sound = Boolean(next.sound);
    next.heartsMode = Boolean(next.heartsMode);
    next.strictWritten = Boolean(next.strictWritten);
    next.dailyGoal = Math.max(10, Number(next.dailyGoal) || 100);
    next.activeCourseId =
      typeof next.activeCourseId === 'string' && next.activeCourseId.trim()
        ? next.activeCourseId.trim()
        : 'ia-u3';

    this._state.settings = next;
    this.save();
    return this.getSettings();
  }

  getActiveCourseId() {
    const id = this._state.settings?.activeCourseId;
    return typeof id === 'string' && id.trim() ? id.trim() : 'ia-u3';
  }

  setActiveCourseId(courseId) {
    const nextId = typeof courseId === 'string' && courseId.trim() ? courseId.trim() : 'ia-u3';
    this._state.settings.activeCourseId = nextId;
    this.save();
    return nextId;
  }

  _touchDailyActivity(xpDelta = 0) {
    const today = getLocalDateStr();
    const yesterday = getYesterdayDateStr();
    const addXp = Math.max(0, Number(xpDelta) || 0);

    if (this._state.lastActiveDate !== today) {
      if (this._state.lastActiveDate === yesterday) {
        this._state.streak = (this._state.streak || 0) + 1;
      } else {
        this._state.streak = 1;
      }
      this._state.dailyXp = addXp;
      this._state.lastActiveDate = today;
    } else {
      this._state.dailyXp = (this._state.dailyXp || 0) + addXp;
      if (!this._state.streak) {
        this._state.streak = 1;
      }
    }

    this._state.xp = (this._state.xp || 0) + addXp;
    this._state.stats.longestStreak = Math.max(
      this._state.stats.longestStreak || 0,
      this._state.streak
    );
  }

  _unlockAchievement(id, unlockedBucket) {
    if (this._state.achievements.includes(id)) return;
    const def = ACHIEVEMENTS.find((a) => a.id === id);
    if (!def) return;
    this._state.achievements.push(id);
    unlockedBucket.push(def);
  }

  _checkAchievements(context = {}) {
    const newlyUnlocked = [];
    const { stats, settings } = this._state;

    if ((stats.sessionsCompleted || 0) >= 1) {
      this._unlockAchievement('first_lesson', newlyUnlocked);
    }

    if (
      context.session &&
      context.session.total >= 3 &&
      context.session.correct === context.session.total
    ) {
      this._unlockAchievement('perfect_score', newlyUnlocked);
    }

    const comboNow = Math.max(
      this._state.currentCombo || 0,
      stats.bestCombo || 0,
      context.session?.maxCombo || 0
    );
    if (comboNow >= 5) {
      this._unlockAchievement('combo_5', newlyUnlocked);
    }
    if (comboNow >= 10) {
      this._unlockAchievement('combo_10', newlyUnlocked);
    }

    if (
      context.session &&
      context.session.mode === 'exam' &&
      Number(context.session.score) >= 80
    ) {
      this._unlockAchievement('exam_ace', newlyUnlocked);
    }

    if ((stats.mistakesCleared || 0) >= 3) {
      this._unlockAchievement('mistake_crusher', newlyUnlocked);
    }

    const practiced = new Set(stats.labsPracticed || []);
    if (CORE_LAB_IDS.every((labId) => practiced.has(labId))) {
      this._unlockAchievement('all_labs', newlyUnlocked);
    }

    if ((this._state.dailyXp || 0) >= (settings.dailyGoal || 100)) {
      this._unlockAchievement('daily_goal', newlyUnlocked);
    }

    return newlyUnlocked;
  }

  /**
   * Records an individual answer, updates mastery, mistake queue, XP, streak, and achievements.
   * @param {string} questionId
   * @param {boolean} isCorrect
   * @param {number} xpEarned
   * @param {{ labId?: string }} [meta]
   * @returns {Array} Newly unlocked achievements
   */
  recordAnswer(questionId, isCorrect, xpEarned = 0, meta = {}) {
    if (!questionId) return [];

    const nowIso = new Date().toISOString();
    const existing = this._state.questions[questionId] || {
      seen: 0,
      correct: 0,
      wrong: 0,
      streak: 0,
      lastSeen: null,
      needsReview: false,
      reviewHits: 0,
      labId: null,
    };

    const inferredLabId = meta?.labId || existing.labId || inferLabIdFromQuestionId(questionId);
    existing.labId = inferredLabId;
    existing.seen = (existing.seen || 0) + 1;
    existing.lastSeen = nowIso;

    if (isCorrect) {
      existing.correct = (existing.correct || 0) + 1;
      existing.streak = (existing.streak || 0) + 1;

      if (existing.needsReview) {
        existing.reviewHits = (existing.reviewHits || 0) + 1;
        if (existing.reviewHits >= 2) {
          existing.needsReview = false;
          existing.reviewHits = 0;
          this._state.stats.mistakesCleared = (this._state.stats.mistakesCleared || 0) + 1;
        }
      }

      this._state.currentCombo = (this._state.currentCombo || 0) + 1;
      this._state.stats.bestCombo = Math.max(
        this._state.stats.bestCombo || 0,
        this._state.currentCombo
      );
    } else {
      existing.wrong = (existing.wrong || 0) + 1;
      existing.streak = 0;
      existing.needsReview = true;
      existing.reviewHits = 0;
      this._state.currentCombo = 0;
    }

    this._state.questions[questionId] = existing;

    if (inferredLabId && !this._state.stats.labsPracticed.includes(inferredLabId)) {
      this._state.stats.labsPracticed.push(inferredLabId);
    }

    const todayKey = getLocalDateStr();
    if (!this._state.activityDates || typeof this._state.activityDates !== 'object') {
      this._state.activityDates = {};
    }
    this._state.activityDates[todayKey] = (this._state.activityDates[todayKey] || 0) + 1;

    this._touchDailyActivity(xpEarned);
    const newlyUnlocked = this._checkAchievements();
    this.save();
    return newlyUnlocked;
  }

  /**
   * Records a completed quiz/lesson/exam/mistakes session into history (up to 30 entries)
   * and evaluates session-level achievements.
   * @param {object} session
   * @returns {Array} Newly unlocked achievements
   */
  recordSession({
    mode = 'lesson',
    scopeId = 'all',
    scopeLabel = 'Práctica',
    score = 0,
    correct = 0,
    total = 0,
    xpEarned = 0,
    bonusXp = 0,
    durationSec = 0,
    maxCombo = 0,
  } = {}) {
    const cleanTotal = Math.max(0, Number(total) || 0);
    const cleanCorrect = Math.max(0, Math.min(cleanTotal, Number(correct) || 0));
    const computedScore =
      Number.isFinite(Number(score)) && score !== null
        ? Math.round(Number(score))
        : cleanTotal > 0
          ? Math.round((cleanCorrect / cleanTotal) * 100)
          : 0;

    const entry = {
      id: `sess_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      date: new Date().toISOString(),
      mode,
      scopeId,
      scopeLabel,
      score: computedScore,
      correct: cleanCorrect,
      total: cleanTotal,
      xpEarned: Math.max(0, Number(xpEarned) || 0),
      durationSec: Math.max(0, Math.round(Number(durationSec) || 0)),
      maxCombo: Math.max(0, Number(maxCombo) || 0),
    };

    this._state.history.unshift(entry);
    if (this._state.history.length > 30) {
      this._state.history = this._state.history.slice(0, 30);
    }

    this._state.stats.sessionsCompleted = (this._state.stats.sessionsCompleted || 0) + 1;
    this._state.stats.bestCombo = Math.max(
      this._state.stats.bestCombo || 0,
      entry.maxCombo
    );

    if (
      typeof scopeId === 'string' &&
      CORE_LAB_IDS.includes(scopeId) &&
      !this._state.stats.labsPracticed.includes(scopeId)
    ) {
      this._state.stats.labsPracticed.push(scopeId);
    }

    // Touch daily activity (only adds optional completion bonusXp to avoid double-counting per-answer XP)
    const todayKey = getLocalDateStr();
    if (!this._state.activityDates || typeof this._state.activityDates !== 'object') {
      this._state.activityDates = {};
    }
    this._state.activityDates[todayKey] = (this._state.activityDates[todayKey] || 0) + 1;
    this._touchDailyActivity(Math.max(0, Number(bonusXp) || 0));

    const newlyUnlocked = this._checkAchievements({ session: entry });
    this.save();
    return newlyUnlocked;
  }

  /**
   * Returns question IDs currently in the Mistake Queue (needsReview === true).
   * @returns {string[]}
   */
  getMistakeIds() {
    return Object.entries(this._state.questions)
      .filter(([, q]) => q && q.needsReview === true)
      .sort((a, b) => {
        const wrongDiff = (b[1].wrong || 0) - (a[1].wrong || 0);
        if (wrongDiff !== 0) return wrongDiff;
        return String(b[1].lastSeen || '').localeCompare(String(a[1].lastSeen || ''));
      })
      .map(([id]) => id);
  }

  /**
   * Computes mastery summary for a list of question IDs (or question objects).
   * @param {Array<string|{id: string}>} questionIds
   * @returns {{ answered: number, mastered: number, total: number, percent: number, stars: number }}
   */
  getSectionMastery(questionIds = []) {
    const ids = Array.isArray(questionIds)
      ? questionIds.map((item) => (typeof item === 'string' ? item : item?.id)).filter(Boolean)
      : [];

    const total = ids.length;
    if (total === 0) {
      return { answered: 0, mastered: 0, total: 0, percent: 0, stars: 0 };
    }

    let answered = 0;
    let mastered = 0;

    for (const id of ids) {
      const rec = this._state.questions[id];
      if (!rec) continue;
      if ((rec.seen || 0) > 0) answered++;
      if ((rec.correct || 0) > 0 && !rec.needsReview) mastered++;
    }

    const percent = Math.round((mastered / total) * 100);
    let stars = 0;
    if (percent >= 95) stars = 3;
    else if (percent >= 65) stars = 2;
    else if (percent >= 30) stars = 1;

    return { answered, mastered, total, percent, stars };
  }

  /**
   * Computes aggregate progress for an entire lab object.
   * @param {object} lab
   * @returns {{ total: number, seen: number, mastered: number, percent: number }}
   */
  getLabProgress(lab) {
    const ids = extractLabQuestionIds(lab);
    const total = ids.length;
    if (total === 0) {
      return { total: 0, seen: 0, mastered: 0, percent: 0 };
    }

    let seen = 0;
    let mastered = 0;

    for (const id of ids) {
      const rec = this._state.questions[id];
      if (!rec) continue;
      if ((rec.seen || 0) > 0) seen++;
      if ((rec.correct || 0) > 0 && !rec.needsReview) mastered++;
    }

    return {
      total,
      seen,
      mastered,
      percent: Math.round((mastered / total) * 100),
    };
  }

  /**
   * Computes aggregate mastery progress across all labs of a course.
   * @param {object} course
   * @returns {{ total: number, seen: number, mastered: number, percent: number }}
   */
  getCourseProgress(course) {
    const labs = Array.isArray(course?.labs) ? course.labs : [];
    let total = 0;
    let seen = 0;
    let mastered = 0;

    for (const lab of labs) {
      const p = this.getLabProgress(lab);
      total += p.total;
      seen += p.seen;
      mastered += p.mastered;
    }

    return {
      total,
      seen,
      mastered,
      percent: total > 0 ? Math.round((mastered / total) * 100) : 0,
    };
  }

  getFlashcardStatus(cardId) {
    if (!cardId) return 'unseen';
    return this._state.flashcards[cardId] || 'unseen';
  }

  setFlashcardStatus(cardId, status) {
    if (!cardId) return;
    if (status === 'known' || status === 'review') {
      this._state.flashcards[cardId] = status;
    } else {
      delete this._state.flashcards[cardId];
    }
    this.save();
  }

  getCustomPacks() {
    return Array.isArray(this._state.customPacks) ? [...this._state.customPacks] : [];
  }

  addCustomPack(pack) {
    if (!pack || !pack.id) return this.getCustomPacks();
    const filtered = this._state.customPacks.filter((p) => p.id !== pack.id);
    filtered.push(pack);
    this._state.customPacks = filtered;
    this.save();
    return this.getCustomPacks();
  }

  removeCustomPack(packId) {
    this._state.customPacks = this._state.customPacks.filter((p) => p.id !== packId);
    this.save();
    return this.getCustomPacks();
  }

  exportJSON() {
    return JSON.stringify(
      {
        app: 'EstudiaPue',
        version: 1,
        exportedAt: new Date().toISOString(),
        data: this._state,
      },
      null,
      2
    );
  }

  importJSON(jsonStr) {
    try {
      const parsed = typeof jsonStr === 'string' ? JSON.parse(jsonStr) : jsonStr;
      if (!parsed || typeof parsed !== 'object') {
        return { ok: false, error: 'El archivo JSON no contiene un objeto válido.' };
      }
      const payload = parsed.data && typeof parsed.data === 'object' ? parsed.data : parsed;
      if (
        payload.xp === undefined &&
        payload.questions === undefined &&
        payload.settings === undefined &&
        payload.history === undefined
      ) {
        return { ok: false, error: 'El JSON no corresponde a un respaldo de EstudiaPue.' };
      }

      this._state = this._syncCalendarRollover(this._normalizeState(payload));
      this.save();
      return { ok: true, state: this._state };
    } catch (err) {
      return { ok: false, error: `Error al leer JSON: ${err.message}` };
    }
  }
}

export const Storage = new StorageEngine();
export default Storage;
