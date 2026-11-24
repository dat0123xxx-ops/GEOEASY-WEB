import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, BookOpen, ChartColumn, ClipboardCheck, Globe, Map, MoveUpRight } from 'lucide-react';
import { Reveal } from '../../components/ui/Reveal';
import { GeographyArtwork, MonoGlobeArtwork } from '../../components/ui/GeographyArtwork';
import { GRADE_POSTER_THEMES } from '../../components/ui/gradePosterThemes';
import { ContinueLearning } from './ContinueLearning';
import { GRADES_DATA } from '../../content/curriculumData';
import { getAllContentStats } from '../../content/contentIndex';

const contentStats = getAllContentStats();
const tools = [
  { label: 'Bản đồ', to: '/atlat', icon: Map },
  { label: 'Biểu đồ', to: '/lop/6/geo6-b18', icon: ChartColumn },
  { label: 'Mô hình 3D', to: '/thu-vien-3d', icon: Globe },
  { label: 'Ôn tập', to: '/on-tap', icon: ClipboardCheck },
];

export const HomePage: React.FC = () => <div className="ge-home ge-mono-home">
  <div className="ge-mono-wrap">
    <section className="ge-mono-hero" aria-labelledby="mono-home-title">
      <div className="ge-mono-hero-art"><MonoGlobeArtwork/><span>GÓC NHÌN / TRÁI ĐẤT</span></div>
      <div className="ge-mono-hero-copy">
        <h1 id="mono-home-title" className="ge-mono-display" aria-label="GEOEASY"><span aria-hidden="true">{'GEOEASY'.split('').map((letter, index) => <span key={index} style={{ '--mono-letter': index } as React.CSSProperties}>{letter}</span>)}</span></h1>
        <p className="ge-mono-hero-name">Hiểu Trái Đất.</p><p className="ge-mono-hero-role">Khám phá thế giới.</p>
        <div className="ge-mono-meta-chips"><span>ĐỊA LÍ · LỚP 6–12</span><span>KẾT NỐI TRI THỨC</span></div>
        <div className="ge-mono-hero-actions"><Link to="/#chon-lop" className="ge-button ge-button-primary">Chọn lớp học<ArrowUpRight size={17} aria-hidden="true"/></Link><Link to="/on-tap" className="ge-button ge-button-quiet">Ôn tập<ArrowUpRight size={17} aria-hidden="true"/></Link></div>
      </div>
    </section>
    <section className="ge-mono-about ge-mono-section" aria-labelledby="mono-about-title">
      <Reveal><h2 id="mono-about-title" className="ge-chip-label">Một cách học gần gũi</h2><p className="ge-mono-about-copy">Bắt đầu từ một câu hỏi.<br/><strong>Đọc. Quan sát. Tự giải thích.</strong></p><p>Chọn lớp, đọc bài rồi thử với bản đồ, biểu đồ và mô hình. Mỗi bài học mở thêm một cách nhìn về thế giới.</p><div className="ge-mono-stats"><span><strong>{contentStats.lessons}</strong> mục học</span><span><strong>07</strong> khối lớp</span></div></Reveal>
      <Reveal delay={70}><h2 className="ge-chip-label">Công cụ khám phá</h2><div className="ge-mono-toolkit">{tools.map(tool => <Link to={tool.to} key={tool.to}><span><tool.icon size={27} strokeWidth={1.3} aria-hidden="true"/></span>{tool.label}</Link>)}</div><ContinueLearning/></Reveal>
    </section>
    <section id="chon-lop" className="ge-mono-section" aria-labelledby="home-grade-title">
      <Reveal className="ge-mono-section-head"><div><span className="ge-mono-kicker">01 / DANH MỤC HỌC TẬP</span><h2 id="home-grade-title" className="ge-chip-label">Chọn lớp của bạn</h2></div><p>Theo SGK Kết nối tri thức với cuộc sống.<br/>Chọn một tấm thẻ để bắt đầu.</p></Reveal>
      <div className="ge-mono-poster-grid">
        {([6, 7, 8, 9, 10, 11, 12] as const).map((grade, index) => <Reveal key={grade} delay={index % 4 * 45}><Link to={`/lop/${grade}`} className="ge-mono-poster" aria-label={`Mở Địa lí lớp ${grade}`} aria-describedby={`home-grade-${grade}-topic home-grade-${grade}-meta`}>
          <div className="ge-mono-poster-frame"><GeographyArtwork topic={GRADE_POSTER_THEMES[grade].topic}/><div className="ge-mono-poster-type"><span>GEOEASY / ĐỊA LÍ</span><strong>Lớp {grade}</strong><span>{GRADE_POSTER_THEMES[grade].subtitle}</span></div><span className="ge-mono-poster-corner" aria-hidden="true"><MoveUpRight size={21}/></span></div>
          <div className="ge-mono-poster-caption"><span>{String(index + 1).padStart(2, '0')}</span><div><h3>Địa lí lớp {grade}</h3><p id={`home-grade-${grade}-topic`} className="ge-mono-poster-topic">{GRADE_POSTER_THEMES[grade].subtitle}</p><p id={`home-grade-${grade}-meta`}>{grade <= 9 ? 'THCS' : 'THPT'} · {GRADES_DATA[grade].totalLessons} MỤC HỌC</p></div><ArrowUpRight size={17} aria-hidden="true"/></div>
        </Link></Reveal>)}
        <Reveal delay={135}><Link to="/on-tap" className="ge-mono-poster" aria-label="Mở khu ôn tập lớp 6 đến 12"><div className="ge-mono-poster-frame"><GeographyArtwork topic="review"/><div className="ge-mono-poster-type"><span>GEOEASY / TỰ KIỂM TRA</span><strong>Ôn tập</strong><span>Hiểu bài theo cách của bạn</span></div><span className="ge-mono-poster-corner" aria-hidden="true"><MoveUpRight size={21}/></span></div><div className="ge-mono-poster-caption"><span>08</span><div><h3>Ôn tập & tự kiểm tra</h3><p>LỚP 6–12 · CÓ LỜI GIẢI</p></div><ArrowUpRight size={17} aria-hidden="true"/></div></Link></Reveal>
      </div>
      <p className="ge-mono-catalog-note"><BookOpen size={15} aria-hidden="true"/>Mỗi bài có nguồn đối chiếu và trạng thái biên soạn. Hình trên thẻ gợi chủ đề học tập; bản đồ và số liệu nằm trong từng bài.</p>
    </section>
    <section className="ge-mono-section ge-mono-feature" aria-labelledby="mono-explore-title">
      <Reveal className="ge-mono-feature-art"><GeographyArtwork topic="atlas"/><span>QUAN SÁT / KHÔNG GIAN / KẾT NỐI</span></Reveal>
      <Reveal className="ge-mono-feature-copy"><h2 id="mono-explore-title" className="ge-chip-label">Đi xa hơn trang sách</h2><h3>Thế giới có nhiều<br/>góc nhìn.</h3><p>Tìm một địa điểm trên Atlat. Mở một mô hình để nhìn bên trong Trái Đất. Rồi trở lại bài học và thử giải thích điều vừa thấy.</p><Link to="/atlat" className="ge-mono-text-link">Khám phá Atlat<ArrowUpRight size={19} aria-hidden="true"/></Link><Link to="/thu-vien-3d" className="ge-mono-text-link">Mở thư viện 3D<ArrowUpRight size={19} aria-hidden="true"/></Link></Reveal>
    </section>
    <section className="ge-mono-section" aria-labelledby="mono-method-title">
      <Reveal><span className="ge-mono-kicker">02 / HỌC THEO NHỊP RIÊNG</span><h2 id="mono-method-title" className="ge-chip-label">Ba bước, một điều mới</h2></Reveal>
      <div className="ge-mono-method-rows">{[
        ['01', 'Chọn điểm bắt đầu', 'Tìm lớp và chủ đề bạn đang muốn hiểu.'],
        ['02', 'Đọc và quan sát', 'Đổi giữa Học chi tiết và Ghi nhớ nhanh; kết hợp bản đồ, biểu đồ hoặc mô hình.'],
        ['03', 'Thử tự giải thích', 'Làm câu hỏi, đối chiếu lời giải rồi trở lại ý cần học thêm.'],
      ].map(([number, title, description]) => <Reveal key={number}><div className="ge-mono-method-row"><span>{number}</span><h3>{title}</h3><p>{description}</p><ArrowUpRight size={21} aria-hidden="true"/></div></Reveal>)}</div>
      <div className="ge-mono-level-links"><Link to="/cap-hoc/thcs">Chương trình THCS · Lớp 6–9<ArrowUpRight size={17} aria-hidden="true"/></Link><Link to="/cap-hoc/thpt">Chương trình THPT · Lớp 10–12<ArrowUpRight size={17} aria-hidden="true"/></Link></div>
    </section>
  </div>
  <section className="ge-mono-cta" aria-labelledby="mono-review-title"><div className="ge-mono-wrap"><div><span className="ge-mono-kicker">ÔN TẬP / GIỮA KỲ & CUỐI KỲ</span><h2 id="mono-review-title">Học xong.<br/>Thử sức ngay.</h2><p>{contentStats.mcq} câu bốn lựa chọn và {contentStats.cases} cụm đúng–sai.<br/>Tự chọn phạm vi, làm bài và xem lời giải.</p></div><Link to="/on-tap" className="ge-button">Vào khu ôn tập<ArrowRight size={18} aria-hidden="true"/></Link></div></section>
</div>;
