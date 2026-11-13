import React, { useId } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { LEVEL_METADATA } from '../../content/curriculumData';
import { getLessonsByGrade } from '../../utils/curriculum';
import type { GradeNumber } from '../../types';

const levels = (['thcs', 'thpt'] as const).map(level => ({
  level,
  meta: LEVEL_METADATA[level],
  grades: LEVEL_METADATA[level].grades.map(grade => ({ grade, count: getLessonsByGrade(grade).length })),
}));

export function ClassQuickLinks({ compact = false, activeGrade, onNavigate }: { compact?: boolean; activeGrade?: GradeNumber | null; onNavigate?: () => void }) {
  const id = useId();
  return <div className={`ge-class-quick-links ${compact ? 'is-compact' : ''}`}>
    {levels.map(({ level, meta, grades }) => <section key={level} aria-labelledby={`${id}-${level}`}>
      <div className="ge-class-group-heading">
        <h3 id={`${id}-${level}`}>{meta.shortTitle}<span>{meta.gradeRange}</span></h3>
        <Link to={`/cap-hoc/${level}`} onClick={onNavigate} aria-label={`Xem chương trình ${meta.title}`}>
          <span>Chương trình</span><ArrowUpRight size={14} aria-hidden="true"/>
        </Link>
      </div>
      <div className={`ge-class-link-grid ge-class-link-grid-${level}`}>
        {grades.map(({ grade, count }) => <Link key={grade} to={`/lop/${grade}`} onClick={onNavigate}
          aria-current={activeGrade === grade ? 'true' : undefined}>
          <strong>Lớp {grade}</strong><span>{count} mục</span>
        </Link>)}
      </div>
    </section>)}
  </div>;
}
