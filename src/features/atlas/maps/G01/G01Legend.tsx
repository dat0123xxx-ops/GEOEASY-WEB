import React, { useState } from 'react';
import { Layers, ChevronDown, ChevronUp, Info, Mountain, Waves, Compass, Shield, X } from 'lucide-react';
import { MapMode, LayerId } from './g01.types';
import { ELEVATION_COLOR_SCALE, OCEAN_DEPTH_COLOR_SCALE } from './g01.config';
import { DATA_METADATA } from './g01.sources';

interface G01LegendProps {
  mode: MapMode;
  visibleLayers: LayerId[];
  onClose?: () => void;
  className?: string;
}

export const G01Legend: React.FC<G01LegendProps> = ({
  mode,
  visibleLayers,
  onClose,
  className = ''
}) => {
  const [isExpanded, setIsExpanded] = useState(true);
  const [showMetadata, setShowMetadata] = useState(false);

  const hasRelief = visibleLayers.includes('relief');
  const hasRivers = visibleLayers.includes('rivers_lakes');
  const hasMountains = visibleLayers.includes('mountains');
  const hasBoundaries = visibleLayers.includes('boundaries');

  return (
    <div
      className={`rounded-2xl bg-white/95 dark:bg-[#152E45]/95 backdrop-blur-md border border-[#DDE6EA] dark:border-[#315066] shadow-xl text-xs select-none transition-all duration-200 overflow-hidden ${className}`}
      style={{ maxWidth: '340px' }}
    >
      {/* Header */}
      <div className="p-3.5 flex items-center justify-between border-b border-[#DDE6EA]/70 dark:border-[#315066]/70 bg-[#F9FBFA]/90 dark:bg-[#0C1F31]/90">
        <div className="flex items-center gap-2 font-bold text-[#3B5374] dark:text-[#E9F4FC]">
          <Layers size={15} className="text-[#367EC7] dark:text-[#79B9F2]" />
          <span>Chú giải bản đồ tự nhiên</span>
          <span className="text-[10px] px-2 py-0.5 rounded-full font-bold bg-[#367EC7]/10 text-[#367EC7] dark:text-[#79B9F2]">
            {mode === 'atlat' ? 'Atlat' : 'Địa hình'}
          </span>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setIsExpanded(!isExpanded)}
            aria-label={isExpanded ? 'Thu gọn chú giải' : 'Mở rộng chú giải'}
            className="w-6 h-6 rounded-lg flex items-center justify-center text-[#607284] hover:bg-[#DDE6EA]/60 dark:hover:bg-[#315066]/60 transition-colors"
          >
            {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
          </button>
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Đóng bảng chú giải"
              className="w-6 h-6 rounded-lg flex items-center justify-center text-[#607284] hover:bg-red-50 dark:hover:bg-red-950/40 hover:text-red-600 transition-colors"
            >
              <X size={14} />
            </button>
          )}
        </div>
      </div>

      {isExpanded && (
        <div className="p-3.5 space-y-4 max-h-[70vh] overflow-y-auto">
          {/* Section 1: Relief scale based on active mode */}
          {hasRelief && (
            <div className="space-y-2">
              <div className="flex items-center justify-between font-bold text-[#3B5374] dark:text-[#E9F4FC] text-[11px] uppercase tracking-wider">
                <span className="flex items-center gap-1.5">
                  <Mountain size={13} className="text-[#367EC7] dark:text-[#79B9F2]" />
                  <span>{mode === 'atlat' ? 'Thang màu phân tầng cao độ' : 'Độ dốc địa hình (Hillshade)'}</span>
                </span>
                <span className="text-[10px] text-[#607284] font-normal lowercase">(mét)</span>
              </div>

              {mode === 'atlat' ? (
                <div className="space-y-1">
                  {ELEVATION_COLOR_SCALE.map((step, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-[11px]">
                      <span
                        className="w-4 h-3 rounded-xs shrink-0 border border-black/10 shadow-2xs"
                        style={{ backgroundColor: step.color }}
                      />
                      <span className="font-semibold text-[#17202B] dark:text-[#E4EEF6] w-28 shrink-0">
                        {step.range}
                      </span>
                      <span className="text-[#607284] dark:text-[#B1C6D6] truncate text-[10px]">
                        {step.label}
                      </span>
                    </div>
                  ))}

                  <div className="pt-2 border-t border-[#DDE6EA]/60 dark:border-[#315066]/60">
                    <div className="text-[10px] font-bold text-[#3B5374] dark:text-[#E9F4FC] mb-1">
                      Phân tầng độ sâu đại dương (mét):
                    </div>
                    <div className="grid grid-cols-2 gap-1 text-[10px]">
                      {OCEAN_DEPTH_COLOR_SCALE.map((step, idx) => (
                        <div key={idx} className="flex items-center gap-1.5">
                          <span
                            className="w-3.5 h-2.5 rounded-xs shrink-0 border border-black/10 shadow-2xs"
                            style={{ backgroundColor: step.color }}
                          />
                          <span className="text-[#476282] dark:text-[#C5DCED] truncate">{step.range}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="p-2.5 rounded-xl bg-[#F0F5F8] dark:bg-[#0C1F31] border border-[#DDE6EA] dark:border-[#315066] text-[11px] text-[#476282] dark:text-[#C5DCED] space-y-1.5">
                  <p>
                    <strong>Đổ bóng mềm Shaded-Relief:</strong> Mô phỏng ánh sáng chiếu góc 315° thể hiện rõ rệt hình thái các sườn núi dốc, thung lũng sâu, khe nứt kiến tạo và bồn địa.
                  </p>
                  <p className="text-[10px] text-[#607284] dark:text-[#B1C6D6]">
                    Nguồn DEM: USGS SRTM 90m độ cao số thực tế.
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Section 2: Active Layer Symbols */}
          <div className="space-y-2 pt-2 border-t border-[#DDE6EA]/60 dark:border-[#315066]/60">
            <div className="font-bold text-[#3B5374] dark:text-[#E9F4FC] text-[11px] uppercase tracking-wider">
              Ký hiệu các lớp đang bật
            </div>

            <div className="space-y-1.5 text-[11px] text-[#476282] dark:text-[#C5DCED]">
              {hasRivers && (
                <div className="flex items-center gap-2">
                  <span className="w-4 h-1 bg-[#0084FF] rounded-full shrink-0" />
                  <span className="flex items-center gap-1">
                    <Waves size={12} className="text-[#0084FF]" />
                    <span>Dòng sông lớn & hồ nước ngọt</span>
                  </span>
                </div>
              )}

              {hasMountains && (
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="w-4 h-1.5 bg-[#8B4513] rounded-full shrink-0" />
                    <span className="flex items-center gap-1">
                      <Mountain size={12} className="text-[#8B4513]" />
                      <span>Trục dãy núi uốn nếp chính</span>
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-3.5 h-3.5 flex items-center justify-center text-amber-600 font-bold shrink-0">
                      ▲
                    </span>
                    <span className="flex items-center gap-1">
                      <Compass size={12} className="text-amber-600" />
                      <span>Đỉnh núi cao tiêu biểu (&gt; 4 000 m)</span>
                    </span>
                  </div>
                </div>
              )}

              {hasBoundaries && (
                <div className="flex items-center gap-2">
                  <span className="w-4 border-t-2 border-dashed border-[#718096] shrink-0" />
                  <span className="flex items-center gap-1">
                    <Shield size={12} className="text-[#718096]" />
                    <span>Ranh giới tự nhiên & tham chiếu quốc gia</span>
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Section 3: Metadata toggle */}
          <div className="pt-2 border-t border-[#DDE6EA]/60 dark:border-[#315066]/60">
            <button
              type="button"
              onClick={() => setShowMetadata(!showMetadata)}
              className="w-full flex items-center justify-between text-[10px] text-[#367EC7] dark:text-[#79B9F2] font-semibold hover:underline"
            >
              <span className="flex items-center gap-1">
                <Info size={11} />
                <span>Nguồn dữ liệu & Giấy phép</span>
              </span>
              <span>{showMetadata ? 'Ẩn' : 'Xem'}</span>
            </button>

            {showMetadata && (
              <div className="mt-2 p-2.5 rounded-xl bg-[#F0F5F8] dark:bg-[#0C1F31] border border-[#DDE6EA] dark:border-[#315066] space-y-1 text-[10px] text-[#607284] dark:text-[#B1C6D6]">
                <div>
                  <strong>Bản đồ nền:</strong> Esri World Physical / USGS Shaded Relief
                </div>
                <div>
                  <strong>Dữ liệu vector:</strong> Natural Earth 1:50m & 1:110m (Public Domain)
                </div>
                <div>
                  <strong>Hệ quy chiếu:</strong> WGS84 (EPSG:4326) / Web Mercator (EPSG:3857)
                </div>
                <div>
                  <strong>Biên soạn:</strong> Tổ bộ môn Địa lí GEOEASY (Dùng cho giảng dạy Lớp 6–12)
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
