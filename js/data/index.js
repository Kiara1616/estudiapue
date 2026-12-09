/**
 * EstudiaPue — Unified Data Registry, Answer Normalization & Custom Pack Validator
 */

import { LAB1_DATA } from './lab1.js';
import { LAB2_DATA } from './lab2.js';
import { LAB3_DATA } from './lab3.js';
import { LAB5_DATA } from './lab5.js';
import { Storage } from '../storage.js';

const BUILTIN_LABS = [LAB1_DATA, LAB2_DATA, LAB3_DATA, LAB5_DATA];
const BUILTIN_IDS = new Set(['lab1', 'lab2', 'lab3', 'lab5']);
const SUPPORTED_QUESTION_TYPES = new Set([
  'mcq',
  'tf',
  'fill',
  'order',
  'code',
  'match',
  'multi',
]);

/**
 * Returns all built-in labs merged with any user-imported custom study packs.
 * @returns {Array<object>}
 */
export function getAllLabs() {
  const customPacks = Storage.getCustomPacks();
  return [...BUILTIN_LABS, ...customPacks].filter(Boolean);
}

/**
 * Finds a lab or custom pack by its ID.
 * @param {string} id
 * @returns {object|null}
 */
export function getLabById(id) {
  if (!id) return null;
  return getAllLabs().find((lab) => lab.id === id) || null;
}

/**
 * Extracts all questions from a single lab, attaching consistent lab & section metadata
 * to shallow copies so callers never mutate source definitions.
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
 * Returns all questions across all labs or a specific lab scope, with metadata attached.
 * @param {string} [scopeId='all']
 * @returns {Array<object>}
 */
export function getAllQuestions(scopeId = 'all') {
  if (!scopeId || scopeId === 'all') {
    return getAllLabs().flatMap((lab) => extractLabQuestions(lab));
  }
  const lab = getLabById(scopeId);
  return lab ? extractLabQuestions(lab) : [];
}

/**
 * Returns questions belonging to a specific lab and section.
 * @param {string} labId
 * @param {string} sectionId
 * @returns {Array<object>}
 */
export function getQuestionsBySection(labId, sectionId) {
  const labQuestions = getAllQuestions(labId);
  if (!sectionId) return labQuestions;
  return labQuestions.filter((q) => q.sectionId === sectionId);
}

/**
 * Returns all flashcards across all labs or a specific lab scope, with lab metadata attached.
 * @param {string} [scopeId='all']
 * @returns {Array<object>}
 */
export function getAllFlashcards(scopeId = 'all') {
  const labs =
    !scopeId || scopeId === 'all'
      ? getAllLabs()
      : [getLabById(scopeId)].filter(Boolean);

  return labs.flatMap((lab) => {
    if (!Array.isArray(lab.flashcards)) return [];
    return lab.flashcards.map((card, index) => ({
      ...card,
      id: card.id || `${lab.id}_fc_${index + 1}`,
      labId: lab.id,
      labTitle: lab.title || lab.shortTitle || lab.id,
      labShortTitle: lab.shortTitle || lab.title || lab.id,
      labColor: lab.color || '#58cc02',
    }));
  });
}

/**
 * Returns all cheatsheet items across all labs or a specific lab scope, with lab metadata attached.
 * @param {string} [scopeId='all']
 * @returns {Array<object>}
 */
export function getAllCheatsheet(scopeId = 'all') {
  const labs =
    !scopeId || scopeId === 'all'
      ? getAllLabs()
      : [getLabById(scopeId)].filter(Boolean);

  return labs.flatMap((lab) => {
    if (!Array.isArray(lab.cheatsheet)) return [];
    return lab.cheatsheet.map((item, index) => ({
      ...item,
      id: item.id || `${lab.id}_cs_${index + 1}`,
      labId: lab.id,
      labTitle: lab.title || lab.shortTitle || lab.id,
      labShortTitle: lab.shortTitle || lab.title || lab.id,
      labColor: lab.color || '#58cc02',
    }));
  });
}

/**
 * Normalizes a text answer: trims, strips surrounding quotes/backticks,
 * removes accents/diacritics via NFD, lowercases, and collapses whitespace.
 * @param {string} str
 * @returns {string}
 */
export function normalizeAnswer(str) {
  if (str === null || str === undefined) return '';
  let text = String(str).trim();

  // Strip surrounding single quotes, double quotes, or backticks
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
    return normalizedAccepted.length > 0 && normalizedInput === normalizedAccepted;
  });
}

/**
 * Validates and normalizes an imported JSON custom study pack so users can
 * easily add new courses or lab modules without breaking the app.
 * @param {object} obj
 * @returns {{ valid: boolean, pack: object|null, errors: string[] }}
 */
