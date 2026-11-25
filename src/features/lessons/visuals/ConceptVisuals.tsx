import React,{useId,useState} from 'react';
import {Link} from 'react-router-dom';
import {reasoningHref} from '../../reasoningLearning/reasoningNavigation';
import {ArrowRight,FlaskConical,Layers,Mountain,Package,Route,ShoppingBag,Trees,Waves,CloudSun} from 'lucide-react';
import {LessonDetailContent} from '../../../types/lessonEngine';
import {formatNumber,proportionalRadius,SECTOR_A,SECTOR_B,SECTOR_NAMES,shareChanges} from '../../../utils/visualLearning';
import {MathCheck} from './VisualControls';
import {LearningUpdate} from '../../../components/learning/LearningUpdate';

export function EuropeVisual({lesson}:{lesson:LessonDetailContent}){
  const [selected,setSelected]=useState(0),parts=lesson.sections.find(section=>section.id==='geo7-b01-sgk-2')?.subsections??[];
  const icons=[Mountain,CloudSun,Waves,Trees],labels=['Địa hình','Khí hậu','Sông ngòi','Đới thiên nhiên'];
  return <><div className="ge-nature-layout"><div className="ge-nature-hub"><span>CHÂU ÂU</span><strong>Thiên nhiên<br/>có mối liên hệ</strong><p>Sơ đồ khái niệm</p></div><div className="ge-nature-branches" role="group" aria-label="Đặc điểm tự nhiên châu Âu">{labels.map((label,i)=>{const Icon=icons[i];return <button key={label} type="button" aria-pressed={selected===i} onClick={()=>setSelected(i)}><Icon size={21}/><span>{label}</span><ArrowRight size={16}/></button>})}</div></div><div className="ge-visual-explanation" role="status"><h3>{parts[selected]?.title??labels[selected]}</h3>{parts[selected]?.paragraphs.map((p,i)=><p key={i}>{p}</p>)}</div><p className="ge-visual-note">Khí hậu ảnh hưởng đến nước sông và thảm thực vật; địa hình cũng góp phần tạo nên sự phân hoá. Sơ đồ thể hiện mối liên hệ, không mô tả vị trí trên bản đồ.</p></>;
}

