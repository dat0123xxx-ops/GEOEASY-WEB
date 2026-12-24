export const CORIOLIS_ROUTE='/mo-hinh-3d/luc-coriolis';
export const CORIOLIS_LESSONS=['geo6-b07','geo6-b15','geo6-b21','geo8-b04','geo10-b05','geo10-b09','geo10-b12','geo12-b02'] as const;
export const isCoriolisLesson=(id:string)=>CORIOLIS_LESSONS.includes(id as typeof CORIOLIS_LESSONS[number]);
export const coriolisLessonHref=(id:string)=>isCoriolisLesson(id)?`/lop/${id.slice(3).split('-')[0]}/${id}#section-self-check`:null;
export const coriolisModelHref=(id:string)=>CORIOLIS_ROUTE+(isCoriolisLesson(id)?`?from=${encodeURIComponent(id)}`:'');
