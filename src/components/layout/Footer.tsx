import React from 'react';
import { Link } from 'react-router-dom';
import { Logo } from '../ui/Logo';
import {CURRENT_WEB_VERSION} from '../../content/versionInfo';

export const Footer: React.FC = () => <footer className="ge-mono-footer">
  <div className="ge-mono-wrap">
    <div className="ge-mono-footer-grid">
      <div><Logo/><p>Một thế giới, nhiều điều để hiểu. Học Địa lí bằng cách đọc, quan sát và tự giải thích.</p></div>
      <div><h2>TRUNG HỌC CƠ SỞ</h2><ul>{[6, 7, 8, 9].map(grade => <li key={grade}><Link to={`/lop/${grade}`}>Địa lí lớp {grade}</Link></li>)}<li><Link to="/cap-hoc/thcs">Toàn bộ chương trình THCS</Link></li></ul></div>
      <div><h2>TRUNG HỌC PHỔ THÔNG</h2><ul>{[10, 11, 12].map(grade => <li key={grade}><Link to={`/lop/${grade}`}>Địa lí lớp {grade}</Link></li>)}<li><Link to="/cap-hoc/thpt">Toàn bộ chương trình THPT</Link></li></ul></div>
      <div><h2>KHÁM PHÁ & ÔN TẬP</h2><ul><li><Link to="/atlat">Atlat Địa lí</Link></li><li><Link to="/thu-vien-3d">Thư viện mô hình 3D</Link></li><li><Link to="/trai-dat-3d">Khám phá địa cầu</Link></li><li><Link to="/on-tap">Ôn tập & tự kiểm tra</Link></li><li><Link to="/cap-nhat" className="text-sm">Ghi chú cập nhật · v{CURRENT_WEB_VERSION}</Link></li></ul></div>
    </div>
    <div className="ge-mono-footer-bottom"><span>© {new Date().getFullYear()} GEOEASY</span><span>ĐỊA LÍ LỚP 6–12 · KẾT NỐI TRI THỨC VỚI CUỘC SỐNG</span></div>
  </div>
</footer>;
