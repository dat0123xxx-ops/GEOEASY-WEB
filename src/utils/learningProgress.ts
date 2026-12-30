import {studyStorage} from './studyStorage';
import { StoredLearningProgress } from '../types/lessonEngine';

const STORAGE_KEY = 'geoeasy_learning_progress_v1';
const CURRENT_VERSION = 1;

const DEFAULT_PROGRESS: StoredLearningProgress = {
  version: CURRENT_VERSION,
  openedLessons: {},
  completedSections: {},
  quizResults: {}
};

/**
 * In-memory fallback if localStorage is unavailable (e.g. unit tests or private mode without storage)
 */
let memoryFallback: StoredLearningProgress = { ...DEFAULT_PROGRESS };
let hasPendingWrite = false;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isNonnegativeNumber(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value) && value >= 0;
}

// Keep valid entries from older snapshots; one damaged lesson must not block the rest.
function normalizeProgress(value: unknown): StoredLearningProgress {
  if (!isRecord(value)) return { ...DEFAULT_PROGRESS };
  const entries = (map: unknown) => Object.entries(isRecord(map) ? map : {});
  const openedLessons: StoredLearningProgress['openedLessons'] = {};
  const completedSections: StoredLearningProgress['completedSections'] = {};
  const quizResults: StoredLearningProgress['quizResults'] = {};

  for (const [id, entry] of entries(value.openedLessons)) {
    if (isRecord(entry) && isNonnegativeNumber(entry.lastOpenedAt)
      && isNonnegativeNumber(entry.count) && Number.isInteger(entry.count)) {
      Object.defineProperty(openedLessons,id,{value:{lastOpenedAt:entry.lastOpenedAt,count:entry.count},enumerable:true,configurable:true,writable:true});
    }
  }
  for (const [id, sections] of entries(value.completedSections)) {
    if (Array.isArray(sections)) Object.defineProperty(completedSections,id,{
      value:[...new Set(sections.filter((section): section is string => typeof section === 'string' && section.length > 0))],
      enumerable:true,configurable:true,writable:true,
    });
  }
  for (const [id, entry] of entries(value.quizResults)) {
    if (!isRecord(entry) || !isNonnegativeNumber(entry.answeredAt)
      || !isNonnegativeNumber(entry.score) || !Number.isInteger(entry.score)
      || !isNonnegativeNumber(entry.total) || !Number.isInteger(entry.total) || entry.score > entry.total) continue;
    const answers = Object.fromEntries(entries(entry.answers).filter(([, answer]) => typeof answer === 'string' || typeof answer === 'boolean')) as Record<string, string | boolean>;
    const checkedIds = entry.checkedIds === undefined ? undefined : Array.isArray(entry.checkedIds)
      ? [...new Set(entry.checkedIds.filter((question): question is string => typeof question === 'string' && Object.hasOwn(answers,question)))] : [];
    Object.defineProperty(quizResults,id,{value:{answeredAt:entry.answeredAt,score:entry.score,total:entry.total,answers,
      ...(checkedIds === undefined ? {} : {checkedIds})},enumerable:true,configurable:true,writable:true});
  }
  return {version:CURRENT_VERSION,openedLessons,completedSections,quizResults};
}

function getStorageSafe(): Pick<Storage,"getItem"|"setItem"> | null {
  try {
    if (typeof window !== 'undefined' && studyStorage()) {
      return studyStorage();
    }
  } catch {
    // LocalStorage restricted or unavailable
  }
  return null;
}

/**
 * Retrieves stored learning progress safely with version check and schema fallback
 */
export function getStoredProgress(): StoredLearningProgress {
  // A readable but full Storage still contains the old snapshot after a failed write.
  if (hasPendingWrite) return memoryFallback;
  const storage = getStorageSafe();
  if (!storage) {
    return memoryFallback;
  }

  try {
    const raw = storage.getItem(STORAGE_KEY);
    memoryFallback = normalizeProgress(raw ? JSON.parse(raw) : null);
    return memoryFallback;
  } catch {
    return memoryFallback;
  }
}

