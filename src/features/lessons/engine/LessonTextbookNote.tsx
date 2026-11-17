import React from 'react';
import { BookOpen, ChevronDown } from 'lucide-react';
import { LessonDetailContent } from '../../../types/lessonEngine';
import { LESSON_APPROVAL_DATE } from '../../../content/lessonApproval';
import { SourceLink } from '../../../components/learning/SourceLink';

export function LessonTextbookNote({lesson}: {lesson: LessonDetailContent}) {
  const alignment=lesson.textbookAlignment;
  const label=alignment?.status==='verified_outline' ? 'Đề mục đã đối chiếu SGK'
    : alignment?.status==='supplement' ? 'Bài học bổ trợ'
    : 'Đề mục cần tiếp tục đối chiếu';
  return <details className="ge-lesson-textbook-note" data-alignment={alignment?.status??'unverified_outline'}>
    <summary><span><BookOpen size={16} aria-hidden="true"/>{label}</span><ChevronDown size={16} aria-hidden="true"/></summary>
    <div>
      <p>{alignment?.note??'Chưa đủ tài liệu để xác nhận các mục bên trong bài theo SGK đang sử dụng.'}</p>
      {lesson.reviewStatus==='provisional'
        ? <p>Nội dung bài được tạm duyệt nội bộ theo mốc {LESSON_APPROVAL_DATE.split('-').reverse().join('/')} để tiếp tục hoàn thiện.</p>
        : <p>Nội dung do GEOEASY biên soạn để tự học. Trạng thái duyệt hiển thị ở đầu bài.</p>}
      {lesson.textbookLinks?.map(source=><SourceLink key={source.url} href={source.url}>{/\.png(?:[?#]|$)/.test(source.url)?'Xem ảnh trang SGK':'Mở sách đối chiếu'}<span className="sr-only">: {source.title}</span></SourceLink>)}
    </div>
  </details>;
}
