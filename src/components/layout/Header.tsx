import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Sun, Moon, Menu, X, Compass, ArrowUpRight, Waves, ChevronDown } from 'lucide-react';
import { Logo } from '../ui/Logo';
import { ClassQuickLinks } from '../ui/ClassQuickLinks';
import { useTheme } from './ThemeProvider';
import { useFeedback } from '../ui/InteractionFeedback';
import { getGradeFromStudyPath, getStudyNavigationGroup } from '../../utils/studyNavigation';

export const Header: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const { notify, reducedMotion, systemReduced, toggleMotion } = useFeedback();
  const [openMenu, setOpenMenu] = useState<'grades' | 'mobile' | null>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const gradesButton = useRef<HTMLButtonElement>(null);
  const gradeDisclosure = useRef<HTMLDivElement>(null);
  const header = useRef<HTMLElement>(null);
  const location = useLocation();
  const navLinks = [
    { label: 'Trang chủ', to: '/', group: 'home' },
    { label: 'Ôn tập', to: '/on-tap', group: 'review' },
    { label: 'Atlat', to: '/atlat', group: 'atlas' },
    { label: 'Thư viện 3D', to: '/thu-vien-3d', group: 'models' },
  ] as const;
  const activeGroup = getStudyNavigationGroup(location.pathname);
  const activeGrade = getGradeFromStudyPath(location.pathname);
  const mobileMenuOpen = openMenu === 'mobile';
  const closeMenus = () => setOpenMenu(null);

  useEffect(() => setOpenMenu(null), [location.pathname, location.hash]);
  useEffect(() => {
    if (!openMenu) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setOpenMenu(null);
      (openMenu === 'grades' ? gradesButton : menuButton).current?.focus();
    };
    const closeOutside = (event: PointerEvent) => {
      const container = openMenu === 'grades' ? gradeDisclosure.current : header.current;
      if (event.target instanceof Node && !container?.contains(event.target)) setOpenMenu(null);
    };
    const desktop = window.matchMedia('(min-width: 1024px)');
    const closeOnResize = () => {
      setOpenMenu(null);
      (desktop.matches ? gradesButton : menuButton).current?.focus();
    };
    document.addEventListener('keydown', closeOnEscape);
    document.addEventListener('pointerdown', closeOutside);
    desktop.addEventListener('change', closeOnResize);
    return () => {
      document.removeEventListener('keydown', closeOnEscape);
      document.removeEventListener('pointerdown', closeOutside);
      desktop.removeEventListener('change', closeOnResize);
    };
  }, [openMenu]);

  const changeTheme = () => {
    toggleTheme();
    notify(theme === 'light' ? 'Đã chuyển sang giao diện tối.' : 'Đã chuyển sang giao diện sáng.');
  };

  return (
    <header ref={header} className="sticky top-0 z-40 w-full ge-frosted-header ge-header" onBlur={event=>{if(event.relatedTarget instanceof Node&&!event.currentTarget.contains(event.relatedTarget))closeMenus();}}>
      <div className="ge-header-inner ge-mono-wrap flex items-center justify-between gap-3">
        <Logo size="md" className="ge-header-logo"/>
        <nav className="ge-mono-nav hidden lg:flex items-center gap-1" aria-label="Điều hướng chính">
          <Link to="/" onClick={closeMenus} aria-current={activeGroup === 'home' ? 'page' : undefined} className={`ge-nav-link ${activeGroup === 'home' ? 'ge-nav-active' : ''}`}>Trang chủ<span className="ge-nav-dot" aria-hidden="true"/></Link>
          <div ref={gradeDisclosure} className="ge-class-disclosure">
            <button ref={gradesButton} type="button" aria-expanded={openMenu === 'grades'} aria-controls="ge-desktop-classes"
              className={`ge-nav-link ge-class-disclosure-button ${activeGroup === 'grades' ? 'ge-nav-active' : ''}`}
              onClick={() => setOpenMenu(current => current === 'grades' ? null : 'grades')}>
              Lớp học<ChevronDown size={15} aria-hidden="true"/>
            </button>
            <div id="ge-desktop-classes" className="ge-class-disclosure-panel" hidden={openMenu !== 'grades'}>
              <p className="ge-class-disclosure-title">Chọn lớp để vào bài học</p>
              <ClassQuickLinks compact activeGrade={activeGrade} onNavigate={closeMenus}/>
            </div>
          </div>
          {navLinks.slice(1).map(link => <Link key={link.to} to={link.to} onClick={closeMenus}
            aria-current={activeGroup === link.group ? (location.pathname === link.to ? 'page' : 'true') : undefined} className={`ge-nav-link ${activeGroup === link.group ? 'ge-nav-active' : ''}`}>
            {link.label}<span className="ge-nav-dot" aria-hidden="true"/>
          </Link>)}
        </nav>
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button type="button" onClick={systemReduced ? undefined : toggleMotion} aria-label={systemReduced ? 'Giảm chuyển động theo cài đặt thiết bị' : 'Giảm chuyển động'} aria-disabled={systemReduced || undefined} aria-pressed={reducedMotion} className={`ge-icon-button ge-motion-toggle ${reducedMotion ? 'ge-control-selected' : ''}`} title={systemReduced ? 'Đang giảm chuyển động theo cài đặt thiết bị' : reducedMotion ? 'Đang giảm chuyển động' : 'Giảm chuyển động'}>
            <Waves size={18} aria-hidden="true" />
          </button>
          <button type="button" onClick={changeTheme} aria-label={theme === 'light' ? 'Chuyển sang giao diện tối' : 'Chuyển sang giao diện sáng'} aria-pressed={theme === 'dark'} className="ge-icon-button" title={theme === 'light' ? 'Giao diện tối' : 'Giao diện sáng'}>
            <span key={theme} className="ge-theme-icon">{theme === 'light' ? <Moon size={19} /> : <Sun size={19} />}</span>
          </button>
          <Link to="/#chon-lop" onClick={closeMenus} className="ge-button ge-button-primary hidden sm:inline-flex text-xs xl:text-sm">
            <Compass size={16} aria-hidden="true" /><span>Chọn lớp</span>
          </Link>
          <button ref={menuButton} type="button" onClick={() => setOpenMenu(current => current === 'mobile' ? null : 'mobile')} aria-label={mobileMenuOpen ? 'Đóng menu' : 'Mở menu điều hướng'} aria-expanded={mobileMenuOpen} aria-controls="ge-mobile-navigation" className="ge-icon-button lg:hidden">
            <span key={String(mobileMenuOpen)} className="ge-theme-icon">{mobileMenuOpen ? <X size={23} /> : <Menu size={23} />}</span>
          </button>
        </div>
      </div>
      <div id="ge-mobile-navigation" className={`ge-mobile-menu lg:hidden ${mobileMenuOpen ? 'ge-mobile-menu-open' : ''}`} inert={!mobileMenuOpen} aria-hidden={!mobileMenuOpen}>
        <div className="ge-mobile-menu-inner">
          <div className="ge-mobile-class-picker"><p className="ge-class-disclosure-title">Chọn lớp học</p><ClassQuickLinks compact activeGrade={activeGrade} onNavigate={closeMenus}/></div>
          <nav className="flex flex-col gap-1 px-4 pt-3 pb-5" aria-label="Điều hướng di động">
            {navLinks.map(link => (
              <Link key={link.to} to={link.to} onClick={closeMenus} aria-current={activeGroup === link.group ? (location.pathname === link.to ? 'page' : 'true') : undefined} className={`ge-mobile-link ${activeGroup === link.group ? 'ge-mobile-link-active' : ''}`}>
                <span>{link.label}</span><ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
};
