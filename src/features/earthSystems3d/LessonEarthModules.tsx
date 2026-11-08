import React,{lazy,Suspense} from 'react';
import {Link,useLocation,useNavigate,useSearchParams} from 'react-router-dom';
import {Box,ChevronUp,ExternalLink} from 'lucide-react';
import {EARTH_MODULES,earthModuleUrl,getEarthModulesForLesson} from '../../content/earthSystems';
import {getInlineEarthModule} from '../../utils/earthLearningFlow';
import {EarthModuleId} from '../../types/earthSystems';
import {LessonDetailContent} from '../../types/lessonEngine';
import {EarthLessonFollowup} from './EarthLessonFollowup';
import './earthSystems.css';
const Panel=lazy(()=>import('./EarthSystemsPanel').then(module=>({default:module.EarthSystemsPanel})));
export function LessonEarthModules({lesson}:{lesson:LessonDetailContent;onNavigateTo?:(id:string)=>void}){
  const links=getEarthModulesForLesson(lesson.lessonId),[params]=useSearchParams(),location=useLocation(),navigate=useNavigate();
  const active=getInlineEarthModule(lesson.lessonId,params.get('mo-hinh')),selected=links.find(item=>item.module===active);
  const choose=(module:EarthModuleId|null)=>{
    const next=new URLSearchParams(params);if(module)next.set('mo-hinh',module);else next.delete('mo-hinh');
    navigate({pathname:location.pathname,search:next.toString(),hash:module?'#section-earth-model':'#section-earth-systems'},{replace:true});
  };
  if(!links.length)return null;
  return <section id="section-earth-systems" className="ge-lesson-earth-modules" aria-label="Mô hình 3D theo bài học"><div className="ge-lesson-earth-module-intro"><span className="ge-eyebrow"><Box size={15}/>QUAN SÁT ĐỂ HIỂU · 3D</span><h2>Đưa kiến thức vào không gian ba chiều</h2><p>Chọn một mô hình, xoay để quan sát và giải thích bằng kiến thức vừa học.</p><div className="ge-lesson-earth-options">{links.map(link=>{const module=EARTH_MODULES.find(item=>item.id===link.module)!;return <article key={link.module}><h3>{module.name}</h3><p>{link.task}</p><div className="ge-lesson-earth-actions"><button type="button" className="ge-button ge-button-primary" aria-pressed={active===link.module} aria-expanded={active===link.module} aria-controls="section-earth-model" onClick={()=>choose(active===link.module?null:link.module)}><Box size={15}/>{active===link.module?'Đóng mô hình trong bài':'Mở 3D trong bài'}</button><Link className="ge-button ge-button-quiet" to={earthModuleUrl(link.module,lesson.lessonId)}>Mở không gian 3D<ExternalLink size={13}/></Link></div></article>})}</div></div>
    {selected&&<div id="section-earth-model" className="ge-lesson-earth-active" aria-label="Mô hình 3D đang mở"><Suspense fallback={<div className="ge-route-loading" role="status"><span/><p>Đang mở mô hình 3D…</p></div>}><Panel key={`${lesson.lessonId}-${selected.module}`} module={selected.module} focus={selected.focus} compact lessonId={lesson.lessonId} afterPractice={<EarthLessonFollowup lessonId={lesson.lessonId} module={selected.module} detail={lesson}/>}/></Suspense><div className="ge-lesson-earth-actions"><button type="button" className="ge-button ge-button-quiet" onClick={()=>choose(null)}><ChevronUp size={14}/>Thu gọn mô hình</button></div></div>}
  </section>;
}
