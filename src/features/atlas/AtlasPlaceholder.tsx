import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, Sparkles, Map, ShieldAlert, ArrowRight } from 'lucide-react';
import { Breadcrumb } from '../../components/ui/Breadcrumb';

export const AtlasPlaceholder: React.FC = () => {
  return (
    <div className="w-full py-8 sm:py-12 lg:py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb */}
        <div className="mb-6">
          <Breadcrumb
            items={[
              { label: 'Tính năng chuyên sâu' },
              { label: 'Atlat Địa lí số' }
            ]}
          />
        </div>

        {/* Hero banner */}
        <div className="p-8 sm:p-12 rounded-[28px] bg-white dark:bg-[#152E45] border border-[#DDE6EA] dark:border-[#315066] shadow-[0_8px_30px_rgba(59,83,116,0.06)] space-y-6">
          
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="w-14 h-14 rounded-2xl bg-[#E0F0F6] dark:bg-[#1c3d5a] text-[#367EC7] dark:text-[#79B9F2] flex items-center justify-center shadow-sm">
              <Compass size={30} />
            </div>

            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 border border-amber-300 dark:border-amber-700/60">
              <ShieldAlert size={14} />
              <span>Tính năng đang xây dựng · Giai đoạn 3</span>
            </div>
          </div>

          <div className="space-y-3">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#3B5374] dark:text-[#E9F4FC] tracking-tight">
              Atlat Địa lí Số Hóa Tương Tác
            </h1>
            <p className="text-base sm:text-lg text-[#607284] dark:text-[#B1C6D6] leading-relaxed max-w-3xl">
              Hệ thống bản đồ số đa tầng tương tác theo chương trình Địa lí Việt Nam. Cho phép học sinh phóng to/thu nhỏ, đối chiếu dữ liệu địa lí tự nhiên, khoáng sản, dân cư và kinh tế các vùng.
            </p>
          </div>

          {/* Planned modules */}
          <div className="pt-6 border-t border-[#DDE6EA] dark:border-[#315066]">
            <h2 className="text-lg font-bold text-[#3B5374] dark:text-[#E9F4FC] mb-4 flex items-center gap-2">
              <Sparkles size={18} className="text-[#367EC7] dark:text-[#79B9F2]" />
              Các lớp bản đồ chuyên đề trong lộ trình
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-[#F9FBFA] dark:bg-[#0C1F31] border border-[#DDE6EA] dark:border-[#315066] space-y-1.5">
                <div className="font-semibold text-sm text-[#3B5374] dark:text-[#E9F4FC] flex items-center gap-1.5">
                  <Map size={14} className="text-[#367EC7] dark:text-[#79B9F2]" />
                  <span>01. Bản đồ Địa hình & Thổ nhưỡng</span>
                </div>
                <p className="text-xs text-[#607284] dark:text-[#B1C6D6]">
                  Lớp phân tầng màu cao độ, hệ thống dãy núi chính, sơn nguyên, cao nguyên và đồng bằng châu thổ sông Hồng, sông Cửu Long.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#F9FBFA] dark:bg-[#0C1F31] border border-[#DDE6EA] dark:border-[#315066] space-y-1.5">
                <div className="font-semibold text-sm text-[#3B5374] dark:text-[#E9F4FC] flex items-center gap-1.5">
                  <Map size={14} className="text-[#367EC7] dark:text-[#79B9F2]" />
                  <span>02. Bản đồ Khí hậu & Thủy văn</span>
                </div>
                <p className="text-xs text-[#607284] dark:text-[#B1C6D6]">
                  Hướng gió mùa, lượng mưa trung bình năm, biểu đồ khí hậu trạm tiêu biểu và hệ thống 9 lưu vực sông lớn nhất nước ta.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#F9FBFA] dark:bg-[#0C1F31] border border-[#DDE6EA] dark:border-[#315066] space-y-1.5">
                <div className="font-semibold text-sm text-[#3B5374] dark:text-[#E9F4FC] flex items-center gap-1.5">
                  <Map size={14} className="text-[#367EC7] dark:text-[#79B9F2]" />
                  <span>03. Bản đồ Dân cư & Mạng lưới Đô thị</span>
                </div>
                <p className="text-xs text-[#607284] dark:text-[#B1C6D6]">
                  Mật độ dân số các tỉnh thành, cơ cấu 54 dân tộc anh em và quy mô các đô thị đặc biệt, loại 1, loại 2 trên toàn quốc.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#F9FBFA] dark:bg-[#0C1F31] border border-[#DDE6EA] dark:border-[#315066] space-y-1.5">
                <div className="font-semibold text-sm text-[#3B5374] dark:text-[#E9F4FC] flex items-center gap-1.5">
                  <Map size={14} className="text-[#367EC7] dark:text-[#79B9F2]" />
                  <span>04. Bản đồ 6 Vùng Kinh tế Trọng điểm</span>
                </div>
                <p className="text-xs text-[#607284] dark:text-[#B1C6D6]">
                  Chuyên môn hóa sản xuất nông nghiệp, vùng công nghiệp, cảng biển và hành lang kinh tế Bắc - Nam, Đông - Tây.
                </p>
              </div>
            </div>
          </div>

          {/* Action buttons */}
          <div className="pt-6 flex flex-wrap items-center gap-4">
            <Link
              to="/lop/8"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold bg-[#367EC7] text-white dark:bg-[#79B9F2] dark:text-[#0C1F31] hover:opacity-95 shadow-sm min-h-[44px]"
            >
              <span>Xem Địa lí Lớp 8 (Địa lí Tự nhiên VN)</span>
              <ArrowRight size={16} />
            </Link>

            <Link
              to="/lop/12"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold bg-[#E0F0F6] text-[#367EC7] dark:bg-[#1c3d5a] dark:text-[#79B9F2] hover:bg-[#d0e7f1] min-h-[44px]"
            >
              <span>Xem Địa lí Lớp 12 (Địa lí VN chuyên sâu)</span>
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
