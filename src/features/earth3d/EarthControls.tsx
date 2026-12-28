import React, { useEffect, useState } from 'react';
import {
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Maximize2,
  Minimize2,
  Info,
  Compass,
  Grid,
  MapPin,
  Sliders,
  ChevronRight,
  ChevronLeft,
  Play,
  Pause,
} from 'lucide-react';
import { GeoreferenceStatus } from './geoCoordinates';

interface EarthControlsProps {
  onZoomIn: () => void;
  onZoomOut: () => void;
  onReset: () => void;
  onToggleFullscreen: () => void;
  isFullscreen: boolean;
  showGrid: boolean;
  onToggleGrid: () => void;
  showMarkers: boolean;
  onToggleMarkers: () => void;
  showCalibration: boolean;
  onToggleCalibration: () => void;
  isAutoRotating: boolean;
  onToggleAutoRotate: () => void;
  georeferenceStatus?: GeoreferenceStatus;
  onOpenInfo?: () => void;
  className?: string;
}

export const EarthControls: React.FC<EarthControlsProps> = ({
  onZoomIn,
  onZoomOut,
  onReset,
  onToggleFullscreen,
  isFullscreen,
  showGrid,
  onToggleGrid,
  showMarkers,
  onToggleMarkers,
  showCalibration,
  onToggleCalibration,
  isAutoRotating,
  onToggleAutoRotate,
  georeferenceStatus = 'unverified',
  onOpenInfo,
  className = '',
}) => {
  const [isMinimized, setIsMinimized] = useState(()=>typeof window!=='undefined'&&!!window.matchMedia?.('(max-width: 580px)').matches);

  useEffect(()=>{
    if(typeof window==='undefined')return;
    const screen=window.matchMedia?.('(min-width: 640px)');
    const expand=()=>{if(screen?.matches)setIsMinimized(false);};
    screen?.addEventListener?.('change',expand);
    return ()=>screen?.removeEventListener?.('change',expand);
  },[]);

  return (
    <div className={`flex flex-col items-end gap-2 pointer-events-auto ${className}`}>
      {/* Minimized Toggle Button for mobile screens */}
      <button
        type="button"
        onClick={() => setIsMinimized(!isMinimized)}
        aria-label={isMinimized ? 'Mở thanh công cụ điều khiển' : 'Thu nhỏ thanh công cụ'}
        aria-expanded={!isMinimized}
        title={isMinimized ? 'Mở thanh công cụ' : 'Thu nhỏ'}
        className="sm:hidden w-11 h-11 rounded-full bg-white/95 dark:bg-[#152E45]/95 backdrop-blur-md border border-[#DDE6EA] dark:border-[#315066] shadow-sm flex items-center justify-center text-[#3B5374] dark:text-[#E9F4FC]"
      >
        {isMinimized ? <ChevronLeft size={16} /> : <ChevronRight size={16} />}
      </button>

      {!isMinimized && (
        <div role="group" aria-label="Điều khiển địa cầu" className="grid grid-cols-2 bg-white/95 dark:bg-[#152E45]/95 backdrop-blur-md p-1.5 rounded-2xl border border-[#DDE6EA] dark:border-[#315066] shadow-[0_4px_24px_rgba(59,83,116,0.12)] gap-1">
          
          {/* Toggle Auto-Rotation (Dừng quay / Tiếp tục quay) */}
          <button
            type="button"
            onClick={onToggleAutoRotate}
            aria-pressed={isAutoRotating}
            aria-label={isAutoRotating ? 'Dừng quay' : 'Tiếp tục quay'}
            title={isAutoRotating ? 'Dừng quay' : 'Tiếp tục quay'}
            className={`w-11 h-11 rounded-xl flex items-center justify-center transition-colors focus-visible:ring-2 focus-visible:ring-[#367EC7] ${
              isAutoRotating
                ? 'text-[#367EC7] dark:text-[#79B9F2] hover:bg-[#EAF6F1] dark:hover:bg-[#1c3d5a]'
                : 'bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 font-bold border border-amber-300 dark:border-amber-700/60 shadow-sm'
            }`}
          >
            {isAutoRotating ? (
              <Pause size={18} />
            ) : (
              <Play size={18} className="translate-x-0.5 fill-current" />
            )}
          </button>
          
          {/* Toggle Grid */}
          <button
            type="button"
            onClick={onToggleGrid}
            aria-pressed={showGrid}
            aria-label={showGrid ? 'Tắt lưới kinh vĩ tuyến' : 'Bật lưới kinh vĩ tuyến'}
            title={`Lưới kinh vĩ tuyến (${showGrid ? 'Đang bật' : 'Đang tắt'})`}
            className={`w-11 h-11 rounded-xl flex items-center justify-center transition-colors focus-visible:ring-2 focus-visible:ring-[#367EC7] ${
              showGrid
                ? 'bg-[#E0F0F6] dark:bg-[#1c3d5a] text-[#367EC7] dark:text-[#79B9F2] font-bold'
                : 'text-[#607284] dark:text-[#B1C6D6] hover:bg-slate-100 dark:hover:bg-[#1c3d5a] hover:text-[#367EC7] dark:hover:text-[#79B9F2]'
            }`}
          >
            <Grid size={19} />
          </button>

          {/* Toggle Markers */}
          <button
            type="button"
            onClick={onToggleMarkers}
            aria-pressed={showMarkers}
            aria-label={showMarkers ? 'Tắt điểm mốc địa lí' : 'Bật điểm mốc địa lí'}
            title={`Điểm mốc địa lí (${showMarkers ? 'Đang bật' : 'Đang tắt'})`}
            className={`w-11 h-11 rounded-xl flex items-center justify-center transition-colors focus-visible:ring-2 focus-visible:ring-[#367EC7] ${
              showMarkers
                ? 'bg-[#EAF6F1] dark:bg-[#16364a] text-emerald-600 dark:text-emerald-400 font-bold'
                : 'text-[#607284] dark:text-[#B1C6D6] hover:bg-slate-100 dark:hover:bg-[#1c3d5a] hover:text-[#367EC7] dark:hover:text-[#79B9F2]'
            }`}
          >
            <MapPin size={19} />
          </button>

          {/* Developer Calibration Toggle */}
          <button
            type="button"
            onClick={onToggleCalibration}
            aria-haspopup="dialog"
            aria-expanded={showCalibration}
            aria-label={showCalibration ? 'Đóng chế độ hiệu chuẩn' : 'Mở chế độ hiệu chuẩn'}
            title={`Chế độ hiệu chuẩn (${showCalibration ? 'Đang mở' : 'Đóng'})`}
            className={`w-11 h-11 rounded-xl flex items-center justify-center transition-colors focus-visible:ring-2 focus-visible:ring-[#367EC7] ${
              showCalibration
                ? 'bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 font-bold'
                : 'text-[#607284] dark:text-[#B1C6D6] hover:bg-slate-100 dark:hover:bg-[#1c3d5a] hover:text-[#367EC7] dark:hover:text-[#79B9F2]'
            }`}
          >
            <Sliders size={18} />
          </button>

          <div className="col-span-2 h-[1px] bg-[#DDE6EA] dark:bg-[#315066] mx-1 my-0.5" />

          {/* Zoom In */}
          <button
            type="button"
            onClick={onZoomIn}
            aria-label="Phóng to địa cầu"
            title="Phóng to (+)"
            className="w-11 h-11 rounded-xl flex items-center justify-center text-[#3B5374] dark:text-[#E9F4FC] hover:bg-[#EAF6F1] dark:hover:bg-[#1c3d5a] hover:text-[#367EC7] dark:hover:text-[#79B9F2] transition-colors focus-visible:ring-2 focus-visible:ring-[#367EC7]"
          >
            <ZoomIn size={19} />
          </button>

          {/* Zoom Out */}
          <button
            type="button"
            onClick={onZoomOut}
            aria-label="Thu nhỏ địa cầu"
            title="Thu nhỏ (-)"
            className="w-11 h-11 rounded-xl flex items-center justify-center text-[#3B5374] dark:text-[#E9F4FC] hover:bg-[#EAF6F1] dark:hover:bg-[#1c3d5a] hover:text-[#367EC7] dark:hover:text-[#79B9F2] transition-colors focus-visible:ring-2 focus-visible:ring-[#367EC7]"
          >
            <ZoomOut size={19} />
          </button>

          <div className="col-span-2 h-[1px] bg-[#DDE6EA] dark:bg-[#315066] mx-1 my-0.5" />

          {/* Reset View */}
          <button
            type="button"
            onClick={onReset}
            aria-label="Đặt lại góc nhìn ban đầu"
            title="Đặt lại góc nhìn"
            className="w-11 h-11 rounded-xl flex items-center justify-center text-[#3B5374] dark:text-[#E9F4FC] hover:bg-[#EAF6F1] dark:hover:bg-[#1c3d5a] hover:text-[#367EC7] dark:hover:text-[#79B9F2] transition-colors focus-visible:ring-2 focus-visible:ring-[#367EC7]"
          >
            <RotateCcw size={17} />
          </button>

          {/* Toggle Fullscreen */}
          <button
            type="button"
            onClick={onToggleFullscreen}
            aria-label={isFullscreen ? 'Thoát toàn màn hình' : 'Bật toàn màn hình'}
            title={isFullscreen ? 'Thoát toàn màn hình' : 'Toàn màn hình'}
            className="w-11 h-11 rounded-xl flex items-center justify-center text-[#3B5374] dark:text-[#E9F4FC] hover:bg-[#EAF6F1] dark:hover:bg-[#1c3d5a] hover:text-[#367EC7] dark:hover:text-[#79B9F2] transition-colors focus-visible:ring-2 focus-visible:ring-[#367EC7]"
          >
            {isFullscreen ? <Minimize2 size={17} /> : <Maximize2 size={17} />}
          </button>

          {/* Info button */}
          {onOpenInfo && (
            <button
              type="button"
              onClick={onOpenInfo}
              aria-label="Thông tin mô hình địa cầu"
              title="Thông tin mô hình địa cầu"
              aria-haspopup="dialog"
              className="w-11 h-11 rounded-xl flex items-center justify-center text-[#3B5374] dark:text-[#E9F4FC] hover:bg-[#EAF6F1] dark:hover:bg-[#1c3d5a] hover:text-[#367EC7] dark:hover:text-[#79B9F2] transition-colors focus-visible:ring-2 focus-visible:ring-[#367EC7]"
            >
              <Info size={17} />
            </button>
          )}
        </div>
      )}

      {/* Georeference status badge */}
      {!isMinimized && (
        <div
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-[11px] font-medium backdrop-blur-sm shadow-sm select-none transition-colors ${
            georeferenceStatus === 'verified'
              ? 'bg-emerald-50/95 dark:bg-emerald-950/80 border-emerald-200/80 dark:border-emerald-800/80 text-emerald-800 dark:text-emerald-200'
              : 'bg-amber-50/95 dark:bg-amber-950/80 border-amber-200/80 dark:border-amber-800/80 text-amber-800 dark:text-amber-200'
          }`}
          title={
            georeferenceStatus === 'verified'
              ? 'Tọa độ kinh vĩ tuyến đã được hiệu chuẩn và xác nhận'
              : 'Tọa độ kinh vĩ tuyến đang trong chế độ hiệu chuẩn'
          }
        >
          <Compass
            size={12}
            className={`shrink-0 ${
              georeferenceStatus === 'verified'
                ? 'text-emerald-600 dark:text-emerald-400'
                : 'text-amber-600 dark:text-amber-400'
            }`}
          />
          <span>{georeferenceStatus==='verified'?'Tọa độ đã xác minh':'Chờ nghiệm thu tọa độ'}</span>
        </div>
      )}
    </div>
  );
};
