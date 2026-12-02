import React, { Suspense } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';
import { RouteErrorBoundary } from './RouteErrorBoundary';
import { MascotDock } from '../../features/mascot/MascotDock';
import { MascotPreferenceProvider, useMascotPreference } from '../../features/mascot/MascotPreference';

export const Layout: React.FC = () => <MascotPreferenceProvider><SiteLayout /></MascotPreferenceProvider>;
const SiteLayout: React.FC = () => {
  const {enabled}=useMascotPreference();
  const { pathname } = useLocation();
  const isCanvasPage = pathname.startsWith('/atlat') || pathname === '/trai-dat-3d' || pathname.startsWith('/mo-hinh-3d/');
  return (
    <div className={`ge-mono-site ${enabled?'ge-may-enabled ':''}min-h-screen flex flex-col bg-[var(--color-bg)] text-[var(--color-text)] bg-topo-pattern relative selection:bg-[var(--color-accent-lime)] selection:text-[var(--color-on-accent)]`}>
      <a href="#main-content" className="ge-skip-link">Đến nội dung chính</a>
      <Header />
      <main id="main-content" className="flex-1 w-full contour-lines" tabIndex={-1}>
        <div key={pathname} className={isCanvasPage ? undefined : 'ge-page-enter'}>
          <RouteErrorBoundary><Suspense fallback={<div className="ge-route-loading" role="status"><span /><p>Đang mở không gian học tập…</p></div>}><Outlet /></Suspense></RouteErrorBoundary>
        </div>
      </main>
      <Footer />
      <MascotDock />
    </div>
  );
};
