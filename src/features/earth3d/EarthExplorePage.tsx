import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Breadcrumb } from '../../components/ui/Breadcrumb';
import { EarthViewer } from './EarthViewer';
import { Globe, Compass, ShieldAlert, Sparkles, BookOpen, Layers, ArrowLeft, Navigation } from 'lucide-react';
import { EARTH_MODEL_CONFIG } from './earthModelConfig';
import { REFERENCE_LANDMARKS, LandmarkPoint, formatLatLonVietnamese } from './geoCoordinates';
import { getLessonDetailContent } from '../../content/lessonData';

export const EarthExplorePage: React.FC = () => {
  const [selectedLandmark, setSelectedLandmark] = useState<LandmarkPoint | null>(null);
  const [navigateToCoord, setNavigateToCoord] = useState<{ lat: number; lon: number; timestamp: number } | null>(null);

  const [searchParams] = useSearchParams();
  const fromLessonId = searchParams.get('from');
  const referringLesson = fromLessonId ? getLessonDetailContent(fromLessonId) : null;

  const handleNavigateToLandmark = (lm: LandmarkPoint) => {
    setSelectedLandmark(lm);
    setNavigateToCoord({
      lat: lm.lat,
      lon: lm.lon,
      timestamp: Date.now(),
    });
  };

  return (
    <div className="w-full py-8 sm:py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Referring Lesson Return Banner */}
        {referringLesson && (
          <div className="p-4 sm:p-5 rounded-2xl bg-[#EAF6F1] dark:bg-[#123023] border border-[#A5DEC4] dark:border-[#1E5039] flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs animate-in fade-in duration-200">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-[#1E7051] text-white shrink-0">
                <BookOpen size={18} />
              </div>
              <div>
                <div className="text-[11px] text-[#1E7051] dark:text-[#78D3AB] font-bold uppercase tracking-wider">
                  Đang trong hoạt động thực hành bài học
                </div>
                <h2 className="text-sm sm:text-base font-bold text-[#173859] dark:text-[#E9F4FC]">
                  Địa lí Lớp {referringLesson.grade} – {referringLesson.title}
                </h2>
              </div>
            </div>
            <Link
              to={`/lop/${referringLesson.grade}/${referringLesson.lessonId}`}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#1E7051] hover:bg-[#16583f] text-white text-xs sm:text-sm font-bold shadow-xs transition-colors shrink-0 self-start sm:self-auto"
            >
              <ArrowLeft size={16} />
              <span>Quay lại bài học</span>
            </Link>
          </div>
        )}

        {/* Breadcrumb Navigation */}
        <Breadcrumb
          items={[
            { label: 'Thư viện 3D', to: '/thu-vien-3d' },
            ...(referringLesson
              ? [{ label: `Bài ${referringLesson.title}`, to: `/lop/${referringLesson.grade}/${referringLesson.lessonId}` }]
              : []),
            { label: 'Khám phá Trái Đất 3D' }
          ]}
        />

        {/* Page Title & Intro */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#367EC7] dark:text-[#79B9F2]">
              <span className="w-2 h-2 rounded-full bg-[#B8FF70]" />
              <span>Giai đoạn 3: Chuẩn hóa tọa độ, lưới kinh vĩ tuyến & tương tác</span>
              <span aria-hidden="true" className="text-[#607284]">·</span>
              <span className="text-[#607284] dark:text-[#B1C6D6]">SGK Kết nối tri thức</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#3B5374] dark:text-[#E9F4FC] tracking-tight">
              Khám phá Trái Đất 3D
            </h1>

            <p className="text-sm sm:text-base text-[#607284] dark:text-[#B1C6D6] max-w-2xl leading-relaxed">
              Địa cầu tương tác 3 chiều tích hợp hệ quy chiếu kinh vĩ tuyến chuẩn hóa. Tự do xoay, thu phóng, quan sát các đới vĩ độ đặc biệt và nhấp đúp vào tên thành phố để địa cầu tự động điều hướng đến vị trí chính xác.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start md:self-auto">
            <Link
              to="/thu-vien-3d"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold bg-white dark:bg-[#152E45] text-[#3B5374] dark:text-[#E9F4FC] border border-[#DDE6EA] dark:border-[#315066] hover:bg-slate-50 dark:hover:bg-[#1c3d5a] transition-all min-h-[44px]"
            >
              <Layers size={15} />
              <span>Lộ trình Thư viện 3D</span>
            </Link>
          </div>
        </div>

        {/* Earth 3D Viewer Interactive Canvas with Navigation Prop */}
        <EarthViewer navigateToCoord={navigateToCoord} />

        {/* Quick Landmark Inspection & Double-Click Navigation Bar */}
        <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#152E45] border border-[#DDE6EA] dark:border-[#315066] shadow-sm space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Compass size={16} className="text-[#367EC7] dark:text-[#79B9F2]" />
              <h2 className="text-sm font-bold text-[#3B5374] dark:text-[#E9F4FC]">
                Các mốc đối chiếu tọa độ chuẩn & Điều hướng nhanh
              </h2>
            </div>
            <span className="text-xs text-[#607284] dark:text-[#B1C6D6]">
              Nhấp 1 lần chọn · Nhấp đúp (hoặc bấm Đi đến) để tự động điều hướng địa cầu
            </span>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {REFERENCE_LANDMARKS.map((lm) => {
              const isSelected = selectedLandmark?.id === lm.id;
              return (
                <div
                  key={lm.id}
                  className={`inline-flex items-center rounded-xl border transition-all overflow-hidden ${
                    isSelected
                      ? 'bg-[#367EC7]/10 dark:bg-[#367EC7]/20 border-[#367EC7]'
                      : 'bg-[#F9FBFA] dark:bg-[#0C1F31] border-[#DDE6EA] dark:border-[#315066] hover:border-[#367EC7]/60'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedLandmark(lm)}
                    onDoubleClick={() => handleNavigateToLandmark(lm)}
                    className="px-3 py-2 text-left space-y-0.5"
                    title="Nhấp 1 lần để chọn, nhấp đúp để di chuyển đến vị trí"
                  >
                    <div className="text-xs font-bold text-[#3B5374] dark:text-[#E9F4FC]">
                      {lm.name}
                    </div>
                    <div className="text-[10px] font-mono text-[#367EC7] dark:text-[#79B9F2]">
                      {formatLatLonVietnamese(lm.lat, lm.lon)}
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleNavigateToLandmark(lm)}
                    className="px-2.5 py-2 bg-[#367EC7]/10 hover:bg-[#367EC7] hover:text-white text-[#367EC7] dark:text-[#79B9F2] transition-colors border-l border-[#DDE6EA] dark:border-[#315066] flex items-center justify-center"
                    title={`Đi đến ${lm.name}`}
                  >
                    <Navigation size={13} />
                  </button>
                </div>
              );
            })}
          </div>

          {selectedLandmark && (
            <div className="p-3.5 rounded-xl bg-[#E0F0F6]/60 dark:bg-[#1c3d5a]/40 border border-[#367EC7]/20 flex items-start justify-between gap-3 text-xs animate-in fade-in duration-150">
              <div className="space-y-1">
                <div className="font-bold text-[#3B5374] dark:text-[#E9F4FC] flex items-center gap-2">
                  <span>{selectedLandmark.name}</span>
                  <span className="font-mono text-[#367EC7] dark:text-[#79B9F2]">
                    ({formatLatLonVietnamese(selectedLandmark.lat, selectedLandmark.lon)})
                  </span>
                </div>
                <p className="text-[#607284] dark:text-[#B1C6D6] leading-relaxed">
                  {selectedLandmark.description} · Vùng lãnh thổ / hải phận: {selectedLandmark.country}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => handleNavigateToLandmark(selectedLandmark)}
                  className="px-3 py-1.5 rounded-lg bg-[#367EC7] text-white text-xs font-bold hover:bg-[#2b65a0] transition-colors flex items-center gap-1.5"
                >
                  <Navigation size={13} />
                  <span>Đi đến</span>
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedLandmark(null)}
                  className="text-xs font-semibold text-[#607284] hover:text-[#367EC7] px-2 py-1.5"
                >
                  Đóng
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Explanatory Cards & Architecture Specifications */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
          
          {/* Card 1: Grid Lines */}
          <div className="p-6 rounded-2xl bg-white dark:bg-[#152E45] border border-[#DDE6EA] dark:border-[#315066] shadow-sm space-y-2.5">
            <div className="w-10 h-10 rounded-xl bg-[#E0F0F6] dark:bg-[#1c3d5a] text-[#367EC7] dark:text-[#79B9F2] flex items-center justify-center font-bold">
              <Globe size={20} />
            </div>
            <h3 className="text-base font-bold text-[#3B5374] dark:text-[#E9F4FC]">
              Lưới Kinh - Vĩ tuyến 3D
            </h3>
            <p className="text-xs text-[#607284] dark:text-[#B1C6D6] leading-relaxed">
              Trực quan hóa đường Xích đạo (0°), Kinh tuyến gốc Greenwich, hai đường Chí tuyến (±23°27') và hai Vòng cực (±66°33') ôm sát mặt địa cầu có khử che khuất.
            </p>
          </div>

          {/* Card 2: Surface Raycast & Point Inspection */}
          <div className="p-6 rounded-2xl bg-white dark:bg-[#152E45] border border-[#DDE6EA] dark:border-[#315066] shadow-sm space-y-2.5">
            <div className="w-10 h-10 rounded-xl bg-[#EAF6F1] dark:bg-[#16364a] text-[#367EC7] dark:text-[#79B9F2] flex items-center justify-center font-bold">
              <Sparkles size={20} />
            </div>
            <h3 className="text-base font-bold text-[#3B5374] dark:text-[#E9F4FC]">
              Tra cứu Tọa độ Bề mặt
            </h3>
            <p className="text-xs text-[#607284] dark:text-[#B1C6D6] leading-relaxed">
              Sử dụng Raycasting trực tiếp trên mesh địa cầu để tính toán chính xác Vĩ độ (Bắc/Nam) và Kinh độ (Đông/Tây) từ giao điểm tia quan sát mà không làm sai lệch hình học.
            </p>
          </div>

          {/* Card 3: Calibration & Landmarks */}
          <div className="p-6 rounded-2xl bg-white dark:bg-[#152E45] border border-[#DDE6EA] dark:border-[#315066] shadow-sm space-y-2.5">
            <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 flex items-center justify-center font-bold">
              <Compass size={20} />
            </div>
            <h3 className="text-base font-bold text-[#3B5374] dark:text-[#E9F4FC]">
              Bộ công cụ Hiệu chuẩn
            </h3>
            <p className="text-xs text-[#607284] dark:text-[#B1C6D6] leading-relaxed">
              Cho phép kiểm tra đối chiếu trực quan 4 mốc đô thị lớn (Hà Nội, London, New York, Sydney) để điều chỉnh độ lệch kinh tuyến gốc một cách khoa học và minh bạch.
            </p>
          </div>

        </div>

      </div>
    </div>
  );
};
