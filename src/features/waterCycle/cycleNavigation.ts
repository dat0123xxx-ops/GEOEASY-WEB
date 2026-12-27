export const CYCLE_ROUTE = '/mo-hinh-3d/vong-tuan-hoan-cua-nuoc';
export const CYCLE_LESSONS = [
  ['geo6-b19','So sánh nơi mưa rơi trong vòng tuần hoàn nhỏ và vòng tuần hoàn lớn.',2],
  ['geo6-b16','Phân biệt hơi nước với các giọt nước tạo thành mây.',2],
  ['geo6-b20','Theo dõi hai đường nước về biển sau khi mưa rơi trên đất liền.',2],
  ['geo8-b06','Tìm mối liên hệ giữa mưa, nước sông và nước ngầm.',3],
  ['geo10-b09','Giải thích vai trò của gió và sự ngưng tụ trong quá trình hình thành mưa.',4],
  ['geo10-b11','Phân biệt thấm, bổ cập nước ngầm và dòng chảy mặt.',1],
] as const;
export const isCycleLesson = (id:string) => CYCLE_LESSONS.some(([lesson])=>lesson===id);
export const cycleModelHref = (id:string) => isCycleLesson(id) ? CYCLE_ROUTE+'?from='+id : CYCLE_ROUTE;
export function cycleLessonHref(id:string){
  const item=CYCLE_LESSONS.find(([key])=>key===id);
  if(!item)return null;
  const grade=id.slice(3).split('-')[0];
  return '/lop/'+grade+'/'+id+'#section-'+id+'-sgk-'+item[2];
}
