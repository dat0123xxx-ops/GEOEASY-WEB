import {
  GradeNumber,
  EducationLevel,
  GradeCurriculum,
  LessonItem,
  ChapterGroup,
  GradeNoticeConfig,
} from '../types';
import {
  GRADES_DATA,
  LEVEL_METADATA,
  CURRICULUM_GROUPS,
  GRADE_NOTICES,
} from '../content/curriculumData';

/**
 * Checks whether a number or string represents a supported Vietnamese curriculum grade (6-12).
 */
export function isValidGrade(val: unknown): val is GradeNumber {
  const num = typeof val === 'string' ? parseInt(val, 10) : Number(val);
  return Number.isInteger(num) && num >= 6 && num <= 12;
}

/**
 * Parses grade from route param string (e.g. "6", "10", "lop-6", "lop10").
 */
export function parseGradeParam(param: string | undefined): GradeNumber | null {
  if (!param) return null;
  const cleaned = param.replace(/^lop-?/i, '').trim();
  const num = parseInt(cleaned, 10);
  if (isValidGrade(num)) {
    return num;
  }
  return null;
}

/**
 * Retrieves curriculum data for a specified grade.
 */
export function getGradeCurriculum(grade: GradeNumber): GradeCurriculum {
  return GRADES_DATA[grade];
}

/**
 * Retrieves list of chapter/topic groups for a given grade.
 */
export function getChapterGroupsByGrade(grade: GradeNumber): ChapterGroup[] {
  return CURRICULUM_GROUPS[grade] ?? [];
}

/**
 * Retrieves all lessons belonging to a specific grade.
 */
export function getLessonsByGrade(grade: GradeNumber): LessonItem[] {
  const groups = getChapterGroupsByGrade(grade);
  return groups.flatMap((g) => g.lessons);
}

/**
 * Retrieves all 194 lessons across Grades 6 to 12.
 */
export function getAllLessons(): LessonItem[] {
  const grades: GradeNumber[] = [6, 7, 8, 9, 10, 11, 12];
  return grades.flatMap((g) => getLessonsByGrade(g));
}

/**
 * Finds a specific lesson by its unique stable ID.
 */
export function getLessonById(lessonId: string | undefined): LessonItem | undefined {
  if (!lessonId) return undefined;
  const all = getAllLessons();
  return all.find((item) => item.id.toLowerCase() === lessonId.toLowerCase());
}

/**
 * Retrieves mandatory grade notice config (e.g. for Grades 11 and 12).
 */
export function getGradeNotice(grade: GradeNumber): GradeNoticeConfig | undefined {
  return GRADE_NOTICES[grade];
}

/**
 * Retrieves list of grades for a given education level.
 */
export function getGradesForLevel(level: EducationLevel): GradeNumber[] {
  return LEVEL_METADATA[level]?.grades ?? [];
}

/**
 * Verifies if a grade belongs to an education level.
 */
export function isGradeInLevel(grade: GradeNumber, level: EducationLevel): boolean {
  const list = getGradesForLevel(level);
  return list.includes(grade);
}

/**
 * Returns the education level (thcs or thpt) for a grade.
 */
export function getLevelFromGrade(grade: GradeNumber): EducationLevel {
  return grade <= 9 ? 'thcs' : 'thpt';
}

/**
 * Format standard localized grade name.
 */
export function formatGradeTitle(grade: GradeNumber): string {
  return `Địa lí Lớp ${grade}`;
}
