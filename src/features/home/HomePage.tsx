import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, BookOpen, Compass, Globe, Layers, MousePointer2, ScanLine, ClipboardCheck } from 'lucide-react';
import { ClassQuickLinks } from '../../components/ui/ClassQuickLinks';
import { Reveal } from '../../components/ui/Reveal';
import { ExplorePreview } from './ExplorePreview';
import { ContinueLearning } from './ContinueLearning';
import { LEVEL_METADATA } from '../../content/curriculumData';
import { getAllContentStats } from '../../content/contentIndex';
const contentStats = getAllContentStats();

export const HomePage: React.FC = () => (
  <div className="w-full ge-home">
    <section className="ge-home-hero relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="ge-home-hero-layout">
          <div className="ge-hero-copy">
            <div className="ge-eyebrow ge-hero-reveal" style={{ '--ge-enter-delay': '0ms' } as React.CSSProperties}>
              <span className="ge-eyebrow-line" />MỘT THẾ GIỚI, NHIỀU ĐIỀU ĐỂ HIỂU
            </div>
            <h1 className="ge-home-hero-title ge-hero-reveal" style={{ '--ge-enter-delay': '70ms' } as React.CSSProperties}>
              Hiểu Trái Đất.<br /><span>Khám phá thế giới.</span>
            </h1>
            <p className="ge-hero-description ge-hero-reveal" style={{ '--ge-enter-delay': '130ms' } as React.CSSProperties}>
              Chọn lớp, đọc bài và thực hành với bản đồ, biểu đồ, mô hình. Mỗi bài học là một cách hiểu thêm về thế giới.
            </p>
            <div className="ge-hero-actions ge-hero-reveal" style={{ '--ge-enter-delay': '190ms' } as React.CSSProperties}>
              <Link to="/#chon-lop" className="ge-button ge-button-primary ge-button-large"><span>Chọn lớp học</span><ArrowUpRight size={18} /></Link>
              <Link to="/on-tap" className="ge-button ge-button-quiet ge-button-large"><ClipboardCheck size={18} /><span>Ôn tập</span></Link>
            </div>
            <div className="ge-hero-meta ge-hero-reveal" style={{ '--ge-enter-delay': '250ms' } as React.CSSProperties}>
              <span><strong>{contentStats.lessons}</strong> mục theo lớp</span><span className="ge-meta-divider" /><span>Địa lí lớp 6–12<br /><small>Chương trình GDPT 2018</small></span>
            </div>
          </div>
          <section id="chon-lop" className="ge-home-study-entry ge-frosted-card" aria-labelledby="home-grade-title">
            <div className="ge-eyebrow"><BookOpen size={15} aria-hidden="true"/>BẮT ĐẦU TỪ LỚP CỦA BẠN</div>
            <h2 id="home-grade-title">Bạn đang học lớp mấy?</h2>
            <p className="ge-home-study-note">Theo SGK Kết nối tri thức với cuộc sống.</p>
            <ClassQuickLinks/>
            <ContinueLearning/>
          </section>
        </div>
      </div>
    </section>

    <section className="ge-home-levels ge-home-level-overview border-y" aria-labelledby="home-level-title">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 id="home-level-title">Muốn xem toàn bộ chương trình?</h2>
        <div className="ge-level-overview-grid">
          {(['thcs', 'thpt'] as const).map(level => {
            const meta = LEVEL_METADATA[level];
            return <Link to={`/cap-hoc/${level}`} key={level} className="ge-level-overview-link ge-frosted-card">
              <span className="ge-level-overview-icon"><BookOpen size={22} aria-hidden="true"/></span>
              <span><strong>{meta.title}</strong><span>{meta.gradeRange} · Xem chương trình và danh mục bài học</span></span>
              <ArrowUpRight size={20} aria-hidden="true"/>
            </Link>;
          })}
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
        <div className="ge-home-method-layout">
          <div>
            <Reveal><div className="ge-eyebrow mb-3"><span className="ge-section-number">03</span>MỘT CÁCH HỌC GẦN GŨI HƠN</div><h2 className="ge-section-heading mb-6">Từ quan sát đến thấu hiểu.</h2></Reveal>
            <div className="ge-home-steps">
          {[
            { number: '01', icon: Compass, title: 'Chọn điểm bắt đầu', text: 'Tìm khối lớp và chủ đề bạn muốn khám phá trong danh mục học tập.' },
            { number: '02', icon: Globe, title: 'Quan sát & tương tác', text: 'Kết hợp bài học với bản đồ và mô hình để hình dung không gian địa lí.' },
            { number: '03', icon: BookOpen, title: 'Học theo nhịp riêng', text: 'Xem nội dung chi tiết hoặc ghi nhớ nhanh trong các bài đã có hai chế độ.' },
          ].map((item, index) => (
            <Reveal key={item.number} delay={index * 80}><div className="ge-method-card ge-home-step"><span className="ge-home-step-number">{item.number}</span><div><h3><item.icon size={19} strokeWidth={1.5} aria-hidden="true"/>{item.title}</h3><p>{item.text}</p></div></div></Reveal>
          ))}
            </div>
          </div>
          <Reveal className="ge-home-explorer"><ExplorePreview/></Reveal>
        </div>
      </div>
    </section>
  </div>
);
