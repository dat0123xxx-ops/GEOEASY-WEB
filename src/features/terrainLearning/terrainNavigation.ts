export const TERRAIN_ROUTE='/mo-hinh-3d/dia-hinh';
export const TERRAIN_LESSONS=['geo6-b14','geo7-b05','geo8-b02'] as const;
export function terrainLessonHref(id:string){return TERRAIN_LESSONS.includes(id as typeof TERRAIN_LESSONS[number])?`/lop/${id.startsWith('geo6')?6:id.startsWith('geo7')?7:8}/${id}#section-self-check`:null;}
export function terrainModelHref(id:string){return TERRAIN_LESSONS.includes(id as typeof TERRAIN_LESSONS[number])?`${TERRAIN_ROUTE}?from=${encodeURIComponent(id)}`:TERRAIN_ROUTE;}
