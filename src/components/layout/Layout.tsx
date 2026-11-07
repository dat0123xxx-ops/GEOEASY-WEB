import React from 'react';
import { Outlet } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';

export const Layout: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-[#F9FBFA] dark:bg-[#0C1F31] text-[#17202B] dark:text-[#E4EEF6] bg-topo-pattern relative selection:bg-[#B8FF70] selection:text-[#17202B]">
      <Header />
      <main className="flex-1 w-full contour-lines">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};
