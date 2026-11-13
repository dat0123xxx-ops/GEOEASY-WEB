import React from 'react';
import { BookCheck, Clock } from 'lucide-react';

interface EmptyStateProps {
  title?: string;
  message: string;
  bookSeries?: string;
  className?: string;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title = 'Đang biên soạn nội dung',
  message,
  bookSeries = 'Bộ sách Kết nối tri thức với cuộc sống',
  className = ''
}) => {
  return (
    <div
      className={`rounded-2xl p-8 sm:p-12 text-center border border-dashed border-[var(--color-border)] bg-[var(--color-bg)]/80 dark:bg-[var(--color-surface)]/40 ${className}`}
    >
      <div className="w-14 h-14 mx-auto mb-4 rounded-full flex items-center justify-center bg-[var(--color-mist)] text-[var(--color-primary)] shadow-sm">
        <Clock size={28} />
      </div>

      <h4 className="text-lg sm:text-xl font-bold text-[var(--color-heading)] mb-2">
        {title}
      </h4>

      <p className="max-w-md mx-auto text-sm sm:text-base text-[var(--color-muted)] leading-relaxed mb-5">
        {message}
      </p>

      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium bg-[var(--color-pale-blue)] text-[var(--color-primary)]">
        <BookCheck size={14} />
        <span>Chuẩn chương trình {bookSeries}</span>
      </div>
    </div>
  );
};
