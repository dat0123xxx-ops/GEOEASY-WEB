import React,{useEffect,useRef} from 'react';
import {
  CheckCircle2,
  Circle,
  FileText,
  Info,
  Layers,
  Sparkles,
  ShieldCheck,
  AlertCircle,
  Clock,
  Table as TableIcon
} from 'lucide-react';
import { LessonSection, LessonReviewStatus } from '../../../types/lessonEngine';
import { LearningTable } from '../../../components/learning/LearningTable';
import { SourceLink } from '../../../components/learning/SourceLink';
import { getLessonSubsections } from '../../../utils/lessonOutline';
import { revealAndFocusSection } from '../../../utils/sectionNavigation';
import {LessonEntryQuestion} from './LessonEntryQuestion';

interface LessonSectionViewProps {
  section: LessonSection;
  isCompleted: boolean;
  onToggleCompleted: (sectionId: string) => void;
  learningMode: 'detailed' | 'summary';
  isUnlocked?:boolean;
  onAnswerCorrect?:(answer:string)=>void;
}

function getStatusBadge(status: LessonReviewStatus) {
  switch (status) {
    case 'published':
      return {
        label: 'Nội dung đã duyệt',
        bg: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800'
      };
    case 'in_review':
      return {
        label: 'Chờ giáo viên duyệt',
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

export const LessonSectionView: React.FC<LessonSectionViewProps> = ({
  section,
  isCompleted,
  onToggleCompleted,
  learningMode,
  isUnlocked,
  onAnswerCorrect
}) => {
  const statusBadge = getStatusBadge(section.reviewStatus);

  // Active content based on mode
  const detailed = section.detailedContent;
  const summary = section.summaryContent;

  const activeParagraphs = learningMode === 'detailed'
    ? (detailed?.paragraphs || section.paragraphs)
    : undefined;

  const activeConcepts = learningMode === 'detailed'
    ? (detailed?.concepts || section.concepts)
    : undefined;

  const activeTakeaways = learningMode === 'detailed'
    ? (detailed?.keyTakeaways || section.keyTakeaways)
    : undefined;

  const summaryPoints = summary?.summaryPoints || section.keyTakeaways || [];
  const parts = getLessonSubsections(section);
  const unlocked=!section.entryQuestion||isUnlocked===true;
  const content=useRef<HTMLDivElement>(null),wasUnlocked=useRef(unlocked);
  useEffect(()=>{
    if(unlocked&&!wasUnlocked.current)content.current?.focus({preventScroll:true});
    wasUnlocked.current=unlocked;
  },[unlocked]);

  return (
    <article
      id={`section-${section.id}`}
      aria-labelledby={`heading-${section.id}`}
      className="ge-lesson-section"
      data-completed={isCompleted&&unlocked}
      data-locked={!unlocked||undefined}
    >
      {/* Header Row */}
      <div className="ge-lesson-section-heading">
        <div className="ge-lesson-heading-copy space-y-1">
          <div className="flex items-center gap-2">
            <span aria-hidden="true" className={`w-2.5 h-2.5 rounded-[var(--ge-radius-control)] shrink-0 ${learningMode === 'summary' ? 'bg-[var(--color-primary-subtle)]' : 'bg-[var(--color-primary-subtle)] dark:bg-[var(--color-primary-subtle)]'}`} />
            <h2
              id={`heading-${section.id}`}
              className="ge-lesson-section-title ge-chip-label ge-chip-small"
            >
              {section.title}
            </h2>
          </div>
          {section.curriculumSourceNote && (
            <p className="text-xs text-[var(--color-heading)] dark:text-[var(--color-heading)] pl-4">
              {section.curriculumSourceNote}
            </p>
          )}
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          {(section.reviewStatus==='draft'||section.reviewStatus==='needs_source')&&<span className={`px-2.5 py-1 rounded-[var(--ge-radius-control)] text-xs font-semibold border ${statusBadge.bg}`}>
            {statusBadge.label}
          </span>}
          <span className={`px-2.5 py-1 rounded-[var(--ge-radius-control)] text-xs font-bold ${
            learningMode === 'summary'
              ? 'bg-[var(--color-primary-subtle)]/10 text-[var(--color-heading)] dark:text-[var(--color-heading)]'
              : 'bg-[var(--color-primary-subtle)]/10 text-[var(--color-heading)] dark:text-[var(--color-heading)]'
          }`}>
            {section.isApplication?'Em thử vận dụng':learningMode === 'summary' ? 'Ghi nhớ nhanh' : 'Kiến thức'}
          </span>
        </div>
      </div>

      {/* Mandatory Unverified/Needs Source Notice Callout */}
      {(section.reviewStatus === 'needs_source' || section.reviewStatus === 'draft') && (
        <div className="p-4 rounded-[var(--ge-radius-panel)] bg-[var(--color-primary-subtle)] dark:bg-[var(--color-primary-subtle)] border border-[var(--color-border)] dark:border-[var(--color-border)] text-xs text-[var(--color-heading)] dark:text-[var(--color-heading)] flex items-start gap-2.5">
          <Info size={16} className="text-[var(--color-heading)] dark:text-[var(--color-heading)] shrink-0 mt-0.5" />
          <div className="space-y-1">
            <div className="font-bold text-[var(--color-heading)] dark:text-[var(--color-heading)]">
              Nội dung đang được biên soạn đối với phần chưa được duyệt
            </div>
            <p className="leading-relaxed">
              {section.unverifiedNotice ||
                'Nội dung chi tiết đang được rà soát, đối chiếu với sách giáo khoa và tiếp tục hoàn thiện. GEOEASY tuân thủ nguyên tắc không tự sinh kiến thức phỏng đoán.'}
            </p>
          </div>

        </div>
      )}

      {section.entryQuestion&&<LessonEntryQuestion key={section.entryQuestion.id} question={section.entryQuestion} unlocked={unlocked} onCorrect={answer=>onAnswerCorrect?.(answer)}/>}
      {!unlocked&&<div className="ge-lesson-locked-outline"><p>{parts.length?'Nội dung đang khóa. Các nhánh trong đề mục:':'Trả lời đúng câu hỏi ở trên để mở kiến thức và ví dụ.'}</p>{parts.map(part=><h3 key={part.id} id={part.id}>{part.title}</h3>)}{parts.length>0&&<a href={`#section-${section.id}`}>Trở về câu hỏi mở đề mục</a>}</div>}
      {unlocked&&<div className="ge-lesson-unlocked" ref={content} tabIndex={-1} aria-label={`Nội dung ${section.title}`}>
      {parts.length > 1 && <details className="ge-lesson-part-navigation">
        <summary>Trong mục này ({parts.length} phần)</summary>
        <nav aria-label={`Các phần trong ${section.title}`}><ol>{parts.map(part => <li key={part.id}>
          <a href={`#${part.id}`} onClick={event => {
            if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
            const target = document.getElementById(part.id);
            if (!target) return;
            event.preventDefault();
            revealAndFocusSection(target);
          }}>{part.title}</a>
        </li>)}</ol></nav>
      </details>}

      {/* ================= CHẾ ĐỘ 2: GHI NHỚ NHANH ================= */}
      {learningMode === 'summary' && (
        <div key="summary" className="ge-content-switch space-y-6">
          {/* Summary Box */}
          <div className="ge-lesson-summary-box space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--color-heading)] dark:text-[var(--color-heading)]">
              <Sparkles size={15} />
              <span>Tóm tắt ý chính cốt lõi</span>
            </div>
            <ul className="ge-lesson-summary-points space-y-2">
              {summaryPoints.map((point, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="font-bold text-[var(--color-heading)] dark:text-[var(--color-heading)] mt-0.5">▪</span>
                  <span className="leading-relaxed font-medium">{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {section.subsections?.map((part,index)=><section key={index} id={parts[index].id} aria-labelledby={`heading-${parts[index].id}`} className="ge-lesson-subsection"><h3 id={`heading-${parts[index].id}`}>{part.title}</h3><ul className="ge-lesson-subsummary">{part.summaryPoints.map((point,i)=><li key={i}>{point}</li>)}</ul></section>)}

          {/* Quick Comparison Table if available */}
          {summary?.quickTable && (
            <div className="space-y-3">
              <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[var(--color-heading)] dark:text-[var(--color-heading)]">
                <TableIcon size={14} />
                <span>Bảng so sánh nhanh</span>
              </div>
              <LearningTable title={`Bảng so sánh nhanh — ${section.title}`}
                columns={summary.quickTable.headers} rows={summary.quickTable.rows}
                scrollClassName="ge-lesson-table-scroll"/>
            </div>
          )}

          {/* Core Rule Callout */}
          {summary?.coreRule && (
            <div className="p-4 rounded-[var(--ge-radius-panel)] bg-[var(--color-primary-subtle)] dark:bg-[var(--color-primary-subtle)] border border-[var(--color-border)]/40 dark:border-[var(--color-border)] flex items-center gap-3">
              <div className="w-8 h-8 rounded-[var(--ge-radius-control)] bg-[var(--color-primary-subtle)]/10 dark:bg-[var(--color-primary-subtle)]/20 text-[var(--color-heading)] dark:text-[var(--color-heading)] flex items-center justify-center shrink-0 font-black text-sm">
                !
              </div>
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--color-heading)] dark:text-[var(--color-heading)]">
                  Quy tắc ghi nhớ
                </div>
                <div className="text-xs sm:text-sm font-bold text-[var(--color-heading)] dark:text-[var(--color-heading)]">
                  {summary.coreRule}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ================= CHẾ ĐỘ 1: HỌC CHI TIẾT ================= */}
      {learningMode === 'detailed' && (
        <div key="detailed" className="ge-content-switch space-y-6">
          {/* Concepts definition list if present */}
          {activeConcepts && activeConcepts.length > 0 && (
            <div className="space-y-3 pt-1">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--color-heading)] dark:text-[var(--color-heading)] flex items-center gap-1.5">
                <Layers size={14} />
                <span>Khái niệm và đặc điểm cốt lõi</span>
              </h4>
              <div className="grid grid-cols-1 gap-3">
                {activeConcepts.map((concept, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-[var(--ge-radius-panel)] bg-[var(--color-primary-subtle)] dark:bg-[var(--color-primary-subtle)] border border-[var(--color-border)] dark:border-[var(--color-border)] space-y-1.5 hover:border-[var(--color-border)]/40 transition-colors"
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <h5 className="text-sm font-bold text-[var(--color-heading)] dark:text-[var(--color-heading)]">
                        {concept.term}
                      </h5>
                      {concept.keyCharacteristic && (
                        <span className="text-[11px] font-medium text-[var(--color-heading)] dark:text-[var(--color-heading)] bg-white dark:bg-[var(--color-primary-subtle)] px-2 py-0.5 rounded-[var(--ge-radius-control)] border border-[var(--color-border)] dark:border-[var(--color-border)]">
                          {concept.keyCharacteristic}
                        </span>
                      )}
                    </div>
                    <p className="ge-lesson-prose">
                      {concept.definition}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Paragraphs if present */}
          {activeParagraphs && activeParagraphs.length > 0 && (
            <div className="ge-lesson-prose space-y-4">
              {activeParagraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          )}

          {section.subsections?.map((part,index)=><section key={index} id={parts[index].id} aria-labelledby={`heading-${parts[index].id}`} className="ge-lesson-subsection"><h3 id={`heading-${parts[index].id}`}>{part.title}</h3><div className="ge-lesson-prose space-y-4">{part.paragraphs.map((paragraph,i)=><p key={i}>{paragraph}</p>)}</div></section>)}

          {/* Key Takeaways */}
          {activeTakeaways && activeTakeaways.length > 0 && (
            <div className="p-4 rounded-[var(--ge-radius-panel)] bg-[var(--color-primary-subtle)]/70 dark:bg-[var(--color-primary-subtle)]/40 border border-[var(--color-border)]/60 dark:border-[var(--color-border)] space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-[var(--color-heading)] dark:text-[var(--color-heading)] flex items-center gap-1.5">
                <Sparkles size={14} />
                <span>Kết luận trọng tâm</span>
              </div>
              <ul className="ge-lesson-summary-points space-y-2">
                {activeTakeaways.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="font-bold">·</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {section.example&&<aside className="ge-lesson-example"><h3>Ví dụ minh họa</h3><p>{section.example}</p></aside>}
      {section.sourceReferences && section.sourceReferences.length > 0 && (
        <details className="ge-section-source-details"><summary>Nguồn của mục ({section.sourceReferences.length})<span className="sr-only">: {section.title}</span></summary><div className="ge-section-sources">{section.sourceReferences.map((source,index)=>source.url?<SourceLink key={index} href={source.url}>{source.title}</SourceLink>:<span key={index}>{source.title}</span>)}</div></details>
      )}
      {/* Footer completion action */}
      <div className="ge-lesson-completion">
        <span className="text-xs text-[var(--color-heading)] dark:text-[var(--color-heading)]">
          {isCompleted ? 'Bạn đã đánh dấu hoàn thành mục này' : 'Đánh dấu sau khi đã đọc và nắm vững'}
        </span>
        <button
          type="button"
          onClick={() => onToggleCompleted(section.id)}
          aria-pressed={isCompleted}
          className={`ge-button ${isCompleted ? 'ge-button-primary' : 'ge-button-quiet'}`}
        >
          {isCompleted ? (
            <>
              <CheckCircle2 size={14} className="ge-success-icon" />
              <span>Đã hoàn thành</span>
            </>
          ) : (
            <>
              <Circle size={14} />
              <span>Đánh dấu hoàn thành</span>
            </>
          )}
        </button>
      </div>
      </div>}
    </article>
  );
};
