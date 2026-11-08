import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, BookOpen, Compass, Globe, Layers, MousePointer2, ScanLine, ClipboardCheck } from 'lucide-react';
import { LevelCard } from '../../components/ui/LevelCard';
import { Reveal } from '../../components/ui/Reveal';
import { ExplorePreview } from './ExplorePreview';
import { getAllContentStats } from '../../content/contentIndex';
const contentStats = getAllContentStats();

export const HomePage: React.FC = () => (
  <div className="w-full ge-home">
    <section className="ge-home-hero relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 ge-hero-copy">
            <div className="ge-eyebrow ge-hero-reveal" style={{ '--ge-enter-delay': '0ms' } as React.CSSProperties}>
              <span className="ge-eyebrow-line" />MỘT THẾ GIỚI, NHIỀU ĐIỀU ĐỂ HIỂU
            </div>
            <h1 className="ge-home-hero-title ge-hero-reveal" style={{ '--ge-enter-delay': '70ms' } as React.CSSProperties}>
              Hiểu Trái Đất.<br /><span>Khám phá<br className="hidden xl:block" /> thế giới.</span>
            </h1>
            <p className="ge-hero-description ge-hero-reveal" style={{ '--ge-enter-delay': '130ms' } as React.CSSProperties}>
              Địa lí bắt đầu từ sự tò mò. Đọc bản đồ, quan sát mô hình và kết nối kiến thức theo cách của bạn.
            </p>
            <div className="ge-hero-actions ge-hero-reveal" style={{ '--ge-enter-delay': '190ms' } as React.CSSProperties}>
              <Link to="/#chon-lop" className="ge-button ge-button-primary ge-button-large"><span>Bắt đầu khám phá</span><ArrowUpRight size={20} /></Link>
              <Link to="/atlat" className="ge-button ge-button-quiet ge-button-large"><Compass size={19} /><span>Mở Atlat số</span></Link>
            </div>
            <div className="ge-hero-meta ge-hero-reveal" style={{ '--ge-enter-delay': '250ms' } as React.CSSProperties}>
              <span><strong>6–12</strong> Dành cho mọi khối lớp</span><span className="ge-meta-divider" /><span>SGK Kết nối tri thức<br /><small>Chương trình GDPT 2018</small></span>
            </div>
          </div>
          <div className="lg:col-span-5 ge-hero-reveal" style={{ '--ge-enter-delay': '160ms' } as React.CSSProperties}><ExplorePreview /></div>
        </div>
        <Link className="ge-scroll-cue" to="/#chon-lop"><span className="ge-scroll-line" />Tìm hành trình của bạn<ArrowRight size={14} /></Link>
      </div>
    </section>

    <section id="chon-lop" className="ge-home-levels py-12 sm:py-20 border-y">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8 sm:mb-10">
          <div><div className="ge-eyebrow mb-3"><span className="ge-section-number">01</span>LỘ TRÌNH HỌC TẬP</div><h2 className="ge-section-heading">Bạn đang học lớp mấy?</h2></div>
          <p className="ge-section-description max-w-sm">Bắt đầu từ khối lớp của bạn, rồi khám phá từng chủ đề. Mỗi hành trình đều có một điểm khởi đầu.</p>
        </Reveal>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-7">
          <Reveal><LevelCard level="thcs" className="h-full" /></Reveal>
          <Reveal delay={90}><LevelCard level="thpt" className="h-full" /></Reveal>
        </div>
        <Reveal className="ge-curriculum-note mt-6" delay={120}><BookOpen size={15} aria-hidden="true" /><span>Các bài học có nhãn trạng thái biên soạn. Danh mục lớp 11–12 đang được tinh chỉnh.</span></Reveal>
      </div>
    </section>

    <section className="ge-home-review max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <Reveal><div className="ge-review-promo"><div><div className="ge-eyebrow"><ClipboardCheck size={15} />ÔN TẬP GIỮA KỲ & CUỐI KỲ</div><h2>Học xong, thử sức ngay.</h2><p>{contentStats.mcq} câu 4 lựa chọn và {contentStats.cases} cụm dữ kiện đúng–sai cho lớp 6–12. Tự chọn phạm vi, làm đề và xem lời giải.</p></div><Link to="/on-tap" className="ge-button ge-button-primary">Vào khu ôn tập<ArrowRight size={18} /></Link></div></Reveal>
    </section>

    <section className="ge-home-features py-14 sm:py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8 sm:mb-10">
          <div><div className="ge-eyebrow mb-3"><span className="ge-section-number">02</span>HỌC BẰNG CÁCH KHÁM PHÁ</div><h2 className="ge-section-heading">Thấy rõ hơn. Hiểu sâu hơn.</h2></div>
          <p className="ge-section-description max-w-sm">Đưa những trang sách vào không gian trực quan. Chọn một công cụ và tự mình khám phá.</p>
        </Reveal>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-7">
          <Reveal>
            <Link to="/thu-vien-3d" className="ge-tool-card ge-tool-earth group">
              <div className="ge-tool-art ge-tool-art-earth" aria-hidden="true"><div className="ge-tool-orbit ge-tool-orbit-one" /><div className="ge-tool-orbit ge-tool-orbit-two" /><div className="ge-tool-globe"><Globe size={100} strokeWidth={.7} /></div><span className="ge-art-label"><MousePointer2 size={12} />Xoay · Zoom · Quan sát</span></div>
              <div className="ge-tool-content"><span className="ge-eyebrow">MÔ HÌNH TƯƠNG TÁC</span><div className="ge-tool-title-row"><h3>Trái Đất trong tầm tay.</h3><span className="ge-tool-arrow"><ArrowUpRight size={21} /></span></div><p>Mở mặt cắt cấu tạo, khám phá các quyển và tìm ranh giới mảng kiến tạo trong không gian ba chiều.</p><span className="ge-tool-link">Mở thư viện 3D <ArrowRight size={15} /></span></div>
            </Link>
          </Reveal>
          <Reveal delay={90}>
            <Link to="/atlat" className="ge-tool-card ge-tool-atlas group">
              <div className="ge-tool-art ge-tool-art-atlas" aria-hidden="true"><div className="ge-tool-layer ge-tool-layer-one" /><div className="ge-tool-layer ge-tool-layer-two" /><div className="ge-tool-layer ge-tool-layer-three"><Layers size={58} strokeWidth={1} /></div><span className="ge-art-label"><ScanLine size={12} />Địa hình · Sông · Núi · Quốc gia</span></div>
              <div className="ge-tool-content"><span className="ge-eyebrow">ATLAT ĐỊA LÍ SỐ</span><div className="ge-tool-title-row"><h3>Đọc thế giới qua bản đồ.</h3><span className="ge-tool-arrow"><ArrowUpRight size={21} /></span></div><p>Khám phá bản đồ tự nhiên G01, chuyển chế độ hiển thị và bật các lớp dữ liệu.</p><span className="ge-tool-link">Khám phá Atlat <ArrowRight size={15} /></span></div>
            </Link>
          </Reveal>
        </div>
      </div>
    </section>

    <section className="ge-home-method py-12 sm:py-16 border-t">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal><div className="ge-eyebrow mb-3"><span className="ge-section-number">03</span>MỘT CÁCH HỌC GẦN GŨI HƠN</div><h2 className="ge-section-heading mb-8 sm:mb-10">Từ quan sát đến thấu hiểu.</h2></Reveal>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-7">
          {[
            { number: '01', icon: Compass, title: 'Chọn điểm bắt đầu', text: 'Tìm khối lớp và chủ đề bạn muốn khám phá trong danh mục học tập.' },
            { number: '02', icon: Globe, title: 'Quan sát & tương tác', text: 'Kết hợp bài học với bản đồ và mô hình để hình dung không gian địa lí.' },
            { number: '03', icon: BookOpen, title: 'Học theo nhịp riêng', text: 'Xem nội dung chi tiết hoặc ghi nhớ nhanh trong các bài đã có hai chế độ.' },
          ].map((item, index) => (
            <Reveal key={item.number} delay={index * 80}><div className="ge-method-card"><div className="ge-method-card-top"><item.icon size={24} strokeWidth={1.5} /><span>{item.number}</span></div><h3>{item.title}</h3><p>{item.text}</p></div></Reveal>
          ))}
        </div>
      </div>
    </section>
  </div>
);
