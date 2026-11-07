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
      className={`rounded-2xl p-8 sm:p-12 text-center border border-dashed border-[#DDE6EA] dark:border-[#315066] bg-[#F9FBFA]/80 dark:bg-[#152E45]/40 ${className}`}
    >
      <div className="w-14 h-14 mx-auto mb-4 rounded-full flex items-center justify-center bg-[#EAF6F1] dark:bg-[#16364a] text-[#367EC7] dark:text-[#79B9F2] shadow-sm">
        <Clock size={28} />
      </div>

      <h4 className="text-lg sm:text-xl font-bold text-[#3B5374] dark:text-[#E9F4FC] mb-2">
        {title}
      </h4>

      <p className="max-w-md mx-auto text-sm sm:text-base text-[#607284] dark:text-[#B1C6D6] leading-relaxed mb-5">
        {message}
      </p>

      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium bg-[#E0F0F6] dark:bg-[#1c3d5a] text-[#367EC7] dark:text-[#79B9F2]">
        <BookCheck size={14} />
        <span>Chuẩn chương trình {bookSeries}</span>
      </div>
    </div>
  );
};
