/**
 * EstudiaPue — Multi-Course Registry, Answer Normalization & Custom Course/Pack Validator
 */

import { LAB1_DATA } from './lab1.js';
import { LAB2_DATA } from './lab2.js';
import { LAB3_DATA } from './lab3.js';
import { LAB5_DATA } from './lab5.js';
import { SO_COURSE_LABS } from './so.js';
import { SO_U3_COURSE_LABS } from './so_u3.js';
import { DS_COURSE_LABS } from './ds.js';
import { DS3_COURSE_LABS } from './ds3.js';
import { ESTADISTICA_U3_LABS } from './estadistica_u3.js';
import { Storage } from '../storage.js';

export const DEFAULT_COURSE_ID = 'ia-u3';
export const IMPORTED_COURSE_ID = 'custom-imported';

/**
 * Built-in Courses Registry.
 * To add a permanent course, create a data module in `js/data/` and register it here.
 */
export const BUILT_IN_COURSES = [
  {
    id: 'ia-u3',
    title: 'Inteligencia Artificial',
    subtitle: 'Unidad III · LLMs, LangChain y Agentes',
    shortLabel: 'IA · Unidad III',
    mobileLabel: 'IA · U3',
    icon: '🤖',
    color: '#ce82ff',
    colorDark: '#a560e8',
    tag: '4 Labs Colab',
    unitLabel: 'Labs',
    isBuiltIn: true,
    labs: [LAB1_DATA, LAB2_DATA, LAB3_DATA, LAB5_DATA],
  },
  {
    id: 'so',
    title: 'Sistemas Operativos',
    subtitle: 'DRBD, Docker, Samba, NFS, DNS, Keepalived y más',
    shortLabel: 'Sist. Operativos',
    mobileLabel: 'SO',
    icon: '🖥️',
    color: '#58cc02',
    colorDark: '#46a302',
    tag: '2 Partes',
    unitLabel: 'Partes',
    isBuiltIn: true,
    labs: SO_COURSE_LABS,
  },
  {
    id: 'so-u3',
    title: 'Sistemas Operativos 2 · U3',
    subtitle: 'Proxy, Firewall, FTP, Web, Correo, Base de Datos y más',
    shortLabel: 'SO 2 · Unidad III',
    mobileLabel: 'SO2 · U3',
    icon: '🧰',
    color: '#ff9600',
    colorDark: '#d97e00',
    tag: '2 Partes',
    unitLabel: 'Partes',
    isBuiltIn: true,
    labs: SO_U3_COURSE_LABS,
  },
  {
    id: 'ds',
    title: 'Desafíos del Perú',
    subtitle: 'Economía, Estado, Constitución, Delitos y más',
    shortLabel: 'Desafíos del Perú',
    mobileLabel: 'Desafíos',
    icon: '🇵🇪',
    color: '#1cb0f6',
    colorDark: '#1899d6',
    tag: '2 Bloques',
    unitLabel: 'Bloques',
    isBuiltIn: true,
    labs: DS_COURSE_LABS,
  },
  {
    id: 'ds3',
    title: 'Desafíos del Perú · U3',
    subtitle: 'Consumidor, TLC, INDECOPI, OSIPTEL y más',
    shortLabel: 'Desafíos · U3',
    mobileLabel: 'Desaf. U3',
    icon: '📜',
    color: '#ffc800',
    colorDark: '#d9a400',
    tag: '2 Bloques',
    unitLabel: 'Bloques',
    isBuiltIn: true,
    labs: DS3_COURSE_LABS,
  },
  {
    id: 'estadistica-u3',
    title: 'Estadística · U3',
    subtitle: 'Pearson, Spearman, regresión, árboles y redes neuronales',
    shortLabel: 'Estadística · U3',
    mobileLabel: 'Estad. · U3',
    icon: '📊',
    color: '#168c87',
    colorDark: '#10716d',
    tag: '6 Temas',
    unitLabel: 'Temas',
    isBuiltIn: true,
    labs: ESTADISTICA_U3_LABS,
  },
];

const BUILTIN_COURSE_IDS = new Set(BUILT_IN_COURSES.map((c) => c.id));
const BUILTIN_LAB_IDS = new Set(
  BUILT_IN_COURSES.flatMap((c) => (Array.isArray(c.labs) ? c.labs.map((l) => l.id) : []))
);

