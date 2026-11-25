export const SOLAR_ROUTE='/mo-hinh-3d/trai-dat-mat-troi';
export const SOLAR_LESSONS=['geo6-b07','geo6-b08','geo10-b05'] as const;
export function solarLessonHref(id:string){return SOLAR_LESSONS.includes(id as typeof SOLAR_LESSONS[number])?`/lop/${id.startsWith('geo6')?6:10}/${id}#section-self-check`:null;}
export function solarModelHref(id:string){return `${SOLAR_ROUTE}?from=${encodeURIComponent(id)}&che-do=${id==='geo6-b07'?'tu-quay':'mua'}`;}
