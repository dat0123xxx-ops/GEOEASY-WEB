import React,{lazy,Suspense,useState} from 'react';
import {Link} from 'react-router-dom';
import {ArrowRight,Box,ChevronUp,ExternalLink} from 'lucide-react';
import {EARTH_MODULES,earthModuleUrl,getEarthModulesForLesson} from '../../content/earthSystems';
import {EarthModuleId} from '../../types/earthSystems';
import {LessonDetailContent} from '../../types/lessonEngine';
import './earthSystems.css';
const Panel=lazy(()=>import('./EarthSystemsPanel').then(module=>({default:module.EarthSystemsPanel})));
export function LessonEarthModules({lesson,onNavigateTo}:{lesson:LessonDetailContent;onNavigateTo:(id:string)=>void}){
  const links=getEarthModulesForLesson(lesson.lessonId),[active,setActive]=useState<EarthModuleId|null>(null),selected=links.find(item=>item.module===active);
  if(!links.length)return null;
  return <section id="section-earth-systems" className="ge-lesson-earth-modules" aria-label="Mô hình 3D theo bài học"><div className="ge-lesson-earth-module-intro"><span className="ge-eyebrow"><Box size={15}/>QUAN SÁT ĐỂ HIỂU · 3D</span><h2>Đưa kiến thức vào không gian ba chiều</h2><p>Chọn một mô hình, xoay để quan sát và giải thích bằng kiến thức vừa học.</p><div className="ge-lesson-earth-options">{links.map(link=>{const module=EARTH_MODULES.find(item=>item.id===link.module)!;return <article key={link.module}><h3>{module.name}</h3><p>{link.task}</p><div className="ge-lesson-earth-actions"><button type="button" className="ge-button ge-button-primary" aria-pressed={active===link.module} aria-expanded={active===link.module} onClick={()=>setActive(active===link.module?null:link.module)}><Box size={15}/>{active===link.module?'Đóng mô hình trong bài':'Mở 3D trong bài'}</button><Link className="ge-button ge-button-quiet" to={earthModuleUrl(link.module,lesson.lessonId)}>Mở không gian 3D<ExternalLink size={13}/></Link></div></article>})}</div></div>
    {selected&&<div className="ge-lesson-earth-active"><Suspense fallback={<div className="ge-route-loading" role="status"><span/><p>Đang mở mô hình 3D…</p></div>}><Panel key={selected.module} module={selected.module} focus={selected.focus} compact/></Suspense><div className="ge-lesson-earth-actions">{selected.sectionIds.map(id=>{const section=lesson.sections.find(item=>item.id===id);return section&&<button type="button" className="ge-button ge-button-quiet" key={id} onClick={()=>onNavigateTo(`section-${id}`)}>Đọc lại: {section.title}<ArrowRight size={13}/></button>;})}<button type="button" className="ge-button ge-button-quiet" onClick={()=>{setActive(null);onNavigateTo('section-earth-systems');}}><ChevronUp size={14}/>Thu gọn mô hình</button></div></div>}
  </section>;
}
