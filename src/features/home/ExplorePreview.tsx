import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, BookOpen, Compass, Globe, Layers, Map, MousePointer2 } from 'lucide-react';

const experiences = [
  { id: 'globe', label: 'Địa cầu', icon: Globe, number: '01', title: 'Nhìn thế giới từ một góc mới.', text: 'Quan sát mô hình, xoay góc nhìn và khám phá Trái Đất.', action: 'Mở Trái Đất 3D', to: '/trai-dat-3d', tag: 'KHÔNG GIAN BA CHIỀU' },
  { id: 'atlas', label: 'Atlat', icon: Map, number: '02', title: 'Mỗi lớp bản đồ, một góc nhìn.', text: 'Bật các lớp địa hình, sông, núi và quốc gia trong Atlat G01.', action: 'Khám phá Atlat', to: '/atlat', tag: 'BẢN ĐỒ TƯƠNG TÁC' },
  { id: 'lesson', label: 'Bài học', icon: BookOpen, number: '03', title: 'Chọn lớp. Bắt đầu hành trình.', text: 'Tìm chủ đề theo khối lớp, xem bài học và trạng thái biên soạn.', action: 'Chọn lớp học', to: '/#chon-lop', tag: 'ĐỊA LÍ LỚP 6–12' },
] as const;

export function ExplorePreview() {
  const [active, setActive] = useState(0);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const experience = experiences[active];
  const selectWithKeyboard = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next = index;
    if (event.key === 'ArrowRight') next = (index + 1) % experiences.length;
    else if (event.key === 'ArrowLeft') next = (index + experiences.length - 1) % experiences.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = experiences.length - 1;
    else return;
    event.preventDefault();
    setActive(next);
    buttons.current[next]?.focus();
  };

  return (
    <div className="ge-explore-preview">
      <div className="ge-preview-topline"><span><span className="ge-status-dot" />GEOEASY EXPLORER</span><Compass size={18} aria-hidden="true" /></div>
      <div className="ge-preview-tabs" role="tablist" aria-label="Xem trước không gian học tập">
        <span className="ge-preview-tab-indicator" style={{ transform: `translateX(${active * 100}%)` }} aria-hidden="true" />
        {experiences.map((item, index) => (
          <button key={item.id} ref={node => { buttons.current[index] = node; }} id={`ge-tab-${item.id}`} type="button" role="tab" aria-selected={index === active} aria-controls="ge-preview-panel" tabIndex={index === active ? 0 : -1} onClick={() => setActive(index)} onKeyDown={event => selectWithKeyboard(event, index)}>
            <item.icon size={15} aria-hidden="true" /><span>{item.label}</span>
          </button>
        ))}
      </div>
      <div id="ge-preview-panel" role="tabpanel" aria-labelledby={`ge-tab-${experience.id}`} tabIndex={0}>
        <div key={experience.id} className={`ge-preview-scene ge-scene-${experience.id}`}>
          <div className="ge-scene-grid" aria-hidden="true" />
          {active === 0 && (
            <>
              <svg className="ge-preview-globe" viewBox="0 0 360 300" fill="none" aria-hidden="true">
                <defs><radialGradient id="ge-globe-fill" cx="35%" cy="30%"><stop stopColor="#2a6978" /><stop offset="1" stopColor="#102e43" /></radialGradient></defs>
                <ellipse cx="180" cy="160" rx="154" ry="65" stroke="#b8ff70" strokeOpacity=".3" strokeDasharray="3 7" transform="rotate(-25 180 160)" />
                <g className="ge-globe-lines" transform="rotate(-15 180 148)">
                  <circle cx="180" cy="148" r="110" fill="url(#ge-globe-fill)" stroke="#95cbd1" strokeWidth="1.2" />
                  {[35, 72].map(radius => <ellipse key={radius} cx="180" cy="148" rx={radius} ry="110" stroke="#95cbd1" strokeOpacity=".48" />)}
                  <path d="M180 38V258M70 148H290" stroke="#95cbd1" strokeOpacity=".48" />
                  <ellipse cx="180" cy="148" rx="110" ry="42" stroke="#b8ff70" strokeWidth="1.8" className="ge-draw-line" />
                  <path d="M85 93Q180 125 275 93M85 203Q180 171 275 203" stroke="#95cbd1" strokeOpacity=".48" />
                  <circle cx="257" cy="119" r="5" fill="#b8ff70" stroke="#102e43" strokeWidth="3" />
                  <circle cx="257" cy="119" r="12" stroke="#b8ff70" strokeOpacity=".4" />
                </g>
                <path d="M261 109L295 77H332" stroke="#b8ff70" strokeOpacity=".65" className="ge-draw-line" />
              </svg>
              <span className="ge-scene-label ge-scene-label-top"><Globe size={14} />Địa cầu & góc nhìn</span>
              <span className="ge-scene-label ge-scene-label-bottom"><MousePointer2 size={13} />Xoay · Phóng to · Quan sát</span>
            </>
          )}
          {active === 1 && (
            <div className="ge-map-stack" aria-hidden="true">
              <div className="ge-map-sheet ge-map-sheet-back" /><div className="ge-map-sheet ge-map-sheet-middle" />
              <div className="ge-map-sheet ge-map-sheet-front">
                <svg viewBox="0 0 280 180" fill="none"><path d="M-10 130C50 60 50 180 130 90S210 60 295 0M-10 105C50 35 50 155 130 65S210 35 295-25M-10 155C50 85 50 205 130 115S210 85 295 25M-10 180C50 110 50 230 130 140S210 110 295 50" stroke="#71b69a" strokeWidth="1.5" /><path d="M50-10C10 55 170 50 140 105S210 135 250 190" stroke="#8ac9f2" strokeWidth="4" /><circle cx="150" cy="88" r="5" fill="#b8ff70" stroke="#1d5a55" strokeWidth="2" /></svg>
                <span><Layers size={14} />Địa hình</span>
              </div>
              <span className="ge-map-caption">Minh họa các lớp bản đồ</span>
            </div>
          )}
          {active === 2 && (
            <div className="ge-lesson-preview">
              <div className="ge-mini-book"><BookOpen size={28} strokeWidth={1.5} /><span>HÀNH TRÌNH HỌC TẬP</span></div>
              <div className="ge-mini-grade-row">{[6, 7, 8, 9].map(grade => <Link key={grade} to={`/lop/${grade}`} aria-label={`Xem Địa lí lớp ${grade}`}>0{grade}<ArrowUpRight size={12} /></Link>)}</div>
              <div className="ge-mini-grade-row ge-mini-grade-row-senior">{[10, 11, 12].map(grade => <Link key={grade} to={`/lop/${grade}`} aria-label={`Xem Địa lí lớp ${grade}`}>{grade}<ArrowUpRight size={12} /></Link>)}</div>
              <span className="ge-mini-note">Chọn một lớp để xem danh mục</span>
            </div>
          )}
        </div>
        <div className="ge-preview-info" key={`info-${experience.id}`}>
          <span className="ge-preview-kicker"><span>{experience.tag}</span><span>{experience.number} / 03</span></span>
          <h2>{experience.title}</h2>
          <p>{experience.text}</p>
          <Link to={experience.to} className="ge-preview-open">{experience.action}<span><ArrowUpRight size={18} /></span></Link>
        </div>
      </div>
      <div className="ge-preview-footnote"><MousePointer2 size={12} aria-hidden="true" /><span>Chọn một thẻ phía trên để xem trước</span></div>
    </div>
  );
}
