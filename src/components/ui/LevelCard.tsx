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
      className={`ge-level-card group relative flex flex-col justify-between p-6 sm:p-8 rounded-[24px] ge-frosted-card ${className}`}
    >
      <div>
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-full flex items-center justify-center bg-[#E0F0F6] dark:bg-[#1c3d5a] text-[#367EC7] dark:text-[#79B9F2] shadow-xs">
              <BookOpen size={20} />
            </div>
            <span className="text-xs font-semibold tracking-wider uppercase text-[#607284] dark:text-[#B1C6D6]">
              {meta.gradeRange}
            </span>
          </div>

          <span className="text-xs font-medium px-2.5 py-1 rounded-full ge-frosted-pill text-[#2968aa] dark:text-[#99ccf6]">
            SGK Kết nối tri thức
          </span>
        </div>

        <h3 className="text-2xl sm:text-3xl font-bold text-[#3B5374] dark:text-[#E9F4FC] tracking-tight group-hover:text-[#367EC7] dark:group-hover:text-[#79B9F2] transition-colors mb-3">
          {meta.title}
        </h3>

        <p className="text-[#607284] dark:text-[#B1C6D6] text-sm sm:text-base leading-relaxed mb-6">
          {meta.summary}
        </p>

        {/* Grade direct links */}
        <div className="pt-2 pb-4 border-t border-[#DDE6EA]/60 dark:border-[#315066]/60">
          <div className="text-xs font-semibold text-[#607284] dark:text-[#B1C6D6] mb-3">
            Các khối lớp bao gồm:
          </div>
          <div className="flex flex-wrap gap-2">
            {meta.grades.map((grade) => (
              <Link
                key={grade}
                to={`/lop/${grade}`}
                className="ge-grade-chip inline-flex items-center justify-center px-3.5 py-1.5 rounded-xl text-sm font-semibold ge-frosted-pill text-[#3B5374] dark:text-[#E9F4FC] hover:bg-[#367EC7] hover:text-white dark:hover:bg-[#79B9F2] dark:hover:text-[#0C1F31] transition-all shadow-xs"
                aria-label={`Vào xem Địa lí Lớp ${grade}`}
              >
                Lớp {grade}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="pt-4 flex items-center justify-between border-t border-[#DDE6EA]/60 dark:border-[#315066]/60">
        <Link
          to={targetRoute}
          className="text-sm font-semibold text-[#367EC7] dark:text-[#79B9F2] group-hover:underline flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#367EC7] rounded"
        >
          Khám phá chi tiết {meta.shortTitle}
        </Link>
        <Link
          to={targetRoute}
          className="w-11 h-11 rounded-full flex items-center justify-center bg-[#367EC7] text-white dark:bg-[#79B9F2] dark:text-[#0C1F31] shadow-sm group-hover:scale-110 group-hover:bg-[#28609a] dark:group-hover:bg-[#99ccf6] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#367EC7]"
          aria-label={`Khám phá toàn bộ ${meta.title}`}
        >
          <ArrowRight size={20} className="transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>
    </div>
  );
};
