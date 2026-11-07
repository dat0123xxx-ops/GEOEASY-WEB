import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, Home, ArrowLeft } from 'lucide-react';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="w-full py-16 sm:py-24 lg:py-32 flex items-center justify-center">
      <div className="max-w-md mx-auto px-4 text-center space-y-6">
        
        <div className="w-20 h-20 mx-auto rounded-3xl bg-[#E0F0F6] dark:bg-[#1c3d5a] text-[#367EC7] dark:text-[#79B9F2] flex items-center justify-center shadow-sm">
          <Compass size={40} className="animate-spin-slow" />
        </div>

        <div className="space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-[#367EC7] dark:text-[#79B9F2]">
            Mã lỗi 404
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#3B5374] dark:text-[#E9F4FC] tracking-tight">
            Không tìm thấy trang
          </h1>
          <p className="text-sm sm:text-base text-[#607284] dark:text-[#B1C6D6] leading-relaxed">
            Địa chỉ bạn đang tìm kiếm không tồn tại hoặc đã được chuyển sang danh mục khác trên GEOEASY.
          </p>
        </div>

        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            to="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-semibold bg-[#367EC7] text-white dark:bg-[#79B9F2] dark:text-[#0C1F31] shadow-sm hover:opacity-95 transition-all min-h-[44px]"
          >
            <Home size={16} />
            <span>Về Trang chủ</span>
          </Link>

          <Link
            to="/cap-hoc/thcs"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-semibold bg-white dark:bg-[#152E45] text-[#3B5374] dark:text-[#E9F4FC] border border-[#DDE6EA] dark:border-[#315066] hover:bg-slate-50 dark:hover:bg-[#1c3d5a] transition-all min-h-[44px]"
          >
            <ArrowLeft size={16} />
            <span>Xem danh sách khối lớp</span>
          </Link>
        </div>

      </div>
    </div>
  );
};
