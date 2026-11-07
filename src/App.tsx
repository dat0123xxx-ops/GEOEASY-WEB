/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './components/layout/ThemeProvider';
import { Layout } from './components/layout/Layout';
import { ScrollToTop } from './components/layout/ScrollToTop';
import { InteractionFeedback } from './components/ui/InteractionFeedback';

import { HomePage } from './features/home/HomePage';
import { LevelPage } from './features/curriculum/LevelPage';
import { GradePage } from './features/lessons/GradePage';
import { LessonDetailPage } from './features/lessons/LessonDetailPage';
import { ThreeDLibraryPlaceholder } from './features/simulations/ThreeDLibraryPlaceholder';
import { AtlasPlaceholder } from './features/atlas/AtlasPlaceholder';
import { G01MapPage } from './features/atlas/maps/G01/G01MapPage';
import { EarthExplorePage } from './features/earth3d/EarthExplorePage';
import { NotFoundPage } from './features/home/NotFoundPage';

export default function App() {
  return (
    <ThemeProvider>
      <InteractionFeedback>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Layout />}>
            {/* Trang chủ Geoeasy */}
            <Route index element={<HomePage />} />

            {/* Cấp học: THCS (Lớp 6, 7, 8, 9) */}
            <Route path="cap-hoc/thcs" element={<LevelPage levelProp="thcs" />} />

            {/* Cấp học: THPT (Lớp 10, 11, 12) */}
            <Route path="cap-hoc/thpt" element={<LevelPage levelProp="thpt" />} />

            {/* Dynamic Level route fallback */}
            <Route path="cap-hoc/:level" element={<LevelPage />} />

            {/* Trang khối lớp: Lớp 6-12 */}
            <Route path="lop/:grade" element={<GradePage />} />

            {/* Chi tiết bài học theo khối lớp */}
            <Route path="lop/:grade/:lessonId" element={<LessonDetailPage />} />

            {/* Direct lesson ID shortcut route */}
            <Route path="bai-hoc/:lessonId" element={<LessonDetailPage />} />

            {/* Khám phá Trái Đất 3D chính thức (Giai đoạn 2) */}
            <Route path="trai-dat-3d" element={<EarthExplorePage />} />
            <Route path="kham-pha-3d" element={<Navigate to="/trai-dat-3d" replace />} />

            {/* Thư viện 3D tổng hợp */}
            <Route path="thu-vien-3d" element={<ThreeDLibraryPlaceholder />} />

            {/* Atlat Địa lí số: Module G01 Bản đồ Tự nhiên Thế giới */}
            <Route path="atlat" element={<G01MapPage />} />
            <Route path="atlat/g01" element={<G01MapPage />} />
            <Route path="atlat/lo-trinh" element={<AtlasPlaceholder />} />

            {/* 404 Không tìm thấy */}
            <Route path="404" element={<NotFoundPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
      </InteractionFeedback>
    </ThemeProvider>
  );
}
