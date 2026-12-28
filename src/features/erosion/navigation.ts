export const EROSION_ROUTE = '/mo-hinh-3d/phong-hoa-boc-mon-boi-tu';
export const EROSION_TITLE = 'Phong hóa, bóc mòn và bồi tụ';

// Use the actual section identifiers, including the separate grade 12 outline.
export const EROSION_LESSONS = [
  ['geo6-b11','sgk-1','Tìm dấu hiệu ngoại sinh làm thay đổi sườn núi.'],
  ['geo6-b13','sgk-1','Quan sát cách sông bồi đắp một vùng đất thấp.'],
  ['geo6-b22','sgk-3','Tìm nguồn vật liệu khoáng từ đá mẹ bị phong hóa.'],
  ['geo8-b02','sgk-1','Phân biệt xói mòn trên sườn dốc và bồi tụ ở vùng thấp.'],
  ['geo8-b09','sgk-1','Giải thích vì sao vật liệu có thể bị rửa trôi khỏi sườn dốc.'],
  ['geo8-chude-64','sgk-1','Theo dõi phù sa về cửa sông và liên hệ với sự hình thành châu thổ.'],
  ['geo10-b07','sgk-2','Dựa vào vị trí của một hạt cát để phân biệt bốn quá trình ngoại lực.'],
  ['geo10-b14','sgk-1','Xác định vật liệu nào còn nằm tại chỗ trong vỏ phong hóa.'],
  ['geo12-b02','sgk2-t1','Liên hệ xâm thực ở miền đồi núi với bồi tụ ở hạ lưu.'],
] as const;
export const erosionLesson = (id:string)=>EROSION_LESSONS.find(([key])=>key===id);
export const erosionModelHref = (id:string)=>erosionLesson(id)?EROSION_ROUTE+'?from='+id:EROSION_ROUTE;
export function erosionLessonHref(id:string){
  const lesson=erosionLesson(id);
  if(!lesson)return null;
  return '/lop/'+id.slice(3).split('-')[0]+'/'+id+'#section-'+id+'-'+lesson[1];
}
