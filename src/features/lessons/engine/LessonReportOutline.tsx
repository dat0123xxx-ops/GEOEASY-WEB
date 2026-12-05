import React from 'react';
import type {LessonSection,ReportOutlineItem} from '../../../types/lessonEngine';

function Items({items}:{items:ReportOutlineItem[]}){
  return <ol>{items.map(item=><li key={item.title}><span>{item.title}</span>{item.children&&<Items items={item.children}/>}</li>)}</ol>;
}

export function LessonReportOutline({outline}:{outline:NonNullable<LessonSection['reportOutline']>}){
  return <aside className="ge-lesson-report-outline" aria-label="Khung báo cáo gợi ý trong sách giáo khoa">
    <p className="ge-lesson-report-caption">Khung báo cáo gợi ý trong SGK · trang {outline.pages}</p>
    <p><strong>{outline.title}</strong></p>
    <Items items={outline.items}/>
  </aside>;
}
