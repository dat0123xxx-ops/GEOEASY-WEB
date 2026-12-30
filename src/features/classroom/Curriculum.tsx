import { useState, useEffect } from 'react';
import { getLessonById, getLessonsByGrade } from '../../utils/curriculum';
import { loadLessonDetailContent } from '../../content/lessonLoader';
import type { GradeNumber } from '../../types';
export const lessonName = (id: string) => {
  const l = getLessonById(id);
  return l ? (l.lessonNumber ? 'Bài ' + l.lessonNumber + ' · ' : '') + l.title : id;
};
export function Lesson({
  grade,
  id,
  change,
  all = false,
}: {
  grade: number;
  id: string;
  change: (s: string) => void;
  all?: boolean;
}) {
  return (
    <label>
      {all ? 'Lọc theo bài' : 'Bài học'}
      <select required={!all} value={id} onChange={(e) => change(e.target.value)}>
        <option value="">{all ? 'Tất cả bài học' : 'Chọn bài học'}</option>
        {getLessonsByGrade(grade as GradeNumber).map((l) => (
          <option key={l.id} value={l.id}>
            {lessonName(l.id)}
          </option>
        ))}
      </select>
    </label>
  );
}
export function Sections({
  id,
  section,
  select,
  title = false,
  onTitle,
}: {
  id: string;
  section: string;
  select: (x: string) => void;
  title?: boolean;
  onTitle?: (value: string) => void;
}) {
  const [items, setItems] = useState<{ id: string; title: string }[]>([]);
  useEffect(() => {
    let valid = true;
    setItems([]);
    if (id)
      loadLessonDetailContent(id)
        .then((x) => valid && setItems(x?.sections || []))
        .catch(() => {});
    return () => {
      valid = false;
    };
  }, [id]);
  return (
    <label>
      <input type="hidden" name="sectionTitle" value={items.find((i) => i.id === section)?.title || ''} />
      {title ? 'Dạy đến mục' : 'Mục được giao'}
      <select
        disabled={!id}
        value={section}
        onChange={(e) => {
          select(e.target.value);
          onTitle?.(items.find((x) => x.id === e.target.value)?.title || '');
        }}
      >
        <option value="">Cả bài</option>
        {items.map((i) => (
          <option key={i.id} value={title ? i.title : i.id}>
            {i.title}
          </option>
        ))}
        {title && section && !items.some((i) => i.title === section) && <option>{section}</option>}
      </select>
    </label>
  );
}
