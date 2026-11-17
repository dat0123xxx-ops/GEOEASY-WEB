import React, { useState } from 'react';
import { Link } from 'react-router-dom';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const OFFICIAL_LOGO_URL = '/assets/geoeasy/geoeasy-logo.png';

export const Logo: React.FC<LogoProps> = ({ className = '', size = 'md' }) => {
  const [loadError, setLoadError] = useState(false);

  return <Link to="/" className={`ge-logo ${className}`} data-size={size} aria-label="GEOEASY - Về trang chủ">
    <span className="ge-logo-mark" aria-hidden="true">{!loadError
      ? <img src={OFFICIAL_LOGO_URL} alt="" width={120} height={70} onError={() => setLoadError(true)} loading="eager"/>
      : <span>G</span>}</span>
    <span className="ge-logo-word" aria-hidden="true">GEOEASY</span>
  </Link>;
};