/**
 * Saves learning progress safely
 */
export function saveStoredProgress(progress: StoredLearningProgress): void {
  memoryFallback = progress;
  hasPendingWrite = true;
  const storage = getStorageSafe();
  if (!storage) return;

  try {
    storage.setItem(STORAGE_KEY, JSON.stringify(progress));
    hasPendingWrite = false;
  } catch {
    // Retry with the complete in-memory snapshot on the next mutation.
  }
}

export function hasUnsavedLearningProgress(): boolean {
  return hasPendingWrite;
}

/**
 * Marks a lesson as opened (records timestamp and view counter)
 */
export function markLessonOpened(lessonId: string): void {
  if (!lessonId) return;
  const progress = getStoredProgress();
  const current = progress.openedLessons[lessonId] || { lastOpenedAt: 0, count: 0 };

  const updated: StoredLearningProgress = {
    ...progress,
    openedLessons: {
      ...progress.openedLessons,
      [lessonId]: {
        lastOpenedAt: Date.now(),
        count: current.count + 1
      }
    }
  };

  saveStoredProgress(updated);
}

/**
 * Checks if a specific section is marked as completed
 */
export function isSectionCompleted(lessonId: string, sectionId: string): boolean {
  if (!lessonId || !sectionId) return false;
  const progress = getStoredProgress();
  const sections = progress.completedSections[lessonId] || [];
  return sections.includes(sectionId);
}

/**
 * Toggles completion status of a section within a lesson
 */
export function toggleSectionCompleted(lessonId: string, sectionId: string): boolean {
  if (!lessonId || !sectionId) return false;
  const progress = getStoredProgress();
  const currentList = progress.completedSections[lessonId] || [];
  const exists = currentList.includes(sectionId);

  const updatedList = exists
    ? currentList.filter((id) => id !== sectionId)
    : [...currentList, sectionId];

  const updated: StoredLearningProgress = {
    ...progress,
    completedSections: {
      ...progress.completedSections,
      [lessonId]: updatedList
    }
  };

  saveStoredProgress(updated);
  return !exists;
}

/**
 * Retrieves all completed section IDs for a lesson
 */
export function getCompletedSectionsForLesson(lessonId: string): string[] {
  if (!lessonId) return [];
  const progress = getStoredProgress();
  return progress.completedSections[lessonId] || [];
}

/**
 * Calculates progress percentage for a lesson given the total number of sections
 */
export function calculateLessonProgressPercentage(lessonId: string, totalSections: number): number {
  if (totalSections <= 0) return 0;
  const completed = getCompletedSectionsForLesson(lessonId);
  return Math.min(100, Math.round((completed.length / totalSections) * 100));
}

/**
 * Saves quiz result for a lesson
 */
export function saveQuizResult(
  lessonId: string,
  score: number,
  total: number,
  answers: Record<string, string | boolean>,
  checkedIds: string[] = Object.keys(answers)
): void {
  if (!lessonId) return;
  const progress = getStoredProgress();

  const updated: StoredLearningProgress = {
    ...progress,
    quizResults: {
      ...progress.quizResults,
      [lessonId]: {
        answeredAt: Date.now(),
        score,
        total,
        answers,
        checkedIds
      }
    }
  };

  saveStoredProgress(updated);
}

/**
 * Retrieves saved quiz results for a lesson if any
 */
export function getSavedQuizResult(lessonId: string) {
  if (!lessonId) return undefined;
  const progress = getStoredProgress();
  return progress.quizResults[lessonId];
}

/**
 * Resets progress for a lesson
 */
export function resetLessonProgress(lessonId: string): void {
  if (!lessonId) return;
  const progress = getStoredProgress();

  const nextCompleted = { ...progress.completedSections };
  delete nextCompleted[lessonId];

  const nextQuiz = { ...progress.quizResults };
  delete nextQuiz[lessonId];

  saveStoredProgress({
    ...progress,
    completedSections: nextCompleted,
    quizResults: nextQuiz
  });
}
