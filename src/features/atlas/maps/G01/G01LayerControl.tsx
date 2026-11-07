import React, { useState } from 'react';
import { Layers, Mountain, Waves, Compass, Shield, Check, X } from 'lucide-react';
import { LayerId } from './g01.types';
import { G01_LAYERS } from './g01.config';

interface G01LayerControlProps {
  visibleLayers: LayerId[];
  onToggleLayer: (layerId: LayerId) => void;
  onClose?: () => void;
  className?: string;
}

export const G01LayerControl: React.FC<G01LayerControlProps> = ({
  visibleLayers,
  onToggleLayer,
  onClose,
  className = ''
}) => {
  const getIcon = (id: LayerId) => {
    switch (id) {
      case 'relief':
        return <Mountain size={15} />;
      case 'rivers_lakes':
        return <Waves size={15} />;
      case 'mountains':
        return <Compass size={15} />;
      case 'boundaries':
        return <Shield size={15} />;
    }
  };

  return (
    <div
      className={`rounded-2xl bg-white/95 dark:bg-[#152E45]/95 backdrop-blur-md border border-[#DDE6EA] dark:border-[#315066] shadow-xl text-xs select-none p-3.5 space-y-3 ${className}`}
      style={{ maxWidth: '320px' }}
    >
      <div className="flex items-center justify-between pb-2 border-b border-[#DDE6EA]/70 dark:border-[#315066]/70">
        <div className="flex items-center gap-2 font-bold text-[#3B5374] dark:text-[#E9F4FC]">
          <Layers size={15} className="text-[#367EC7] dark:text-[#79B9F2]" />
          <span>Lớp dữ liệu bản đồ</span>
          <span className="text-[10px] px-2 py-0.5 rounded-full font-bold bg-[#367EC7]/10 text-[#367EC7] dark:text-[#79B9F2]">
            {visibleLayers.length}/4
          </span>
        </div>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng bảng lớp bản đồ"
            className="w-6 h-6 rounded-lg flex items-center justify-center text-[#607284] hover:bg-slate-100 dark:hover:bg-[#1c3d5a]"
          >
            <X size={14} />
          </button>
        )}
      </div>

      <div className="space-y-2">
        {G01_LAYERS.map((layer) => {
          const isVisible = visibleLayers.includes(layer.id);
          return (
            <button
              key={layer.id}
              type="button"
              onClick={() => onToggleLayer(layer.id)}
              className={`w-full p-2.5 rounded-xl border flex items-center justify-between gap-3 text-left transition-all ${
                isVisible
                  ? 'bg-[#E0F0F6]/70 dark:bg-[#1c3d5a]/60 border-[#367EC7]/50 text-[#3B5374] dark:text-[#E9F4FC] shadow-2xs'
                  : 'bg-[#F9FBFA] dark:bg-[#0C1F31] border-[#DDE6EA] dark:border-[#315066] text-[#607284] dark:text-[#B1C6D6] hover:border-[#367EC7]/40'
              }`}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <div
                  className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                    isVisible
                      ? 'bg-[#367EC7] text-white'
                      : 'bg-[#DDE6EA] dark:bg-[#315066] text-[#607284] dark:text-[#B1C6D6]'
                  }`}
                >
                  {getIcon(layer.id)}
                </div>
                <div className="min-w-0">
                  <div className="font-bold text-xs truncate">
                    {layer.name}
                  </div>
                  <div className="text-[10px] opacity-75 truncate">
                    {layer.description}
                  </div>
                </div>
              </div>

              <div
                className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 border transition-all ${
                  isVisible
                    ? 'bg-[#367EC7] border-[#367EC7] text-white'
                    : 'border-[#CBD5E1] dark:border-[#475569]'
                }`}
              >
                {isVisible && <Check size={12} strokeWidth={3} />}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
