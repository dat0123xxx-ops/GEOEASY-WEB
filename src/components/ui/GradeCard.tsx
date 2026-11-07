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
      className={`ge-lift-card h-full group relative flex flex-col justify-between p-6 sm:p-7 rounded-[22px] bg-white dark:bg-[#152E45] border border-[#DDE6EA] dark:border-[#315066] shadow-[0_4px_16px_rgba(59,83,116,0.05)] hover:shadow-[0_12px_28px_rgba(59,83,116,0.12)] ${className}`}
    >
      <div>
        {/* Top header with large grade number and level info */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-baseline gap-2">
            <span className="text-4xl sm:text-5xl font-black tracking-tighter text-[#367EC7] dark:text-[#79B9F2]">
              {paddedGrade}
            </span>
            <span className="text-xs font-semibold uppercase tracking-wider text-[#607284] dark:text-[#B1C6D6]">
              {curriculum.levelTitle}
            </span>
          </div>

          <span className="inline-flex items-center gap-1 text-[11px] font-medium px-2.5 py-1 rounded-full bg-[#EAF6F1] dark:bg-[#16364a] text-[#2968aa] dark:text-[#99ccf6]">
            <ShieldCheck size={12} />
            Kết nối tri thức
          </span>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-[#3B5374] dark:text-[#E9F4FC] tracking-tight group-hover:text-[#367EC7] dark:group-hover:text-[#79B9F2] transition-colors mb-1.5">
          {curriculum.title}
        </h3>

        <div className="text-xs font-semibold text-[#367EC7] dark:text-[#79B9F2] mb-3">
          {curriculum.subjectDomain}
        </div>

        <p className="text-sm text-[#607284] dark:text-[#B1C6D6] line-clamp-3 leading-relaxed mb-5">
          {curriculum.description}
        </p>

        {/* Highlights */}
        <div className="space-y-2 mb-6 pt-3 border-t border-[#DDE6EA]/60 dark:border-[#315066]/60">
          <div className="text-xs font-semibold text-[#3B5374] dark:text-[#E9F4FC] flex items-center gap-1.5">
            <Compass size={13} className="text-[#367EC7] dark:text-[#79B9F2]" />
            Nội dung trọng tâm:
          </div>
          <ul className="space-y-1.5 text-xs text-[#607284] dark:text-[#B1C6D6]">
            {curriculum.upcomingHighlights.slice(0, 3).map((item, idx) => (
              <li key={idx} className="flex items-start gap-1.5">
                <span className="text-[#367EC7] dark:text-[#79B9F2] font-bold">·</span>
                <span className="line-clamp-1">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="pt-2 flex items-center justify-between">
        <span className="text-xs sm:text-sm font-semibold text-[#3B5374] dark:text-[#E9F4FC] group-hover:text-[#367EC7] dark:group-hover:text-[#79B9F2] transition-colors">
          Xem khung chương trình
        </span>
        <span
          className="w-10 h-10 rounded-full flex items-center justify-center bg-[#367EC7] text-white dark:bg-[#79B9F2] dark:text-[#0C1F31] group-hover:scale-110 shadow-sm transition-transform"
          aria-hidden="true"
        >
          <ArrowRight size={18} />
        </span>
      </div>
    </Link>
  );
};
