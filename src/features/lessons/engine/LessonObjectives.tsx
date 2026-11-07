import React from 'react';
import { Target, CheckCircle2, Clock } from 'lucide-react';

interface LessonObjectivesProps {
  objectives: string[];
  estimatedMinutes?: number;
}

export const LessonObjectives: React.FC<LessonObjectivesProps> = ({
  objectives,
  estimatedMinutes = 45
}) => {
  return (
    <section
      id="section-objectives"
      aria-labelledby="heading-objectives"
      className="p-6 sm:p-8 rounded-[24px] bg-gradient-to-br from-white via-[#F9FBFA] to-[#F0F7FB] dark:from-[#152E45] dark:via-[#132C42] dark:to-[#0C1F31] border border-[#DDE6EA] dark:border-[#315066] shadow-[0_4px_24px_rgba(59,83,116,0.04)] space-y-4"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-[#DDE6EA]/70 dark:border-[#315066]/70">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-[#367EC7]/10 dark:bg-[#79B9F2]/20 text-[#367EC7] dark:text-[#79B9F2]">
            <Target size={18} />
          </div>
          <h2 id="heading-objectives" className="text-lg sm:text-xl font-bold text-[#3B5374] dark:text-[#E9F4FC]">
            Mục tiêu cần đạt của bài học
          </h2>
        </div>

        {estimatedMinutes && (
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white dark:bg-[#0C1F31] border border-[#DDE6EA] dark:border-[#315066] text-xs font-semibold text-[#607284] dark:text-[#B1C6D6] self-start sm:self-auto">
            <Clock size={13} className="text-[#367EC7] dark:text-[#79B9F2]" />
            <span>Thời lượng dự kiến: ~{estimatedMinutes} phút</span>
          </div>
        )}
      </div>

      <ul className="space-y-3 pt-1">
        {objectives.map((obj, idx) => (
          <li key={idx} className="flex items-start gap-3">
            <div className="p-1 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5">
              <CheckCircle2 size={15} />
            </div>
            <span className="text-sm text-[#3B5374] dark:text-[#D1E3F0] leading-relaxed">
              {obj}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
};
