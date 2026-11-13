import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, BookOpen, Sparkles } from 'lucide-react';
import { Breadcrumb } from '../../components/ui/Breadcrumb';
import { GradeCard } from '../../components/ui/GradeCard';
import { Reveal } from '../../components/ui/Reveal';
import { LEVEL_METADATA, GRADES_DATA } from '../../content/curriculumData';
import { EducationLevel } from '../../types';

interface LevelPageProps {
  levelProp?: EducationLevel;
}

export const LevelPage: React.FC<LevelPageProps> = ({ levelProp }) => {
  const { level: routeLevel } = useParams<{ level: string }>();
  const activeLevel = (levelProp || routeLevel) as EducationLevel;

  if (activeLevel !== 'thcs' && activeLevel !== 'thpt') {
    return <Navigate to="/404" replace />;
  }

  const meta = LEVEL_METADATA[activeLevel];
  const otherLevel: EducationLevel = activeLevel === 'thcs' ? 'thpt' : 'thcs';
  const otherMeta = LEVEL_METADATA[otherLevel];

  const gradesList = meta.grades.map((g) => GRADES_DATA[g]);

  return (
    <div className="w-full py-8 sm:py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb */}
        <div className="mb-6">
          <Breadcrumb
            items={[
              { label: 'Cấp học', to: '/' },
              { label: meta.title }
            ]}
          />
        </div>

        {/* Level Header Banner */}
        <div className="mb-10 sm:mb-14 p-6 sm:p-10 rounded-[var(--ge-radius-feature)] bg-[var(--color-surface)] border border-[var(--color-border)] shadow-[var(--ge-glass-shadow)] relative overflow-hidden">
          
          <div className="relative z-10 max-w-3xl space-y-4">
            
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[var(--color-primary)]">
              <span className="w-2.5 h-2.5 rounded-full bg-[var(--color-accent-lime)]" />
              <span className="uppercase tracking-wider">{meta.gradeRange}</span>
              <span aria-hidden="true" className="text-[var(--color-muted)]">·</span>
              <span className="text-[var(--color-muted)]">SGK Kết nối tri thức với cuộc sống</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[var(--color-heading)] tracking-tight">
              {meta.title}
            </h1>

            <p className="text-base sm:text-lg text-[var(--color-muted)] leading-relaxed">
              {meta.summary}
            </p>

            {/* Quick stats without pills */}
            <div className="pt-2 flex flex-wrap items-center gap-6 text-xs text-[var(--color-muted)]">
              <div>
                <span className="font-bold text-[var(--color-heading)] text-sm tabular-nums mr-1">
                  {meta.grades.length}
                </span>
                khối lớp trực thuộc
              </div>
              <span aria-hidden="true">·</span>
              <div>Chương trình GDPT 2018 chính thức</div>
              <span aria-hidden="true">·</span>
              <div>Miễn phí học tập trực quan</div>
            </div>
          </div>

          {/* Background decorative watermark SVG */}
          <div className="absolute right-4 -bottom-6 pointer-events-none opacity-10 dark:opacity-5 text-[var(--color-primary)]">
            <BookOpen size={240} strokeWidth={1} />
          </div>
        </div>

        {/* Section Title */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--color-heading)] tracking-tight">
              Danh sách các khối lớp {meta.shortTitle}
            </h2>
            <p className="text-sm text-[var(--color-muted)] mt-1">
              Chọn khối lớp để xem định hướng và cấu trúc chuyên đề học tập.
            </p>
          </div>
        </div>

        {/* Grades Grid: 4 cards for THCS (6, 7, 8, 9) or 3 cards for THPT (10, 11, 12) */}
        <div className={`grid grid-cols-1 ${activeLevel === 'thcs' ? 'sm:grid-cols-2 lg:grid-cols-4' : 'sm:grid-cols-2 lg:grid-cols-3'} gap-6`}>
          {gradesList.map((curriculum, index) => (
            <Reveal key={curriculum.grade} delay={index * 65}><GradeCard curriculum={curriculum} /></Reveal>
          ))}
        </div>

        {/* Switch Level Banner */}
        <div className="mt-14 p-6 sm:p-8 rounded-2xl bg-[var(--color-pale-blue)]/60 dark:bg-[var(--color-pale-blue)]/40 border border-[var(--color-border)] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <h3 className="text-base sm:text-lg font-bold text-[var(--color-heading)]">
              Bạn đang tìm kiếm {otherMeta.title}?
            </h3>
            <p className="text-xs sm:text-sm text-[var(--color-muted)]">
              Xem khung chương trình cho các lớp thuộc {otherMeta.gradeRange}.
            </p>
          </div>

          <Link
            to={`/cap-hoc/${otherLevel}`}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold bg-[var(--color-surface)] text-[var(--color-primary)] shadow-sm hover:shadow transition-all whitespace-nowrap min-h-[44px]"
          >
            <span>Chuyển sang {otherMeta.shortTitle}</span>
            <ArrowRight size={16} />
          </Link>
        </div>

      </div>
    </div>
  );
};
