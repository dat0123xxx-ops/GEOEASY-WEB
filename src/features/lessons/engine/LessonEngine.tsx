import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, BookOpen, Droplets, Calendar, CheckCircle2, ChevronDown, Clock, FileCheck2, Globe, Layers, ListOrdered, Map } from 'lucide-react';
import { Breadcrumb } from '../../../components/ui/Breadcrumb';
import { GradeNoticeBanner } from '../../../components/ui/GradeNoticeBanner';
import type { LessonDetailContent, LessonReviewStatus } from '../../../types/lessonEngine';
import { TableOfContents } from './TableOfContents';
import { LessonObjectives } from './LessonObjectives';
import { LessonSectionView } from './LessonSectionView';
import { LessonSimulationCard } from './LessonSimulationCard';
import { LessonActivityBlock } from './LessonActivityBlock';
import { LessonReferences } from './LessonReferences';
import { LessonTextbookNote } from './LessonTextbookNote';
import { getGradeCurriculum, getGradeNotice, getLessonsByGrade } from '../../../utils/curriculum';
import { LEVEL_METADATA } from '../../../content/curriculumData';
import { markLessonOpened, getCompletedSectionsForLesson, toggleSectionCompleted, hasUnsavedLearningProgress } from '../../../utils/learningProgress';
import { getPresetByLessonId } from '../../atlas/maps/G01/g01.presets';
import { getLessonLink } from '../../atlas/maps/G01/g01.lessonLink';
import {WATER_LESSONS,waterModelHref} from '../../waterLearning/waterNavigation';
import {natureLinks} from '../../natureLab/navigation';
import {geologyLinks} from '../../geology/navigation';
import {erosionLesson,erosionModelHref,EROSION_TITLE} from '../../erosion/navigation';
import {isCycleLesson,cycleModelHref} from '../../waterCycle/cycleNavigation';
import {isCoriolisLesson,coriolisModelHref} from '../../coriolisLearning/coriolisNavigation';
import {isOrographicLesson,orographicModelHref} from '../../orographicLearning/orographicNavigation';
import {isReasoningLesson,reasoningHref} from '../../reasoningLearning/reasoningNavigation';
import { useFeedback } from '../../../components/ui/InteractionFeedback';
import { LessonLearningPath, LessonVisualLearning } from '../visuals/LessonVisualLearning';
import { revealAndFocusSection } from '../../../utils/sectionNavigation';
import { getLessonOutline, getOutlineSectionId, getLessonReadingTargets } from '../../../utils/lessonOutline';
import { useActiveLessonSection } from './useActiveLessonSection';
import { LessonEarthModules } from '../../earthSystems3d/LessonEarthModules';
import { getEarthModulesForLesson } from '../../../content/earthSystems';
import { LessonStudyGuide } from './LessonStudyGuide';
import {getInquiryAnswers,saveInquiryAnswer,hasUnsavedInquiryProgress} from '../../../utils/lessonInquiry';

function getOverallStatusBadge(status: LessonReviewStatus) {
  switch (status) {
    case 'provisional': return 'Nội dung bài · tạm duyệt nội bộ';
    case 'published': return 'Nội dung đã duyệt';
    case 'in_review': return 'Bản biên soạn · chờ giáo viên duyệt';
    case 'needs_source': return 'Thiếu tài liệu SGK đối chiếu';
    default: return 'Bản nháp đang biên soạn';
  }
}

