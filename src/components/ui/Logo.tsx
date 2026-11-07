import React, { useState } from 'react';
import { Link } from 'react-router-dom';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const OFFICIAL_LOGO_URL = '/assets/geoeasy/geoeasy-logo.png';

export const Logo: React.FC<LogoProps> = ({ className = '', size = 'md' }) => {
  const [loadError, setLoadError] = useState(false);

  // Height classes depending on size prop
  const heightClass = size === 'sm' ? 'h-8 sm:h-9' : size === 'lg' ? 'h-14 sm:h-16' : 'h-10 sm:h-12';

  return (
    <Link
      to="/"
      className={`inline-flex items-center hover:opacity-95 transition-opacity focus-visible:rounded-lg ${className}`}
      aria-label="GEOEASY - Về trang chủ"
    >
      {!loadError ? (
        <img
          src={OFFICIAL_LOGO_URL}
          alt="GEOEASY - Nền tảng học Địa lí trực quan"
          className={`${heightClass} w-auto max-w-[200px] object-contain`}
          onError={() => setLoadError(true)}
          loading="eager"
        />
      ) : (
        /* Fallback if network fails, without changing logo branding */
        <div className="flex items-center gap-2 font-bold text-lg text-[#3B5374] dark:text-[#E9F4FC]">
          <span className="w-8 h-8 rounded-full bg-gradient-to-tr from-amber-500 to-red-500 flex items-center justify-center text-white text-xs font-black shadow-sm">
            G
          </span>
          <span className="tracking-wider">GEOEASY</span>
        </div>
      )}
    </Link>
  );
};
