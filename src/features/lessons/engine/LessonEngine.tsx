import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  Compass,
  FileCheck2,
  Globe,
  Layers,
  Map,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Sparkles
} from 'lucide-react';
import { Breadcrumb } from '../../../components/ui/Breadcrumb';
import { GradeNoticeBanner } from '../../../components/ui/GradeNoticeBanner';
import { LessonDetailContent, LessonReviewStatus } from '../../../types/lessonEngine';
import { TableOfContents } from './TableOfContents';
import { LessonObjectives } from './LessonObjectives';
import { LessonSectionView } from './LessonSectionView';
import { LessonSimulationCard } from './LessonSimulationCard';
import { LessonActivityBlock } from './LessonActivityBlock';
import { LessonReferences } from './LessonReferences';
import { LessonTextbookNote } from './LessonTextbookNote';
import {
  getGradeCurriculum,
  getGradeNotice,
  getLessonsByGrade
} from '../../../utils/curriculum';
import { LEVEL_METADATA } from '../../../content/curriculumData';
import {
  markLessonOpened,
  getCompletedSectionsForLesson,
  toggleSectionCompleted,
  calculateLessonProgressPercentage
} from '../../../utils/learningProgress';
import { getPresetByLessonId } from '../../atlas/maps/G01/g01.presets';
import { getLessonLink } from '../../atlas/maps/G01/g01.lessonLink';
import { useFeedback } from '../../../components/ui/InteractionFeedback';
import { LessonLearningPath, LessonVisualLearning } from '../visuals/LessonVisualLearning';
import {revealAndFocusSection,SECTION_NAVIGATED} from '../../../utils/sectionNavigation';
import { LessonEarthModules } from '../../earthSystems3d/LessonEarthModules';
import { getEarthModulesForLesson } from '../../../content/earthSystems';

interface LessonEngineProps {
  lesson: LessonDetailContent;
}

function getOverallStatusBadge(status: LessonReviewStatus) {
  switch (status) {
    case 'provisional':
      return {
        label: 'Nội dung bài · tạm duyệt nội bộ',
        bg: 'bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300 border-amber-200 dark:border-amber-800'
      };
    case 'published':
      return {
        label: 'Nội dung đã duyệt',
        bg: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800'
      };
    case 'in_review':
      return {
        label: 'Bản biên soạn · chờ giáo viên duyệt',
        bg: 'bg-sky-50 text-sky-700 dark:bg-sky-950/40 dark:text-sky-300 border-sky-200 dark:border-sky-800'
      };
    case 'needs_source':
      return {
        label: 'Thiếu tài liệu SGK đối chiếu',
        bg: 'bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300 border-amber-200 dark:border-amber-800'
      };
    case 'draft':
    default:
      return {
        label: 'Bản nháp đang biên soạn',
        bg: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300 border-slate-200 dark:border-slate-700'
      };
  }
}