const SUPPORTED_QUESTION_TYPES = new Set([
  'mcq',
  'tf',
  'fill',
  'order',
  'code',
  'match',
  'multi',
]);

function darkenHexLocal(hex, amount = 32) {
  if (typeof hex !== 'string' || !/^#[0-9a-fA-F]{6}$/.test(hex)) return '#46a302';
  const num = parseInt(hex.slice(1), 16);
  const r = Math.max(0, ((num >> 16) & 255) - amount);
  const g = Math.max(0, ((num >> 8) & 255) - amount);
  const b = Math.max(0, (num & 255) - amount);
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
}

/**
 * Classifies a fill-in-the-blank question as 'theory' (prose/concepts) or 'code' (syntax/API).
 * Uses explicit `q.subtype` when present, falling back to `q.code ? 'code' : 'theory'`.
 * @param {object} q
 * @returns {'theory'|'code'}
 */
export function getFillSubtype(q) {
  if (!q || typeof q !== 'object') return 'theory';
  if (q.subtype === 'theory' || q.subtype === 'code') return q.subtype;
  return q.code ? 'code' : 'theory';
}

/**
 * Returns all courses (built-in + custom imported full courses + optional "Cursos Importados"
 * container for standalone imported Lab/Unit packs).
 * @returns {Array<object>}
 */
export function getAllCourses() {
  const customPacks = Storage.getCustomPacks();

  const customFullCourses = [];
  const standaloneLabs = [];

  for (const pack of customPacks) {
    if (!pack || typeof pack !== 'object') continue;
    if (pack.type === 'course' || Array.isArray(pack.labs)) {
      customFullCourses.push({
        ...pack,
        type: 'course',
        isCustom: true,
        shortLabel: pack.shortLabel || pack.title,
        color: pack.color || '#1cb0f6',
        colorDark: pack.colorDark || darkenHexLocal(pack.color || '#1cb0f6', 32),
        icon: pack.icon || '📚',
        tag: pack.tag || `${(pack.labs || []).length} ${(pack.labs || []).length === 1 ? 'Unidad' : 'Unidades'}`,
        labs: Array.isArray(pack.labs) ? pack.labs.filter(Boolean) : [],
      });
    } else {
      standaloneLabs.push(pack);
    }
  }

  // Clone built-in courses so we can cleanly attach any lab packs targeting a specific course
  const courses = BUILT_IN_COURSES.map((c) => ({
    ...c,
    labs: Array.isArray(c.labs) ? [...c.labs] : [],
  }));

  for (const c of customFullCourses) {
    courses.push({
      ...c,
      labs: [...c.labs],
    });
  }

  const courseById = new Map(courses.map((c) => [c.id, c]));
  const unattachedLabs = [];

  for (const lab of standaloneLabs) {
    const targetId = typeof lab.targetCourseId === 'string' ? lab.targetCourseId.trim() : '';
    if (targetId && targetId !== IMPORTED_COURSE_ID && courseById.has(targetId)) {
      courseById.get(targetId).labs.push(lab);
    } else {
      unattachedLabs.push(lab);
    }
  }

  if (unattachedLabs.length > 0) {
    courses.push({
      id: IMPORTED_COURSE_ID,
      title: 'Cursos Importados',
      subtitle: 'Packs y unidades personalizadas importadas en JSON',
      shortLabel: 'Importados',
      icon: '📦',
      color: '#ce82ff',
      colorDark: '#a560e8',
      tag: `${unattachedLabs.length} ${unattachedLabs.length === 1 ? 'Pack' : 'Packs'}`,
      isCustom: true,
      isVirtualImported: true,
      labs: unattachedLabs,
    });
  }

  return courses;
}

/**
 * Finds a course by its ID.
 * @param {string} courseId
 * @returns {object|null}
 */
export function getCourseById(courseId) {
  if (!courseId) return null;
  return getAllCourses().find((c) => c.id === courseId) || null;
}

/**
 * Returns labs belonging to a specific course.
 * Defaults to the active course (or 'ia-u3') if omitted.
 * @param {string} [courseId]
 * @returns {Array<object>}
 */
export function getLabsForCourse(courseId) {
  const resolvedId = courseId || Storage.getActiveCourseId() || DEFAULT_COURSE_ID;
  const course = getCourseById(resolvedId) || getAllCourses()[0];
  if (!course || !Array.isArray(course.labs)) return [];
  return course.labs.map((lab) => ({ ...lab, courseId: course.id }));
}

/**
 * Returns all labs for a specific courseId, or all labs across every course if courseId is null/omitted.
 * @param {string|null} [courseId=null]
 * @returns {Array<object>}
 */
export function getAllLabs(courseId = null) {
  if (courseId && courseId !== 'all') {
    return getLabsForCourse(courseId);
  }
  return getAllCourses().flatMap((course) =>
    (Array.isArray(course.labs) ? course.labs : [])
      .filter(Boolean)
      .map((lab) => ({ ...lab, courseId: course.id }))
  );
}

/**
 * Finds a lab or custom pack by its ID (optionally scoped to a course).
 * @param {string} id
 * @param {string|null} [courseId=null]
 * @returns {object|null}
 */
export function getLabById(id, courseId = null) {
  if (!id) return null;
  if (courseId && courseId !== 'all') {
    const inCourse = getLabsForCourse(courseId).find((lab) => lab.id === id);
    if (inCourse) return inCourse;
  }
  return getAllLabs(null).find((lab) => lab.id === id) || null;
}

/**
 * Extracts all questions from a single lab, attaching consistent course, lab, section,
 * and fill-subtype metadata to shallow copies so callers never mutate source definitions.
 * Supports both nested `lab.sections[].questions` and flat `lab.questions`.
 * @param {object} lab
 * @returns {Array<object>}
 */
function extractLabQuestions(lab) {
  if (!lab || typeof lab !== 'object') return [];

  const sectionMap = new Map();
  if (Array.isArray(lab.sections)) {
    for (const sec of lab.sections) {
      if (sec && sec.id) {
        sectionMap.set(sec.id, sec);
      }
    }
  }

  const results = [];
  const seenIds = new Set();

  const attachMeta = (q, sectionObj = null) => {
    if (!q || !q.id || seenIds.has(q.id)) return;
    seenIds.add(q.id);

    const resolvedSec =
      sectionObj || (q.sectionId ? sectionMap.get(q.sectionId) : null) || null;

    results.push({
      ...q,
      ...(q.type === 'fill' ? { subtype: getFillSubtype(q) } : {}),
      courseId: lab.courseId || DEFAULT_COURSE_ID,
      labId: lab.id,
      labTitle: lab.title || lab.shortTitle || lab.id,
      labShortTitle: lab.shortTitle || lab.title || lab.id,
      labColor: lab.color || '#58cc02',
      sectionId: q.sectionId || resolvedSec?.id || 'general',
      sectionTitle:
        q.sectionTitle || resolvedSec?.title || lab.shortTitle || lab.title || 'General',
    });
  };

  if (Array.isArray(lab.sections)) {
    for (const sec of lab.sections) {
      if (Array.isArray(sec.questions)) {
        for (const q of sec.questions) {
          attachMeta(q, sec);
        }
      }
    }
  }

  if (Array.isArray(lab.questions)) {
    for (const q of lab.questions) {
      attachMeta(q, null);
    }
  }

  return results;
}

/**
 * Returns all questions across all labs (or a specific lab scope), optionally filtered by courseId.
 * @param {string} [scopeId='all']
 * @param {string|null} [courseId=null]
 * @returns {Array<object>}
 */
export function getAllQuestions(scopeId = 'all', courseId = null) {
  if (!scopeId || scopeId === 'all') {
    return getAllLabs(courseId).flatMap((lab) => extractLabQuestions(lab));
  }
  const lab = getLabById(scopeId, courseId);
  return lab ? extractLabQuestions(lab) : [];
}

/**
 * Returns questions belonging to a specific lab and section.
 * @param {string} labId
 * @param {string} sectionId
 * @param {string|null} [courseId=null]
 * @returns {Array<object>}
 */
export function getQuestionsBySection(labId, sectionId, courseId = null) {
  const labQuestions = getAllQuestions(labId, courseId);
  if (!sectionId) return labQuestions;
  return labQuestions.filter((q) => q.sectionId === sectionId);
}

/**
 * Returns all flashcards across all labs or a specific lab scope, optionally filtered by courseId.
 * @param {string} [scopeId='all']
 * @param {string|null} [courseId=null]
 * @returns {Array<object>}
 */
export function getAllFlashcards(scopeId = 'all', courseId = null) {
  const labs =
    !scopeId || scopeId === 'all'
      ? getAllLabs(courseId)
      : [getLabById(scopeId, courseId)].filter(Boolean);

  return labs.flatMap((lab) => {
    if (!Array.isArray(lab.flashcards)) return [];
    return lab.flashcards.map((card, index) => ({
      ...card,
      id: card.id || `${lab.id}_fc_${index + 1}`,
      courseId: lab.courseId || DEFAULT_COURSE_ID,
      labId: lab.id,
      labTitle: lab.title || lab.shortTitle || lab.id,
      labShortTitle: lab.shortTitle || lab.title || lab.id,
      labColor: lab.color || '#58cc02',
    }));
  });
}

/**
 * Returns all cheatsheet items across all labs or a specific lab scope, optionally filtered by courseId.
 * @param {string} [scopeId='all']
 * @param {string|null} [courseId=null]
 * @returns {Array<object>}
 */
export function getAllCheatsheet(scopeId = 'all', courseId = null) {
  const labs =
    !scopeId || scopeId === 'all'
      ? getAllLabs(courseId)
      : [getLabById(scopeId, courseId)].filter(Boolean);

  return labs.flatMap((lab) => {
    if (!Array.isArray(lab.cheatsheet)) return [];
    return lab.cheatsheet.map((item, index) => ({
      ...item,
      id: item.id || `${lab.id}_cs_${index + 1}`,
      courseId: lab.courseId || DEFAULT_COURSE_ID,
      labId: lab.id,
      labTitle: lab.title || lab.shortTitle || lab.id,
      labShortTitle: lab.shortTitle || lab.title || lab.id,
      labColor: lab.color || '#58cc02',
    }));
  });
}

/**
 * Computes rich summary statistics for a course.
 * @param {string} courseId
 * @returns {{ labCount: number, totalQuestions: number, theoryFillCount: number, codeFillCount: number, flashcardCount: number, cheatsheetCount: number }}
 */
export function getCourseStats(courseId) {
  const labs = getLabsForCourse(courseId);
  const questions = getAllQuestions('all', courseId);
  const fillQuestions = questions.filter((q) => q.type === 'fill');
  const theoryFillCount = fillQuestions.filter((q) => getFillSubtype(q) === 'theory').length;
  const codeFillCount = fillQuestions.filter((q) => getFillSubtype(q) === 'code').length;

  return {
    labCount: labs.length,
    totalQuestions: questions.length,
    theoryFillCount,
    codeFillCount,
    flashcardCount: getAllFlashcards('all', courseId).length,
    cheatsheetCount: getAllCheatsheet('all', courseId).length,
  };
}

/**
 * Normalizes a text answer: trims, normalizes smart quotes/dashes, strips surrounding
 * quotes/backticks and leading/trailing punctuation (like trailing periods),
 * removes accents/diacritics via NFD, lowercases, and collapses whitespace.
 * @param {string} str
 * @returns {string}
 */
export function normalizeAnswer(str) {
  if (str === null || str === undefined) return '';
  let text = String(str)
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/[\u2013\u2014]/g, '-')
    .trim();

  // Strip surrounding quotes/backticks and edge punctuation iteratively
  let prev;
  do {
    prev = text;
    if (
      (text.startsWith('"') && text.endsWith('"')) ||
      (text.startsWith("'") && text.endsWith("'")) ||
      (text.startsWith('`') && text.endsWith('`'))
    ) {
      text = text.slice(1, -1).trim();
    }
    text = text.replace(/^[¿¡]+/, '').replace(/[.,;:!?]+$/, '').trim();
  } while (text !== prev && text.length > 0);

  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Checks a user's fill-in-the-blank answer against one or more accepted answers.
 * Gracefully handles accents, capitalization, trailing periods/punctuation, and extra spaces.
 * @param {string} userInput
 * @param {string|string[]} acceptedAnswers
 * @returns {boolean}
 */
export function checkFillAnswer(userInput, acceptedAnswers) {
  const normalizedInput = normalizeAnswer(userInput);
  if (!normalizedInput) return false;

  const list = Array.isArray(acceptedAnswers)
    ? acceptedAnswers
    : acceptedAnswers !== undefined && acceptedAnswers !== null
      ? [acceptedAnswers]
      : [];

  return list.some((ans) => {
    const normalizedAccepted = normalizeAnswer(ans);
    if (!normalizedAccepted) return false;
    if (normalizedInput === normalizedAccepted) return true;

    // Also allow benign hyphen/space equivalence (e.g., "few-shot" vs "few shot")
    const softInput = normalizedInput.replace(/[-_]+/g, ' ').replace(/\s+/g, ' ').trim();
    const softAccepted = normalizedAccepted.replace(/[-_]+/g, ' ').replace(/\s+/g, ' ').trim();
    return softInput.length > 0 && softInput === softAccepted;
  });
}

function validateLabObject(obj, { reservedIds = BUILTIN_LAB_IDS, contextPrefix = '' } = {}) {
  const errors = [];
  const prefix = contextPrefix ? `${contextPrefix}: ` : '';

  if (!obj || typeof obj !== 'object' || Array.isArray(obj)) {
    return {
      valid: false,
      lab: null,
      errors: [`${prefix}El paquete debe ser un objeto JSON válido.`],
    };
  }

  const rawId = typeof obj.id === 'string' ? obj.id.trim() : '';
  const slugId = rawId
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, '-')
    .replace(/^-+|-+$/g, '');

  if (!slugId) {
    errors.push(`${prefix}Falta un "id" válido (texto alfanumérico, ej. "unidad4-rag").`);
  } else if (reservedIds && reservedIds.has(slugId)) {
    errors.push(`${prefix}El id "${slugId}" está reservado para los laboratorios base.`);
  }

  const title = typeof obj.title === 'string' ? obj.title.trim() : '';
  if (!title) {
    errors.push(`${prefix}Falta el campo "title" (nombre del laboratorio o unidad).`);
  }

  const shortTitle =
    typeof obj.shortTitle === 'string' && obj.shortTitle.trim()
      ? obj.shortTitle.trim()
      : title.slice(0, 28);

  const color =
    typeof obj.color === 'string' && /^#[0-9a-fA-F]{3,8}$/.test(obj.color.trim())
      ? obj.color.trim()
      : '#58cc02';

  const colorDark =
    typeof obj.colorDark === 'string' && /^#[0-9a-fA-F]{3,8}$/.test(obj.colorDark.trim())
      ? obj.colorDark.trim()
      : darkenHexLocal(color, 34);

  const icon = typeof obj.icon === 'string' && obj.icon.trim() ? obj.icon.trim() : '📦';
  const subtitle = typeof obj.subtitle === 'string' ? obj.subtitle.trim() : '';

  const normalizedSections = [];
  let totalQuestions = 0;

  const validateQuestion = (q, idx, secId) => {
    if (!q || typeof q !== 'object') {
      errors.push(`${prefix}Pregunta #${idx + 1} en "${secId}" no es un objeto válido.`);
      return null;
    }

    const qId =
      typeof q.id === 'string' && q.id.trim()
        ? q.id.trim()
        : `${slugId || 'custom'}_${secId}_q${idx + 1}`;
    const qType = typeof q.type === 'string' ? q.type.trim().toLowerCase() : 'mcq';
    const prompt = typeof q.prompt === 'string' ? q.prompt.trim() : '';

    if (!SUPPORTED_QUESTION_TYPES.has(qType)) {
      errors.push(`${prefix}Pregunta "${qId}": tipo "${qType}" no soportado.`);
      return null;
    }
    if (!prompt) {
      errors.push(`${prefix}Pregunta "${qId}": falta el enunciado ("prompt").`);
      return null;
    }

    if (qType === 'mcq' || qType === 'code') {
      if (!Array.isArray(q.options) || q.options.length < 2) {
        errors.push(`${prefix}Pregunta "${qId}": requiere al menos 2 opciones en "options".`);
        return null;
      }
      if (
        typeof q.answer !== 'number' ||
        q.answer < 0 ||
        q.answer >= q.options.length
      ) {
        errors.push(`${prefix}Pregunta "${qId}": "answer" debe ser un índice válido de "options".`);
        return null;
      }
    } else if (qType === 'tf') {
      if (typeof q.answer !== 'boolean' && q.answer !== 0 && q.answer !== 1) {
        errors.push(`${prefix}Pregunta "${qId}": tipo "tf" requiere "answer" booleano (true/false).`);
        return null;
      }
    } else if (qType === 'fill') {
      const acc = q.accepted ?? q.acceptedAnswers ?? q.answer;
      const list = Array.isArray(acc) ? acc : acc ? [acc] : [];
      if (list.length === 0) {
        errors.push(`${prefix}Pregunta "${qId}": tipo "fill" requiere "acceptedAnswers", "accepted" o "answer".`);
        return null;
      }
    } else if (qType === 'order') {
      if (!Array.isArray(q.items) || q.items.length < 2) {
        errors.push(`${prefix}Pregunta "${qId}": tipo "order" requiere al menos 2 elementos en "items".`);
        return null;
      }
    } else if (qType === 'match') {
      if (!Array.isArray(q.pairs) || q.pairs.length < 2) {
        errors.push(`${prefix}Pregunta "${qId}": tipo "match" requiere al menos 2 parejas en "pairs".`);
        return null;
      }
    }

    totalQuestions++;
    return {
      ...q,
      id: qId,
      type: qType,
      ...(qType === 'fill' ? { subtype: getFillSubtype(q) } : {}),
      prompt,
      sectionId: secId,
      explanation: typeof q.explanation === 'string' ? q.explanation : '',
    };
  };

  if (Array.isArray(obj.sections) && obj.sections.length > 0) {
    obj.sections.forEach((sec, sIdx) => {
      if (!sec || typeof sec !== 'object') {
        errors.push(`${prefix}Sección #${sIdx + 1} no es válida.`);
        return;
      }
      const secId =
        typeof sec.id === 'string' && sec.id.trim() ? sec.id.trim() : `sec_${sIdx + 1}`;
      const secTitle =
        typeof sec.title === 'string' && sec.title.trim()
          ? sec.title.trim()
          : `Lección ${sIdx + 1}`;

      const rawQs = Array.isArray(sec.questions)
        ? sec.questions
        : Array.isArray(obj.questions)
          ? obj.questions.filter((q) => q && q.sectionId === secId)
          : [];

      const validQs = rawQs
        .map((q, qIdx) => validateQuestion(q, qIdx, secId))
        .filter(Boolean);

      normalizedSections.push({
        id: secId,
        title: secTitle,
        icon: typeof sec.icon === 'string' ? sec.icon : '📘',
        description: typeof sec.description === 'string' ? sec.description : '',
        questions: validQs,
      });
    });
  } else if (Array.isArray(obj.questions) && obj.questions.length > 0) {
    const validQs = obj.questions
      .map((q, qIdx) => validateQuestion(q, qIdx, q?.sectionId || 'sec_1'))
      .filter(Boolean);

    normalizedSections.push({
      id: 'sec_1',
      title: 'Práctica General',
      icon: '📘',
      description: subtitle,
      questions: validQs,
    });
  } else {
    errors.push(`${prefix}El paquete debe incluir al menos una pregunta en "sections" o "questions".`);
  }

  if (totalQuestions === 0 && errors.length === 0) {
    errors.push(`${prefix}No se encontraron preguntas válidas en el paquete.`);
  }

  const flashcards = Array.isArray(obj.flashcards)
    ? obj.flashcards
        .filter((c) => c && typeof c.front === 'string' && typeof c.back === 'string')
        .map((c, idx) => ({
          ...c,
          id: typeof c.id === 'string' && c.id.trim() ? c.id.trim() : `${slugId}_fc_${idx + 1}`,
        }))
    : [];

  const cheatsheet = Array.isArray(obj.cheatsheet)
    ? obj.cheatsheet
        .filter((item) => item && typeof item.title === 'string')
        .map((item, idx) => ({
          ...item,
          id:
            typeof item.id === 'string' && item.id.trim()
              ? item.id.trim()
              : `${slugId}_cs_${idx + 1}`,
        }))
    : [];

  if (errors.length > 0) {
    return { valid: false, lab: null, errors };
  }

  return {
    valid: true,
    errors: [],
    lab: {
      type: 'lab',
      id: slugId,
      title,
      shortTitle,
      subtitle,
      icon,
      color,
      colorDark,
      isCustom: true,
      ...(typeof obj.targetCourseId === 'string' && obj.targetCourseId.trim()
        ? { targetCourseId: obj.targetCourseId.trim() }
        : {}),
      sections: normalizedSections,
      flashcards,
      cheatsheet,
    },
  };
}

