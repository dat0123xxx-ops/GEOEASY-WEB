import React from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, BookOpen, Box, Compass } from 'lucide-react';
import { Breadcrumb } from '../../components/ui/Breadcrumb';
import { THREE_D_GROUPS, THREE_D_LIBRARY, THREE_D_LESSON_COUNT, libraryItemsForGroup, parseThreeDGroup, type ThreeDLibraryItem } from '../../content/threeDLibrary';
import { ThreeDPreview } from './ThreeDPreview';
import './threeDLibrary.css';

function ModelCard({ item }: { item: ThreeDLibraryItem }) {
  const group = THREE_D_GROUPS.find(group => group.id === item.group)!;
  return <article className="ge-3d-card" aria-labelledby={`model-${item.id}`}>
    <div className="ge-3d-card-art"><ThreeDPreview kind={item.id}/><span>Sơ đồ xem trước · giản lược</span></div>
    <div className="ge-3d-card-body">
      <span className="ge-eyebrow">{group.label}</span>
      <h3 id={`model-${item.id}`}>{item.title}</h3>
      <p className="ge-3d-question">{item.question}</p>
      <p className="ge-3d-description">{item.description}</p>
      <Link to={item.href} className="ge-button ge-button-primary" aria-label={`Mở mô hình: ${item.title}`}>Mở mô hình<ArrowRight size={16} aria-hidden="true"/></Link>
      <details className="ge-3d-lessons">
        <summary><BookOpen size={16} aria-hidden="true"/>Bài học liên quan <span>{item.lessons.length}</span></summary>
        <ul>{item.lessons.map(lesson => <li key={lesson.id}><Link to={lesson.href}><small>Lớp {lesson.grade}</small><strong>{lesson.title}</strong><span>{lesson.task}</span><ArrowRight size={15} aria-hidden="true"/></Link></li>)}</ul>
      </details>
      <p className="ge-3d-card-notice">{item.notice}</p>
    </div>
  </article>;
}

export function ThreeDLibraryPage() {
  const [params, setParams] = useSearchParams();
  const groupId = parseThreeDGroup(params.get('nhom'));
  const selectedGroup = THREE_D_GROUPS.find(group => group.id === groupId)!;
  const visible = libraryItemsForGroup(groupId);
  return <div className="ge-3d-library max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
    <Breadcrumb items={[{ label: 'Thư viện mô hình 3D' }]}/>
    <header className="ge-3d-library-intro">
      <div><span className="ge-eyebrow"><Box size={16} aria-hidden="true"/>GEOEASY · KHÔNG GIAN QUAN SÁT</span><h1>Mỗi mô hình,<br/>một cách hiểu Trái Đất.</h1><p>Chọn điều em muốn tìm hiểu, quan sát rồi trở lại bài học để tự giải thích. Sơ đồ trên thẻ giới thiệu góc nhìn; mở mô hình để xoay, chọn và thực hành.</p></div>
      <div className="ge-3d-library-stats" aria-label="Quy mô thư viện"><div><strong>{THREE_D_LIBRARY.length}</strong><span>mô hình</span></div><div><strong>{THREE_D_LESSON_COUNT}</strong><span>bài học liên kết</span></div></div>
    </header>
    <section className="ge-3d-chooser" aria-labelledby="library-choice-heading">
      <div className="ge-3d-section-heading"><div><span className="ge-eyebrow">BẮT ĐẦU TỪ CÂU HỎI CỦA EM</span><h2 id="library-choice-heading" className="ge-chip-label ge-chip-small">Em muốn khám phá điều gì?</h2></div><Compass size={26} aria-hidden="true"/></div>
      <div className="ge-3d-groups" role="group" aria-label="Nhóm mô hình">{THREE_D_GROUPS.map(group => <button type="button" key={group.id} aria-pressed={group.id === groupId} aria-controls="library-models" onClick={() => {
        const next = new URLSearchParams(params); if (group.id === 'all') next.delete('nhom'); else next.set('nhom', group.id); setParams(next, { replace: true });
      }}>{group.label}<span>{libraryItemsForGroup(group.id).length}</span></button>)}</div>
      <p className="ge-3d-filter-status" role="status" aria-live="polite" aria-atomic="true">{visible.length} mô hình · {selectedGroup.description}</p>
      <div id="library-models" className="ge-3d-model-grid">{visible.map(item => <ModelCard item={item} key={item.id}/>)}</div>
    </section>
    <aside className="ge-3d-learning-guide" aria-labelledby="library-guide-heading"><div><span className="ge-eyebrow">QUAN SÁT CÓ MỤC ĐÍCH</span><h2 id="library-guide-heading" className="ge-chip-label ge-chip-small">Đừng dừng lại ở việc xoay mô hình.</h2></div><ol><li><span>01</span>Đọc câu hỏi và quy ước của mô hình.</li><li><span>02</span>Thay đổi một lựa chọn, quan sát điều khác đi.</li><li><span>03</span>Trở lại bài học, giải thích và tự kiểm tra.</li></ol><p>Nội dung các mô hình đang chờ giáo viên duyệt. Màu, kích thước và thời gian minh hoạ có giới hạn được ghi trong từng mô hình.</p><p className="text-sm">Ảnh bề mặt Trái Đất: Earth — Akshat (CC BY 4.0), trích từ mô hình GLB hiện có; mây trong ảnh không phải thời tiết trực tiếp. <a href="/assets/geoeasy/3d/NOTICE.txt" target="_blank" rel="noreferrer" className="underline">Nguồn ảnh và bản quyền</a>.</p></aside>
  </div>;
}
