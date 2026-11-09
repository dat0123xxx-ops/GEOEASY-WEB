import React from 'react';
import {Link,useSearchParams} from 'react-router-dom';
import {ArrowLeft,ArrowRight,BookOpen,Box} from 'lucide-react';
import {Breadcrumb} from '../../components/ui/Breadcrumb';
import {EARTH_LESSON_MODULES,EARTH_MODULES,earthModuleUrl,getEarthModule,getEarthModulesForLesson} from '../../content/earthSystems';
import {getLessonById} from '../../utils/curriculum';
import {earthLessonHref,getEarthLessonContext} from '../../utils/earthLearningFlow';
import {EarthSystemsPanel} from './EarthSystemsPanel';
import {EarthLessonFollowup} from './EarthLessonFollowup';
import './earthSystems.css';

export function EarthSystemsPage(){
  const [params,setParams]=useSearchParams(),module=getEarthModule(params.get('modun'))??EARTH_MODULES[0],from=getEarthLessonContext(params.get('from'));
  const link=from?getEarthModulesForLesson(from.id).find(item=>item.module===module.id):undefined;
  const related=EARTH_LESSON_MODULES.filter(item=>item.module===module.id).map(item=>({item,lesson:getLessonById(item.lessonId)})).filter(row=>row.lesson);
  return <div className="ge-earth-page max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12"><Breadcrumb items={[{label:'Thư viện 3D',to:'/thu-vien-3d'},{label:'Các thành phần và quá trình của Trái Đất'}]}/>
    <div className="ge-earth-page-intro"><span className="ge-eyebrow"><Box size={16}/>GEOEASY · PHÒNG KHÁM PHÁ 3D</span><h1>Khám phá Trái Đất đang vận động.</h1><p>Xoay mô hình, chọn một thành phần và tự giải thích điều em quan sát được.</p></div>
    {from&&<div className="ge-earth-return"><div><BookOpen size={19}/><span><small>ĐỊA LÍ LỚP {from.grade}</small><strong>{from.title}</strong>{link&&<p>{link.task}</p>}</span></div><Link className="ge-button ge-button-quiet" to={earthLessonHref(from.id,module.id)!}><ArrowLeft size={15}/>Quay lại phần 3D của bài</Link></div>}
    <nav className="ge-earth-module-tabs" aria-label="Các mô-đun Trái Đất 3D">{EARTH_MODULES.map((item,index)=><button type="button" key={item.id} aria-current={module.id===item.id?'page':undefined} onClick={()=>{const next=new URLSearchParams(params);next.set('modun',item.id);setParams(next,{replace:true});}}><span>0{index+1}</span><strong>{item.name}</strong><small>{item.subtitle}</small></button>)}</nav>
    <EarthSystemsPanel key={`${module.id}-${from?.id??''}`} module={module.id} focus={link?.focus} lessonId={from?.id} afterPractice={from?<EarthLessonFollowup lessonId={from.id} module={module.id}/>:undefined}/>
    <section className="ge-earth-related"><div><span className="ge-eyebrow">ĐƯA QUAN SÁT TRỞ LẠI BÀI HỌC</span><h2>Các bài học liên quan</h2></div><div>{related.map(({item,lesson})=><Link key={item.lessonId} to={`/lop/${lesson!.grade}/${lesson!.id}`}><span>Lớp {lesson!.grade}</span><strong>{lesson!.title}</strong><ArrowRight size={15}/></Link>)}</div></section>
    <Link className="ge-button ge-button-quiet" to="/thu-vien-3d"><ArrowLeft size={15}/>Tất cả mô hình 3D</Link>
  </div>;
}
