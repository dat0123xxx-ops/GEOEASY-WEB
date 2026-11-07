import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface CircleArrowButtonProps {
  to?: string;
  onClick?: () => void;
  label?: string;
  ariaLabel?: string;
  variant?: 'primary' | 'secondary' | 'accent' | 'subtle';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  iconOnly?: boolean;
}

export const CircleArrowButton: React.FC<CircleArrowButtonProps> = ({
  to,
  onClick,
  label,
  ariaLabel,
  variant = 'primary',
  size = 'md',
  className = '',
  iconOnly = false
}) => {
  // Styles for the circular arrow container inside or as standalone
  const getCircleColors = () => {
    switch (variant) {
      case 'accent':
        return 'bg-[#B8FF70] text-[#17202B] group-hover:bg-[#a6f05b]';
      case 'secondary':
        return 'bg-[#E0F0F6] text-[#367EC7] dark:bg-[#1c3d5a] dark:text-[#79B9F2] group-hover:bg-[#d0e7f1]';
      case 'subtle':
        return 'bg-white text-[#3B5374] dark:bg-[#152E45] dark:text-[#E9F4FC] shadow-sm group-hover:shadow';
      case 'primary':
      default:
        return 'bg-[#367EC7] text-white dark:bg-[#79B9F2] dark:text-[#0C1F31] group-hover:scale-105';
    }
  };

  const circleDimensions = size === 'sm' ? 'w-8 h-8' : size === 'lg' ? 'w-12 h-12' : 'w-10 h-10';
  const iconSize = size === 'sm' ? 16 : size === 'lg' ? 22 : 18;

  const content = (
    <>
      {label && !iconOnly && (
        <span className="font-semibold text-sm md:text-base text-inherit whitespace-nowrap">
          {label}
        </span>
      )}
      <span
        className={`inline-flex items-center justify-center shrink-0 rounded-full transition-transform duration-200 ${circleDimensions} ${getCircleColors()}`}
      >
        <ArrowRight size={iconSize} className="transition-transform group-hover:translate-x-0.5" />
      </span>
    </>
  );

  const baseClasses = `group inline-flex items-center gap-3 transition-colors duration-200 focus-visible:rounded-full min-h-[44px] ${
    iconOnly ? 'p-1' : 'px-4 py-2 rounded-full'
  } ${className}`;

  if (to) {
    return (
      <Link
        to={to}
        aria-label={ariaLabel || label || 'Chuyển trang'}
        className={`${baseClasses} ${
          !iconOnly ? (variant === 'primary' ? 'bg-[#367EC7]/10 dark:bg-[#79B9F2]/10 hover:bg-[#367EC7]/20 text-[#367EC7] dark:text-[#79B9F2]' : 'hover:bg-slate-100 dark:hover:bg-slate-800') : ''
        }`}
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel || label || 'Thực hiện thao tác'}
      className={`${baseClasses} ${
        !iconOnly ? (variant === 'primary' ? 'bg-[#367EC7]/10 dark:bg-[#79B9F2]/10 hover:bg-[#367EC7]/20 text-[#367EC7] dark:text-[#79B9F2]' : 'hover:bg-slate-100 dark:hover:bg-slate-800') : ''
      }`}
    >
      {content}
    </button>
  );
};
