import React from 'react';
import {Link,useSearchParams} from 'react-router-dom';
import {Breadcrumb} from '../../components/ui/Breadcrumb';
import {getLessonById} from '../../utils/curriculum';
import {REASONING_ACTIVITIES,REASONING_LESSONS,reasoningActivity,reasoningLessonHref} from './reasoningNavigation';
import {DataDetective} from './DataDetective';
import {SupplyCouncil} from './SupplyCouncil';
import {SourceDesk} from './SourceDesk';
import {TransferPractice} from './TransferPractice';
import '../terrainLearning/terrainLearning.css';
import './reasoningLearning.css';
export function ReasoningLearningPage(){
 const [params,setParams]=useSearchParams(),from=params.get('from')??'',back=reasoningLessonHref(from),visual=reasoningLessonHref(from,true),activity=reasoningActivity(params.get('hoat-dong'));
 return <div className="ge-terrain-page ge-reasoning-page"><Breadcrumb items={[{label:'Trang chủ',to:'/'},{label:'Phòng thực hành lập luận'}]}/><header className="ge-terrain-header"><span className="ge-eyebrow">GEOEASY · ĐỌC, KIỂM VÀ GIẢI THÍCH</span><h1>Có bằng chứng.<br/>Kết luận đến đâu?</h1><p>Kiểm mẫu số và thang đo, cân nhắc gián đoạn trong chuỗi, phân biệt nguồn cùng kỳ nhưng khác phương pháp.</p><div className="ge-terrain-actions">{back&&<Link className="ge-button ge-button-primary" to={back}>← Trở lại bài đang học</Link>}{visual&&<Link className="ge-button ge-button-quiet" to={visual}>Minh họa gốc của bài ↗</Link>}</div></header>
  <nav className="ge-terrain-actions ge-reasoning-tabs" aria-label="Hoạt động lập luận">{REASONING_ACTIVITIES.map(a=><button type="button" className="ge-button ge-button-quiet" key={a.id} aria-pressed={activity===a.id} onClick={()=>{const next=new URLSearchParams(params);next.set('hoat-dong',a.id);setParams(next,{replace:true});}}>{a.label}</button>)}</nav>
  <p className="ge-terrain-note">Ghi chép chỉ giữ trong lượt mở hoạt động. Đổi hoạt động/bộ dữ kiện/tình huống sẽ bắt đầu phần làm mới; đổi miền trục giữ ghi chép. Sao chép phần cần giữ trước khi rời. Gợi ý chỉ mở sau khi em tự viết và chọn hai dữ kiện khác nhau; riêng phiếu chuyển giao cần chốt cả hai lượt. Không đưa gợi ý vào đề thi.</p>
  {activity==='du-lieu'?<DataDetective/>:activity==='chuoi-cung-ung'?<SupplyCouncil/>:activity==='kiem-nguon'?<SourceDesk/>:<TransferPractice key={from} lessonId={from}/>}
  <section className="ge-terrain-card" aria-labelledby="reasoning-related-heading"><h2 id="reasoning-related-heading">Trở lại kiến thức và minh họa theo bài</h2><div className="ge-terrain-related">{REASONING_LESSONS.map(id=><Link key={id} to={reasoningLessonHref(id)!}>Lớp {getLessonById(id)?.grade} · {getLessonById(id)?.title} ↗</Link>)}</div><p className="ge-terrain-note">Các hoạt động luyện lập luận, chưa phải phép đo hiệu quả học tập hoặc công cụ tự đánh giá năng lực. Nội dung chờ giáo viên duyệt. Ví dụ giả định và hai thẻ dữ liệu World Bank thật được ghi nguồn riêng.</p></section>
 </div>;
}
