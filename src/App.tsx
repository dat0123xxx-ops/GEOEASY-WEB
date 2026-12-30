/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { earthViewerAliasTarget } from './utils/studyNavigation';
import { ThemeProvider } from './components/layout/ThemeProvider';
import { Layout } from './components/layout/Layout';
import { ScrollToTop } from './components/layout/ScrollToTop';
import { InteractionFeedback } from './components/ui/InteractionFeedback';
import { ThreeDRouteBoundary } from './features/simulations/ThreeDRouteBoundary';

const Classroom = lazy(() => import('./features/classroom/Page'));
const HomePage = lazy(() => import('./features/home/HomePage').then(module => ({ default: module.HomePage })));
const LevelPage = lazy(() => import('./features/curriculum/LevelPage').then(module => ({ default: module.LevelPage })));
const GradePage = lazy(() => import('./features/lessons/GradePage').then(module => ({ default: module.GradePage })));
const LessonDetailPage = lazy(() => import('./features/lessons/LessonDetailPage').then(module => ({ default: module.LessonDetailPage })));
const ThreeDLibraryPage = lazy(() => import('./features/simulations/ThreeDLibraryPage').then(module => ({default:module.ThreeDLibraryPage})));
const EarthSystemsPage = lazy(() => import('./features/earthSystems3d/EarthSystemsPage').then(module => ({default:module.EarthSystemsPage})));
const SolarLearningPage = lazy(() => import('./features/solarLearning/SolarLearningPage').then(module => ({default:module.SolarLearningPage})));
const TerrainLearningPage = lazy(() => import('./features/terrainLearning/TerrainLearningPage').then(module => ({default:module.TerrainLearningPage})));
const WaterLearningPage = lazy(() => import('./features/waterLearning/WaterLearningPage').then(module => ({default:module.WaterLearningPage})));
const NaturePage = lazy(() => import('./features/natureLab/NaturePage'));
const GeologyPage = lazy(() => import('./features/geology/GeologyPage'));
const ErosionPage = lazy(() => import('./features/erosion/ErosionPage'));
const WaterCyclePage = lazy(() => import('./features/waterCycle/WaterCyclePage'));
const CoriolisLearningPage = lazy(() => import('./features/coriolisLearning/CoriolisLearningPage').then(module => ({default:module.CoriolisLearningPage})));
const OrographicLearningPage = lazy(() => import('./features/orographicLearning/OrographicLearningPage').then(module => ({default:module.OrographicLearningPage})));
const ReasoningLearningPage = lazy(() => import('./features/reasoningLearning/ReasoningLearningPage').then(module => ({default:module.ReasoningLearningPage})));
import { AtlasPlaceholder } from './features/atlas/AtlasPlaceholder';
const G01MapPage = lazy(() => import('./features/atlas/maps/G01/G01MapPage').then(module => ({ default: module.G01MapPage })));
const EarthExplorePage = lazy(() => import('./features/earth3d/EarthExplorePage').then(module => ({ default: module.EarthExplorePage })));
import { NotFoundPage } from './features/home/NotFoundPage';

const ReviewPage = lazy(() => import('./features/review/ReviewPage').then(module => ({ default: module.ReviewPage })));
const ReleaseNotesPage = lazy(() => import('./features/updates/ReleaseNotesPage').then(module => ({default:module.ReleaseNotesPage})));

function LegacyEarthRedirect() {
  const location=useLocation();
  return <Navigate to={earthViewerAliasTarget(location)} state={location.state} replace />;
}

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
            <Route path="lop-cua-em" element={<Classroom />} />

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
            <Route path="trai-dat-3d" element={<ThreeDRouteBoundary kind="globe"><EarthExplorePage /></ThreeDRouteBoundary>} />
            <Route path="kham-pha-3d" element={<LegacyEarthRedirect />} />

            {/* Thư viện 3D tổng hợp */}
            <Route path="thu-vien-3d" element={<ThreeDRouteBoundary kind="library"><ThreeDLibraryPage /></ThreeDRouteBoundary>} />
            <Route path="mo-hinh-3d/trai-dat" element={<ThreeDRouteBoundary kind="model"><EarthSystemsPage /></ThreeDRouteBoundary>} />
            <Route path="mo-hinh-3d/trai-dat-mat-troi" element={<ThreeDRouteBoundary kind="model"><SolarLearningPage /></ThreeDRouteBoundary>} />
            <Route path="mo-hinh-3d/dia-hinh" element={<ThreeDRouteBoundary kind="model"><TerrainLearningPage /></ThreeDRouteBoundary>} />
            <Route path="mo-hinh-3d/luu-vuc" element={<ThreeDRouteBoundary kind="model"><WaterLearningPage /></ThreeDRouteBoundary>} />
            <Route path="mo-hinh-3d/dia-doi-va-phi-dia-doi" element={<ThreeDRouteBoundary kind="model"><NaturePage key="zonality" kind="zonality" /></ThreeDRouteBoundary>} />
            <Route path="mo-hinh-3d/hinh-thanh-ho" element={<ThreeDRouteBoundary kind="model"><NaturePage key="lakes" kind="lakes" /></ThreeDRouteBoundary>} />
            <Route path="mo-hinh-3d/hoang-mac-hoa" element={<ThreeDRouteBoundary kind="model"><NaturePage key="dryland" kind="dryland" /></ThreeDRouteBoundary>} />
            <Route path="mo-hinh-3d/feralit-hoa" element={<ThreeDRouteBoundary kind="model"><GeologyPage key="feralit" kind="feralit" /></ThreeDRouteBoundary>} />
            <Route path="mo-hinh-3d/dia-hinh-karst" element={<ThreeDRouteBoundary kind="model"><GeologyPage key="karst" kind="karst" /></ThreeDRouteBoundary>} />
            <Route path="mo-hinh-3d/phong-hoa-boc-mon-boi-tu" element={<ThreeDRouteBoundary kind="model"><ErosionPage /></ThreeDRouteBoundary>} />
            <Route path="mo-hinh-3d/vong-tuan-hoan-cua-nuoc" element={<ThreeDRouteBoundary kind="model"><WaterCyclePage /></ThreeDRouteBoundary>} />
            <Route path="mo-hinh-3d/luc-coriolis" element={<ThreeDRouteBoundary kind="model"><CoriolisLearningPage /></ThreeDRouteBoundary>} />
            <Route path="mo-hinh-3d/gio-vuot-nui" element={<ThreeDRouteBoundary kind="model"><OrographicLearningPage /></ThreeDRouteBoundary>} />
            <Route path="thuc-hanh/lap-luan" element={<ReasoningLearningPage />} />

            {/* Atlat Địa lí số: Module G01 Bản đồ Tự nhiên Thế giới */}
            <Route path="atlat" element={<G01MapPage />} />
            <Route path="atlat/g01" element={<G01MapPage />} />
            <Route path="atlat/lo-trinh" element={<AtlasPlaceholder />} />

            <Route path="on-tap" element={<ReviewPage />} />
            <Route path="cap-nhat" element={<ReleaseNotesPage />} />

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