export function validateCustomPack(obj) {
  const errors = [];

  if (!obj || typeof obj !== 'object' || Array.isArray(obj)) {
    return {
      valid: false,
      pack: null,
      errors: ['El paquete debe ser un objeto JSON válido.'],
    };
  }

  const rawId = typeof obj.id === 'string' ? obj.id.trim() : '';
  const slugId = rawId
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, '-')
    .replace(/^-+|-+$/g, '');

  if (!slugId) {
    errors.push('Falta un "id" válido (texto alfanumérico, ej. "unidad4-rag").');
  } else if (BUILTIN_IDS.has(slugId)) {
    errors.push(`El id "${slugId}" está reservado para los laboratorios base.`);
  }

  const title = typeof obj.title === 'string' ? obj.title.trim() : '';
  if (!title) {
    errors.push('Falta el campo "title" (nombre del curso o laboratorio).');
  }

  const shortTitle =
    typeof obj.shortTitle === 'string' && obj.shortTitle.trim()
      ? obj.shortTitle.trim()
      : title.slice(0, 28);

  const color =
    typeof obj.color === 'string' && /^#[0-9a-fA-F]{3,8}$/.test(obj.color.trim())
      ? obj.color.trim()
      : '#58cc02';

  const icon = typeof obj.icon === 'string' && obj.icon.trim() ? obj.icon.trim() : '📦';
  const subtitle = typeof obj.subtitle === 'string' ? obj.subtitle.trim() : '';

  // Collect questions from either `sections[].questions` or flat `questions`
  const normalizedSections = [];
  let totalQuestions = 0;

  const validateQuestion = (q, idx, secId) => {
    if (!q || typeof q !== 'object') {
      errors.push(`Pregunta #${idx + 1} en "${secId}" no es un objeto válido.`);
      return null;
    }

    const qId =
      typeof q.id === 'string' && q.id.trim()
        ? q.id.trim()
        : `${slugId || 'custom'}_${secId}_q${idx + 1}`;
    const qType = typeof q.type === 'string' ? q.type.trim().toLowerCase() : 'mcq';
    const prompt = typeof q.prompt === 'string' ? q.prompt.trim() : '';

    if (!SUPPORTED_QUESTION_TYPES.has(qType)) {
      errors.push(`Pregunta "${qId}": tipo "${qType}" no soportado.`);
      return null;
    }
    if (!prompt) {
      errors.push(`Pregunta "${qId}": falta el enunciado ("prompt").`);
      return null;
    }

    if (qType === 'mcq' || qType === 'code') {
      if (!Array.isArray(q.options) || q.options.length < 2) {
        errors.push(`Pregunta "${qId}": requiere al menos 2 opciones en "options".`);
        return null;
      }
      if (
        typeof q.answer !== 'number' ||
        q.answer < 0 ||
        q.answer >= q.options.length
      ) {
        errors.push(`Pregunta "${qId}": "answer" debe ser un índice válido de "options".`);
        return null;
      }
    } else if (qType === 'tf') {
      if (typeof q.answer !== 'boolean' && q.answer !== 0 && q.answer !== 1) {
        errors.push(`Pregunta "${qId}": tipo "tf" requiere "answer" booleano (true/false).`);
        return null;
      }
    } else if (qType === 'fill') {
      const acc = q.accepted ?? q.acceptedAnswers ?? q.answer;
      const list = Array.isArray(acc) ? acc : acc ? [acc] : [];
      if (list.length === 0) {
        errors.push(`Pregunta "${qId}": tipo "fill" requiere "accepted" o "answer".`);
        return null;
      }
    } else if (qType === 'order') {
      if (!Array.isArray(q.items) || q.items.length < 2) {
        errors.push(`Pregunta "${qId}": tipo "order" requiere al menos 2 elementos en "items".`);
        return null;
      }
    }

    totalQuestions++;
    return {
      ...q,
      id: qId,
      type: qType,
      prompt,
      sectionId: secId,
      explanation: typeof q.explanation === 'string' ? q.explanation : '',
    };
  };

  if (Array.isArray(obj.sections) && obj.sections.length > 0) {
    obj.sections.forEach((sec, sIdx) => {
      if (!sec || typeof sec !== 'object') {
        errors.push(`Sección #${sIdx + 1} no es válida.`);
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
    errors.push('El paquete debe incluir al menos una pregunta en "sections" o "questions".');
  }

  if (totalQuestions === 0 && errors.length === 0) {
    errors.push('No se encontraron preguntas válidas en el paquete.');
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
    return { valid: false, pack: null, errors };
  }

  return {
    valid: true,
    errors: [],
    pack: {
      id: slugId,
      title,
      shortTitle,
      subtitle,
      icon,
      color,
      isCustom: true,
      sections: normalizedSections,
      flashcards,
      cheatsheet,
    },
  };
}
