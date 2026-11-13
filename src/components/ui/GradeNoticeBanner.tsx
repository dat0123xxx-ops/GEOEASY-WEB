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
      className={`p-5 sm:p-6 rounded-[var(--ge-radius-panel)] bg-[var(--color-primary-subtle)] border border-[var(--color-control-border)] shadow-[var(--ge-glass-shadow)] ${className}`}
    >
      <div className="flex flex-col sm:flex-row items-start gap-3.5 sm:gap-4">
        <div className="p-2.5 rounded-xl bg-[var(--color-primary)]/10 dark:bg-[var(--color-primary)]/20 text-[var(--color-primary)] shrink-0 mt-0.5">
          <AlertTriangle size={22} className="shrink-0" />
        </div>
        <div className="space-y-1.5 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wide bg-[var(--color-primary)] text-[var(--color-on-primary)] dark:bg-[var(--color-primary)] dark:text-[var(--color-on-primary)]">
              <Clock size={11} />
              {notice.shortLabel}
            </span>
            <h3 className="text-base sm:text-lg font-bold text-[var(--color-heading)]">
              {notice.title}
            </h3>
          </div>
          <p className="text-sm sm:text-base leading-relaxed text-[var(--color-text)] font-normal">
            {notice.content}
          </p>
        </div>
      </div>
    </div>
  );
};
