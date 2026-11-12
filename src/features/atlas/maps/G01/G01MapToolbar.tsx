import React from 'react';
import {
  BookOpen,
  Mountain,
  Plus,
  Minus,
  RotateCcw,
  Layers,
  HelpCircle,
  Maximize2,
  Minimize2,
  Compass,
  Globe
} from 'lucide-react';
import { MapMode, LayerId } from './g01.types';
import { G01_PRESETS } from './g01.presets';

interface G01MapToolbarProps {
  mode: MapMode;
  onChangeMode: (mode: MapMode) => void;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onResetView: () => void;
  showLayers: boolean;
  onToggleLayers: () => void;
  showLegend: boolean;
  onToggleLegend: () => void;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
  activePresetId?: string | null;
  onSelectPreset: (presetId: string) => void;
  className?: string;
}

export const G01MapToolbar: React.FC<G01MapToolbarProps> = ({
  mode,
  onChangeMode,
  onZoomIn,
  onZoomOut,
  onResetView,
  showLayers,
  onToggleLayers,
  showLegend,
  onToggleLegend,
  isFullscreen,
  onToggleFullscreen,
  activePresetId,
  onSelectPreset,
  className = ''
}) => {
  return (
    <div className={`flex flex-wrap items-center gap-2 select-none ${className}`}>
      {/* 1. Mode Switcher: [Atlat] [Địa hình] */}
      <div className="p-1 rounded-2xl bg-white/95 dark:bg-[#152E45]/95 backdrop-blur-md border border-[#DDE6EA] dark:border-[#315066] shadow-md flex items-center gap-1">
        <button
          type="button"
          aria-pressed={mode === 'atlat'}
          onClick={() => onChangeMode('atlat')}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
            mode === 'atlat'
              ? 'bg-[#367EC7] text-white shadow-xs'
              : 'text-[#607284] dark:text-[#B1C6D6] hover:text-[#3B5374] dark:hover:text-white'
          }`}
          title="Chế độ Atlat: Thang màu phân tầng cao độ, độ sâu biển và nhãn chuẩn"
        >
          <BookOpen size={14} />
          <span>Atlat</span>
        </button>

        <button
          type="button"
          aria-pressed={mode === 'terrain'}
          onClick={() => onChangeMode('terrain')}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
            mode === 'terrain'
              ? 'bg-[#1E7051] text-white shadow-xs'
              : 'text-[#607284] dark:text-[#B1C6D6] hover:text-[#3B5374] dark:hover:text-white'
          }`}
          title="Chế độ Địa hình: Nền bóng đổ dốc 3D Shaded-Relief thể hiện rõ các dãy núi và đồng bằng"
        >
          <Mountain size={14} />
          <span>Địa hình</span>
        </button>
      </div>

      {/* 2. Preset Quick Selector (Châu Âu, Châu Á, Châu Phi, Toàn cầu) */}
      <div className="hidden sm:flex items-center gap-1 p-1 rounded-2xl bg-white/95 dark:bg-[#152E45]/95 backdrop-blur-md border border-[#DDE6EA] dark:border-[#315066] shadow-md text-xs">
        {Object.values(G01_PRESETS).map((p) => {
          const isSelected = activePresetId === p.id;
          return (
            <button
              key={p.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => onSelectPreset(p.id)}
              className={`px-2.5 py-1.5 rounded-xl font-semibold transition-all ${
                isSelected
                  ? 'bg-[#367EC7]/15 dark:bg-[#79B9F2]/20 text-[#367EC7] dark:text-[#79B9F2] font-bold'
                  : 'text-[#607284] dark:text-[#B1C6D6] hover:text-[#3B5374] dark:hover:text-white'
              }`}
              title={p.subtitle}
            >
              {p.id === 'europe-physical' ? 'Châu Âu (Lớp 7)' :
               p.id === 'asia-physical' ? 'Châu Á (Lớp 7)' :
               p.id === 'africa-physical' ? 'Châu Phi (Lớp 7)' : 'Toàn cầu'}
            </button>
          );
        })}
      </div>

      {/* 3. Layer & Legend Toggles */}
      <div className="flex items-center gap-1 p-1 rounded-2xl bg-white/95 dark:bg-[#152E45]/95 backdrop-blur-md border border-[#DDE6EA] dark:border-[#315066] shadow-md text-xs">
        <button
          type="button"
          onClick={onToggleLayers}
          className={`flex items-center gap-1 px-2.5 py-1.5 rounded-xl font-bold transition-all ${
            showLayers
              ? 'bg-[#367EC7] text-white shadow-xs'
              : 'text-[#607284] dark:text-[#B1C6D6] hover:bg-slate-100 dark:hover:bg-[#1c3d5a]'
          }`}
          title="Bật/tắt bảng các lớp bản đồ"
        >
          <Layers size={14} />
          <span className="hidden md:inline">Lớp bản đồ</span>
        </button>

        <button
          type="button"
          onClick={onToggleLegend}
          className={`flex items-center gap-1 px-2.5 py-1.5 rounded-xl font-bold transition-all ${
            showLegend
              ? 'bg-[#367EC7] text-white shadow-xs'
              : 'text-[#607284] dark:text-[#B1C6D6] hover:bg-slate-100 dark:hover:bg-[#1c3d5a]'
          }`}
          title="Bật/tắt chú giải thang màu cao độ"
        >
          <HelpCircle size={14} />
          <span className="hidden md:inline">Chú giải</span>
        </button>
      </div>

      {/* 4. Zoom & Reset controls */}
      <div className="flex items-center gap-0.5 p-1 rounded-2xl bg-white/95 dark:bg-[#152E45]/95 backdrop-blur-md border border-[#DDE6EA] dark:border-[#315066] shadow-md text-[#3B5374] dark:text-[#E9F4FC]">
        <button
          type="button"
          onClick={onZoomIn}
          aria-label="Phóng to bản đồ"
          className="w-8 h-8 rounded-xl flex items-center justify-center hover:bg-slate-100 dark:hover:bg-[#1c3d5a] transition-colors"
          title="Phóng to"
        >
          <Plus size={15} />
        </button>
        <button
          type="button"
          onClick={onZoomOut}
          aria-label="Thu nhỏ bản đồ"
          className="w-8 h-8 rounded-xl flex items-center justify-center hover:bg-slate-100 dark:hover:bg-[#1c3d5a] transition-colors"
          title="Thu nhỏ"
        >
          <Minus size={15} />
        </button>
        <button
          type="button"
          onClick={onResetView}
          aria-label="Đặt lại góc nhìn ban đầu"
          className="w-8 h-8 rounded-xl flex items-center justify-center hover:bg-slate-100 dark:hover:bg-[#1c3d5a] transition-colors"
          title="Xem toàn cảnh"
        >
          <RotateCcw size={14} />
        </button>
        <button
          type="button"
          onClick={onToggleFullscreen}
          aria-label={isFullscreen ? 'Thoát toàn màn hình' : 'Xem toàn màn hình'}
          className="w-8 h-8 rounded-xl flex items-center justify-center hover:bg-slate-100 dark:hover:bg-[#1c3d5a] transition-colors"
          title="Toàn màn hình"
        >
          {isFullscreen ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
        </button>
      </div>
    </div>
  );
};
