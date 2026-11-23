import React,{useEffect,useState} from 'react';
import {Link} from 'react-router-dom';
import {ArrowRight,BookOpen,CheckCircle2,Box} from 'lucide-react';
import {getEarthModulesForLesson} from '../../content/earthSystems';
import {getLessonContentStats} from '../../content/contentIndex';
import {EarthModuleId} from '../../types/earthSystems';
import {LessonDetailContent} from '../../types/lessonEngine';
import {earthLessonHref,getEarthLessonContext} from '../../utils/earthLearningFlow';

export function EarthLessonFollowup({lessonId,module,detail}:{lessonId:string;module:EarthModuleId;detail?:LessonDetailContent}){
  const [loaded,setLoaded]=useState<LessonDetailContent|null>(null),lesson=getEarthLessonContext(lessonId);
  useEffect(()=>{
    let active=true;setLoaded(null);
    if(lesson&&!detail)import('../../content/lessonLoader').then(data=>data.loadLessonDetailContent(lesson.id)).then(content=>{if(active)setLoaded(content);}).catch(()=>{/* Section links still work if optional labels have not loaded. */});
    return()=>{active=false;};
  },[lessonId,!!detail]);
  if(!lesson)return null;
  const link=getEarthModulesForLesson(lesson.id).find(item=>item.module===module),content=detail??loaded;
  const hasQuestions=content?content.activities.length>0:(getLessonContentStats(lesson.id)?.mcq??0)>0;
  return <section className="ge-earth-followup" aria-label="Tiếp tục bài học sau mô hình"><div><span className="ge-eyebrow">TỪ QUAN SÁT ĐẾN TỰ GIẢI THÍCH</span><h3>Tiếp tục bài học</h3><p>Đọc lại kiến thức và luyện câu hỏi của bài.</p></div><div className="ge-earth-followup-links">
    {link?.sectionIds.map((id,index)=><Link key={id} to={earthLessonHref(lesson.id,module,{sectionId:id})!}><BookOpen size={15}/><span>Đọc lại: {content?.sections.find(section=>section.id===id)?.title??`Mục kiến thức liên quan ${index+1}`}</span><ArrowRight size={14}/></Link>)}
    <Link to={earthLessonHref(lesson.id,module)!}><Box size={15}/><span>Mô hình trong bài học</span><ArrowRight size={14}/></Link>
    {hasQuestions&&<Link className="is-practice" to={earthLessonHref(lesson.id,module,'practice')!}><CheckCircle2 size={15}/><span>Luyện câu hỏi của bài</span><ArrowRight size={14}/></Link>}
  </div></section>;
}