const mapMethods=['Kí hiệu','Kí hiệu đường chuyển động','Bản đồ – biểu đồ','Chấm điểm','Khoanh vùng'];
const mapPoints=[{name:'A',x:130,y:90,quantity:400,part:30},{name:'B',x:325,y:130,quantity:800,part:55},{name:'C',x:420,y:220,quantity:1200,part:70}];
const mapLegends=['Diện tích hình tròn tỉ lệ với số dân: A = 400, B = 800, C = 1.200 người.','A → B: 100 tấn; B → C: 200 tấn. Bề rộng mũi tên tỉ lệ với lượng hàng.','Phần màu xanh biểu thị nhóm X: A = 30%, B = 55%, C = 70%. Phần còn lại là nhóm Y.','Mỗi chấm = 100 người. Cụm A: 4 chấm; B: 8 chấm; C: 12 chấm.','Nền xanh: phạm vi có loài cây X. Nét chéo: phạm vi có loài cây Y. Hai phạm vi có thể chồng lấn.'];
export function MapMethodsVisual({lesson}:{lesson:LessonDetailContent}){
  const [selected,setSelected]=useState(0),id=useId().replace(/:/g,''),marker=`arrow-${id}`,pattern=`stripe-${id}`;
  const section=lesson.sections.find(s=>s.id===`geo10-b02-sgk-${selected+1}`);
  return <><div className="ge-visual-choice ge-map-methods" role="group" aria-label="Phương pháp biểu hiện bản đồ">{mapMethods.map((name,i)=><button type="button" key={name} aria-pressed={selected===i} onClick={()=>setSelected(i)}><span>{i+1}</span>{name}</button>)}</div>
    <LearningUpdate updateKey={selected} className="ge-visual-plot"><svg viewBox="0 0 560 300" role="img" aria-label={`Lược đồ giả định: ${mapMethods[selected]}. ${mapLegends[selected]}`}><defs><marker id={marker} markerWidth="4" markerHeight="4" refX="3" refY="2" orient="auto"><path d="M0 0L4 2L0 4Z" fill="currentColor"/></marker><pattern id={pattern} width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><line x1="0" y1="0" x2="0" y2="9" stroke="currentColor" strokeWidth="3"/></pattern></defs>
    <path d="M70 55L420 30L515 95L480 240L310 275L90 225L45 130Z" className="ge-map-region"/>
    {selected===0&&mapPoints.map(p=><g key={p.name}><circle cx={p.x} cy={p.y} r={proportionalRadius(p.quantity)} className="ge-map-symbol"/><text x={p.x} y={p.y+5} textAnchor="middle" className="ge-map-symbol-label">{p.name}</text><text x={p.x} y={p.y+proportionalRadius(p.quantity)+19} textAnchor="middle" className="ge-svg-label">{formatNumber(p.quantity,0)} người</text></g>)}
    {selected===1&&<g className="ge-map-flow"><path d="M145 95L290 125" strokeWidth="6" markerEnd={`url(#${marker})`}/><path d="M335 149L396 207" strokeWidth="12" markerEnd={`url(#${marker})`}/><text x="215" y="95" className="ge-svg-label">100 tấn</text><text x="370" y="175" className="ge-svg-label">200 tấn</text>{mapPoints.map(p=><g key={p.name}><circle cx={p.x} cy={p.y} r="5" fill="currentColor"/><text x={p.x-17} y={p.y-12} className="ge-svg-label">{p.name}</text></g>)}</g>}
    {selected===2&&mapPoints.map(p=><g key={p.name}><circle cx={p.x} cy={p.y} r="28" className="ge-map-pie-base"/><circle cx={p.x} cy={p.y} r="14" fill="none" className="ge-map-pie-part" strokeWidth="28" strokeDasharray={`${p.part/100*2*Math.PI*14} ${2*Math.PI*14}`} transform={`rotate(-90 ${p.x} ${p.y})`}/><text x={p.x} y={p.y+49} textAnchor="middle" className="ge-svg-label">{p.name}: {p.part}% / {100-p.part}%</text></g>)}
    {selected===3&&mapPoints.map(p=><g key={p.name}>{Array.from({length:p.quantity/100},(_,i)=><circle key={i} cx={p.x-20+(i%4)*14} cy={p.y-12+Math.floor(i/4)*14} r="4" className="ge-map-dot"/>)}<text x={p.x} y={p.y+52} textAnchor="middle" className="ge-svg-label">{p.name}</text></g>)}
    {selected===4&&<><ellipse cx="230" cy="125" rx="125" ry="70" className="ge-map-zone"/><ellipse cx="340" cy="175" rx="120" ry="70" fill={`url(#${pattern})`} className="ge-map-zone-stripe"/><text x="180" y="112" className="ge-svg-label">Loài cây X</text><text x="328" y="214" className="ge-svg-label">Loài cây Y</text></>}
    </svg><p className="ge-map-legend"><strong>Chú giải:</strong> {mapLegends[selected]}</p></LearningUpdate>
    {selected===2&&<p className="ge-visual-note">Các hình tròn có cùng kích thước để so sánh cơ cấu; hình này không so sánh tổng quy mô giữa A, B và C. X và Y là hai nhóm giả định.</p>}
    {selected===4&&<p className="ge-visual-note">Khoanh vùng cho biết đối tượng có ở đâu. Màu và nét trải ở đây không xếp hạng số lượng hay mật độ.</p>}
    <div className="ge-visual-explanation" role="status"><h3>{section?.title}</h3>{section?.detailedContent?.paragraphs?.map((p,i)=><p key={i}>{p}</p>)}</div>
  </>;
}

