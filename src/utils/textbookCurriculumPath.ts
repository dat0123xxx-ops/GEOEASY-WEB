/** SGK Kết nối tri thức: Grade 10 has Phần → Chương; Grade 11 has Phần → khu vực/quốc gia. */
export function getTextbookCurriculumPath(grade:number,groupTitle:string,lessonNumber?:number|null):string[]{
  if(grade===10&&typeof lessonNumber==='number'){
    const part=lessonNumber<=3?'Phần một. Một số vấn đề chung':lessonNumber<=18?'Phần hai. Địa lí tự nhiên':'Phần ba. Địa lí kinh tế – xã hội';
    return lessonNumber===1?[part]:[part,groupTitle];
  }
  if(grade===11)return groupTitle.split(/\s+\/\s+/).map(title=>title.trim()).filter(Boolean);
  return [groupTitle];
}
