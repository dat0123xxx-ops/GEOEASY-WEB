import React,{useState} from 'react';
import {ArrowRight,BookOpen,CheckCircle2,MousePointer2,RotateCcw} from 'lucide-react';
import {LessonDetailContent} from '../../../types/lessonEngine';
import {CoordinateVisual} from './CoordinateVisual';
import {MapOrientationVisual,MapScaleVisual} from './MapOrientationScaleVisuals';
import {MapLegendVisual,MemoryMapVisual} from './MapReadingVisuals';
import {EarthOrbitVisual,EarthRotationVisual,SolarSystemVisual} from './EarthStudyVisuals';
import {FieldCompassVisual,ReliefProfileVisual} from './FieldStudyVisuals';
import {Grade6StudyExercise} from './Grade6StudyExercise';
import {EuropeStudyVisual} from './EuropeStudyVisual';
import {ClimateVisual,DensityVisual} from './NumericVisuals';
import {EuropeVisual,MapMethodsVisual,ProductionChainVisual,SectorSharesVisual} from './ConceptVisuals';
import {useFeedback} from '../../../components/ui/InteractionFeedback';
import {getEarthModulesForLesson} from '../../../content/earthSystems';
import './visualLearning.css';
import './mapSkills.css';
import './grade6Study.css';

export function LessonVisualLearning({lesson,onNavigateTo}:{lesson:LessonDetailContent;onNavigateTo:(id:string)=>void}){
  const [reset,setReset]=useState(0),spec=lesson.visualLearning,{notify}=useFeedback();
  if(!spec)return null;
  const sources=spec.sectionIds.map(id=>lesson.sections.find(section=>section.id===id)).filter(section=>!!section);
  const hasRelatedEarthModel=!!spec.exercise&&getEarthModulesForLesson(lesson.lessonId).length>0;
  return <section id="section-visual-learning" className="ge-lesson-visual ge-frosted-card" aria-labelledby="visual-learning-title">
    <div className="ge-visual-heading"><div><span className="ge-visual-kicker"><MousePointer2 size={14}/>QUAN SÁT ĐỂ HIỂU</span><h2 id="visual-learning-title">{spec.title}</h2></div><button type="button" className="ge-visual-reset" aria-describedby={spec.exercise?.notebook?'visual-reset-scope':undefined} onClick={()=>{setReset(value=>value+1);notify('Đã đặt lại toàn bộ minh họa.');}}><RotateCcw size={15}/>Đặt lại minh họa</button></div>
    {spec.exercise?.notebook&&<p id="visual-reset-scope" className="ge-visual-note">Đặt lại minh họa sẽ xóa lựa chọn và phiếu ghi nháp trong minh họa này.</p>}
    <p className="ge-visual-lead">{spec.lead}</p>
    {spec.syntheticLabel&&<p className="ge-visual-data-label">{spec.syntheticLabel}</p>}
    <div className="ge-visual-content" key={`${lesson.lessonId}-${reset}`}>
      {spec.kind==='coordinates'&&<CoordinateVisual/>}
      {spec.kind==='europe'&&<><EuropeVisual lesson={lesson}/><EuropeStudyVisual lessonId={lesson.lessonId}/></>}
      {spec.kind==='europe_study'&&<EuropeStudyVisual lessonId={lesson.lessonId}/>}
      {spec.kind==='climate'&&<ClimateVisual practice={spec.grade===6}/>}
      {spec.kind==='density'&&<DensityVisual showSettlementNote={spec.grade!==6}/>}
      {spec.kind==='map_methods'&&<MapMethodsVisual lesson={lesson}/>}{spec.kind==='production_chain'&&<ProductionChainVisual/>}{spec.kind==='sector_shares'&&<SectorSharesVisual/>}
      {spec.kind==='map_orientation'&&<MapOrientationVisual/>}
      {spec.kind==='map_scale'&&<MapScaleVisual/>}
      {spec.kind==='map_legend'&&<MapLegendVisual/>}
      {spec.kind==='memory_map'&&<MemoryMapVisual/>}
      {spec.kind==='solar_system'&&<SolarSystemVisual/>}
      {spec.kind==='earth_rotation'&&<EarthRotationVisual/>}
      {spec.kind==='earth_orbit'&&<EarthOrbitVisual/>}
      {spec.kind==='field_compass'&&<FieldCompassVisual/>}
      {spec.kind==='relief_profile'&&<ReliefProfileVisual/>}
      {spec.exercise&&<Grade6StudyExercise exercise={spec.exercise}/>}
      {spec.prompt&&<details className="ge-visual-question"><summary><span>Em giải thích được không?</span>{spec.prompt}</summary><p>{spec.hint}</p></details>}
    </div>
    <footer className="ge-visual-footer">
      <details><summary><BookOpen size={14}/>Đọc lại kiến thức liên quan</summary><div>{sources.map(section=><button type="button" key={section.id} onClick={()=>onNavigateTo(`section-${section.id}`)}>{section.title}<ArrowRight size={13}/></button>)}</div></details>
      {hasRelatedEarthModel&&<button type="button" className="ge-button ge-button-quiet" onClick={()=>onNavigateTo('section-earth-systems')}>
        Quan sát mô hình 3D<ArrowRight size={14}/>
      </button>}
      {lesson.activities.length>0&&<button type="button" className="ge-button ge-button-primary" onClick={()=>onNavigateTo('section-activities')}><CheckCircle2 size={15}/>Luyện câu hỏi của bài<ArrowRight size={14}/></button>}
    </footer>
    <p className="ge-visual-review-status">Minh họa GEOEASY · chờ giáo viên duyệt</p>
  </section>;
}

export function LessonLearningPath({lesson,onNavigateTo}:{lesson:LessonDetailContent;onNavigateTo:(id:string)=>void}){
  const first=lesson.sections.find(section=>!section.isApplication);
  const steps=[...(first?[{id:`section-${first.id}`,title:'Đọc bài',note:'Theo đề mục SGK',icon:BookOpen}]:[]),...(lesson.visualLearning?[{id:'section-visual-learning',title:'Thử và quan sát',note:'Minh họa tương tác',icon:MousePointer2}]:[]),...(getEarthModulesForLesson(lesson.lessonId).length?[{id:'section-earth-systems',title:'Quan sát 3D',note:'Mô hình theo bài học',icon:MousePointer2}]:[]),...(lesson.activities.length?[{id:'section-activities',title:'Tự kiểm tra',note:`${lesson.activities.length} câu theo bài`,icon:CheckCircle2}]:[])];
  return <nav className="ge-learning-path" aria-label="Các bước học bài">{steps.map((step,i)=>{const Icon=step.icon;return <button type="button" key={step.id} onClick={()=>onNavigateTo(step.id)}><span className="ge-path-step">{i+1}</span><div><strong>{step.title}</strong><span>{step.note}</span></div><Icon size={19}/></button>})}</nav>;
}
