import React from 'react';
import { Link } from 'react-router-dom';
import { Layers, Sparkles, ArrowRight, Compass, ShieldAlert, Cpu } from 'lucide-react';
import { Breadcrumb } from '../../components/ui/Breadcrumb';

export const ThreeDLibraryPlaceholder: React.FC = () => {
  return (
    <div className="w-full py-8 sm:py-12 lg:py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb */}
        <div className="mb-6">
          <Breadcrumb
            items={[
              { label: 'Tính năng chuyên sâu' },
              { label: 'Thư viện 3D' }
            ]}
          />
        </div>

        {/* Feature Hero Banner */}
        <div className="p-8 sm:p-12 rounded-[28px] bg-white dark:bg-[#152E45] border border-[#DDE6EA] dark:border-[#315066] shadow-[0_8px_30px_rgba(59,83,116,0.06)] space-y-6">
          
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="w-14 h-14 rounded-2xl bg-[#EAF6F1] dark:bg-[#16364a] text-[#367EC7] dark:text-[#79B9F2] flex items-center justify-center shadow-sm">
              <Layers size={30} />
            </div>

            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 border border-amber-300 dark:border-amber-700/60">
              <ShieldAlert size={14} />
              <span>Tính năng đang xây dựng · Giai đoạn 2</span>
            </div>
          </div>

          <div className="space-y-3">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#3B5374] dark:text-[#E9F4FC] tracking-tight">
              Thư viện Mô hình 3D Không gian
            </h1>
            <p className="text-base sm:text-lg text-[#607284] dark:text-[#B1C6D6] leading-relaxed max-w-3xl">
              Không gian quan sát và mô phỏng 3D tương tác dành cho các bài học Địa lí. Mô-đun địa cầu 3D chính thức của GEOEASY đã sẵn sàng để khám phá.
            </p>
          </div>

          {/* Active 3D Module Feature Card */}
          <div className="p-6 rounded-2xl bg-gradient-to-r from-[#E0F0F6] to-[#EAF6F1] dark:from-[#152E45] dark:to-[#1c3d5a] border border-[#367EC7]/30 dark:border-[#79B9F2]/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#367EC7] dark:text-[#79B9F2]">
                <Sparkles size={14} />
                <span>Mô-đun Trái Đất GLB đã kích hoạt</span>
              </div>
              <h2 className="text-lg font-bold text-[#3B5374] dark:text-[#E9F4FC]">
                Khám phá Trái Đất 3D chính thức
              </h2>
              <p className="text-xs text-[#607284] dark:text-[#B1C6D6]">
                Tương tác xoay 360°, phóng to chi tiết lục địa và đại dương với mô hình GLB chuẩn.
              </p>
            </div>

            <Link
              to="/trai-dat-3d"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold bg-[#367EC7] text-white dark:bg-[#79B9F2] dark:text-[#0C1F31] shadow-sm hover:opacity-95 transition-all whitespace-nowrap min-h-[44px]"
            >
              <span>Mở Trái Đất 3D</span>
              <ArrowRight size={16} />
            </Link>
          </div>

          {/* Planned modules */}
          <div className="pt-6 border-t border-[#DDE6EA] dark:border-[#315066]">
            <h2 className="text-lg font-bold text-[#3B5374] dark:text-[#E9F4FC] mb-4 flex items-center gap-2">
              <Sparkles size={18} className="text-[#367EC7] dark:text-[#79B9F2]" />
              Lộ trình các mô hình 3D dự kiến tích hợp
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-[#F9FBFA] dark:bg-[#0C1F31] border border-[#DDE6EA] dark:border-[#315066] space-y-1.5">
                <div className="font-semibold text-sm text-[#3B5374] dark:text-[#E9F4FC]">
                  01. Mô hình Trái Đất & Quỹ đạo Thiên văn
                </div>
                <p className="text-xs text-[#607284] dark:text-[#B1C6D6]">
                  Mô phỏng trục nghiêng 23°27', chuyển động tự quay, hiện tượng ngày đêm luân phiên và 4 mùa trong năm.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#F9FBFA] dark:bg-[#0C1F31] border border-[#DDE6EA] dark:border-[#315066] space-y-1.5">
                <div className="font-semibold text-sm text-[#3B5374] dark:text-[#E9F4FC]">
                  02. Các Mảng Kiến tạo & Lục địa
                </div>
                <p className="text-xs text-[#607284] dark:text-[#B1C6D6]">
                  Biểu diễn ranh giới các mảng xô húc, tách dãn, vành đai lửa Thái Bình Dương và nguồn gốc động đất núi lửa.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#F9FBFA] dark:bg-[#0C1F31] border border-[#DDE6EA] dark:border-[#315066] space-y-1.5">
                <div className="font-semibold text-sm text-[#3B5374] dark:text-[#E9F4FC]">
                  03. Cấu tạo Lớp vỏ Trái Đất & Địa chất
                </div>
                <p className="text-xs text-[#607284] dark:text-[#B1C6D6]">
                  Mặt cắt khối 3D thạch quyển, manti trên, nhân ngoài và nhân trong với thông số nhiệt độ, áp suất.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#F9FBFA] dark:bg-[#0C1F31] border border-[#DDE6EA] dark:border-[#315066] space-y-1.5">
                <div className="font-semibold text-sm text-[#3B5374] dark:text-[#E9F4FC]">
                  04. Các Dạng Địa hình Karst & Sông ngòi
                </div>
                <p className="text-xs text-[#607284] dark:text-[#B1C6D6]">
                  Mô phỏng quá trình phong hóa hóa học hòa tan đá vôi, hình thành thung lũng karst, hang động và thạch nhũ.
                </p>
              </div>
            </div>
          </div>

          {/* Action buttons */}
          <div className="pt-6 flex flex-wrap items-center gap-4">
            <Link
              to="/cap-hoc/thcs"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold bg-[#367EC7] text-white dark:bg-[#79B9F2] dark:text-[#0C1F31] hover:opacity-95 shadow-sm min-h-[44px]"
            >
              <Compass size={16} />
              <span>Xem chương trình THCS</span>
            </Link>

            <Link
              to="/cap-hoc/thpt"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold bg-[#E0F0F6] text-[#367EC7] dark:bg-[#1c3d5a] dark:text-[#79B9F2] hover:bg-[#d0e7f1] min-h-[44px]"
            >
              <span>Xem chương trình THPT</span>
            </Link>

            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#607284] dark:text-[#B1C6D6] hover:text-[#367EC7] dark:hover:text-[#79B9F2] px-3 py-2 min-h-[44px]"
            >
              <span>Về Trang chủ</span>
            </Link>
          </div>

        </div>

      </div>
    </div>
  );
};
