export const REASONING_ROUTE='/thuc-hanh/lap-luan';
export const REASONING_THEORY_LESSONS=['geo9-b02','geo11-b01','geo11-b02','geo12-b11'] as const;
export const REASONING_LESSONS=[...REASONING_THEORY_LESSONS,'geo11-b03'] as const;
export const REASONING_ACTIVITIES=[{id:'du-lieu',label:'Thám tử dữ liệu'},{id:'chuoi-cung-ung',label:'Chuỗi cung ứng'},{id:'kiem-nguon',label:'Kiểm chứng nguồn'}] as const;
export type ReasoningActivity=typeof REASONING_ACTIVITIES[number]['id'];
export const isReasoningLesson=(id:string)=>REASONING_LESSONS.includes(id as typeof REASONING_LESSONS[number]);
export const reasoningLessonHref=(id:string,visual=false)=>isReasoningLesson(id)?`/lop/${id.slice(3).split('-')[0]}/${id}#${visual||id==='geo11-b03'?'section-visual-learning':'section-self-check'}`:null;
export const reasoningActivity=(id:string|null):ReasoningActivity=>REASONING_ACTIVITIES.find(a=>a.id===id)?.id??'du-lieu';
export const reasoningHref=(id:string,activity:ReasoningActivity=(id==='geo11-b02'||id==='geo11-b03')?'chuoi-cung-ung':'du-lieu')=>`${REASONING_ROUTE}?hoat-dong=${activity}${isReasoningLesson(id)?`&from=${encodeURIComponent(id)}`:''}`;
