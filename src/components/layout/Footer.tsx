import React from 'react';
import { Link } from 'react-router-dom';
import { Logo } from '../ui/Logo';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-[#DDE6EA] dark:border-[#315066] bg-white dark:bg-[#0C1F31] transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-8">
          
          {/* Brand & Mission column */}
          <div className="lg:col-span-3 space-y-4">
            <Logo size="md" />
            <p className="text-sm text-[#607284] dark:text-[#B1C6D6] leading-relaxed max-w-sm">
              Khám phá thế giới theo cách của bạn. Nền tảng học Địa lí trực quan, tương tác và dễ hiểu dành riêng cho học sinh Việt Nam.
            </p>
            <div className="text-xs text-[#607284] dark:text-[#B1C6D6] space-y-1">
              <div>Chương trình Giáo dục phổ thông 2018</div>
              <div className="font-medium text-[#3B5374] dark:text-[#E9F4FC]">
                Bộ sách giáo khoa: Kết nối tri thức với cuộc sống
              </div>
            </div>
          </div>

          {/* Secondary links: THCS grades */}
          <div className="lg:col-span-2">
            <h4 className="text-sm font-bold text-[#3B5374] dark:text-[#E9F4FC] tracking-tight mb-3">
              Khối THCS
            </h4>
            <ul className="space-y-2 text-sm text-[#607284] dark:text-[#B1C6D6]">
              <li>
                <Link to="/cap-hoc/thcs" className="hover:text-[#367EC7] dark:hover:text-[#79B9F2] transition-colors">
                  Tổng quan THCS
                </Link>
              </li>
              <li>
                <Link to="/lop/6" className="hover:text-[#367EC7] dark:hover:text-[#79B9F2] transition-colors">
                  Địa lí Lớp 6
                </Link>
              </li>
              <li>
                <Link to="/lop/7" className="hover:text-[#367EC7] dark:hover:text-[#79B9F2] transition-colors">
                  Địa lí Lớp 7
                </Link>
              </li>
              <li>
                <Link to="/lop/8" className="hover:text-[#367EC7] dark:hover:text-[#79B9F2] transition-colors">
                  Địa lí Lớp 8
                </Link>
              </li>
              <li>
                <Link to="/lop/9" className="hover:text-[#367EC7] dark:hover:text-[#79B9F2] transition-colors">
                  Địa lí Lớp 9
                </Link>
              </li>
            </ul>
          </div>

          {/* Secondary links: THPT grades */}
          <div className="lg:col-span-2">
            <h4 className="text-sm font-bold text-[#3B5374] dark:text-[#E9F4FC] tracking-tight mb-3">
              Khối THPT
            </h4>
            <ul className="space-y-2 text-sm text-[#607284] dark:text-[#B1C6D6]">
              <li>
                <Link to="/cap-hoc/thpt" className="hover:text-[#367EC7] dark:hover:text-[#79B9F2] transition-colors">
                  Tổng quan THPT
                </Link>
              </li>
              <li>
                <Link to="/lop/10" className="hover:text-[#367EC7] dark:hover:text-[#79B9F2] transition-colors">
                  Địa lí Lớp 10
                </Link>
              </li>
              <li>
                <Link to="/lop/11" className="hover:text-[#367EC7] dark:hover:text-[#79B9F2] transition-colors">
                  Địa lí Lớp 11
                </Link>
              </li>
              <li>
                <Link to="/lop/12" className="hover:text-[#367EC7] dark:hover:text-[#79B9F2] transition-colors">
                  Địa lí Lớp 12
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2"><h4 className="text-sm font-bold text-[#3B5374] dark:text-[#E9F4FC] mb-3">Ôn tập & tự kiểm tra</h4><Link className="text-sm text-[#367EC7] dark:text-[#79B9F2]" to="/on-tap">Giữa kỳ · Cuối kỳ</Link><p className="text-xs text-[#607284] dark:text-[#B1C6D6] mt-2">4 lựa chọn và đúng–sai có dữ kiện, kèm giải thích.</p></div>
          {/* Future Modules */}
          <div className="lg:col-span-3">
            <h4 className="text-sm font-bold text-[#3B5374] dark:text-[#E9F4FC] tracking-tight mb-3">
              Tính năng chuyên sâu
            </h4>
            <ul className="space-y-2 text-sm text-[#607284] dark:text-[#B1C6D6]">
              <li>
                <Link to="/trai-dat-3d" className="hover:text-[#367EC7] dark:hover:text-[#79B9F2] transition-colors flex items-center justify-between">
                  <span>Khám phá Trái Đất 3D</span>
                  <span className="text-[11px] px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300">Giai đoạn 3</span>
                </Link>
              </li>
              <li>
                <Link to="/thu-vien-3d" className="hover:text-[#367EC7] dark:hover:text-[#79B9F2] transition-colors flex items-center justify-between">
                  <span>Thư viện 3D tổng hợp</span>
                  <span className="text-[11px] px-2 py-0.5 rounded-full bg-[#E0F0F6] text-[#367EC7] dark:bg-[#1c3d5a] dark:text-[#79B9F2]">3 mô-đun mới</span>
                </Link>
              </li>
              <li>
                <Link to="/atlat" className="hover:text-[#367EC7] dark:hover:text-[#79B9F2] transition-colors flex items-center justify-between">
                  <span>Atlat Địa lí tương tác</span>
                  <span className="text-[11px] px-2 py-0.5 rounded-full bg-[#E0F0F6] text-[#367EC7] dark:bg-[#1c3d5a] dark:text-[#79B9F2]">G01</span>
                </Link>
              </li>
              <li className="pt-2 text-xs text-[#607284] dark:text-[#B1C6D6]">
                Không yêu cầu đăng nhập tài khoản học sinh.
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright line */}
        <div className="mt-12 pt-8 border-t border-[#DDE6EA]/70 dark:border-[#315066]/70 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#607284] dark:text-[#B1C6D6]">
          <p>© {currentYear} GEOEASY. Tất cả các quyền được bảo lưu.</p>
          <p className="text-center sm:text-right">
            Dự án giáo dục Địa lí THCS & THPT Việt Nam
          </p>
        </div>
      </div>
    </footer>
  );
};
