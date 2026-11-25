export const WATER_ROUTE='/mo-hinh-3d/luu-vuc';
export const WATER_THEORY_LESSONS=['geo6-b19','geo8-b06','geo9-b15','geo10-b11'] as const;
export const WATER_LESSONS=[...WATER_THEORY_LESSONS,'geo12-b31'] as const;
export function waterLessonHref(id:string){if(!WATER_LESSONS.includes(id as typeof WATER_LESSONS[number]))return null;const grade=id.slice(3).split('-')[0];return `/lop/${grade}/${id}#${id==='geo12-b31'?'section-visual-learning':'section-self-check'}`;}
export function waterModelHref(id:string){return WATER_LESSONS.includes(id as typeof WATER_LESSONS[number])?`${WATER_ROUTE}?from=${encodeURIComponent(id)}`:WATER_ROUTE;}
