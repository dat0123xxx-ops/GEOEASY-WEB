import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  className?: string;
}

export const Breadcrumb: React.FC<BreadcrumbProps> = ({ items, className = '' }) => {
  return (
    <nav aria-label="Đường dẫn điều hướng" className={`py-2 text-sm text-[#607284] dark:text-[#B1C6D6] ${className}`}>
      <ol className="flex items-center flex-wrap gap-1.5 sm:gap-2">
        <li className="inline-flex items-center">
          <Link
            to="/"
            className="inline-flex items-center gap-1 hover:text-[#367EC7] dark:hover:text-[#79B9F2] transition-colors focus-visible:rounded"
            aria-label="Về trang chủ GEOEASY"
          >
            <Home size={15} className="shrink-0" />
            <span className="hidden sm:inline">Trang chủ</span>
          </Link>
        </li>

        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={index} className="inline-flex items-center gap-1.5 sm:gap-2">
              <ChevronRight size={14} className="text-[#607284]/60 dark:text-[#B1C6D6]/60 shrink-0" aria-hidden="true" />
              {isLast || !item.to ? (
                <span className="font-medium text-[#17202B] dark:text-[#E4EEF6] truncate max-w-[200px] sm:max-w-none" aria-current="page">
                  {item.label}
                </span>
              ) : (
                <Link
                  to={item.to}
                  className="hover:text-[#367EC7] dark:hover:text-[#79B9F2] transition-colors focus-visible:rounded truncate max-w-[150px] sm:max-w-none"
                >
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};
