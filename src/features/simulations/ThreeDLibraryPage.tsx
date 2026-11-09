import React from 'react';
import {Link} from 'react-router-dom';
import {ArrowRight,Box,Globe,Layers,Network,Wind} from 'lucide-react';
import {Breadcrumb} from '../../components/ui/Breadcrumb';
import {EARTH_MODULES,EARTH_LESSON_MODULES,earthModuleUrl} from '../../content/earthSystems';
import '../earthSystems3d/earthSystems.css';
export function ThreeDLibraryPage(){
  const icons=[Layers,Network,Globe,Wind];
  const lessonCount = new Set(EARTH_LESSON_MODULES.map(item => item.lessonId)).size;
  return <div className="ge-earth-page max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12"><Breadcrumb items={[{label:'Thư viện mô hình 3D'}]}/><div className="ge-earth-page-intro"><span className="ge-eyebrow"><Box size={16}/>HỌC ĐỊA LÍ BẰNG QUAN SÁT</span><h1>Một Trái Đất. Nhiều góc khám phá.</h1><p>Quan sát cấu tạo và các quyển, tìm ranh giới mảng, theo dõi khí áp và gió mùa. Các mô hình liên kết với {lessonCount} bài học ở THCS và THPT.</p></div>
    <div className="ge-earth-library-grid">{EARTH_MODULES.map((module,index)=>{const Icon=icons[index];return <Link className="ge-earth-library-card" key={module.id} to={earthModuleUrl(module.id)}><div className="ge-earth-library-art" aria-hidden="true"><Icon/></div><div><span className="ge-eyebrow">0{index+1} · MÔ HÌNH TƯƠNG TÁC</span><h2>{module.name}</h2><p>{module.subtitle}</p><span className="ge-tool-link">Bắt đầu quan sát<ArrowRight size={15}/></span></div></Link>;})}</div>
    <div className="ge-earth-library-old"><div><span className="ge-eyebrow"><Globe size={15}/>ĐỊA CẦU VÀ TỌA ĐỘ</span><h2>Quan sát bề mặt Trái Đất</h2><p>Mở địa cầu GLB để tìm kinh tuyến, vĩ tuyến và các điểm mốc địa lí.</p></div><Link to="/trai-dat-3d" className="ge-button ge-button-primary">Mở địa cầu<ArrowRight size={16}/></Link></div><p className="ge-earth-review-status">Nội dung các mô hình mới đang chờ giáo viên duyệt. Màu sắc, kích thước và chuyển động minh họa có chú giải trong từng mô hình.</p>
  </div>;
}
