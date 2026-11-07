import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';

export const Layout: React.FC = () => {
  const { pathname } = useLocation();
  const isCanvasPage = pathname.startsWith('/atlat') || pathname === '/trai-dat-3d';
  return (
    <div className="min-h-screen flex flex-col bg-[#F9FBFA] dark:bg-[#0C1F31] text-[#17202B] dark:text-[#E4EEF6] bg-topo-pattern relative selection:bg-[#B8FF70] selection:text-[#17202B]">
      <Header />
      <a href="#main-content" className="ge-skip-link">Đến nội dung chính</a>
      <main id="main-content" className="flex-1 w-full contour-lines" tabIndex={-1}>
        <div key={pathname} className={isCanvasPage ? undefined : 'ge-page-enter'}>
          <Outlet />
        </div>
      </main>
      <Footer />
    </div>
  );
};
