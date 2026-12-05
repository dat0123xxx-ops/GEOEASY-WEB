import type { LessonDetailContent } from '../types/lessonEngine';
import { readingPoints } from './lessonReadingContent';
import { resolveTextbookParts } from './textbookHierarchy';

export type LessonOutlineKind = 'objectives' | 'knowledge' | 'visual' | 'earth' | 'application' | 'takeaways' | 'simulation' | 'self-check' | 'activities' | 'references';
export interface LessonOutlineChild {
  id: string;
  title: string;
  children?: LessonOutlineChild[];
}

export interface LessonOutlineEntry {
  id: string;
  title: string;
  kind: LessonOutlineKind;
  sectionId?: string;
  activityCount?: number;
  subsectionIds?: string[];
  children?: LessonOutlineChild[];
}

export function getLessonSubsections(section: LessonDetailContent['sections'][number]): LessonOutlineChild[] {
  return (section.subsections ?? []).map((part, index) => {
    const id = `section-${section.id}-part-${index + 1}`;
    const organized = resolveTextbookParts(readingPoints(part.paragraphs, part.summaryPoints), part.textbookHierarchy);
    return {
      id, title: part.title,
      ...(organized ? { children: organized.parts.map((detail, detailIndex) => ({ id: `${id}-detail-${detailIndex + 1}`, title: detail.title })) } : {}),
    };
  });
}

const subsectionIds = (parts: LessonOutlineChild[]): string[] => parts.flatMap(part => [part.id, ...subsectionIds(part.children ?? [])]);

/** Follow the rendered reading order, including tools even when no application exists. */
export function getLessonOutline(lesson: LessonDetailContent, hasEarthSystems: boolean): LessonOutlineEntry[] {
  const sectionEntry = (section: LessonDetailContent['sections'][number]): LessonOutlineEntry => {
    const parts = getLessonSubsections(section);
    const children = parts.filter((_, index) => section.subsections?.[index].outlineRole !== 'editorial');
    return {
      id: `section-${section.id}`,
      title: section.isApplication ? `Vận dụng: ${section.title}` : section.title,
      kind: section.isApplication ? 'application' : 'knowledge',
      sectionId: section.id,
      ...(parts.length ? { subsectionIds: subsectionIds(parts), children } : {}),
    };
  };
  return [
    { id: 'section-objectives', title: 'Bài này giúp em hiểu gì?', kind: 'objectives' },
    ...lesson.sections.filter(section => !section.isApplication).map(sectionEntry),
    ...(lesson.visualLearning ? [{ id: 'section-visual-learning', title: 'Quan sát để hiểu', kind: 'visual' } as const] : []),
    ...(hasEarthSystems ? [{ id: 'section-earth-systems', title: 'Mô hình Trái Đất 3D', kind: 'earth' } as const] : []),
    ...lesson.sections.filter(section => section.isApplication).map(sectionEntry),
    ...(lesson.keyTakeaways?.length ? [{ id: 'section-takeaways', title: 'Kiến thức trọng tâm', kind: 'takeaways' } as const] : []),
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

/** Reading position includes visible nested headings; gates still resolve through the parent ID. */
export function getLessonReadingTargets(entries:LessonOutlineEntry[]):{id:string;title:string}[]{
  const flatten=(children:LessonOutlineChild[]):{id:string;title:string}[]=>children.flatMap(child=>[{id:child.id,title:child.title},...flatten(child.children??[])]);
  return entries.flatMap(entry=>[{id:entry.id,title:entry.title},...flatten(entry.children??[])]);
}
