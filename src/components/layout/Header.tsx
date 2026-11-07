import React, { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Sun, Moon, Menu, X, Compass } from 'lucide-react';
import { Logo } from '../ui/Logo';
import { useTheme } from './ThemeProvider';

export const Header: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { label: 'Trang chủ', to: '/' },
    { label: 'Khối THCS', to: '/cap-hoc/thcs' },
    { label: 'Khối THPT', to: '/cap-hoc/thpt' },
    { label: 'Trái Đất 3D', to: '/trai-dat-3d' },
    { label: 'Atlat Địa lí', to: '/atlat' }
  ];

  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <header className="sticky top-0 z-40 w-full ge-frosted-header transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 sm:h-20 flex items-center justify-between gap-4 md:gap-8">
        
        {/* Zone 1: Brand Wordmark & Globe Icon */}
        <div className="flex items-center shrink-0">
          <Logo size="md" />
        </div>

        {/* Zone 2: Navigation Links (Desktop) */}
        <nav
          className="hidden md:flex items-center gap-6 lg:gap-8 text-sm font-medium text-[#607284] dark:text-[#B1C6D6]"
          aria-label="Điều hướng chính"
        >
          {navLinks.map((link) => {
            const isActive = location.pathname === link.to;
            return (
              <NavLink
                key={link.to}
                to={link.to}
                className={`whitespace-nowrap shrink-0 transition-colors py-1 relative hover:text-[#367EC7] dark:hover:text-[#79B9F2] ${
                  isActive
                    ? 'font-semibold text-[#367EC7] dark:text-[#79B9F2]'
                    : ''
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#367EC7] dark:bg-[#79B9F2] rounded-full" />
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Zone 3: Actions (Theme Toggle & CTA) */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {/* Theme switcher */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'light' ? 'Chuyển sang giao diện tối' : 'Chuyển sang giao diện sáng'}
            className="w-10 h-10 rounded-full flex items-center justify-center text-[#3B5374] dark:text-[#E9F4FC] hover:bg-white/70 dark:hover:bg-[#152E45]/80 border border-transparent hover:border-[#DDE6EA] dark:hover:border-[#315066] transition-colors min-h-[44px] min-w-[44px]"
            title={theme === 'light' ? 'Giao diện tối' : 'Giao diện sáng'}
          >
            {theme === 'light' ? (
              <Moon size={19} className="text-[#3B5374]" />
            ) : (
              <Sun size={19} className="text-[#B8FF70]" />
            )}
          </button>

          {/* Quick jump to curriculum CTA */}
          <NavLink
            to="/cap-hoc/thcs"
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs lg:text-sm font-semibold bg-[#367EC7] text-white dark:bg-[#79B9F2] dark:text-[#0C1F31] hover:opacity-95 shadow-sm transition-all whitespace-nowrap min-h-[44px]"
          >
            <Compass size={16} />
            <span>Chọn khối lớp</span>
          </NavLink>

          {/* Mobile menu toggle button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? 'Đóng menu' : 'Mở menu điều hướng'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden w-11 h-11 rounded-xl flex items-center justify-center text-[#3B5374] dark:text-[#E9F4FC] hover:bg-slate-100 dark:hover:bg-[#152E45] transition-colors"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#DDE6EA] dark:border-[#315066] ge-frosted-panel px-4 pt-3 pb-6 shadow-xl animate-in slide-in-from-top-2 duration-200">
          <nav className="flex flex-col space-y-1" aria-label="Điều hướng di động">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.to;
              return (
                <NavLink
                  key={link.to}
                  to={link.to}
                  onClick={closeMobileMenu}
                  className={`flex items-center justify-between px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-[#E0F0F6] text-[#367EC7] dark:bg-[#1c3d5a] dark:text-[#79B9F2] font-semibold'
                      : 'text-[#17202B] dark:text-[#E4EEF6] hover:bg-[#F9FBFA] dark:hover:bg-[#0C1F31]'
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[#367EC7] dark:bg-[#79B9F2]" />}
                </NavLink>
              );
            })}

            <div className="pt-4 mt-2 border-t border-[#DDE6EA] dark:border-[#315066] flex flex-col gap-2">
              <NavLink
                to="/cap-hoc/thcs"
                onClick={closeMobileMenu}
                className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm font-semibold bg-[#367EC7] text-white dark:bg-[#79B9F2] dark:text-[#0C1F31]"
              >
                <Compass size={16} />
                <span>Bắt đầu học: Khối THCS</span>
              </NavLink>
              <NavLink
                to="/cap-hoc/thpt"
                onClick={closeMobileMenu}
                className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm font-semibold bg-[#E0F0F6] text-[#367EC7] dark:bg-[#1c3d5a] dark:text-[#79B9F2]"
              >
                <span>Bắt đầu học: Khối THPT</span>
              </NavLink>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
