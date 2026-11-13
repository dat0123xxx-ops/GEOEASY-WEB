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
        return 'ge-circle-accent';
      case 'secondary':
        return 'ge-circle-secondary';
      case 'subtle':
        return 'ge-circle-subtle shadow-sm group-hover:shadow';
      case 'primary':
      default:
        return 'ge-circle-primary group-hover:scale-105';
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

  const baseClasses = `ge-circle-action group inline-flex items-center gap-3 transition-colors duration-200 focus-visible:rounded-full ${
    iconOnly ? 'p-1' : `ge-circle-action-label px-4 py-2 rounded-full ${variant === 'primary' ? 'ge-circle-action-primary' : ''}`
  } ${className}`;

  if (to) {
    return (
      <Link
        to={to}
        aria-label={ariaLabel || label || 'Chuyển trang'}
        className={baseClasses}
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
      className={baseClasses}
    >
      {content}
    </button>
  );
};