export const LessonEngine: React.FC<LessonEngineProps> = ({ lesson }) => {
  const { notify } = useFeedback();
  const curriculum = getGradeCurriculum(lesson.grade);
  const levelMeta = LEVEL_METADATA[curriculum.level];
  const gradeNotice = getGradeNotice(lesson.grade);

  const [completedSectionIds, setCompletedSectionIds] = useState<string[]>([]);
  const [activeSectionId, setActiveSectionId] = useState<string>('section-objectives');

  // Learning mode preference state with localStorage persistence
  const [learningMode, setLearningMode] = useState<'detailed' | 'summary'>(() => {
    try {
      const saved = localStorage.getItem('geoeasy_learning_mode_pref');
      if (saved === 'detailed' || saved === 'summary') return saved;
    } catch {}
    return 'detailed';
  });

  useEffect(() => {
    try {
      localStorage.setItem('geoeasy_learning_mode_pref', learningMode);
    } catch {}
  }, [learningMode]);

  // Mark lesson opened & sync completed sections
  useEffect(() => {
    markLessonOpened(lesson.lessonId);
    setCompletedSectionIds(getCompletedSectionsForLesson(lesson.lessonId).filter(id => lesson.sections.some(section => section.id === id)));
  }, [lesson.lessonId]);

  const handleToggleSectionCompleted = useCallback(
    (sectionId: string) => {
      toggleSectionCompleted(lesson.lessonId, sectionId);
      const completed = getCompletedSectionsForLesson(lesson.lessonId).filter(id => lesson.sections.some(section => section.id === id));
      setCompletedSectionIds(completed);
      notify(completed.includes(sectionId) ? 'Đã đánh dấu hoàn thành mục học.' : 'Đã bỏ đánh dấu hoàn thành.');
    },
    [lesson.lessonId, notify]
  );

  const handleNavigateTo = (elementId: string) => {
    setActiveSectionId(elementId);
    const el = document.getElementById(elementId);
    if (el) {
      revealAndFocusSection(el);
    }
  };
  useEffect(()=>{
    const update=(event:Event)=>{
      const id=(event as CustomEvent<{id:string}>).detail?.id;if(!id)return;
      if(id==='section-earth-model')setActiveSectionId('section-earth-systems');
      else if(lesson.sections.some(section=>`section-${section.id}`===id)||['section-objectives','section-earth-systems','section-visual-learning','section-simulation','section-activities','section-references'].includes(id))setActiveSectionId(id);
    };
    document.addEventListener(SECTION_NAVIGATED,update);return()=>document.removeEventListener(SECTION_NAVIGATED,update);
  },[lesson.lessonId]);

  // Find previous and next lesson within the same grade
  const gradeLessons = getLessonsByGrade(lesson.grade);
  const currentIndex = gradeLessons.findIndex((l) => l.id.toLowerCase() === lesson.lessonId.toLowerCase());
  const prevLesson = currentIndex > 0 ? gradeLessons[currentIndex - 1] : null;
  const nextLesson = currentIndex >= 0 && currentIndex < gradeLessons.length - 1 ? gradeLessons[currentIndex + 1] : null;

  const progressPercent = lesson.sections.length ? Math.round(completedSectionIds.length / lesson.sections.length * 100) : 0;
  const hasSimulation = lesson.relatedSimulationIds?.includes('trai-dat-3d');
  const hasEarthSystems = getEarthModulesForLesson(lesson.lessonId).length>0;
  const atlasPreset = getPresetByLessonId(lesson.lessonId);
  const lessonLink = getLessonLink(lesson.lessonId);
  const statusBadge = getOverallStatusBadge(lesson.reviewStatus);

  return (
    <div className="w-full py-8 sm:py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Breadcrumb Navigation */}
        <Breadcrumb
          items={[
            { label: levelMeta.title, to: `/cap-hoc/${curriculum.level}` },
            { label: `Địa lí Lớp ${lesson.grade}`, to: `/lop/${lesson.grade}` },
            { label: lesson.title }
          ]}
        />

        {/* Mandatory Continuous Notice for Grades 11 and 12 */}
        {gradeNotice && <GradeNoticeBanner notice={gradeNotice} />}

        {/* Back Link to Grade Catalog */}
        <div className="flex items-center justify-between">
          <Link
            to={`/lop/${lesson.grade}`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#367EC7] dark:text-[#79B9F2] hover:underline"
          >
            <ArrowLeft size={16} />
            <span>Quay lại danh mục Lớp {lesson.grade}</span>
          </Link>

        </div>

        {/* Main Lesson Hero Card */}
        <div className="p-6 sm:p-10 rounded-[28px] bg-white dark:bg-[#152E45] border border-[#DDE6EA] dark:border-[#315066] shadow-[0_8px_30px_rgba(59,83,116,0.06)] space-y-6">
          <div className="flex flex-wrap items-center gap-2.5 text-xs">
            <span className="px-3 py-1 rounded-full font-bold bg-[#367EC7]/10 dark:bg-[#79B9F2]/20 text-[#367EC7] dark:text-[#79B9F2]">
              Địa lí Lớp {lesson.grade}
            </span>
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#F0F5F8] dark:bg-[#0C1F31] text-[#607284] dark:text-[#B1C6D6] font-medium">
              <Layers size={12} />
              {lesson.chapterTitle}
            </span>
            <span className={`px-2.5 py-1 rounded-full font-semibold border ${statusBadge.bg}`}>
              {statusBadge.label}
            </span>
          </div>

          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#3B5374] dark:text-[#E9F4FC] tracking-tight leading-tight">
              {lesson.title}
            </h1>
            {lesson.subtitle && (
              <p className="text-base sm:text-lg text-[#367EC7] dark:text-[#79B9F2] font-medium">
                {lesson.subtitle}
              </p>
            )}
          </div>

          <LessonTextbookNote lesson={lesson}/>
          <div className="ge-lesson-review-actions"><Link className="ge-button ge-button-primary" to={`/on-tap?lop=${lesson.grade}&bai=${lesson.lessonId}`}><FileCheck2 size={16} />Ôn tập bài này</Link><Link className="ge-button ge-button-quiet" to={`/on-tap?lop=${lesson.grade}`}>Ôn giữa kỳ / cuối kỳ<ArrowRight size={15} /></Link>{lesson.contentUpdatedAt && <span>Cập nhật: {new Date(`${lesson.contentUpdatedAt}T00:00:00`).toLocaleDateString('vi-VN')}</span>}</div>
          {/* Learning Mode Switcher Bar (Canva-inspired aesthetic) */}
          <div className="p-3.5 rounded-2xl bg-[#F0F5F8] dark:bg-[#0C1F31] border border-[#DDE6EA] dark:border-[#315066] flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs font-bold text-[#3B5374] dark:text-[#E9F4FC]">
              <Sparkles size={16} className="text-[#367EC7] dark:text-[#79B9F2]" />
              <span>Chế độ hiển thị bài học:</span>
            </div>
            <div role="group" aria-label="Chế độ hiển thị bài học" className="flex items-center gap-1.5 w-full sm:w-auto">
              <button
                type="button"
                onClick={() => setLearningMode('detailed')}
                aria-pressed={learningMode === 'detailed'}
                className={`flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  learningMode === 'detailed'
                    ? 'bg-[#367EC7] text-white shadow-xs'
                    : 'bg-white dark:bg-[#152E45] text-[#607284] dark:text-[#B1C6D6] hover:text-[#3B5374] dark:hover:text-white border border-[#DDE6EA] dark:border-[#315066]'
                }`}
              >
                <BookOpen size={14} />
                <span>Học chi tiết</span>
              </button>
              <button
                type="button"
                onClick={() => setLearningMode('summary')}
                aria-pressed={learningMode === 'summary'}
                className={`flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  learningMode === 'summary'
                    ? 'bg-[#1E7051] text-white shadow-xs'
                    : 'bg-white dark:bg-[#152E45] text-[#607284] dark:text-[#B1C6D6] hover:text-[#3B5374] dark:hover:text-white border border-[#DDE6EA] dark:border-[#315066]'
                }`}
              >
                <Sparkles size={14} />
                <span>Ghi nhớ nhanh</span>
              </button>
            </div>
          </div>

          {/* Quick Atlas G01 Integration Button */}
          {lessonLink && (
            <div className="p-4 sm:p-5 rounded-2xl bg-[#E0F0F6] dark:bg-[#15344d] border border-[#79B9F2]/60 dark:border-[#1c4d73] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-[#367EC7] text-white flex items-center justify-center shrink-0 shadow-xs">
                  <Map size={20} />
                </div>
                <div className="space-y-0.5 min-w-0">
                  <div className="text-[11px] font-bold text-[#367EC7] dark:text-[#79B9F2] uppercase tracking-wider">
                    Bản đồ Tự nhiên Thế giới (G01) · Liên kết SGK
                  </div>
                  <div className="text-xs sm:text-sm text-[#3B5374] dark:text-[#E9F4FC] font-medium line-clamp-1">
                    {lessonLink.descriptionVi}
                  </div>
                </div>
              </div>

              <Link
                to={`/atlat?lessonId=${lesson.lessonId}&from=${lesson.lessonId}`}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#367EC7] hover:bg-[#2868ab] text-white text-xs sm:text-sm font-bold shadow-xs transition-all shrink-0"
              >
                <Map size={16} />
                <span>{lessonLink.buttonLabelVi}</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          )}

          {/* Progress Bar Widget */}
          <div className="p-4 rounded-2xl bg-[#F9FBFA] dark:bg-[#0C1F31] border border-[#DDE6EA] dark:border-[#315066] space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-[#3B5374] dark:text-[#E9F4FC] flex items-center gap-1.5">
                <CheckCircle2 size={14} className="text-[#367EC7] dark:text-[#79B9F2]" />
                <span>Tiến độ học tập bài này</span>
              </span>
              <span className="font-bold text-[#367EC7] dark:text-[#79B9F2]">
                {completedSectionIds.length}/{lesson.sections.length} mục hoàn thành ({progressPercent}%)
              </span>
            </div>
            <div className="w-full h-2 rounded-full bg-[#DDE6EA] dark:bg-[#315066] overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#367EC7] to-[#B8FF70] transition-all duration-300 rounded-full"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        </div>

        <LessonLearningPath lesson={lesson} onNavigateTo={handleNavigateTo}/>
        <details className="ge-mobile-lesson-toc"><summary>Nội dung bài học <span>{lesson.sections.filter(section=>!section.isApplication).length} mục chính</span></summary><TableOfContents sections={lesson.sections} activities={lesson.activities} completedSectionIds={completedSectionIds} activeSectionId={activeSectionId} hasSimulation={hasSimulation} hasVisual={!!lesson.visualLearning} hasEarthSystems={hasEarthSystems} onNavigateTo={handleNavigateTo}/></details>

        {/* 2-Column Responsive Layout: Content + Sticky Sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Main Content Column */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* 1. Objectives */}
            <LessonObjectives objectives={lesson.objectives}/>

            {/* 2. Knowledge Sections */}
            <div className="space-y-6">
              {lesson.sections.filter(section=>!section.isApplication).map((section) => (
                <LessonSectionView
                  key={section.id}
                  section={section}
                  isCompleted={completedSectionIds.includes(section.id)}
                  onToggleCompleted={handleToggleSectionCompleted}
                  learningMode={learningMode}
                />
              ))}
            </div>

            {lesson.visualLearning&&<LessonVisualLearning key={lesson.lessonId} lesson={lesson} onNavigateTo={handleNavigateTo}/>}
            {hasEarthSystems&&<LessonEarthModules key={`earth-${lesson.lessonId}`} lesson={lesson} onNavigateTo={handleNavigateTo}/>}
            {lesson.sections.filter(section=>section.isApplication).map(section=><LessonSectionView key={section.id} section={section} isCompleted={completedSectionIds.includes(section.id)} onToggleCompleted={handleToggleSectionCompleted} learningMode={learningMode}/>)}

            {lesson.keyTakeaways && <section className="ge-lesson-takeaways"><h2>Nhớ nhanh sau bài học</h2><ul>{lesson.keyTakeaways.map((point,index)=><li key={index}><CheckCircle2 size={15}/><span>{point}</span></li>)}</ul></section>}

            {/* 3. 3D Simulation Card if applicable */}
            {hasSimulation && (
              <LessonSimulationCard
                lessonId={lesson.lessonId}
                simulationId="trai-dat-3d"
              />
            )}

            {/* 4. Learning Activities (3 types) */}
            <LessonActivityBlock
              activities={lesson.activities}
              lessonId={lesson.lessonId}
            />

            {/* 5. References */}
            <LessonReferences
              references={lesson.references}
              sources={lesson.sources}
            />

            {/* Previous / Next Lesson Navigation within Grade */}
            <div className="pt-6 border-t border-[#DDE6EA] dark:border-[#315066] grid grid-cols-1 sm:grid-cols-2 gap-4">
              {prevLesson ? (
                <Link
                  to={`/lop/${lesson.grade}/${prevLesson.id}`}
                  className="p-4 rounded-xl border border-[#DDE6EA] dark:border-[#315066] hover:border-[#367EC7] dark:hover:border-[#79B9F2] bg-white dark:bg-[#152E45] group transition-all"
                >
                  <div className="text-xs text-[#607284] dark:text-[#B1C6D6] mb-1">
                    ← Bài trước
                  </div>
                  <div className="text-sm font-bold text-[#3B5374] dark:text-[#E9F4FC] group-hover:text-[#367EC7] dark:group-hover:text-[#79B9F2] line-clamp-1">
                    {prevLesson.title}
                  </div>
                </Link>
              ) : (
                <div />
              )}

              {nextLesson ? (
                <Link
                  to={`/lop/${lesson.grade}/${nextLesson.id}`}
                  className="p-4 rounded-xl border border-[#DDE6EA] dark:border-[#315066] hover:border-[#367EC7] dark:hover:border-[#79B9F2] bg-white dark:bg-[#152E45] group transition-all text-right"
                >
                  <div className="text-xs text-[#607284] dark:text-[#B1C6D6] mb-1">
                    Bài kế tiếp →
                  </div>
                  <div className="text-sm font-bold text-[#3B5374] dark:text-[#E9F4FC] group-hover:text-[#367EC7] dark:group-hover:text-[#79B9F2] line-clamp-1">
                    {nextLesson.title}
                  </div>
                </Link>
              ) : (
                <div />
              )}
            </div>

          </div>

          {/* Sticky Sidebar Column */}
          <aside className="ge-desktop-lesson-sidebar lg:col-span-4 sticky top-28 space-y-6">
            <TableOfContents
              sections={lesson.sections}
              activities={lesson.activities}
              completedSectionIds={completedSectionIds}
              activeSectionId={activeSectionId}
              hasSimulation={hasSimulation}
              hasVisual={!!lesson.visualLearning}
              hasEarthSystems={hasEarthSystems}
              onNavigateTo={handleNavigateTo}
            />

            {/* Quick 3D Launcher Callout in Sidebar if available */}
            {hasSimulation && (
              <div className="p-5 rounded-2xl bg-[#EAF6F1] dark:bg-[#123023] border border-[#A5DEC4]/70 dark:border-[#1E5039] text-xs space-y-3">
                <div className="font-bold text-[#1E7051] dark:text-[#78D3AB] flex items-center gap-1.5">
                  <Globe size={15} />
                  <span>Trực quan Trái Đất 3D</span>
                </div>
                <p className="text-[#1E7051] dark:text-[#97E4C2] leading-relaxed">
                  Khám phá kinh tuyến gốc, đường Xích đạo và đo tọa độ trực tiếp trên mô hình thật.
                </p>
                <Link
                  to={`/trai-dat-3d?from=${lesson.lessonId}`}
                  className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#1E7051] hover:bg-[#16583f] text-white font-bold transition-colors"
                >
                  <Globe size={13} />
                  <span>Mở quả địa cầu 3D</span>
                </Link>
              </div>
            )}
            {/* Quick Atlas G01 Launcher Callout in Sidebar if available */}
            {atlasPreset && (
              <div className="p-5 rounded-2xl bg-[#E0F0F6] dark:bg-[#15344d] border border-[#79B9F2]/60 dark:border-[#1c4d73] text-xs space-y-3">
                <div className="font-bold text-[#367EC7] dark:text-[#79B9F2] flex items-center gap-1.5">
                  <Map size={15} />
                  <span>Bản đồ Tự nhiên G01</span>
                </div>
                <p className="text-[#3B5374] dark:text-[#B1C6D6] leading-relaxed">
                  {atlasPreset.subtitle}
                </p>
                <Link
                  to={`/atlat?lessonId=${lesson.lessonId}&from=${lesson.lessonId}`}
                  className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#367EC7] hover:bg-[#2868ab] text-white font-bold transition-colors shadow-xs"
                >
                  <Map size={13} />
                  <span>{lessonLink?.buttonLabelVi ?? 'Mở bản đồ tự nhiên thế giới'}</span>
                </Link>
              </div>
            )}
          </aside>

        </div>

      </div>
    </div>
  );
};
