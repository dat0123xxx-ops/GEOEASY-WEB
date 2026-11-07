import React, { useState } from 'react';
import {
  Sliders,
  CheckCircle2,
  AlertTriangle,
  RotateCcw,
  Eye,
  MapPin,
  ChevronDown,
  ChevronUp,
  Save,
  HelpCircle,
} from 'lucide-react';
import {
  CalibrationConfig,
  REFERENCE_LANDMARKS,
  formatLatLonVietnamese,
} from './geoCoordinates';

interface CalibrationPanelProps {
  calibration: CalibrationConfig;
  onChangeCalibration: (updated: CalibrationConfig) => void;
  onSavePreset: () => void;
  showPolarAxis: boolean;
  onTogglePolarAxis: (show: boolean) => void;
  className?: string;
}

export const CalibrationPanel: React.FC<CalibrationPanelProps> = ({
  calibration,
  onChangeCalibration,
  onSavePreset,
  showPolarAxis,
  onTogglePolarAxis,
  className = '',
}) => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [showGuide, setShowGuide] = useState(false);

  const handleOffsetChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    onChangeCalibration({
      ...calibration,
      longitudeOffsetDeg: val,
    });
  };

  const handleDirectionToggle = () => {
    onChangeCalibration({
      ...calibration,
      longitudeDirection: calibration.longitudeDirection === 1 ? -1 : 1,
    });
  };

  const handleStatusToggle = () => {
    const nextStatus = calibration.status === 'unverified' ? 'verified' : 'unverified';
    onChangeCalibration({
      ...calibration,
      status: nextStatus,
      statusNotice:
        nextStatus === 'verified'
          ? 'Tọa độ đã được hiệu chuẩn và đối chiếu trực quan với bề mặt địa cầu GEOEASY.'
          : 'Chế độ hiệu chuẩn tọa độ: Cần đối chiếu trực quan các điểm mốc trước khi đánh dấu verified.',
    });
  };

  const handleResetToDefault = () => {
    onChangeCalibration({
      ...calibration,
      longitudeOffsetDeg: -90,
      longitudeDirection: 1,
      status: 'unverified',
    });
  };

  return (
    <div
      className={`bg-white/95 dark:bg-[#152E45]/95 backdrop-blur-md rounded-2xl border border-[#DDE6EA] dark:border-[#315066] shadow-[0_8px_30px_rgba(59,83,116,0.12)] p-4 max-w-sm w-full space-y-3.5 text-xs text-[#17202B] dark:text-[#E4EEF6] ${className}`}
    >
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[#DDE6EA]/70 dark:border-[#315066]/70 pb-2.5">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-[#E0F0F6] dark:bg-[#1c3d5a] text-[#367EC7] dark:text-[#79B9F2] flex items-center justify-center">
            <Sliders size={15} />
          </div>
          <div>
            <div className="font-bold text-sm text-[#3B5374] dark:text-[#E9F4FC] leading-none">
              Hiệu chuẩn Tọa độ
            </div>
            <div className="text-[11px] text-[#607284] dark:text-[#B1C6D6] mt-0.5">
              Chế độ nhà phát triển & kiểm duyệt
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setShowGuide(!showGuide)}
            title="Hướng dẫn hiệu chuẩn đối chiếu"
            className="w-7 h-7 rounded-lg flex items-center justify-center text-[#607284] dark:text-[#B1C6D6] hover:bg-slate-100 dark:hover:bg-[#1c3d5a]"
          >
            <HelpCircle size={15} />
          </button>
          <button
            type="button"
            onClick={() => setIsCollapsed(!isCollapsed)}
            aria-label={isCollapsed ? 'Mở rộng bảng' : 'Thu gọn bảng'}
            className="w-7 h-7 rounded-lg flex items-center justify-center text-[#607284] dark:text-[#B1C6D6] hover:bg-slate-100 dark:hover:bg-[#1c3d5a]"
          >
            {isCollapsed ? <ChevronDown size={16} /> : <ChevronUp size={16} />}
          </button>
        </div>
      </div>

      {showGuide && (
        <div className="p-2.5 rounded-xl bg-[#EAF6F1] dark:bg-[#16364a] text-[#2968aa] dark:text-[#99ccf6] text-[11px] leading-relaxed">
          <strong>Cách đối chiếu:</strong> Xoay địa cầu để quan sát vị trí pin marker màu xanh:
          Hà Nội (Đông Dương), London (Tây Âu sát kinh tuyến gốc 0°), New York (Bờ đông Bắc Mỹ), Sydney (Đông Nam Úc).
          Khi cả 4 điểm rơi đúng vị trí địa lí trên texture, nhấn <em>"Đánh dấu đã xác minh"</em>.
        </div>
      )}

      {!isCollapsed && (
        <>
          {/* Status Indicator */}
          <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#F9FBFA] dark:bg-[#0C1F31] border border-[#DDE6EA] dark:border-[#315066]">
            <div>
              <div className="font-semibold text-[11px] text-[#607284] dark:text-[#B1C6D6]">
                Trạng thái chuẩn hóa:
              </div>
              <div className="flex items-center gap-1.5 mt-0.5 font-bold">
                {calibration.status === 'verified' ? (
                  <>
                    <CheckCircle2 size={13} className="text-emerald-500" />
                    <span className="text-emerald-600 dark:text-emerald-400">Đã xác minh (Verified)</span>
                  </>
                ) : (
                  <>
                    <AlertTriangle size={13} className="text-amber-500" />
                    <span className="text-amber-600 dark:text-amber-400">Chưa hiệu chuẩn (Unverified)</span>
                  </>
                )}
              </div>
            </div>

            <button
              type="button"
              onClick={handleStatusToggle}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-colors min-h-[32px] ${
                calibration.status === 'verified'
                  ? 'bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 hover:bg-amber-200'
                  : 'bg-emerald-600 text-white hover:bg-emerald-700'
              }`}
            >
              {calibration.status === 'verified' ? 'Bỏ xác minh' : 'Xác nhận chuẩn'}
            </button>
          </div>

          {/* Longitude Offset Slider */}
          <div className="space-y-1.5">
            <div className="flex justify-between items-center text-[11px]">
              <span className="font-semibold">Độ lệch kinh tuyến (Offset):</span>
              <span className="font-mono font-bold text-[#367EC7] dark:text-[#79B9F2]">
                {calibration.longitudeOffsetDeg.toFixed(1)}°
              </span>
            </div>
            <input
              type="range"
              min="-180"
              max="180"
              step="0.5"
              value={calibration.longitudeOffsetDeg}
              onChange={handleOffsetChange}
              className="w-full accent-[#367EC7] cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-[#607284] dark:text-[#B1C6D6]">
              <span>-180°</span>
              <span>-90° (Mặc định)</span>
              <span>0°</span>
              <span>+90°</span>
              <span>+180°</span>
            </div>
          </div>

          {/* Longitude Direction & Polar Axis */}
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={handleDirectionToggle}
              className="flex items-center justify-between p-2 rounded-xl border border-[#DDE6EA] dark:border-[#315066] hover:bg-slate-50 dark:hover:bg-[#1c3d5a] transition-colors"
            >
              <span className="text-[11px] font-medium">Chiều kinh độ:</span>
              <span className="font-bold text-[#367EC7] dark:text-[#79B9F2]">
                {calibration.longitudeDirection === 1 ? '+1 (CCW)' : '-1 (CW)'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => onTogglePolarAxis(!showPolarAxis)}
              className={`flex items-center justify-between p-2 rounded-xl border transition-colors ${
                showPolarAxis
                  ? 'border-red-400 bg-red-50 dark:bg-red-950/40 text-red-600 dark:text-red-300 font-bold'
                  : 'border-[#DDE6EA] dark:border-[#315066] hover:bg-slate-50 dark:hover:bg-[#1c3d5a]'
              }`}
            >
              <span className="text-[11px]">Trục Bắc - Nam:</span>
              <span>{showPolarAxis ? 'BẬT' : 'TẮT'}</span>
            </button>
          </div>

          {/* Reference Landmarks Preview List */}
          <div className="space-y-1.5 pt-1 border-t border-[#DDE6EA]/60 dark:border-[#315066]/60">
            <div className="font-semibold text-[11px] text-[#607284] dark:text-[#B1C6D6] flex items-center gap-1">
              <MapPin size={12} />
              <span>Tọa độ các mốc đối chiếu:</span>
            </div>
            <div className="grid grid-cols-2 gap-1.5 text-[10px]">
              {REFERENCE_LANDMARKS.slice(0, 4).map((lm) => (
                <div
                  key={lm.id}
                  className="p-1.5 rounded-lg bg-[#F9FBFA] dark:bg-[#0C1F31] border border-[#DDE6EA]/60 dark:border-[#315066]/60"
                >
                  <div className="font-bold text-[#3B5374] dark:text-[#E9F4FC]">
                    {lm.name}
                  </div>
                  <div className="text-[#607284] dark:text-[#B1C6D6] font-mono">
                    {formatLatLonVietnamese(lm.lat, lm.lon)}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Action Footer */}
          <div className="flex items-center justify-between pt-2 border-t border-[#DDE6EA]/60 dark:border-[#315066]/60">
            <button
              type="button"
              onClick={handleResetToDefault}
              className="inline-flex items-center gap-1 text-[11px] text-[#607284] dark:text-[#B1C6D6] hover:text-[#367EC7] dark:hover:text-[#79B9F2]"
            >
              <RotateCcw size={12} />
              <span>Đặt lại</span>
            </button>

            <button
              type="button"
              onClick={onSavePreset}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-semibold bg-[#367EC7] text-white hover:bg-[#2968aa] shadow-sm transition-colors"
            >
              <Save size={12} />
              <span>Lưu cấu hình</span>
            </button>
          </div>
        </>
      )}
    </div>
  );
};
