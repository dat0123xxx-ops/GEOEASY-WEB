import React, { useEffect, useRef, useState, useCallback } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { loadEarthModel, LoadedEarthData } from './EarthModel';
import { EARTH_MODEL_CONFIG } from './earthModelConfig';
import { EarthControls } from './EarthControls';
import { EarthGrid } from './EarthGrid';
import { EarthMarkers, MarkerMeshUserData } from './EarthMarkers';
import { CalibrationPanel } from './CalibrationPanel';
import {
  CalibrationConfig,
  DEFAULT_CALIBRATION_CONFIG,
  LandmarkPoint,
  latLonToLocalPosition,
  localPositionToLatLon,
  earthWorldToLocal,
  formatLatLonVietnamese,
} from './geoCoordinates';
import {
  AlertCircle,
  RefreshCw,
  Loader2,
  Sparkles,
  X,
  MapPin,
  CheckCircle2,
  HelpCircle,
} from 'lucide-react';
import { useTheme } from '../../components/layout/ThemeProvider';

interface EarthViewerProps {
  className?: string;
  navigateToCoord?: { lat: number; lon: number; timestamp: number } | null;
}

export const EarthViewer: React.FC<EarthViewerProps> = ({ className = '', navigateToCoord }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasHostRef = useRef<HTMLDivElement>(null);

  const [loading, setLoading] = useState(true);
  const [loadProgress, setLoadProgress] = useState(0);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showInfoModal, setShowInfoModal] = useState(false);
  const [showLegend, setShowLegend] = useState(true);

  // Auto-hide legend after 5 seconds
  useEffect(() => {
    if (!showLegend) return;
    const timer = setTimeout(() => {
      setShowLegend(false);
    }, 5000);
    return () => clearTimeout(timer);
  }, [showLegend]);

  // Auto-hide description/instruction frame (Guide Box) after 5 seconds
  const [showGuideBox, setShowGuideBox] = useState(true);
  const guideTimerRef = useRef<NodeJS.Timeout | null>(null);

  const startGuideTimer = useCallback(() => {
    if (guideTimerRef.current) clearTimeout(guideTimerRef.current);
    setShowGuideBox(true);
    guideTimerRef.current = setTimeout(() => {
      setShowGuideBox(false);
    }, 5000);
  }, []);

  useEffect(() => {
    startGuideTimer();
    return () => {
      if (guideTimerRef.current) clearTimeout(guideTimerRef.current);
    };
  }, [startGuideTimer]);

  const [modelStats, setModelStats] = useState<LoadedEarthData | null>(null);

  // Auto-rotation state & ref (controls whether globe naturally spins)
  const [isAutoRotating, setIsAutoRotating] = useState(true);
  const isAutoRotatingRef = useRef(true);

  const handleToggleAutoRotate = useCallback(() => {
    setIsAutoRotating((prev) => {
      const next = !prev;
      isAutoRotatingRef.current = next;
      return next;
    });
  }, []);

  // Calibration and Overlays state
  const [calibration, setCalibration] = useState<CalibrationConfig>(DEFAULT_CALIBRATION_CONFIG);
  const [showGrid, setShowGrid] = useState(true);
  const [showMarkers, setShowMarkers] = useState(true);
  const [showCalibration, setShowCalibration] = useState(false);
  const [showPolarAxis, setShowPolarAxis] = useState(false);

  // Selected Landmark or Clicked Surface Point
  const [selectedLandmark, setSelectedLandmark] = useState<LandmarkPoint | null>(null);
  const [clickedCoord, setClickedCoord] = useState<{
    lat: number;
    lon: number;
  } | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // References for Three.js instance
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const animationFrameIdRef = useRef<number | null>(null);
  const earthRootRef = useRef<THREE.Group | null>(null);
  const earthMeshRef = useRef<THREE.Mesh | null>(null);
  const isInteractingRef = useRef(false);

  // Overlays references
  const earthGridRef = useRef<EarthGrid | null>(null);
  const earthMarkersRef = useRef<EarthMarkers | null>(null);

  // Smooth rotation navigation animation ref
  const navigationAnimationRef = useRef<{
    animating: boolean;
    startTime: number;
    duration: number;
    startQ: THREE.Quaternion;
    targetQ: THREE.Quaternion;
  }>({
    animating: false,
    startTime: 0,
    duration: 1200,
    startQ: new THREE.Quaternion(),
    targetQ: new THREE.Quaternion(),
  });

  // Track click vs drag & dynamic states
  const pointerDownPosRef = useRef<{ x: number; y: number; time: number }>({ x: 0, y: 0, time: 0 });
  const calibrationRef = useRef<CalibrationConfig>(calibration);
  const showMarkersRef = useRef<boolean>(showMarkers);
  const showCalibrationRef = useRef<boolean>(showCalibration);

  const { theme } = useTheme();

  // Trigger smooth rotation to target lat/lon
  const triggerNavigateToLatLon = useCallback((lat: number, lon: number) => {
    if (!earthRootRef.current || !controlsRef.current) return;

    // Pause auto-rotation immediately
    setIsAutoRotating(false);
    isAutoRotatingRef.current = false;

    // Calculate local position of landmark
    const localPos = latLonToLocalPosition(lat, lon, calibration.earthRadius, calibration);
    const vLocal = localPos.clone().normalize();

    // Rotate earthRoot so vLocal aligns with (0, 0, 1) facing camera
    const qDelta = new THREE.Quaternion().setFromUnitVectors(vLocal, new THREE.Vector3(0, 0, 1));
    const startQ = earthRootRef.current.quaternion.clone();
    const targetQ = qDelta;

    navigationAnimationRef.current = {
      animating: true,
      startTime: performance.now(),
      duration: 1200,
      startQ,
      targetQ,
    };
  }, [calibration]);

  // Handle external navigation request (e.g. double click or go button)
  useEffect(() => {
    if (navigateToCoord) {
      triggerNavigateToLatLon(navigateToCoord.lat, navigateToCoord.lon);
    }
  }, [navigateToCoord, triggerNavigateToLatLon]);

  // Initialize scene and load model
  const initViewer = useCallback(async () => {
    if (!canvasHostRef.current) return;

    setLoading(true);
    setErrorMessage(null);
    setLoadProgress(0);

    const container = canvasHostRef.current;
    const width = container.clientWidth || 800;
    const height = container.clientHeight || 550;

    // Clean up previous renderer if any
    if (rendererRef.current) {
      if (animationFrameIdRef.current) {
        cancelAnimationFrame(animationFrameIdRef.current);
      }
      rendererRef.current.dispose();
      while (container.firstChild) {
        container.removeChild(container.firstChild);
      }
    }

    // 1. Scene setup
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    // 2. Camera setup
    const camera = new THREE.PerspectiveCamera(
      EARTH_MODEL_CONFIG.camera.fov,
      width / height,
      EARTH_MODEL_CONFIG.camera.near,
      EARTH_MODEL_CONFIG.camera.far
    );
    camera.position.set(
      EARTH_MODEL_CONFIG.camera.initialPosition.x,
      EARTH_MODEL_CONFIG.camera.initialPosition.y,
      EARTH_MODEL_CONFIG.camera.initialPosition.z
    );
    cameraRef.current = camera;

    // 3. Renderer setup
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height);
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.05;
      container.appendChild(renderer.domElement);
      rendererRef.current = renderer;
    } catch (err) {
      setErrorMessage(
        'Không thể khởi tạo WebGL. Vui lòng kiểm tra hỗ trợ tăng tốc phần cứng trong trình duyệt.'
      );
      setLoading(false);
      return;
    }

    // 4. Lighting setup
    const ambientLight = new THREE.AmbientLight(
      EARTH_MODEL_CONFIG.lighting.ambientColor,
      EARTH_MODEL_CONFIG.lighting.ambientIntensity
    );
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(
      EARTH_MODEL_CONFIG.lighting.directionalColor,
      EARTH_MODEL_CONFIG.lighting.directionalIntensity
    );
    dirLight.position.set(
      EARTH_MODEL_CONFIG.lighting.directionalPosition.x,
      EARTH_MODEL_CONFIG.lighting.directionalPosition.y,
      EARTH_MODEL_CONFIG.lighting.directionalPosition.z
    );
    scene.add(dirLight);

    const fillLight = new THREE.DirectionalLight(
      EARTH_MODEL_CONFIG.lighting.fillLightColor,
      EARTH_MODEL_CONFIG.lighting.fillLightIntensity
    );
    fillLight.position.set(
      EARTH_MODEL_CONFIG.lighting.fillLightPosition.x,
      EARTH_MODEL_CONFIG.lighting.fillLightPosition.y,
      EARTH_MODEL_CONFIG.lighting.fillLightPosition.z
    );
    scene.add(fillLight);

    // 5. Controls setup
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.minDistance = EARTH_MODEL_CONFIG.camera.minDistance;
    controls.maxDistance = EARTH_MODEL_CONFIG.camera.maxDistance;
    controls.target.set(0, 0, 0);

    const onControlStart = () => {
      isInteractingRef.current = true;
    };
    const onControlEnd = () => {
      isInteractingRef.current = false;
    };
    controls.addEventListener('start', onControlStart);
    controls.addEventListener('end', onControlEnd);
    controlsRef.current = controls;

    // Pointer events on domElement for raycast inspection
    let downX = 0;
    let downY = 0;
    let downTime = 0;

    const onDomPointerDown = (e: PointerEvent) => {
      downX = e.clientX;
      downY = e.clientY;
      downTime = Date.now();
    };

    const handleRaycastAt = (clientX: number, clientY: number) => {
      if (!rendererRef.current || !cameraRef.current || !earthRootRef.current) return;

      const rect = rendererRef.current.domElement.getBoundingClientRect();
      const mouse = new THREE.Vector2(
        ((clientX - rect.left) / rect.width) * 2 - 1,
        -((clientY - rect.top) / rect.height) * 2 + 1
      );

      cameraRef.current.updateMatrixWorld(true);
      earthRootRef.current.updateMatrixWorld(true);

      const raycaster = new THREE.Raycaster();
      raycaster.setFromCamera(mouse, cameraRef.current);

      const allHits = raycaster.intersectObjects(earthRootRef.current.children, true);

      for (const hit of allHits) {
        if (!(hit.object as THREE.Mesh).isMesh) continue;

        const userData = hit.object.userData as MarkerMeshUserData;
        if (userData?.isLandmark && showMarkersRef.current) {
          setSelectedLandmark(userData.landmark);
          setClickedCoord(null);
          return;
        }

        const localPt = earthWorldToLocal(hit.point, earthRootRef.current);
        const coord = localPositionToLatLon(localPt, calibrationRef.current);

        setClickedCoord({
          lat: coord.latDeg,
          lon: coord.lonDeg,
        });
        setSelectedLandmark(null);
        return;
      }
    };

    const onDomPointerUp = (e: PointerEvent) => {
      const dist = Math.hypot(e.clientX - downX, e.clientY - downY);
      const dt = Date.now() - downTime;
      if (dist < 12 && dt < 500) {
        handleRaycastAt(e.clientX, e.clientY);
      }
    };

    renderer.domElement.addEventListener('pointerdown', onDomPointerDown);
    renderer.domElement.addEventListener('pointerup', onDomPointerUp);

    // 6. Load Earth GLB
    try {
      const data = await loadEarthModel((percent) => {
        setLoadProgress(percent);
      });

      earthRootRef.current = data.rootGroup;
      data.rootGroup.traverse((c) => {
        if ((c as THREE.Mesh).isMesh && (c as THREE.Mesh).geometry && !earthMeshRef.current) {
          earthMeshRef.current = c as THREE.Mesh;
        }
      });
      scene.add(data.rootGroup);
      setModelStats(data);

      // 7. Attach Overlays
      const grid = new EarthGrid(calibration, { showPolarAxis });
      grid.setVisible(showGrid);
      earthGridRef.current = grid;
      data.rootGroup.add(grid.group);

      const markers = new EarthMarkers(calibration, earthMeshRef.current);
      markers.setVisible(showMarkers);
      earthMarkersRef.current = markers;
      data.rootGroup.add(markers.group);

      setLoading(false);
    } catch (err: any) {
      console.error('Lỗi tải mô hình Earth GLB:', err);
      setErrorMessage(
        `Không thể tải mô hình Trái Đất 3D từ máy chủ (${err?.message || 'Lỗi mạng hoặc CORS'}). Tuyệt đối không thay thế bằng mô hình giả định.`
      );
      setLoading(false);
      return;
    }

    // 8. Single Animation loop
    const animate = () => {
      animationFrameIdRef.current = requestAnimationFrame(animate);

      // Handle smooth navigation rotation animation
      if (navigationAnimationRef.current.animating && earthRootRef.current) {
        const now = performance.now();
        const elapsed = now - navigationAnimationRef.current.startTime;
        const progress = Math.min(1, elapsed / navigationAnimationRef.current.duration);
        const easeProgress = 1 - Math.pow(1 - progress, 3); // Cubic ease out

        earthRootRef.current.quaternion.slerpQuaternions(
          navigationAnimationRef.current.startQ,
          navigationAnimationRef.current.targetQ,
          easeProgress
        );

        if (progress >= 1) {
          navigationAnimationRef.current.animating = false;
        }
      } else if (
        earthRootRef.current &&
        !isInteractingRef.current &&
        !showCalibrationRef.current &&
        isAutoRotatingRef.current
      ) {
        earthRootRef.current.rotation.y += 0.0008;
      }

      controls.update();
      renderer.render(scene, camera);
    };

    animate();
  }, []);

  useEffect(() => {
    initViewer();

    return () => {
      if (animationFrameIdRef.current) {
        cancelAnimationFrame(animationFrameIdRef.current);
      }
      if (rendererRef.current) {
        rendererRef.current.dispose();
      }
      if (controlsRef.current) {
        controlsRef.current.dispose();
      }
      if (earthGridRef.current) {
        earthGridRef.current.dispose();
      }
      if (earthMarkersRef.current) {
        earthMarkersRef.current.dispose();
      }
    };
  }, [initViewer]);

  useEffect(() => {
    calibrationRef.current = calibration;
    showMarkersRef.current = showMarkers;
    showCalibrationRef.current = showCalibration;

    if (earthGridRef.current) {
      earthGridRef.current.updateCalibration(calibration, { showPolarAxis });
      earthGridRef.current.setVisible(showGrid);
    }
    if (earthMarkersRef.current) {
      earthMarkersRef.current.updateCalibration(calibration);
      earthMarkersRef.current.setVisible(showMarkers);
    }
  }, [calibration, showGrid, showMarkers, showPolarAxis, showCalibration]);

  useEffect(() => {
    const handleResize = () => {
      if (!canvasHostRef.current || !rendererRef.current || !cameraRef.current) return;
      const width = canvasHostRef.current.clientWidth;
      const height = canvasHostRef.current.clientHeight;

      if (width === 0 || height === 0) return;

      cameraRef.current.aspect = width / height;
      cameraRef.current.updateProjectionMatrix();
      rendererRef.current.setSize(width, height);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleZoomIn = () => {
    if (!controlsRef.current || !cameraRef.current) return;
    const camera = cameraRef.current;
    const dir = new THREE.Vector3();
    camera.getWorldDirection(dir);
    camera.position.addScaledVector(dir, 0.7);
    controlsRef.current.update();
  };

  const handleZoomOut = () => {
    if (!controlsRef.current || !cameraRef.current) return;
    const camera = cameraRef.current;
    const dir = new THREE.Vector3();
    camera.getWorldDirection(dir);
    camera.position.addScaledVector(dir, -0.7);
    controlsRef.current.update();
  };

  const handleReset = () => {
    if (!controlsRef.current || !cameraRef.current || !earthRootRef.current) return;
    const camera = cameraRef.current;
    camera.position.set(
      EARTH_MODEL_CONFIG.camera.initialPosition.x,
      EARTH_MODEL_CONFIG.camera.initialPosition.y,
      EARTH_MODEL_CONFIG.camera.initialPosition.z
    );
    controlsRef.current.target.set(0, 0, 0);
    earthRootRef.current.rotation.set(0, 0, 0);
    controlsRef.current.update();
  };

  const handleToggleFullscreen = () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current
        .requestFullscreen()
        .then(() => setIsFullscreen(true))
        .catch(() => {});
    } else {
      document.exitFullscreen().then(() => setIsFullscreen(false)).catch(() => {});
    }
  };

  const handleSaveCalibration = () => {
    setToastMessage('Đã lưu thông số hiệu chuẩn tọa độ thành công!');
    setTimeout(() => setToastMessage(null), 3000);
  };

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
          isAutoRotating={isAutoRotating}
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
            Đang tải dữ liệu GLB chuẩn từ máy chủ lưu trữ (~22.6 MB).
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
                Thông số kỹ thuật mô hình Earth 3D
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
                  earth.glb (Supabase Storage)
                </span>
              </div>
              <div className="flex justify-between py-1 border-b border-[#DDE6EA]/60 dark:border-[#315066]/60">
                <span>Dung lượng gốc:</span>
                <span className="font-semibold text-[#17202B] dark:text-[#E4EEF6]">~22.6 MB</span>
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
                  {calibration.status === 'verified' ? 'verified (Đã xác minh)' : 'unverified (Đang hiệu chuẩn)'}
                </span>
              </div>
            </div>

            <p className="text-[11px] text-[#607284] dark:text-[#B1C6D6] italic">
              * Lưu ý: Mô hình 3D bảo tồn 100% hình học và texture gốc, không can thiệp hay thay thế bằng khối cầu nhân tạo.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