const stages=[
  {title:'Nghiên cứu, thiết kế',place:'Nơi A',icon:FlaskConical,text:'Đề xuất ý tưởng, thiết kế sản phẩm và yêu cầu kĩ thuật. Trong ví dụ này, bản thiết kế được chuyển cho nơi sản xuất linh kiện.'},
  {title:'Sản xuất linh kiện',place:'Nơi B',icon:Layers,text:'Làm các bộ phận theo yêu cầu. Nơi sản xuất linh kiện và nơi lắp ráp có thể thuộc những quốc gia khác nhau.'},
  {title:'Lắp ráp',place:'Nơi C',icon:Package,text:'Kết hợp linh kiện thành sản phẩm. Việc phối hợp nguồn cung giúp thấy sự liên hệ giữa các công đoạn.'},
  {title:'Phân phối, tiêu thụ',place:'Nhiều thị trường',icon:ShoppingBag,text:'Đưa sản phẩm đến người mua qua hoạt động vận chuyển, phân phối và thương mại.'},
];
export function ProductionChainVisual(){
  const [selected,setSelected]=useState(0),[broken,setBroken]=useState(false);
  return <><ol className="ge-production-chain">{stages.map((stage,i)=>{const Icon=stage.icon;return <li key={stage.title}><button type="button" className={`${broken&&i>=1?'is-disrupted':''}`} aria-pressed={selected===i} onClick={()=>setSelected(i)}><span className="ge-chain-number">0{i+1}</span><Icon size={28}/><strong>{stage.title}</strong><span>{stage.place}</span>{broken&&i>=1&&<small>{i===1?'Gián đoạn':'Có thể bị ảnh hưởng'}</small>}</button>{i<3&&<ArrowRight size={19} className="ge-chain-arrow" aria-hidden="true"/>}</li>})}</ol>
    <LearningUpdate updateKey={selected} className="ge-visual-explanation" role="status"><h3>{stages[selected].title}</h3><p>{stages[selected].text}</p></LearningUpdate>
    <button type="button" className="ge-chain-toggle" aria-pressed={broken} onClick={()=>setBroken(!broken)}><Route size={18}/>{broken?'Khôi phục nguồn linh kiện':'Thử gián đoạn nguồn linh kiện'}<span>{broken?'Đang gián đoạn':'Chuỗi đang liên kết'}</span></button>
    <p className={`ge-chain-result ${broken?'is-disrupted':''}`} role="status">{broken?'Trong tình huống giả định này, thiếu linh kiện có thể làm chậm lắp ráp và giao hàng. Mức ảnh hưởng còn phụ thuộc nguồn thay thế và cách tổ chức của từng doanh nghiệp.':'Các công đoạn liên kết tạo cơ hội hợp tác giữa nhiều nơi. Chuỗi sản xuất thực tế có thể gồm nhiều công đoạn và cách tổ chức khác nhau.'}</p>
    <Link className="ge-button ge-button-quiet" to={reasoningHref('geo11-b02','chuoi-cung-ung')}>So hai phương án chi phí và gián đoạn ↗</Link>
  </>;
}

export function SectorSharesVisual(){
  const [selected,setSelected]=useState(0),changes=shareChanges(SECTOR_A,SECTOR_B),change=changes[selected];
  return <><div className="ge-visual-choice ge-sector-choice" role="group" aria-label="Nhóm ngành cần so sánh">{SECTOR_NAMES.map((name,i)=><button type="button" key={name} aria-pressed={selected===i} onClick={()=>setSelected(i)}><i className={`ge-sector-swatch ge-sector-${i}`}/>{name}</button>)}</div>
    <div className="ge-sector-bars">{[{label:'Thời điểm A',values:SECTOR_A},{label:'Thời điểm B',values:SECTOR_B}].map(row=><div key={row.label}><strong>{row.label}</strong><div className="ge-sector-track" role="img" aria-label={row.values.map((v,i)=>`${SECTOR_NAMES[i]}: ${v}%`).join('; ')}>{row.values.map((value,i)=><div key={i} className={`ge-sector-${i} ${selected===i?'is-selected':''}`} style={{width:`${value}%`}}><span>{value}%</span></div>)}</div><span>100%</span></div>)}</div>
    <LearningUpdate updateKey={selected} className="ge-sector-readout" role="status"><span>{SECTOR_NAMES[selected]}</span><strong>{SECTOR_A[selected]}% <ArrowRight size={21}/> {SECTOR_B[selected]}%</strong><p>{change<0?'Giảm':'Tăng'} <b>{Math.abs(change)} điểm phần trăm</b></p></LearningUpdate>
    <div className="ge-visual-table ge-reading-table"><table><caption>Cơ cấu ba nhóm ngành giả định · tổng mỗi thời điểm = 100%</caption><thead><tr><th scope="col">Nhóm ngành</th><th scope="col">A (%)</th><th scope="col">B (%)</th><th scope="col">B − A (điểm %)</th></tr></thead><tbody>{SECTOR_NAMES.map((name,i)=><tr key={name} aria-current={selected===i?'true':undefined}><th scope="row">{name}</th><td>{SECTOR_A[i]}</td><td>{SECTOR_B[i]}</td><td>{changes[i]>0?'+':''}{changes[i]}</td></tr>)}</tbody></table></div>
    <MathCheck key={selected} question={`Tính B − A của nhóm ${SECTOR_NAMES[selected].toLowerCase()}. Nếu giảm, ghi dấu âm.`} expected={change} unit="điểm phần trăm" explanation={`${SECTOR_B[selected]} − ${SECTOR_A[selected]} = ${change}. Đây là chênh lệch tỉ trọng, không phải tốc độ tăng trưởng.`}/>
  </>;
}
