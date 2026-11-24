import type { LessonDetailContent } from '../types/lessonEngine';

export type LessonOutlineKind = 'objectives' | 'knowledge' | 'visual' | 'earth' | 'application' | 'takeaways' | 'simulation' | 'self-check' | 'activities' | 'references';
export interface LessonOutlineEntry {
  id: string;
  title: string;
  kind: LessonOutlineKind;
  sectionId?: string;
  activityCount?: number;
  subsectionIds?: string[];
}

export function getLessonSubsections(section: LessonDetailContent['sections'][number]) {
  return (section.subsections ?? []).map((part, index) => ({ id: `section-${section.id}-part-${index + 1}`, title: part.title }));
}

/** Follow the rendered reading order, including tools even when no application exists. */
export function getLessonOutline(lesson: LessonDetailContent, hasEarthSystems: boolean): LessonOutlineEntry[] {
  const sectionEntry = (section: LessonDetailContent['sections'][number]): LessonOutlineEntry => ({
    id: `section-${section.id}`,
    title: section.isApplication ? `Vận dụng: ${section.title}` : section.title,
    kind: section.isApplication ? 'application' : 'knowledge',
    sectionId: section.id,
    ...(section.subsections?.length ? { subsectionIds: getLessonSubsections(section).map(part => part.id) } : {}),
  });
  return [
    { id: 'section-objectives', title: 'Bài này giúp em hiểu gì?', kind: 'objectives' },
    ...lesson.sections.filter(section => !section.isApplication).map(sectionEntry),
    ...(lesson.visualLearning ? [{ id: 'section-visual-learning', title: 'Quan sát để hiểu', kind: 'visual' } as const] : []),
    ...(hasEarthSystems ? [{ id: 'section-earth-systems', title: 'Mô hình Trái Đất 3D', kind: 'earth' } as const] : []),
    ...lesson.sections.filter(section => section.isApplication).map(sectionEntry),
    ...(lesson.keyTakeaways?.length ? [{ id: 'section-takeaways', title: 'Nhớ nhanh sau bài học', kind: 'takeaways' } as const] : []),
    ...(lesson.relatedSimulationIds?.includes('trai-dat-3d') ? [{ id: 'section-simulation', title: 'Thực hành Địa cầu 3D', kind: 'simulation' } as const] : []),
    ...(lesson.studyGuide ? [{id:'section-self-check',title:'Em thử giải thích',kind:'self-check'} as const] : []),
    ...(lesson.activities.length ? [{ id: 'section-activities', title: 'Em tự kiểm tra', kind: 'activities', activityCount: lesson.activities.length } as const] : []),
    { id: 'section-references', title: 'Nguồn bài học', kind: 'references' },
  ];
}

export function getActiveReadingSection(positions: { id: string; top: number }[], offset: number): string | null {
  const available = positions.filter(position => Number.isFinite(position.top));
  let active = available[0]?.id ?? null;
  for (const position of available) {
    if (position.top <= offset) active = position.id;
  }
  return active;
}

/** A model opened inside a lesson belongs to its parent entry in the outline. */
export function getOutlineSectionId(id: string, entries: LessonOutlineEntry[]): string | null {
  const candidate = id === 'section-earth-model' ? 'section-earth-systems' : id;
  return entries.find(entry => entry.id === candidate || entry.subsectionIds?.includes(candidate))?.id ?? null;
}
