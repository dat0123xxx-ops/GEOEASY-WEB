/** Share the same readable fallback between the lesson and its voice reader. */
export function readingPoints(...candidates: (string[] | undefined)[]): string[] {
  return candidates.find(points => points?.some(point => point.trim())) ?? [];
}
