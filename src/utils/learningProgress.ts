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

function getStorageSafe(): Storage | null {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      return window.localStorage;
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
  const storage = getStorageSafe();
  if (!storage) {
    return memoryFallback;
  }

  try {
    const raw = storage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;

    const parsed = JSON.parse(raw);
    if (typeof parsed !== 'object' || parsed === null) {
      return DEFAULT_PROGRESS;
    }

    // Version migration hook if needed in future
    if (parsed.version !== CURRENT_VERSION) {
      return {
        ...DEFAULT_PROGRESS,
        openedLessons: parsed.openedLessons || {},
        completedSections: parsed.completedSections || {},
        quizResults: parsed.quizResults || {}
      };
    }

    return {
      version: CURRENT_VERSION,
      openedLessons: parsed.openedLessons || {},
      completedSections: parsed.completedSections || {},
      quizResults: parsed.quizResults || {}
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

/**
 * Saves learning progress safely
 */
export function saveStoredProgress(progress: StoredLearningProgress): void {
  const storage = getStorageSafe();
  if (!storage) {
    memoryFallback = progress;
    return;
  }

  try {
    storage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    memoryFallback = progress;
  }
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