/**
 * Validates and normalizes an imported JSON custom study pack.
 * Supports BOTH:
 *  - Full Course JSON (`{ type: 'course', id, title, subtitle, icon, color, labs: [...] }`)
 *  - Single Lab/Unit JSON (`{ id, title, sections/questions, flashcards?, cheatsheet? }`)
 * @param {object} obj
 * @returns {{ valid: boolean, kind?: 'course'|'lab', pack: object|null, errors: string[] }}
 */
export function validateCustomPack(obj) {
  if (!obj || typeof obj !== 'object' || Array.isArray(obj)) {
    return {
      valid: false,
      pack: null,
      errors: ['El archivo debe ser un objeto JSON válido.'],
    };
  }

  // Case 1: Full Course package
  if (obj.type === 'course' || Array.isArray(obj.labs)) {
    const errors = [];
    const rawId = typeof obj.id === 'string' ? obj.id.trim() : '';
    const slugId = rawId
      .toLowerCase()
      .replace(/[^a-z0-9_-]+/g, '-')
      .replace(/^-+|-+$/g, '');

    if (!slugId) {
      errors.push('Falta un "id" válido para el curso (ej. "sistemas-operativos").');
    } else if (BUILTIN_COURSE_IDS.has(slugId) || slugId === IMPORTED_COURSE_ID) {
      errors.push(`El id de curso "${slugId}" está reservado.`);
    }

    const title = typeof obj.title === 'string' ? obj.title.trim() : '';
    if (!title) {
      errors.push('Falta el campo "title" (nombre del curso).');
    }

    const subtitle = typeof obj.subtitle === 'string' ? obj.subtitle.trim() : '';
    const shortLabel =
      typeof obj.shortLabel === 'string' && obj.shortLabel.trim()
        ? obj.shortLabel.trim()
        : title.slice(0, 22);
    const icon = typeof obj.icon === 'string' && obj.icon.trim() ? obj.icon.trim() : '📚';
    const color =
      typeof obj.color === 'string' && /^#[0-9a-fA-F]{3,8}$/.test(obj.color.trim())
        ? obj.color.trim()
        : '#1cb0f6';
    const colorDark =
      typeof obj.colorDark === 'string' && /^#[0-9a-fA-F]{3,8}$/.test(obj.colorDark.trim())
        ? obj.colorDark.trim()
        : darkenHexLocal(color, 34);

    if (!Array.isArray(obj.labs) || obj.labs.length === 0) {
      errors.push('Un curso debe incluir al menos un laboratorio/unidad en "labs".');
    }

    const validatedLabs = [];
    if (Array.isArray(obj.labs)) {
      obj.labs.forEach((rawLab, idx) => {
        const res = validateLabObject(rawLab, {
          reservedIds: BUILTIN_LAB_IDS,
          contextPrefix: `Unidad #${idx + 1}`,
        });
        if (!res.valid) {
          errors.push(...res.errors);
        } else if (res.lab) {
          validatedLabs.push({ ...res.lab, courseId: slugId });
        }
      });
    }

    if (errors.length > 0) {
      return { valid: false, pack: null, errors };
    }

    return {
      valid: true,
      kind: 'course',
      errors: [],
      pack: {
        type: 'course',
        id: slugId,
        title,
        subtitle,
        shortLabel,
        icon,
        color,
        colorDark,
        tag:
          typeof obj.tag === 'string' && obj.tag.trim()
            ? obj.tag.trim()
            : `${validatedLabs.length} ${validatedLabs.length === 1 ? 'Unidad' : 'Unidades'}`,
        isCustom: true,
        labs: validatedLabs,
      },
    };
  }

  // Case 2: Single Lab/Unit package
  const res = validateLabObject(obj, { reservedIds: BUILTIN_LAB_IDS });
  if (!res.valid) {
    return { valid: false, pack: null, errors: res.errors };
  }
  return {
    valid: true,
    kind: 'lab',
    errors: [],
    pack: res.lab,
  };
}
