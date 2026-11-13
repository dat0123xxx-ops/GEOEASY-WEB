import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Compass, ShieldCheck } from 'lucide-react';
import { GradeCurriculum } from '../../types';

interface GradeCardProps {
  curriculum: GradeCurriculum;
  className?: string;
}

export const GradeCard: React.FC<GradeCardProps> = ({ curriculum, className = '' }) => {
  const paddedGrade = curriculum.grade < 10 ? `0${curriculum.grade}` : `${curriculum.grade}`;

  return (
    <Link
      to={`/lop/${curriculum.grade}`}
      aria-label={`Xem chi tiết ${curriculum.title}`}
      className={`ge-lift-card ge-frosted-card h-full group relative flex flex-col justify-between p-[var(--ge-card-padding)] rounded-[var(--ge-radius-card)] bg-[var(--color-surface)] border border-[var(--color-border)] shadow-[var(--ge-glass-shadow)] hover:shadow-[var(--ge-glass-shadow-hover)] ${className}`}
    >
      <div>
        {/* Top header with large grade number and level info */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-baseline gap-2">
            <span className="text-4xl sm:text-5xl font-black tracking-tighter text-[var(--color-primary)]">
              {paddedGrade}
            </span>
            <span className="text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)]">
              {curriculum.levelTitle}
            </span>
          </div>

          <span className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-full bg-[var(--color-mist)] text-[var(--color-primary-hover)]">
            <ShieldCheck size={12} />
            Kết nối tri thức
          </span>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-[var(--color-heading)] tracking-tight group-hover:text-[var(--color-primary)] transition-colors mb-1.5">
          {curriculum.title}
        </h3>

        <div className="text-xs font-semibold text-[var(--color-primary)] mb-3">
          {curriculum.subjectDomain}
        </div>

        <p className="text-sm text-[var(--color-muted)] line-clamp-3 leading-relaxed mb-5">
          {curriculum.description}
        </p>

        {/* Highlights */}
        <div className="space-y-2 mb-6 pt-3 border-t border-[var(--color-border)]/60">
          <div className="text-xs font-semibold text-[var(--color-heading)] flex items-center gap-1.5">
            <Compass size={13} className="text-[var(--color-primary)]" />
            Nội dung trọng tâm:
          </div>
          <ul className="space-y-1.5 text-xs text-[var(--color-muted)]">
            {curriculum.upcomingHighlights.slice(0, 3).map((item, idx) => (
              <li key={idx} className="flex items-start gap-1.5">
                <span className="text-[var(--color-primary)] font-bold">·</span>
                <span className="line-clamp-1">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="pt-2 flex items-center justify-between">
        <span className="text-xs sm:text-sm font-semibold text-[var(--color-heading)] group-hover:text-[var(--color-primary)] transition-colors">
          Xem khung chương trình
        </span>
        <span
          className="w-10 h-10 rounded-full flex items-center justify-center bg-[var(--color-primary)] text-[var(--color-on-primary)] dark:bg-[var(--color-primary)] dark:text-[var(--color-on-primary)] group-hover:scale-110 shadow-sm transition-transform"
          aria-hidden="true"
        >
          <ArrowRight size={18} />
        </span>
      </div>
    </Link>
  );
};
