import React from 'react';
import { BookOpen, ChevronDown } from 'lucide-react';
import { LessonReference } from '../../../types/lessonEngine';
import { SourceLink } from '../../../components/learning/SourceLink';
function readableNote(note:string) {
  if (/JavaScript|\bJS\b|\b502\b|\bOCR\b|fetch/i.test(note)) return 'Nguồn dùng để đối chiếu cấu trúc hoặc kiến thức; cần giáo viên rà soát theo ấn bản đang sử dụng.';
  return note.replace(/Library ID[^.;]*/g, '').replace(/libfile_[a-z0-9]+/g, '').replace(/;\s*\./g, '.');
}
export const LessonReferences: React.FC<{references:LessonReference[];sources:string[]}> = ({references,sources}) => (
  <footer id="section-references" aria-labelledby="heading-references" className="ge-lesson-references">
    <details className="ge-reference-details"><summary><h2 id="heading-references"><BookOpen size={19} aria-hidden="true"/>Nguồn bài học</h2><ChevronDown size={16} aria-hidden="true"/></summary>
    <p className="ge-reference-intro">Mở sách đối chiếu hoặc đọc thêm từ các nguồn dưới đây. Chú ý năm của số liệu khi sử dụng.</p>
    <div>{references.map((ref,index)=><article key={index}>{ref.url?<SourceLink href={ref.url}>{ref.title}</SourceLink>:<strong>{ref.title}</strong>}<p>{ref.authorOrPublisher}{ref.year?` · ${ref.year}`:''}</p>{ref.note&&<small>{readableNote(ref.note)}</small>}</article>)}</div>
    {sources.length>0&&<details><summary>Nguồn danh mục và kế hoạch dạy học</summary><ul>{sources.map((source,index)=><li key={index}>{source}</li>)}</ul></details>}
    </details>
  </footer>
);
