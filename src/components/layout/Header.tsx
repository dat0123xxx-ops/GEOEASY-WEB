import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Sun, Moon, Menu, X, Compass, ArrowUpRight, Waves } from 'lucide-react';
import { Logo } from '../ui/Logo';
import { useTheme } from './ThemeProvider';
import { useFeedback } from '../ui/InteractionFeedback';

export const Header: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const { notify, reducedMotion, toggleMotion } = useFeedback();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  const location = useLocation();
  const navLinks = [
    { label: 'Trang chủ', to: '/' },
    { label: 'Khối THCS', to: '/cap-hoc/thcs' },
    { label: 'Khối THPT', to: '/cap-hoc/thpt' },
    { label: 'Ôn tập', to: '/on-tap' },
    { label: 'Thư viện 3D', to: '/thu-vien-3d' },
    { label: 'Atlat Địa lí', to: '/atlat' },
  ];
  const isActive = (to: string) => {
    if (to === '/') return location.pathname === '/';
    if (to === '/atlat') return location.pathname.startsWith('/atlat');
    if (to === '/thu-vien-3d') return ['/trai-dat-3d','/thu-vien-3d','/mo-hinh-3d/trai-dat'].includes(location.pathname);
    const grade = Number(location.pathname.split('/')[2]);
    if (to === '/cap-hoc/thcs' && location.pathname.startsWith('/lop/')) return grade >= 6 && grade <= 9;
    if (to === '/cap-hoc/thpt' && location.pathname.startsWith('/lop/')) return grade >= 10 && grade <= 12;
    return location.pathname === to;
  };

  useEffect(() => setMobileMenuOpen(false), [location.pathname, location.hash]);
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setMobileMenuOpen(false); menuButton.current?.focus(); }
    };
    const closeOutside = (event: PointerEvent) => {
      if (event.target instanceof Node && !header.current?.contains(event.target)) setMobileMenuOpen(false);
    };
    document.addEventListener('keydown', closeOnEscape);
    document.addEventListener('pointerdown', closeOutside);
    return () => {
      document.removeEventListener('keydown', closeOnEscape);
      document.removeEventListener('pointerdown', closeOutside);
    };
  }, [mobileMenuOpen]);

  const changeTheme = () => {
    toggleTheme();
    notify(theme === 'light' ? 'Đã chuyển sang giao diện tối.' : 'Đã chuyển sang giao diện sáng.');
  };

  return (
    <header ref={header} className="sticky top-0 z-40 w-full ge-frosted-header ge-header">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 sm:h-20 flex items-center justify-between gap-3">
        <Logo size="md" />
        <nav className="hidden lg:flex items-center gap-1 text-sm font-medium" aria-label="Điều hướng chính">
          {navLinks.map(link => (
            <Link key={link.to} to={link.to} aria-current={isActive(link.to) ? 'page' : undefined} className={`ge-nav-link ${isActive(link.to) ? 'ge-nav-active' : ''}`}>
              {link.label}<span className="ge-nav-dot" aria-hidden="true" />
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button type="button" onClick={toggleMotion} aria-label="Giảm chuyển động" aria-pressed={reducedMotion} className={`ge-icon-button ge-motion-toggle ${reducedMotion ? 'ge-control-selected' : ''}`} title={reducedMotion ? 'Đang giảm chuyển động' : 'Giảm chuyển động'}>
            <Waves size={18} aria-hidden="true" />
          </button>
          <button type="button" onClick={changeTheme} aria-label={theme === 'light' ? 'Chuyển sang giao diện tối' : 'Chuyển sang giao diện sáng'} aria-pressed={theme === 'dark'} className="ge-icon-button" title={theme === 'light' ? 'Giao diện tối' : 'Giao diện sáng'}>
            <span key={theme} className="ge-theme-icon">{theme === 'light' ? <Moon size={19} /> : <Sun size={19} />}</span>
          </button>
          <Link to="/#chon-lop" className="ge-button ge-button-primary hidden sm:inline-flex text-xs lg:text-sm">
            <Compass size={16} aria-hidden="true" /><span>Chọn lớp học</span>
          </Link>
          <button ref={menuButton} type="button" onClick={() => setMobileMenuOpen(open => !open)} aria-label={mobileMenuOpen ? 'Đóng menu' : 'Mở menu điều hướng'} aria-expanded={mobileMenuOpen} aria-controls="ge-mobile-navigation" className="ge-icon-button lg:hidden">
            <span key={String(mobileMenuOpen)} className="ge-theme-icon">{mobileMenuOpen ? <X size={23} /> : <Menu size={23} />}</span>
          </button>
        </div>
      </div>
      <div id="ge-mobile-navigation" className={`ge-mobile-menu lg:hidden ${mobileMenuOpen ? 'ge-mobile-menu-open' : ''}`} inert={!mobileMenuOpen} aria-hidden={!mobileMenuOpen}>
        <div className="ge-mobile-menu-inner">
          <nav className="flex flex-col gap-1 px-4 pt-3 pb-5" aria-label="Điều hướng di động">
            {navLinks.map(link => (
              <Link key={link.to} to={link.to} onClick={() => setMobileMenuOpen(false)} aria-current={isActive(link.to) ? 'page' : undefined} className={`ge-mobile-link ${isActive(link.to) ? 'ge-mobile-link-active' : ''}`}>
                <span>{link.label}</span><ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
};