export const LessonEngine: React.FC<{ lesson: LessonDetailContent }> = ({ lesson }) => {
  const { notify } = useFeedback();
  const curriculum = getGradeCurriculum(lesson.grade);
  const levelMeta = LEVEL_METADATA[curriculum.level];
  const gradeNotice = getGradeNotice(lesson.grade);
  const root = useRef<HTMLDivElement>(null);
  const mobileToc = useRef<HTMLDetailsElement>(null);
  const mobileTocSummary = useRef<HTMLElement>(null);
  const [completedSectionIds, setCompletedSectionIds] = useState<string[]>([]);
  const [storageFailed, setStorageFailed] = useState(false);
  const hasSimulation = lesson.relatedSimulationIds?.includes('trai-dat-3d');
  const hasEarthSystems = getEarthModulesForLesson(lesson.lessonId).length > 0;
  const outline = useMemo(() => getLessonOutline(lesson, hasEarthSystems), [lesson, hasEarthSystems]);
  const [activeSectionId, setActiveSectionId] = useActiveLessonSection(root, outline);
  const activeEntry = getLessonReadingTargets(outline).find(entry => entry.id === activeSectionId) ?? outline[0];
  const knowledgeSections = lesson.sections.filter(section => !section.isApplication);
  const entryQuestions=knowledgeSections.flatMap(s=>s.entryQuestion?[s.entryQuestion]:[]);
  const inquiryIdentity=`${lesson.lessonId}:${lesson.inquiryRevision??''}`;
  const readAnswers=()=>getInquiryAnswers(lesson.lessonId,lesson.inquiryRevision??'',entryQuestions);
  const [inquiryState,setInquiryState]=useState(()=>({identity:inquiryIdentity,answers:readAnswers()}));
  const inquiryAnswers=inquiryState.identity===inquiryIdentity?inquiryState.answers:readAnswers();
  const allUnlocked=entryQuestions.every(q=>inquiryAnswers[q.id]===q.answer);
  useEffect(()=>{setInquiryState({identity:inquiryIdentity,answers:readAnswers()});},[inquiryIdentity]);
  const answerEntry=(section:LessonDetailContent['sections'][number],answer:string)=>{
    if(section.entryQuestion&&saveInquiryAnswer(lesson.lessonId,lesson.inquiryRevision??'',section.entryQuestion,answer)){
      setInquiryState({identity:inquiryIdentity,answers:readAnswers()});
      setStorageFailed(hasUnsavedLearningProgress()||hasUnsavedInquiryProgress());
    }
  };
  const firstReadingId = knowledgeSections[0] ? `section-${knowledgeSections[0].id}` : 'section-objectives';

  useEffect(() => {
    markLessonOpened(lesson.lessonId);
    setCompletedSectionIds(getCompletedSectionsForLesson(lesson.lessonId).filter(id => lesson.sections.some(section => section.id === id)));
    setStorageFailed(hasUnsavedLearningProgress()||hasUnsavedInquiryProgress());
  }, [lesson.lessonId]);

  const handleToggleSectionCompleted = useCallback((sectionId: string) => {
    toggleSectionCompleted(lesson.lessonId, sectionId);
    const completed = getCompletedSectionsForLesson(lesson.lessonId).filter(id => lesson.sections.some(section => section.id === id));
    setCompletedSectionIds(completed);
    setStorageFailed(hasUnsavedLearningProgress()||hasUnsavedInquiryProgress());
    notify(completed.includes(sectionId) ? 'Đã đánh dấu hoàn thành mục học.' : 'Đã bỏ đánh dấu hoàn thành.');
  }, [lesson.lessonId, notify]);

  const handleNavigateTo = (elementId: string) => {
    const id = getOutlineSectionId(elementId, outline);
    const parent=knowledgeSections.find(s=>`section-${s.id}`===id);
    const locked=parent?.entryQuestion&&inquiryAnswers[parent.entryQuestion.id]!==parent.entryQuestion.answer;
    const targetId=locked?`section-${parent.id}`:elementId;
    const element = document.getElementById(targetId);
    if (!element) return;
    if (mobileToc.current) mobileToc.current.open = false;
    if (id) setActiveSectionId(targetId);
    if(targetId!==elementId)notify('Trả lời câu dẫn dắt ở đầu đề mục để mở nhánh này.');
    revealAndFocusSection(element);
  };

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1024px)');
    const closeOnDesktop = () => {
      if (!desktop.matches || !mobileToc.current?.open) return;
      const containedFocus = mobileToc.current.contains(document.activeElement);
      mobileToc.current.open = false;
      if (containedFocus) root.current?.querySelector<HTMLAnchorElement>('.ge-desktop-lesson-sidebar a[aria-current]')?.focus();
    };
    desktop.addEventListener('change', closeOnDesktop);
    return () => desktop.removeEventListener('change', closeOnDesktop);
  }, []);

  const gradeLessons = getLessonsByGrade(lesson.grade);
  const currentIndex = gradeLessons.findIndex(item => item.id.toLowerCase() === lesson.lessonId.toLowerCase());
  const prevLesson = currentIndex > 0 ? gradeLessons[currentIndex - 1] : null;
  const nextLesson = currentIndex >= 0 && currentIndex < gradeLessons.length - 1 ? gradeLessons[currentIndex + 1] : null;
  const atlasPreset = getPresetByLessonId(lesson.lessonId);
  const lessonLink = getLessonLink(lesson.lessonId);
  const landscapeLinks=[...natureLinks(lesson.lessonId),...geologyLinks(lesson.lessonId)];
  const hasWaterModel = WATER_LESSONS.includes(lesson.lessonId as typeof WATER_LESSONS[number]);
  const tocProps = { entries: outline, completedSectionIds, activeSectionId, onNavigateTo: handleNavigateTo };

  return <div ref={root} className="ge-lesson-page">
    <div className="ge-lesson-shell">
      <Breadcrumb items={[
        { label: levelMeta.title, to: `/cap-hoc/${curriculum.level}` },
        { label: `Địa lí Lớp ${lesson.grade}`, to: `/lop/${lesson.grade}` },
        { label: lesson.title },
      ]}/>
      {gradeNotice && <GradeNoticeBanner notice={gradeNotice}/>}
      <Link to={`/lop/${lesson.grade}`} className="ge-lesson-back"><ArrowLeft size={16} aria-hidden="true"/>Danh mục Lớp {lesson.grade}</Link>

      <header className="ge-lesson-hero">
        <div className="ge-lesson-meta">
          <span className="ge-lesson-grade">Địa lí Lớp {lesson.grade}</span>
          {(lesson.curriculumPath??[lesson.chapterTitle]).map(unit=><span key={unit} className="ge-lesson-chapter"><Layers size={14} aria-hidden="true"/>{unit}</span>)}
        </div>
        <h1>{typeof lesson.lessonNumber==='number'&&<>Bài {lesson.lessonNumber}. </>}{lesson.title}</h1>
        {lesson.subtitle && <p className="ge-lesson-lead">{lesson.subtitle}</p>}
        <p className="ge-lesson-status" data-status={lesson.reviewStatus}>{getOverallStatusBadge(lesson.reviewStatus)}</p>
        <div className="ge-lesson-entry-actions">
          <button type="button" className="ge-button ge-button-primary" onClick={() => handleNavigateTo(firstReadingId)}><BookOpen size={17} aria-hidden="true"/>Đọc bài<ArrowRight size={16} aria-hidden="true"/></button>
          {lesson.inquiryRevision?<button type="button" className="ge-button ge-button-quiet" onClick={()=>handleNavigateTo('section-activities')}><FileCheck2 size={17} aria-hidden="true"/>Ôn tập bài này · {lesson.activities.length} câu</button>:<Link className="ge-button ge-button-quiet" to={`/on-tap?lop=${lesson.grade}&bai=${lesson.lessonId}`}><FileCheck2 size={17} aria-hidden="true"/>Ôn tập bài này</Link>}
          <Link className="ge-lesson-review-link" to={`/on-tap?lop=${lesson.grade}`}>Ôn giữa kỳ / cuối kỳ<ArrowRight size={14} aria-hidden="true"/></Link>
        </div>
        <div className="ge-lesson-facts">
          <span><BookOpen size={14} aria-hidden="true"/>{lesson.sections.length} mục kiến thức và vận dụng</span>
          {lesson.estimatedMinutes && <span><Clock size={14} aria-hidden="true"/>Khoảng {lesson.estimatedMinutes} phút</span>}
          {lesson.contentUpdatedAt && <span><Calendar size={14} aria-hidden="true"/>Cập nhật: {new Date(`${lesson.contentUpdatedAt}T00:00:00`).toLocaleDateString('vi-VN')}</span>}
        </div>
        <LessonTextbookNote lesson={lesson}/>
        {(hasSimulation || lessonLink || atlasPreset || hasWaterModel || landscapeLinks.length>0 || erosionLesson(lesson.lessonId) || isCycleLesson(lesson.lessonId) || isCoriolisLesson(lesson.lessonId) || isOrographicLesson(lesson.lessonId) || isReasoningLesson(lesson.lessonId)) && <nav className="ge-lesson-tools" aria-label="Công cụ liên quan đến bài">
          <span>Khám phá cùng bài:</span>
          {(lessonLink || atlasPreset) && <Link to={`/atlat?lessonId=${lesson.lessonId}&from=${lesson.lessonId}`}><Map size={16} aria-hidden="true"/>{lessonLink?.buttonLabelVi ?? 'Mở bản đồ tự nhiên thế giới'}<ArrowRight size={14} aria-hidden="true"/></Link>}
          {hasSimulation && <Link to={`/trai-dat-3d?from=${lesson.lessonId}`}><Globe size={16} aria-hidden="true"/>Mở quả địa cầu 3D<ArrowRight size={14} aria-hidden="true"/></Link>}
          {landscapeLinks.map(m=><Link key={m.id} to={m.href}><Layers size={16} aria-hidden="true"/>{m.title}</Link>)}
          {erosionLesson(lesson.lessonId) && <Link to={erosionModelHref(lesson.lessonId)}><Layers size={16} aria-hidden="true"/>{EROSION_TITLE}</Link>}
          {isCycleLesson(lesson.lessonId) && <Link to={cycleModelHref(lesson.lessonId)}><Droplets size={16} aria-hidden="true"/>Vòng tuần hoàn của nước</Link>}
          {hasWaterModel && <Link to={waterModelHref(lesson.lessonId)}><Globe size={16} aria-hidden="true"/>Lưu vực và cân bằng nước<ArrowRight size={14} aria-hidden="true"/></Link>}
          {isCoriolisLesson(lesson.lessonId) && <Link to={coriolisModelHref(lesson.lessonId)}><Globe size={16} aria-hidden="true"/>Lực Coriolis<ArrowRight size={14} aria-hidden="true"/></Link>}
          {isOrographicLesson(lesson.lessonId) && <Link to={orographicModelHref(lesson.lessonId)}>Gió vượt núi<ArrowRight size={14} aria-hidden="true"/></Link>}
          {isReasoningLesson(lesson.lessonId) && <><Link to={reasoningHref(lesson.lessonId)}>Thực hành dữ liệu và lập luận<ArrowRight size={14} aria-hidden="true"/></Link><Link to={reasoningHref(lesson.lessonId,'kiem-nguon')}>Kiểm chứng nguồn<ArrowRight size={14} aria-hidden="true"/></Link></>}
        </nav>}
      </header>

      {lesson.inquiryRevision&&<div className="ge-lesson-mode-bar">
        <div><span className="ge-lesson-mode-label">Học theo từng đề mục</span><p>Đã mở {entryQuestions.filter(q=>inquiryAnswers[q.id]===q.answer).length}/{entryQuestions.length} đề mục. Đọc tình huống rồi trả lời câu gợi mở để bắt đầu.</p></div>
      </div>}
      {storageFailed && <p role="status" className="my-4 border border-[var(--color-control-border)] bg-[var(--color-primary-subtle)] p-4 text-base leading-relaxed text-[var(--color-text)]">
        Tiến độ mới đang được giữ tạm trong trang này vì trình duyệt chưa lưu được. Bạn vẫn có thể học tiếp; tải lại hoặc đóng trang có thể làm mất phần mới.
      </p>}
      <LessonLearningPath lesson={lesson} onNavigateTo={handleNavigateTo}/>

      <details ref={mobileToc} className="ge-mobile-lesson-toc" onBlur={event => {
        if (event.relatedTarget instanceof Node && !event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false;
      }} onKeyDown={event => {
        if (event.key === 'Escape' && mobileToc.current?.open) {
          event.preventDefault();
          event.stopPropagation();
          mobileToc.current.open = false;
          mobileTocSummary.current?.focus();
        }
      }}>
        <summary ref={mobileTocSummary}>
          <ListOrdered size={20} aria-hidden="true"/>
          <span><strong>Nội dung bài học</strong><span>{activeEntry?.title}</span></span>
          <ChevronDown size={18} aria-hidden="true"/>
        </summary>
        <div className="ge-mobile-lesson-toc-panel"><TableOfContents {...tocProps}/></div>
      </details>

      <div className="ge-lesson-reading-layout">
        <div className="ge-lesson-reading-column">
          <LessonObjectives objectives={lesson.objectives}/>
          {knowledgeSections.map(section => <LessonSectionView key={`${inquiryIdentity}:${section.id}`} section={section} isCompleted={completedSectionIds.includes(section.id)} onToggleCompleted={handleToggleSectionCompleted} isUnlocked={!section.entryQuestion||inquiryAnswers[section.entryQuestion.id]===section.entryQuestion.answer} onAnswerCorrect={answer=>answerEntry(section,answer)}/>)}
          {!allUnlocked&&outline.filter(entry=>!['objectives','knowledge','references'].includes(entry.kind)).map(entry=><section className="ge-lesson-tail-locked" key={entry.id} id={entry.id} aria-labelledby={`locked-${entry.id}`}><h2 id={`locked-${entry.id}`}>{entry.title}</h2><p>Trả lời đúng câu dẫn dắt ở các đề mục chính để mở phần này.</p></section>)}
          {allUnlocked&&<>
          {lesson.visualLearning && <LessonVisualLearning key={lesson.lessonId} lesson={lesson} onNavigateTo={handleNavigateTo}/>}
          {hasEarthSystems && <LessonEarthModules key={`earth-${lesson.lessonId}`} lesson={lesson} onNavigateTo={handleNavigateTo}/>}
          {lesson.sections.filter(section => section.isApplication).map(section => <LessonSectionView key={section.id} section={section} isCompleted={completedSectionIds.includes(section.id)} onToggleCompleted={handleToggleSectionCompleted}/>)}
          {!!lesson.keyTakeaways?.length && <section id="section-takeaways" className="ge-lesson-takeaways" aria-labelledby="heading-takeaways"><h2 id="heading-takeaways">Kiến thức trọng tâm</h2><ul>{lesson.keyTakeaways.map((point, index) => <li key={index}><CheckCircle2 size={16} aria-hidden="true"/><span>{point}</span></li>)}</ul></section>}
          {hasSimulation && <LessonSimulationCard lessonId={lesson.lessonId} simulationId="trai-dat-3d"/>}
          {lesson.studyGuide && <LessonStudyGuide key={lesson.lessonId} lessonId={lesson.lessonId} guide={lesson.studyGuide}/>}
          <LessonActivityBlock key={`${inquiryIdentity}:review`} activities={lesson.activities} lessonId={lesson.inquiryRevision?`${lesson.lessonId}:review:${lesson.inquiryRevision}`:lesson.lessonId} onProgressChange={() => setStorageFailed(hasUnsavedLearningProgress()||hasUnsavedInquiryProgress())}/>
          </>}
          <LessonReferences references={lesson.references} sources={lesson.sources}/>

          <nav className="ge-lesson-adjacent" aria-label="Bài trước và bài kế tiếp">
            {prevLesson ? <Link to={`/lop/${lesson.grade}/${prevLesson.id}`}><span><ArrowLeft size={15} aria-hidden="true"/>Bài trước</span><strong>{prevLesson.title}</strong></Link> : <span className="ge-lesson-adjacent-empty" aria-hidden="true"/>}
            {nextLesson ? <Link to={`/lop/${lesson.grade}/${nextLesson.id}`}><span>Bài kế tiếp<ArrowRight size={15} aria-hidden="true"/></span><strong>{nextLesson.title}</strong></Link> : <span className="ge-lesson-adjacent-empty" aria-hidden="true"/>}
          </nav>
        </div>
        <aside className="ge-desktop-lesson-sidebar"><TableOfContents {...tocProps}/></aside>
      </div>
    </div>
  </div>;
};
