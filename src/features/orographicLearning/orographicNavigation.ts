export const OROGRAPHIC_ROUTE='/mo-hinh-3d/gio-vuot-nui';
export const OROGRAPHIC_LESSONS=['geo7-b01','geo8-b04','geo10-b09','geo12-b03'] as const;
export const isOrographicLesson=(id:string)=>OROGRAPHIC_LESSONS.includes(id as typeof OROGRAPHIC_LESSONS[number]);
export const orographicLessonHref=(id:string)=>isOrographicLesson(id)?`/lop/${id.slice(3).split('-')[0]}/${id}#section-self-check`:null;
export const orographicModelHref=(id:string)=>OROGRAPHIC_ROUTE+(isOrographicLesson(id)?`?from=${encodeURIComponent(id)}`:'');
