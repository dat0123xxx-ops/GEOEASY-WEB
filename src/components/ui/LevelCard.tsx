import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen } from 'lucide-react';
import { EducationLevel } from '../../types';
import { LEVEL_METADATA } from '../../content/curriculumData';

interface LevelCardProps {
  level: EducationLevel;
  className?: string;
}

export const LevelCard: React.FC<LevelCardProps> = ({ level, className = '' }) => {
  const meta = LEVEL_METADATA[level];
  const targetRoute = `/cap-hoc/${level}`;

  return (
    <div
      className={`ge-level-card group relative flex flex-col justify-between p-[var(--ge-card-padding)] rounded-[var(--ge-radius-card)] ge-frosted-card ${className}`}
    >
      <div>
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-full flex items-center justify-center bg-[var(--color-pale-blue)] text-[var(--color-primary)] shadow-xs">
              <BookOpen size={20} />
            </div>
            <span className="text-xs font-semibold tracking-wider uppercase text-[var(--color-muted)]">
              {meta.gradeRange}
            </span>
          </div>

          <span className="text-xs font-medium px-2.5 py-1 rounded-full ge-frosted-pill text-[var(--color-primary-hover)]">
            SGK Kết nối tri thức
          </span>
        </div>

        <h3 className="text-2xl sm:text-3xl font-bold text-[var(--color-heading)] tracking-tight group-hover:text-[var(--color-primary)] transition-colors mb-3">
          {meta.title}
        </h3>

        <p className="text-[var(--color-muted)] text-sm sm:text-base leading-relaxed mb-6">
          {meta.summary}
        </p>

        {/* Grade direct links */}
        <div className="pt-2 pb-4 border-t border-[var(--color-border)]/60">
          <div className="text-xs font-semibold text-[var(--color-muted)] mb-3">
            Các khối lớp bao gồm:
          </div>
          <div className="flex flex-wrap gap-2">
            {meta.grades.map((grade) => (
              <Link
                key={grade}
                to={`/lop/${grade}`}
                className="ge-grade-chip inline-flex items-center justify-center px-3.5 py-1.5 rounded-xl text-sm font-semibold ge-frosted-pill text-[var(--color-heading)] hover:bg-[var(--color-primary)] hover:text-[var(--color-on-primary)] dark:hover:bg-[var(--color-primary)] dark:hover:text-[var(--color-on-primary)] transition-all shadow-xs"
                aria-label={`Vào xem Địa lí Lớp ${grade}`}
              >
                Lớp {grade}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="pt-4 flex items-center justify-between border-t border-[var(--color-border)]/60">
        <Link
          to={targetRoute}
          className="text-sm font-semibold text-[var(--color-primary)] group-hover:underline flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] rounded"
        >
          Khám phá chi tiết {meta.shortTitle}
        </Link>
        <Link
          to={targetRoute}
          className="w-11 h-11 rounded-full flex items-center justify-center bg-[var(--color-primary)] text-[var(--color-on-primary)] dark:bg-[var(--color-primary)] dark:text-[var(--color-on-primary)] shadow-sm group-hover:scale-110 group-hover:bg-[var(--color-primary-hover)] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
          aria-label={`Khám phá toàn bộ ${meta.title}`}
        >
          <ArrowRight size={20} className="transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>
    </div>
  );
};
