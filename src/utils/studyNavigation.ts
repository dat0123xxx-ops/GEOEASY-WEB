import type { GradeNumber, LessonItem } from '../types';
import { getAllLessons } from './curriculum';

const lessonsById = new Map(getAllLessons().map(lesson => [lesson.id.toLowerCase(), lesson]));

export interface RecentLesson {
  lesson: LessonItem;
  lastOpenedAt: number;
  to: string;
}

/** Read the existing progress schema without trusting stored IDs or timestamps. */
export function getMostRecentLesson(progress: unknown): RecentLesson | null {
  if (!progress || typeof progress !== 'object' || Array.isArray(progress)) return null;
  const opened = (progress as Record<string, unknown>).openedLessons;
  if (!opened || typeof opened !== 'object' || Array.isArray(opened)) return null;
  let recent: RecentLesson | null = null;
  for (const [id, raw] of Object.entries(opened)) {
    const lesson = lessonsById.get(id.toLowerCase());
    if (!lesson || !raw || typeof raw !== 'object' || Array.isArray(raw)) continue;
    const timestamp = (raw as Record<string, unknown>).lastOpenedAt;
    if (typeof timestamp !== 'number' || !Number.isFinite(timestamp) || timestamp <= 0) continue;
    if (!recent || timestamp > recent.lastOpenedAt) {
      recent = { lesson, lastOpenedAt: timestamp, to: `/lop/${lesson.grade}/${lesson.id}` };
    }
  }
  return recent;
}

export function getGradeFromStudyPath(pathname: string): GradeNumber | null {
  const match = pathname.match(/^\/lop\/(6|7|8|9|10|11|12)(?:\/|$)/);
  if (match) return Number(match[1]) as GradeNumber;
  const shortcut = pathname.match(/^\/bai-hoc\/([^/]+)\/?$/);
  return shortcut ? lessonsById.get(shortcut[1].toLowerCase())?.grade ?? null : null;
}

export type StudyNavigationGroup = 'home' | 'grades' | 'review' | 'atlas' | 'models';
/** Retain lesson context when old bookmarks enter through the globe alias. */
export function earthViewerAliasTarget(location: {search:string;hash:string}) {
  return {pathname:'/trai-dat-3d',search:location.search,hash:location.hash};
}
export function canonicalLessonTarget(id:string,location:{search:string;hash:string}) {
  const lesson=lessonsById.get(id.toLowerCase());
  return lesson?{pathname:`/lop/${lesson.grade}/${lesson.id}`,search:location.search,hash:location.hash}:null;
}
export function getStudyNavigationGroup(pathname: string): StudyNavigationGroup | null {
  if (pathname === '/') return 'home';
  if (/^\/atlat(?:\/|$)/.test(pathname)) return 'atlas';
  if (/^\/(?:thu-vien-3d|trai-dat-3d|mo-hinh-3d)(?:\/|$)/.test(pathname)) return 'models';
  if (/^\/on-tap(?:\/|$)/.test(pathname)) return 'review';
  if (/^\/cap-hoc\/(?:thcs|thpt)\/?$/.test(pathname) || getGradeFromStudyPath(pathname) !== null) return 'grades';
  return null;
}
