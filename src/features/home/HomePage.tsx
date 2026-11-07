import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Layers, Globe, Sparkles } from 'lucide-react';
import { LevelCard } from '../../components/ui/LevelCard';
import { CircleArrowButton } from '../../components/ui/CircleArrowButton';

export const HomePage: React.FC = () => {
  return (
    <div className="w-full ge-home">
      {/* Hero Section inspired by Canva editorial design */}
      <section className="ge-home-hero relative pt-10 pb-16 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            
            {/* Left Column: Editorial Headline & Actions */}
            <div className="ge-soft-in lg:col-span-7 space-y-6 sm:space-y-8">
              
              {/* Quiet curriculum attribution badge with refined frosted glass */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full ge-frosted-pill text-xs sm:text-sm font-medium text-[#367EC7] dark:text-[#79B9F2] shadow-xs w-fit">
                <span className="w-2 h-2 rounded-full bg-[#B8FF70] ring-4 ring-[#B8FF70]/30" />
                <span>Chương trình GDPT 2018</span>
                <span aria-hidden="true" className="text-[#607284]">·</span>
                <span className="text-[#607284] dark:text-[#B1C6D6]">SGK Kết nối tri thức</span>
              </div>

              {/* Main title from prompt: "Khám phá thế giới theo cách của bạn" */}
              <h1 className="ge-home-hero-title text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#3B5374] dark:text-[#E9F4FC] leading-[1.15]" style={{ textWrap: 'balance' }}>
                Hiểu Trái Đất. <br className="hidden sm:inline" />
                <span className="text-[#367EC7] dark:text-[#79B9F2]">Khám phá thế giới.</span>
              </h1>

              {/* Subtitle from prompt: "Học Địa lí trực quan, tương tác và dễ hiểu" */}
              <p className="text-lg sm:text-xl text-[#607284] dark:text-[#B1C6D6] leading-relaxed max-w-2xl font-normal">
                Đọc bản đồ, quan sát mô hình và kết nối kiến thức Địa lí theo cách dễ hiểu. Một không gian học tập dành cho học sinh lớp 6–12.
              </p>

              {/* Call to action cluster with Canva signature circle button for both THCS and THPT */}
              <div className="pt-2 flex flex-wrap items-center gap-4 sm:gap-6">
                <CircleArrowButton
                  to="/cap-hoc/thcs"
                  label="Khám phá Khối THCS"
                  variant="primary"
                  size="lg"
                  ariaLabel="Bắt đầu học: Chuyển đến Khối THCS"
                />

                <CircleArrowButton
                  to="/cap-hoc/thpt"
                  label="Khám phá Khối THPT"
                  variant="secondary"
                  size="lg"
                  ariaLabel="Bắt đầu học: Chuyển đến Khối THPT"
                />
              </div>

              {/* Quiet proof indicator */}
              <div className="pt-4 flex items-center gap-6 text-xs text-[#607284] dark:text-[#B1C6D6]">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-[#3B5374] dark:text-[#E9F4FC] text-sm tabular-nums">7</span>
                  <span>Khối lớp 6 – 12</span>
                </div>
                <span aria-hidden="true">·</span>
                <div>Miễn phí học tập</div>
                <span aria-hidden="true">·</span>
                <div>Không cần đăng nhập</div>
              </div>
            </div>

            {/* Right Column: High polish Hero Graphic with Geography Contours */}
            <div className="ge-soft-in ge-soft-in-delayed lg:col-span-5 relative">
              <div className="ge-home-graphic relative mx-auto w-full max-w-md lg:max-w-none aspect-[4/3] sm:aspect-square rounded-[28px] overflow-hidden p-6 sm:p-8 bg-gradient-to-br from-[#E0F0F6] via-[#EAF6F1] to-[#F9FBFA] dark:from-[#152E45] dark:via-[#1c3d5a] dark:to-[#0C1F31] border border-[#DDE6EA] dark:border-[#315066] shadow-[0_12px_40px_rgba(59,83,116,0.08)] flex flex-col justify-between">
                
                {/* SVG Topography & Globe visualization */}
                <svg
                  className="absolute inset-0 w-full h-full opacity-60 dark:opacity-40 pointer-events-none"
                  viewBox="0 0 400 400"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <circle cx="200" cy="200" r="160" stroke="#367EC7" strokeWidth="1.5" strokeDasharray="4 4" />
                  <circle cx="200" cy="200" r="120" stroke="#3B5374" strokeWidth="1" />
                  <circle cx="200" cy="200" r="80" stroke="#367EC7" strokeWidth="1.5" />
                  <ellipse cx="200" cy="200" rx="160" ry="60" stroke="#367EC7" strokeWidth="1.2" strokeOpacity="0.7" />
                  <ellipse cx="200" cy="200" rx="60" ry="160" stroke="#367EC7" strokeWidth="1.2" strokeOpacity="0.7" />
                  
                  {/* Organic contour waves */}
                  <path
                    d="M-40 280 C 80 220, 160 320, 260 270 C 340 230, 390 280, 440 260"
                    stroke="#B8FF70"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M-20 330 C 100 290, 200 360, 300 320 C 380 290, 420 340, 450 330"
                    stroke="#367EC7"
                    strokeWidth="1.75"
                    strokeOpacity="0.5"
                  />
                </svg>

                {/* Floating graphic card inside */}
                <div className="relative z-10 flex items-center justify-between">
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full ge-frosted-pill text-xs font-semibold text-[#3B5374] dark:text-[#E9F4FC] shadow-xs">
                    <Globe size={14} className="text-[#367EC7] dark:text-[#79B9F2]" />
                    <span>Không gian địa lí trực quan</span>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-[#B8FF70] flex items-center justify-center text-[#17202B] font-bold text-xs shadow-xs">
                    ★
                  </div>
                </div>

                {/* Bottom glass badge inside hero artwork */}
                <div className="relative z-10 ge-frosted-card rounded-2xl p-4 sm:p-5 space-y-2">
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#367EC7] dark:text-[#79B9F2]">
                    Hệ tri thức địa lí số
                  </div>
                  <div className="text-base font-bold text-[#3B5374] dark:text-[#E9F4FC]">
                    Bản đồ học · Tự nhiên · Kinh tế xã hội
                  </div>
                  <p className="text-xs text-[#607284] dark:text-[#B1C6D6] leading-relaxed">
                    Đồng hành cùng học sinh khám phá từ Trái Đất trong vũ trụ đến từng vùng kinh tế biển đảo Việt Nam.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Education Levels Selection Section */}
      <section className="ge-home-levels py-12 sm:py-16 bg-white/40 dark:bg-[#0C1F31]/40 border-y border-[#DDE6EA]/70 dark:border-[#315066]/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-12 gap-4">
            <div>
              <div className="text-xs font-bold uppercase tracking-widest text-[#367EC7] dark:text-[#79B9F2] mb-2">
                Lộ trình học tập
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#3B5374] dark:text-[#E9F4FC] tracking-tight">
                Chọn cấp học của bạn
              </h2>
            </div>
            <p className="text-[#607284] dark:text-[#B1C6D6] text-sm sm:text-base max-w-md">
              Chọn cấp học để bắt đầu tra cứu chương trình sách giáo khoa Kết nối tri thức và các chủ đề trọng tâm.
            </p>
          </div>

          {/* 2 Level Cards: THCS and THPT */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            <LevelCard level="thcs" />
            <LevelCard level="thpt" />
          </div>

        </div>
      </section>

      {/* Core Features: 3D Library & Atlat G01 */}
      <section className="ge-home-features py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full ge-frosted-pill text-[#367EC7] dark:text-[#79B9F2] text-xs font-semibold">
              <Sparkles size={13} />
              <span>Không gian tương tác chuyên sâu</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#3B5374] dark:text-[#E9F4FC] tracking-tight">
              Công cụ học tập số hiện đại
            </h2>
            <p className="text-[#607284] dark:text-[#B1C6D6] text-sm sm:text-base">
              Khám phá không gian địa lí trực quan với mô hình Trái Đất 3D và hệ thống bản đồ số chuyên đề chất lượng cao.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Feature 1: Earth 3D Exploration */}
            <div className="ge-home-feature-card p-8 rounded-[24px] ge-frosted-card flex flex-col justify-between relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#E0F0F6]/40 dark:bg-[#1c3d5a]/30 rounded-bl-full pointer-events-none" />
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#EAF6F1] dark:bg-[#16364a] text-[#367EC7] dark:text-[#79B9F2] flex items-center justify-center shadow-xs">
                    <Globe size={24} />
                  </div>
                  <span className="text-xs font-bold px-3 py-1 rounded-full ge-frosted-pill text-emerald-700 dark:text-emerald-300">
                    MÔ HÌNH TƯƠNG TÁC
                  </span>
                </div>

                <h3 className="text-2xl font-bold text-[#3B5374] dark:text-[#E9F4FC] mb-2 group-hover:text-[#367EC7] dark:group-hover:text-[#79B9F2] transition-colors">
                  Khám phá Trái Đất 3D
                </h3>
                <p className="text-sm text-[#607284] dark:text-[#B1C6D6] leading-relaxed mb-6">
                  Mô hình địa cầu GLB chính thức của GEOEASY. Tương tác xoay 360°, phóng to/thu nhỏ, quan sát chi tiết bề mặt lục địa và đại dương với tâm hình học chuẩn.
                </p>

                <ul className="space-y-2 text-xs text-[#607284] dark:text-[#B1C6D6] mb-6">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#367EC7]" />
                    <span>Mô hình GLB 3D chính thức từ kho lưu trữ GEOEASY</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#367EC7]" />
                    <span>Điều khiển xoay, zoom, reset góc nhìn & toàn màn hình</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#367EC7]" />
                    <span>Bảo tồn nguyên bản hình học và vật liệu</span>
                  </li>
                </ul>
              </div>

              <div className="pt-4 border-t border-[#DDE6EA]/60 dark:border-[#315066]/60 flex items-center justify-between">
                <span className="text-xs font-semibold text-[#607284] dark:text-[#B1C6D6]">
                  Mô hình GLB (~22.6 MB)
                </span>
                <Link
                  to="/trai-dat-3d"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#367EC7] dark:text-[#79B9F2] hover:underline"
                >
                  <span>Mở Trái Đất 3D ngay</span>
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>

            {/* Feature 2: Digital Interactive Atlas (Stage 5A G01 Complete) */}
            <div className="ge-home-feature-card p-8 rounded-[24px] ge-frosted-card flex flex-col justify-between group">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#E0F0F6] dark:bg-[#1c3d5a] text-[#367EC7] dark:text-[#79B9F2] flex items-center justify-center shadow-xs">
                    <Compass size={24} />
                  </div>
                  <span className="text-xs font-bold px-3 py-1 rounded-full ge-frosted-pill text-[#367EC7] dark:text-[#79B9F2]">
                    BẢN ĐỒ TỰ NHIÊN THẾ GIỚI
                  </span>
                </div>

                <h3 className="text-2xl font-bold text-[#3B5374] dark:text-[#E9F4FC] mb-2 group-hover:text-[#367EC7] dark:group-hover:text-[#79B9F2] transition-colors">
                  Atlat Địa lí Số Tương tác
                </h3>
                <p className="text-sm text-[#607284] dark:text-[#B1C6D6] leading-relaxed mb-6">
                  Bản đồ tự nhiên thế giới G01 độ nét cao. Tích hợp phân tầng độ cao địa hình, mạng lưới sông ngòi, khí hậu, tìm kiếm địa danh và liên kết bài học trực quan.
                </p>

                <ul className="space-y-2 text-xs text-[#607284] dark:text-[#B1C6D6] mb-6">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#367EC7]" />
                    <span>Bản đồ tự nhiên thế giới G01 với đầy đủ 7 lục địa</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#367EC7]" />
                    <span>Lớp dữ liệu phân tầng địa hình, thủy văn & khí hậu</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#367EC7]" />
                    <span>Tìm kiếm địa danh & liên kết bài học SGK Kết nối tri thức</span>
                  </li>
                </ul>
              </div>

              <div className="pt-4 border-t border-[#DDE6EA]/60 dark:border-[#315066]/60 flex items-center justify-between">
                <span className="text-xs font-semibold text-[#607284] dark:text-[#B1C6D6]">
                  Bản đồ học tập G01
                </span>
                <Link
                  to="/atlat"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#367EC7] dark:text-[#79B9F2] hover:underline"
                >
                  <span>Khám phá Bản đồ G01 ngay</span>
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Editorial Methodology Section (Canva Slide 4 & 5 inspired numbering) */}
      <section className="ge-home-method py-16 sm:py-20 bg-white/40 dark:bg-[#0C1F31]/50 border-t border-[#DDE6EA]/70 dark:border-[#315066]/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="max-w-2xl mb-12">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#3B5374] dark:text-[#E9F4FC] tracking-tight mb-3">
              Phương pháp tiếp cận tại GEOEASY
            </h2>
            <p className="text-sm sm:text-base text-[#607284] dark:text-[#B1C6D6]">
              Thiết kế lấy học sinh làm trung tâm, biến các khái niệm địa lí trừu tượng thành hình ảnh trực quan và dễ tiếp cận.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            
            <div className="p-6 sm:p-7 rounded-2xl ge-frosted-panel space-y-3">
              <div className="w-9 h-9 rounded-full bg-[#367EC7] text-white flex items-center justify-center font-bold text-sm shadow-xs">
                01
              </div>
              <h3 className="text-lg font-bold text-[#3B5374] dark:text-[#E9F4FC]">
                Tư duy không gian
              </h3>
              <p className="text-sm text-[#607284] dark:text-[#B1C6D6] leading-relaxed">
                Giúp học sinh hình dung tọa độ, tỷ lệ xích bản đồ và vị trí tương đối giữa các quốc gia và khu vực trên toàn cầu.
              </p>
            </div>

            <div className="p-6 sm:p-7 rounded-2xl ge-frosted-panel space-y-3">
              <div className="w-9 h-9 rounded-full bg-[#367EC7] text-white flex items-center justify-center font-bold text-sm shadow-xs">
                02
              </div>
              <h3 className="text-lg font-bold text-[#3B5374] dark:text-[#E9F4FC]">
                Chuẩn SGK Kết nối tri thức
              </h3>
              <p className="text-sm text-[#607284] dark:text-[#B1C6D6] leading-relaxed">
                Nội dung xây dựng bám sát khung chương trình giáo dục phổ thông 2018, bảo đảm sự mạch lạc và tính khoa học chính xác.
              </p>
            </div>

            <div className="p-6 sm:p-7 rounded-2xl ge-frosted-panel space-y-3">
              <div className="w-9 h-9 rounded-full bg-[#367EC7] text-white flex items-center justify-center font-bold text-sm shadow-xs">
                03
              </div>
              <h3 className="text-lg font-bold text-[#3B5374] dark:text-[#E9F4FC]">
                Trải nghiệm mượt mà
              </h3>
              <p className="text-sm text-[#607284] dark:text-[#B1C6D6] leading-relaxed">
                Không rào cản đăng nhập tài khoản, tối ưu trên điện thoại, máy tính bảng và máy tính để học tập bất cứ lúc nào.
              </p>
            </div>

          </div>

        </div>
      </section>
    </div>
  );
};
