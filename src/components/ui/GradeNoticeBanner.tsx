import React from 'react';
import { AlertTriangle, Clock } from 'lucide-react';
import { GradeNoticeConfig } from '../../types';

interface GradeNoticeBannerProps {
  notice: GradeNoticeConfig;
  className?: string;
}

export const GradeNoticeBanner: React.FC<GradeNoticeBannerProps> = ({ notice, className = '' }) => {
  return (
    <div
      role="alert"
      className={`p-5 sm:p-6 rounded-2xl bg-[#EBF5FB] dark:bg-[#122B42] border border-[#B9DCF4] dark:border-[#225078] shadow-[0_4px_20px_rgba(54,126,199,0.08)] ${className}`}
    >
      <div className="flex flex-col sm:flex-row items-start gap-3.5 sm:gap-4">
        <div className="p-2.5 rounded-xl bg-[#367EC7]/10 dark:bg-[#79B9F2]/20 text-[#367EC7] dark:text-[#79B9F2] shrink-0 mt-0.5">
          <AlertTriangle size={22} className="shrink-0" />
        </div>
        <div className="space-y-1.5 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wide bg-[#367EC7] text-white dark:bg-[#79B9F2] dark:text-[#0C1F31]">
              <Clock size={11} />
              {notice.shortLabel}
            </span>
            <h3 className="text-base sm:text-lg font-bold text-[#1E3E62] dark:text-[#E4F1FA]">
              {notice.title}
            </h3>
          </div>
          <p className="text-sm sm:text-base leading-relaxed text-[#3B5374] dark:text-[#B8D5EB] font-normal">
            {notice.content}
          </p>
        </div>
      </div>
    </div>
  );
};
