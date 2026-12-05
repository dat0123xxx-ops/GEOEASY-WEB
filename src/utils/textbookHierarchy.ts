import type {TextbookBranchHierarchy} from '../types/lessonEngine';

/** A small deterministic signature prevents an outdated paragraph index from moving new prose. */
export function textbookBodySignature(points: readonly string[]): string {
  const text=JSON.stringify(points.map(point=>point.trim()));
  let hash=2166136261;
  for(let i=0;i<text.length;i++)hash=Math.imul(hash^text.charCodeAt(i),16777619);
  return (hash>>>0).toString(16).padStart(8,'0');
}

/** Source-backed headings only; malformed/stale metadata falls back to the original reading. */
export function resolveTextbookParts(points: string[], hierarchy?: TextbookBranchHierarchy) {
  if(!hierarchy||hierarchy.bodySignature!==textbookBodySignature(points)||!hierarchy.parts.length)return;
  const used=new Set<number>();
  for(const part of hierarchy.parts){
    if(!part.title.trim()||!part.pointIndices.length)return;
    for(const index of part.pointIndices){
      if(!Number.isInteger(index)||index<0||index>=points.length||used.has(index))return;
      used.add(index);
    }
  }
  const first=Math.min(...used),last=Math.max(...used);
  // Unassigned text may frame the whole section, but must not be silently relocated between branches.
  if(points.some((_,index)=>!used.has(index)&&index>first&&index<last))return;
  return {
    introduction:points.filter((_,index)=>!used.has(index)&&index<first),
    parts:hierarchy.parts.map(part=>({title:part.title,points:part.pointIndices.map(index=>points[index])})),
    conclusion:points.filter((_,index)=>!used.has(index)&&index>last),
  };
}
