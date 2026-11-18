import React from 'react';
import { Link } from 'react-router-dom';
import { Globe, Compass, ExternalLink, Sparkles, ShieldCheck } from 'lucide-react';

interface LessonSimulationCardProps {
  lessonId: string;
  simulationId: string;
  className?: string;
}

export const LessonSimulationCard: React.FC<LessonSimulationCardProps> = ({
  lessonId,
  simulationId,
  className = ''
}) => {
  return (
    <section
      id="section-simulation"
      aria-labelledby="heading-simulation"
      className={`p-6 sm:p-8 rounded-[24px] bg-gradient-to-br from-[#EBF5FB] via-[#E1F1FB] to-[#D5ECFA] dark:from-[#15344F] dark:via-[#132E47] dark:to-[#0F2438] border border-[#9DC9EC] dark:border-[#285780] shadow-[0_4px_24px_rgba(54,126,199,0.12)] space-y-5 ${className}`}
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-[#9DC9EC]/60 dark:border-[#285780]/60">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#B8FF70] text-[#0C1F31]">
            <Sparkles size={12} />
            Mô hình 3D hỗ trợ học tập
          </span>
          <span className="text-xs text-[#2968aa] dark:text-[#99ccf6] font-semibold">
            Xoay, quan sát và đọc tọa độ
          </span>
        </div>

        <div className="text-xs font-semibold text-[#367EC7] dark:text-[#79B9F2] flex items-center gap-1">
          <ShieldCheck size={14} />
          <span>Địa cầu giản lược · chờ hiệu chuẩn</span>
        </div>
      </div>

      <div className="space-y-2">
        <h3
          id="heading-simulation"
          className="text-xl sm:text-2xl font-black text-[#173859] dark:text-[#E9F4FC] tracking-tight"
        >
          Trực quan hóa Quả Địa Cầu & Hệ Kinh Vĩ Tuyến 3D
        </h3>
        <p className="text-sm text-[#3B5374] dark:text-[#C5DCED] leading-relaxed">
          Bài học này được kết nối trực tiếp với không gian tương tác Earth Viewer:
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="p-3.5 rounded-xl bg-white/70 dark:bg-[#152E45]/80 border border-white/60 dark:border-[#315066] text-xs space-y-1">
          <div className="font-bold text-[#173859] dark:text-[#E9F4FC] flex items-center gap-1.5">
            <Globe size={14} className="text-[#367EC7] dark:text-[#79B9F2]" />
            <span>Lưới kinh vĩ tuyến</span>
          </div>
          <p className="text-[#607284] dark:text-[#B1C6D6]">
            Quan sát Xích đạo (0°), kinh tuyến gốc (0°), hai chí tuyến và hai vòng cực.
          </p>
        </div>

        <div className="p-3.5 rounded-xl bg-white/70 dark:bg-[#152E45]/80 border border-white/60 dark:border-[#315066] text-xs space-y-1">
          <div className="font-bold text-[#173859] dark:text-[#E9F4FC] flex items-center gap-1.5">
            <Compass size={14} className="text-[#367EC7] dark:text-[#79B9F2]" />
            <span>Đọc tọa độ trên địa cầu</span>
          </div>
          <p className="text-[#607284] dark:text-[#B1C6D6]">
            Nhấp bề mặt bất kỳ để đo vĩ độ và kinh độ trực tiếp theo thuật toán 3D.
          </p>
        </div>

        <div className="p-3.5 rounded-xl bg-white/70 dark:bg-[#152E45]/80 border border-white/60 dark:border-[#315066] text-xs space-y-1">
          <div className="font-bold text-[#173859] dark:text-[#E9F4FC] flex items-center gap-1.5">
            <Sparkles size={14} className="text-amber-500" />
            <span>Điều khiển mượt mà</span>
          </div>
          <p className="text-[#607284] dark:text-[#B1C6D6]">
            Hỗ trợ dừng/tự quay, thu phóng mượt và chuyển đổi Dark/Light mode linh hoạt.
          </p>
        </div>
      </div>

      <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-3">
        <Link
          to={`/trai-dat-3d?from=${lessonId}`}
          className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#367EC7] hover:bg-[#2968aa] text-white font-bold text-sm shadow-md hover:shadow-lg transition-all min-h-[46px]"
        >
          <Globe size={18} />
          <span>Mở Earth Viewer 3D tương tác</span>
          <ExternalLink size={14} className="opacity-80" />
        </Link>
        <span className="text-xs text-[#607284] dark:text-[#B1C6D6]">
          Trong không gian 3D, chọn “Quay lại bài” để tiếp tục học. Mô hình đang chờ hiệu chuẩn tọa độ.
        </span>
      </div>
    </section>
  );
};
