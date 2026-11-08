import React from 'react';
import { BookOpen, ChevronDown, ExternalLink } from 'lucide-react';
import { LessonDetailContent } from '../../../types/lessonEngine';

export function LessonTextbookNote({lesson}: {lesson: LessonDetailContent}) {
  const alignment=lesson.textbookAlignment;
  const label=alignment?.status==='verified_outline' ? 'Đề mục đã đối chiếu SGK'
    : alignment?.status==='supplement' ? 'Bài học bổ trợ'
    : 'Đề mục cần tiếp tục đối chiếu';
  return <details className="ge-lesson-textbook-note" data-alignment={alignment?.status??'unverified_outline'}>
    <summary><span><BookOpen size={16}/>{label}</span><ChevronDown size={16}/></summary>
    <div>
      <p>{alignment?.note??'Chưa đủ tài liệu để xác nhận các mục bên trong bài theo SGK đang sử dụng.'}</p>
      <p>Nội dung do GEOEASY viết lại để tự học, đang chờ giáo viên duyệt. Việc đối chiếu đề mục chưa thay thế thẩm định chuyên môn.</p>
      {lesson.textbookLinks?.map(source=><a key={source.url} href={source.url} target="_blank" rel="noreferrer">{/\.png(?:[?#]|$)/.test(source.url)?'Xem ảnh trang SGK':'Mở sách đối chiếu'} <ExternalLink size={12}/><span className="sr-only">: {source.title}</span></a>)}
    </div>
  </details>;
}
