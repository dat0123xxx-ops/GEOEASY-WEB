import React, { useEffect, useRef, useState, useCallback, useMemo } from 'react';
import type { LoadedEarthData } from './EarthModel';
import { EarthRuntime } from './EarthRuntime';
import { EarthControls } from './EarthControls';
import { CalibrationPanel } from './CalibrationPanel';
import { type CalibrationConfig, type LandmarkPoint, formatLatLonVietnamese } from './geoCoordinates';
import { readGlobeCalibration,writeGlobeCalibration } from './calibrationStorage';
import { useFeedback } from '../../components/ui/InteractionFeedback';
import { AlertCircle,RefreshCw,Loader2,Sparkles,X,MapPin,CheckCircle2,HelpCircle } from 'lucide-react';
interface EarthViewerProps {className?:string;navigateToCoord?:{lat:number;lon:number;timestamp:number}|null}

export const EarthViewer:React.FC<EarthViewerProps>=({className='',navigateToCoord})=>{
  const containerRef=useRef<HTMLDivElement>(null),canvasHostRef=useRef<HTMLDivElement>(null);
  const runtimeRef=useRef<EarthRuntime|null>(null),generation=useRef(0);
  const {reducedMotion}=useFeedback();
  const [loading,setLoading]=useState(true),[loadProgress,setLoadProgress]=useState(0),[errorMessage,setErrorMessage]=useState<string|null>(null);
  const [isFullscreen,setIsFullscreen]=useState(false),[showInfoModal,setShowInfoModal]=useState(false);
  const [showLegend,setShowLegend]=useState(true),[showGuideBox,setShowGuideBox]=useState(true);
  const [modelStats,setModelStats]=useState<LoadedEarthData|null>(null);
  const [isAutoRotating,setIsAutoRotating]=useState(!reducedMotion);
  const [calibration,setCalibration]=useState<CalibrationConfig>(readGlobeCalibration);
  const [showGrid,setShowGrid]=useState(true),[showMarkers,setShowMarkers]=useState(true),[showCalibration,setShowCalibration]=useState(false),[showPolarAxis,setShowPolarAxis]=useState(false);
  const [selectedLandmark,setSelectedLandmark]=useState<LandmarkPoint|null>(null),[clickedCoord,setClickedCoord]=useState<{lat:number;lon:number}|null>(null),[toastMessage,setToastMessage]=useState<string|null>(null);
  const guideTimerRef=useRef<ReturnType<typeof setTimeout>|null>(null),toastTimerRef=useRef<ReturnType<typeof setTimeout>|null>(null);
  const options=useMemo(()=>({calibration,showGrid,showMarkers,showPolarAxis,calibrating:showCalibration,autoRotate:isAutoRotating,reducedMotion}),[calibration,showGrid,showMarkers,showPolarAxis,showCalibration,isAutoRotating,reducedMotion]);
  const optionsRef=useRef(options);optionsRef.current=options;
  const toast=useCallback((message:string)=>{setToastMessage(message);if(toastTimerRef.current)clearTimeout(toastTimerRef.current);toastTimerRef.current=setTimeout(()=>setToastMessage(null),3000);},[]);
  const startGuideTimer=useCallback(()=>{if(guideTimerRef.current)clearTimeout(guideTimerRef.current);setShowGuideBox(true);guideTimerRef.current=setTimeout(()=>setShowGuideBox(false),5000);},[]);
  useEffect(()=>{startGuideTimer();return()=>{if(guideTimerRef.current)clearTimeout(guideTimerRef.current);if(toastTimerRef.current)clearTimeout(toastTimerRef.current);};},[startGuideTimer]);
  useEffect(()=>{if(!showLegend)return;const timer=setTimeout(()=>setShowLegend(false),5000);return()=>clearTimeout(timer);},[showLegend]);
  useEffect(()=>{if(reducedMotion)setIsAutoRotating(false);},[reducedMotion]);
  const initViewer=useCallback(async()=>{
    if(!canvasHostRef.current)return;
    runtimeRef.current?.dispose();const token=++generation.current;
    setLoading(true);setLoadProgress(0);setErrorMessage(null);setModelStats(null);
    try {
      const current=()=>generation.current===token;
      const runtime=new EarthRuntime(canvasHostRef.current,optionsRef.current,{
        onProgress:percent=>{if(current())setLoadProgress(percent);},
        onSelect:(landmark,coord)=>{if(current()){setSelectedLandmark(landmark);setClickedCoord(coord);}},
        onError:message=>{if(current()){setErrorMessage(message);setLoading(false);}},
      });
      runtimeRef.current=runtime;
      const data=await runtime.start();
      if(current()&&data){setModelStats(data);setLoading(false);}
    } catch(error) {
      if(generation.current!==token)return;
      runtimeRef.current?.dispose();
      setErrorMessage('Không thể mở mô hình 3D. Kiểm tra kết nối hoặc hỗ trợ WebGL, rồi thử lại.');setLoading(false);
    }
  },[]);
  useEffect(()=>{void initViewer();return()=>{generation.current++;runtimeRef.current?.dispose();runtimeRef.current=null;};},[initViewer]);
  useEffect(()=>{runtimeRef.current?.setOptions(options);},[options]);
  useEffect(()=>{if(navigateToCoord){setIsAutoRotating(false);runtimeRef.current?.navigate(navigateToCoord.lat,navigateToCoord.lon);}},[navigateToCoord,loading,calibration]);
  useEffect(()=>{const update=()=>setIsFullscreen(document.fullscreenElement===containerRef.current);document.addEventListener('fullscreenchange',update);return()=>document.removeEventListener('fullscreenchange',update);},[]);
  const handleZoomIn=()=>runtimeRef.current?.zoom(true),handleZoomOut=()=>runtimeRef.current?.zoom(false);
  const handleReset=()=>{runtimeRef.current?.reset();setIsAutoRotating(false);setSelectedLandmark(null);setClickedCoord(null);};
  const handleToggleAutoRotate=()=>{if(reducedMotion){toast('Tự xoay đang tắt theo thiết lập giảm chuyển động.');return;}setIsAutoRotating(value=>!value);};
  const handleToggleFullscreen=()=>{if(!containerRef.current)return;if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});else containerRef.current.requestFullscreen().catch(()=>toast('Trình duyệt chưa cho mở toàn màn hình.'));};
  const handleSaveCalibration=()=>toast(writeGlobeCalibration(calibration)?'Đã lưu căn chỉnh trên trình duyệt này; trạng thái nghiệm thu không thay đổi.':'Chưa lưu được căn chỉnh. Thông số vẫn giữ trong trang đang mở.');

  return (
    <div
      ref={containerRef}
      className={`relative w-full rounded-[28px] overflow-hidden bg-gradient-to-b from-[#F2F7F9] to-[#E5EFF4] dark:from-[#081524] dark:to-[#0D2236] border border-[#DDE6EA] dark:border-[#315066] shadow-[0_12px_40px_rgba(59,83,116,0.08)] select-none ${className}`}
      style={{ minHeight: '440px', height: 'clamp(480px, 65vh, 640px)' }}
    >
      {/* 3D Canvas Host Container */}
      <div
        ref={canvasHostRef}
        className="absolute inset-0 w-full h-full cursor-grab active:cursor-grabbing"
      />

      {/* Auto-Hiding Description / Instruction Guide Box (Phần C) */}
      {showGuideBox && (
        <div className="hidden sm:block absolute top-4 left-4 z-10 max-w-xs sm:max-w-sm transition-all duration-500 animate-in fade-in slide-in-from-top-2">
          <div className="p-3 sm:p-4 rounded-2xl bg-white/95 dark:bg-[#152E45]/95 backdrop-blur-md border border-[#DDE6EA] dark:border-[#315066] shadow-sm space-y-1 relative">
            <button
              type="button"
              onClick={() => setShowGuideBox(false)}
              className="absolute top-2.5 right-2.5 w-5 h-5 rounded-full flex items-center justify-center text-[#607284] hover:bg-slate-100 dark:hover:bg-[#1c3d5a]"
              title="Đóng hướng dẫn"
            >
              <X size={13} />
            </button>
            <div className="flex items-center gap-2 text-xs font-bold text-[#367EC7] dark:text-[#79B9F2] pr-5">
              <Sparkles size={14} />
              <span>Hướng dẫn khám phá địa cầu</span>
            </div>
            <p className="text-xs text-[#607284] dark:text-[#B1C6D6] leading-relaxed">
              Kéo để xoay, cuộn để zoom. Nhấp trực tiếp vào bề mặt hoặc nhấp đúp vào tên thành phố để di chuyển đến vị trí trên địa cầu.
            </p>
          </div>
        </div>
      )}

      {/* Reopen Guide Button if hidden */}
      {!showGuideBox && (
        <button
          type="button"
          onClick={startGuideTimer}
          className="absolute top-4 left-4 z-10 p-2.5 rounded-2xl bg-white/95 dark:bg-[#152E45]/95 backdrop-blur-md border border-[#DDE6EA] dark:border-[#315066] shadow-sm text-[#367EC7] dark:text-[#79B9F2] hover:scale-105 transition-all flex items-center gap-1.5 text-xs font-bold"
          title="Mở hướng dẫn khám phá"
        >
          <HelpCircle size={15} />
          <span className="hidden sm:inline">Hướng dẫn</span>
        </button>
      )}

      {/* Mobile Subtle Pill Badge */}
      <div className="sm:hidden absolute top-3 left-3 z-10 pointer-events-none">
        <div className="px-3 py-1 rounded-full bg-white/90 dark:bg-[#152E45]/90 backdrop-blur-md border border-[#DDE6EA] dark:border-[#315066] text-[11px] font-semibold text-[#367EC7] dark:text-[#79B9F2] shadow-sm flex items-center gap-1.5">
          <Sparkles size={12} />
          <span>Địa cầu tương tác</span>
        </div>
      </div>

      {/* Developer Calibration Panel */}
      {showCalibration && (
        <div className="absolute top-4 left-4 z-20 max-w-sm">
          <CalibrationPanel
            calibration={calibration}
            onChangeCalibration={setCalibration}
            onSavePreset={handleSaveCalibration}
            showPolarAxis={showPolarAxis}
            onTogglePolarAxis={setShowPolarAxis}
          />
        </div>
      )}

      {/* Top Right: Floating Control Cluster */}
      <div className="absolute top-4 right-4 z-10">
        <EarthControls
          onZoomIn={handleZoomIn}
          onZoomOut={handleZoomOut}
          onReset={handleReset}
          onToggleFullscreen={handleToggleFullscreen}
          isFullscreen={isFullscreen}
          showGrid={showGrid}
          onToggleGrid={() => setShowGrid(!showGrid)}
          showMarkers={showMarkers}
          onToggleMarkers={() => setShowMarkers(!showMarkers)}
          showCalibration={showCalibration}
          onToggleCalibration={() => setShowCalibration(!showCalibration)}
          isAutoRotating={isAutoRotating&&!reducedMotion}
          onToggleAutoRotate={handleToggleAutoRotate}
          georeferenceStatus={calibration.status}
          onOpenInfo={() => setShowInfoModal(true)}
        />
      </div>

      {/* Bottom Center: Attribution badge & Legend Toggle */}
      <div className="absolute bottom-4 left-4 right-4 z-10 flex flex-wrap items-center justify-between gap-2 pointer-events-auto text-xs text-[#607284] dark:text-[#B1C6D6]">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowLegend(true)}
            className="px-3 py-1.5 rounded-full bg-white/90 dark:bg-[#152E45]/90 backdrop-blur-sm border border-[#DDE6EA] dark:border-[#315066] shadow-sm text-xs font-semibold text-[#3B5374] dark:text-[#E9F4FC] hover:text-[#367EC7] transition-colors flex items-center gap-1.5"
            title="Hiện chú giải trong 5 giây"
          >
            <HelpCircle size={13} />
            <span>Chú giải lưới vĩ tuyến</span>
          </button>

          {modelStats && (
            <div className="hidden md:inline-block px-3 py-1.5 rounded-full bg-white/80 dark:bg-[#152E45]/80 backdrop-blur-sm border border-[#DDE6EA] dark:border-[#315066] shadow-sm">
              Tâm (0,0,0) · {modelStats.meshCount} mesh
            </div>
          )}
        </div>

        {/* Selected Coordinates or Inspection Tooltip */}
        {(selectedLandmark || clickedCoord) && (
          <div className="animate-in fade-in duration-200 p-2.5 sm:p-3 rounded-2xl bg-white/95 dark:bg-[#152E45]/95 backdrop-blur-md border border-[#367EC7]/40 dark:border-[#79B9F2]/40 shadow-lg flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-[#E0F0F6] dark:bg-[#1c3d5a] text-[#367EC7] dark:text-[#79B9F2] flex items-center justify-center shrink-0">
              <MapPin size={16} />
            </div>
            <div>
              <div className="font-bold text-xs sm:text-sm text-[#3B5374] dark:text-[#E9F4FC]">
                {selectedLandmark ? selectedLandmark.name : 'Vị trí tra cứu trực tiếp'}
              </div>
              <div className="text-[11px] font-mono text-[#367EC7] dark:text-[#79B9F2]">
                {selectedLandmark
                  ? formatLatLonVietnamese(selectedLandmark.lat, selectedLandmark.lon)
                  : clickedCoord
                  ? formatLatLonVietnamese(clickedCoord.lat, clickedCoord.lon)
                  : ''}
              </div>
              {selectedLandmark && (
                <div className="text-[10px] text-[#607284] dark:text-[#B1C6D6] max-w-[220px] truncate">
                  {selectedLandmark.description}
                </div>
              )}
            </div>
            <button
              type="button"
              onClick={() => {
                setSelectedLandmark(null);
                setClickedCoord(null);
              }}
              aria-label="Đóng bảng tọa độ"
              className="w-6 h-6 rounded-full flex items-center justify-center hover:bg-slate-100 dark:hover:bg-[#1c3d5a] text-[#607284]"
            >
              <X size={14} />
            </button>
          </div>
        )}
      </div>

      {/* Legend Popover */}
      {showLegend && (
        <div className="absolute bottom-16 left-4 z-20 p-3.5 rounded-2xl bg-white/95 dark:bg-[#152E45]/95 backdrop-blur-md border border-[#DDE6EA] dark:border-[#315066] shadow-xl text-xs space-y-2 max-w-xs">
          <div className="flex items-center justify-between font-bold text-[#3B5374] dark:text-[#E9F4FC]">
            <span>Quy ước màu đường kinh vĩ tuyến</span>
            <button
              type="button"
              onClick={() => setShowLegend(false)}
              className="w-5 h-5 flex items-center justify-center"
            >
              <X size={13} />
            </button>
          </div>
          <div className="space-y-1.5 text-[11px] text-[#607284] dark:text-[#B1C6D6]">
            <div className="flex items-center gap-2">
              <span className="w-3.5 h-0.5 bg-[#10b981] rounded" />
              <span>
                <strong>Đường Xích đạo:</strong> Vĩ tuyến 0° (Xanh lá lục bảo)
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3.5 h-0.5 bg-[#fbbf24] rounded" />
              <span>
                <strong>Kinh tuyến gốc:</strong> Greenwich 0° (Vàng hổ phách)
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3.5 h-0.5 border-t border-dashed border-[#f97316]" />
              <span>
                <strong>Chí tuyến Bắc & Nam:</strong> ±23°27' (Cam đứt đoạn)
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3.5 h-0.5 border-t border-dashed border-[#06b6d4]" />
              <span>
                <strong>Vòng cực Bắc & Nam:</strong> ±66°33' (Xanh lơ đứt đoạn)
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3.5 h-0.5 bg-[#7ec1ff] rounded" />
              <span>
                <strong>Kinh vĩ tuyến chuẩn:</strong> Cách nhau 30° / 15°
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toastMessage && (
        <div className="absolute top-4 left-1/2 -translate-x-1/2 z-30 px-4 py-2 rounded-full bg-emerald-600 text-white text-xs font-semibold shadow-lg flex items-center gap-2 animate-in fade-in duration-200">
          <CheckCircle2 size={14} />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Loading Overlay */}
      {loading && (
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#F9FBFA]/90 dark:bg-[#0C1F31]/90 backdrop-blur-sm p-6 text-center">
          <div className="w-16 h-16 rounded-full bg-[#E0F0F6] dark:bg-[#1c3d5a] flex items-center justify-center text-[#367EC7] dark:text-[#79B9F2] mb-4 shadow-sm">
            <Loader2 size={32} className="animate-spin" />
          </div>
          <h3 className="text-lg font-bold text-[#3B5374] dark:text-[#E9F4FC] mb-2">
            Đang tải mô hình Trái Đất 3D...
          </h3>
          <p className="text-sm text-[#607284] dark:text-[#B1C6D6] max-w-sm mb-4">
            Đang mở tệp địa cầu gốc (22,7 MB). Tệp được dùng lại khi quay lại trang trong cùng phiên.
          </p>

          <div className="w-64 max-w-full h-2 rounded-full bg-[#DDE6EA] dark:bg-[#315066] overflow-hidden mb-2">
            <div
              className="h-full bg-[#367EC7] dark:bg-[#79B9F2] transition-all duration-300"
              style={{ width: `${Math.max(5, loadProgress)}%` }}
            />
          </div>
          <span className="text-xs font-semibold text-[#367EC7] dark:text-[#79B9F2] tabular-nums">
            {loadProgress}%
          </span>
        </div>
      )}

      {/* Error Overlay */}
      {errorMessage && (
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-white/95 dark:bg-[#152E45]/95 backdrop-blur-md p-6 sm:p-8 text-center">
          <div className="w-14 h-14 rounded-2xl bg-red-50 dark:bg-red-950/40 text-red-600 dark:text-red-400 flex items-center justify-center mb-4 shadow-sm border border-red-200 dark:border-red-800">
            <AlertCircle size={28} />
          </div>
          <h3 className="text-xl font-bold text-[#3B5374] dark:text-[#E9F4FC] mb-2">
            Không thể tải mô hình địa cầu 3D
          </h3>
          <p className="text-sm text-red-600 dark:text-red-300 max-w-md mb-6 leading-relaxed">
            {errorMessage}
          </p>

          <button
            type="button"
            onClick={initViewer}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold bg-[#367EC7] text-white dark:bg-[#79B9F2] dark:text-[#0C1F31] shadow-sm hover:opacity-95 transition-all"
          >
            <RefreshCw size={16} />
            <span>Thử tải lại</span>
          </button>
        </div>
      )}

      {/* Technical Info Modal */}
      {showInfoModal && (
        <div className="absolute inset-0 z-30 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
          <div className="relative w-full max-w-md bg-white dark:bg-[#152E45] rounded-3xl p-6 border border-[#DDE6EA] dark:border-[#315066] shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="text-base font-bold text-[#3B5374] dark:text-[#E9F4FC]">
                Thông tin mô hình địa cầu
              </h4>
              <button
                type="button"
                onClick={() => setShowInfoModal(false)}
                aria-label="Đóng thông tin"
                className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-slate-100 dark:hover:bg-[#1c3d5a]"
              >
                <X size={16} />
              </button>
            </div>

            <div className="space-y-2.5 text-xs text-[#607284] dark:text-[#B1C6D6]">
              <div className="flex justify-between py-1 border-b border-[#DDE6EA]/60 dark:border-[#315066]/60">
                <span>Nguồn tệp GLB:</span>
                <span className="font-mono text-[#367EC7] dark:text-[#79B9F2] truncate max-w-[200px]">
                  earth.glb · tài nguyên đi kèm
                </span>
              </div>
              <div className="flex justify-between py-1 border-b border-[#DDE6EA]/60 dark:border-[#315066]/60">
                <span>Dung lượng gốc:</span>
                <span className="font-semibold text-[#17202B] dark:text-[#E4EEF6]">22,7 MB</span>
              </div>
              <div className="flex justify-between py-1 border-b border-[#DDE6EA]/60 dark:border-[#315066]/60">
                <span>Căn chỉnh tâm:</span>
                <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                  (0, 0, 0) qua Bounding Box
                </span>
              </div>
              <div className="flex justify-between py-1 border-b border-[#DDE6EA]/60 dark:border-[#315066]/60">
                <span>Tỉ lệ chuẩn hóa:</span>
                <span className="font-semibold text-[#17202B] dark:text-[#E4EEF6]">
                  R = {calibration.earthRadius} đơn vị
                </span>
              </div>
              <div className="flex justify-between py-1 border-b border-[#DDE6EA]/60 dark:border-[#315066]/60">
                <span>Độ lệch kinh tuyến (Offset):</span>
                <span className="font-mono font-bold text-[#367EC7] dark:text-[#79B9F2]">
                  {calibration.longitudeOffsetDeg}°
                </span>
              </div>
              <div className="flex justify-between py-1 border-b border-[#DDE6EA]/60 dark:border-[#315066]/60">
                <span>Trạng thái tọa độ (Georeference):</span>
                <span
                  className={`font-semibold ${
                    calibration.status === 'verified'
                      ? 'text-emerald-600 dark:text-emerald-400'
                      : 'text-amber-600 dark:text-amber-400'
                  }`}
                >
                  {calibration.status === 'verified' ? 'verified (Đã xác minh)' : 'Còn chờ nghiệm thu 3D'}
                </span>
              </div>
            </div>

            <p className="text-[11px] text-[#607284] dark:text-[#B1C6D6] italic">
              <a href="https://sketchfab.com/3d-models/earth-41fc80d85dfd480281f21b74b2de2faa" target="_blank" rel="noopener noreferrer">Earth · Akshat (Sketchfab)</a>, giấy phép <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC BY 4.0</a>. Giữ nguyên hình học và ảnh bề mặt gốc; công thức trục/UV đã đối chiếu, hiển thị 3D còn chờ nghiệm thu.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
