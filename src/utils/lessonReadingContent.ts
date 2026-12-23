import type {ReadingGroup} from '../types/learning';

/** Keep the existing core points readable when an older lesson has an empty body. */
export function readingPoints(...candidates: (string[] | undefined)[]): string[] {
  return candidates.find(points => points?.some(point => point.trim())) ?? [];
}

/** A stale grouping must never hide or replace the current authored prose. */
export function readingGroups(points: readonly string[], groups?: readonly ReadingGroup[]): readonly ReadingGroup[] | undefined {
  if (!groups?.length || groups.some(group => !group.title.trim() || !group.points.length || group.points.some(point=>!point.trim()))) return;
  const flattened=groups.flatMap(group=>group.points), normalize=(text:string)=>text.replace(/\s+/g,' ').trim();
  if (flattened.length!==points.length || flattened.some((point,index)=>normalize(point)!==normalize(points[index]))) return;
  return groups;
}
