import React from 'react';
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
import { LessonSection, ContentReviewStatus } from '../../../types/lessonEngine';

interface LessonSectionViewProps {
  section: LessonSection;
  isCompleted: boolean;
  onToggleCompleted: (sectionId: string) => void;
  learningMode: 'detailed' | 'summary';
}

function getStatusBadge(status: ContentReviewStatus) {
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
  learningMode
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

  return (
    <article
      id={`section-${section.id}`}
      aria-labelledby={`heading-${section.id}`}
      className={`p-6 sm:p-8 rounded-[24px] bg-white dark:bg-[#152E45] border transition-all duration-200 shadow-[0_4px_24px_rgba(59,83,116,0.04)] space-y-6 ${
        isCompleted
          ? 'border-emerald-300 dark:border-emerald-700/60'
          : 'border-[#DDE6EA] dark:border-[#315066]'
      }`}
    >
      {/* Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#DDE6EA]/70 dark:border-[#315066]/70">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className={`w-2.5 h-2.5 rounded-full ${learningMode === 'summary' ? 'bg-[#1E7051]' : 'bg-[#367EC7] dark:bg-[#79B9F2]'}`} />
            <h2
              id={`heading-${section.id}`}
              className="text-xl sm:text-2xl font-bold text-[#3B5374] dark:text-[#E9F4FC] tracking-tight"
            >
              {section.title}
            </h2>
          </div>
          {section.curriculumSourceNote && (
            <p className="text-xs text-[#607284] dark:text-[#B1C6D6] pl-4">
              {section.curriculumSourceNote}
            </p>
          )}
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          {(section.reviewStatus==='draft'||section.reviewStatus==='needs_source')&&<span className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${statusBadge.bg}`}>
            {statusBadge.label}
          </span>}
          <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${
            learningMode === 'summary'
              ? 'bg-[#1E7051]/10 text-[#1E7051] dark:text-[#78D3AB]'
              : 'bg-[#367EC7]/10 text-[#367EC7] dark:text-[#79B9F2]'
          }`}>
            {section.isApplication?'Em thử vận dụng':learningMode === 'summary' ? 'Ghi nhớ nhanh' : 'Kiến thức'}
          </span>
        </div>
      </div>

      {/* Mandatory Unverified/Needs Source Notice Callout */}
      {(section.reviewStatus === 'needs_source' || section.reviewStatus === 'draft') && (
        <div className="p-4 rounded-xl bg-[#F0F7FB] dark:bg-[#0E253A] border border-[#CDE5F6] dark:border-[#1E4566] text-xs text-[#3B5374] dark:text-[#B8D5EB] flex items-start gap-2.5">
          <Info size={16} className="text-[#367EC7] dark:text-[#79B9F2] shrink-0 mt-0.5" />
          <div className="space-y-1">
            <div className="font-bold text-[#1E3E62] dark:text-[#E4F1FA]">
              Nội dung đang được biên soạn đối với phần chưa được duyệt
            </div>
            <p className="leading-relaxed">
              {section.unverifiedNotice ||
                'Nội dung chi tiết đang được rà soát, đối chiếu với sách giáo khoa và tiếp tục hoàn thiện. GEOEASY tuân thủ nguyên tắc không tự sinh kiến thức phỏng đoán.'}
            </p>
          </div>

        </div>
      )}

      {/* ================= CHẾ ĐỘ 2: GHI NHỚ NHANH ================= */}
      {learningMode === 'summary' && (
        <div key="summary" className="ge-content-switch space-y-6">
          {/* Summary Box */}
          <div className="p-5 rounded-2xl bg-[#EAF6F1]/80 dark:bg-[#123023]/60 border border-[#A5DEC4] dark:border-[#1E5039] space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1E7051] dark:text-[#78D3AB]">
              <Sparkles size={15} />
              <span>Tóm tắt ý chính cốt lõi</span>
            </div>
            <ul className="space-y-2 text-sm text-[#1E7051] dark:text-[#97E4C2]">
              {summaryPoints.map((point, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="font-bold text-[#1E7051] dark:text-[#78D3AB] mt-0.5">▪</span>
                  <span className="leading-relaxed font-medium">{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {section.subsections?.map((part,index)=><section key={index} className="ge-lesson-subsection"><h3>{part.title}</h3><ul className="ge-lesson-subsummary">{part.summaryPoints.map((point,i)=><li key={i}>{point}</li>)}</ul></section>)}

          {/* Quick Comparison Table if available */}
          {summary?.quickTable && (
            <div className="space-y-3">
              <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#367EC7] dark:text-[#79B9F2]">
                <TableIcon size={14} />
                <span>Bảng so sánh nhanh</span>
              </div>
              <div className="overflow-x-auto rounded-xl border border-[#DDE6EA] dark:border-[#315066] bg-white dark:bg-[#0C1F31]">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-[#F0F5F8] dark:bg-[#152E45] border-b border-[#DDE6EA] dark:border-[#315066] text-[#3B5374] dark:text-[#E9F4FC] font-bold">
                      {summary.quickTable.headers.map((th, idx) => (
                        <th key={idx} className="p-3.5">{th}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#DDE6EA] dark:divide-[#315066] text-[#476282] dark:text-[#C5DCED]">
                    {summary.quickTable.rows.map((row, rIdx) => (
                      <tr key={rIdx} className="hover:bg-[#F9FBFA] dark:hover:bg-[#122A40]/50 transition-colors">
                        {row.map((cell, cIdx) => (
                          <td key={cIdx} className={`p-3.5 ${cIdx === 0 ? 'font-bold text-[#3B5374] dark:text-[#E9F4FC]' : ''}`}>
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Core Rule Callout */}
          {summary?.coreRule && (
            <div className="p-4 rounded-xl bg-[#F0F7FB] dark:bg-[#0E253A] border border-[#367EC7]/40 dark:border-[#315066] flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-[#367EC7]/10 dark:bg-[#79B9F2]/20 text-[#367EC7] dark:text-[#79B9F2] flex items-center justify-center shrink-0 font-black text-sm">
                !
              </div>
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#367EC7] dark:text-[#79B9F2]">
                  Quy tắc ghi nhớ
                </div>
                <div className="text-xs sm:text-sm font-bold text-[#3B5374] dark:text-[#E9F4FC]">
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
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#367EC7] dark:text-[#79B9F2] flex items-center gap-1.5">
                <Layers size={14} />
                <span>Khái niệm và đặc điểm cốt lõi</span>
              </h4>
              <div className="grid grid-cols-1 gap-3">
                {activeConcepts.map((concept, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-[#F9FBFA] dark:bg-[#0C1F31] border border-[#DDE6EA] dark:border-[#315066] space-y-1.5 hover:border-[#367EC7]/40 transition-colors"
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <h5 className="text-sm font-bold text-[#3B5374] dark:text-[#E9F4FC]">
                        {concept.term}
                      </h5>
                      {concept.keyCharacteristic && (
                        <span className="text-[11px] font-medium text-[#367EC7] dark:text-[#79B9F2] bg-white dark:bg-[#152E45] px-2 py-0.5 rounded-md border border-[#DDE6EA] dark:border-[#315066]">
                          {concept.keyCharacteristic}
                        </span>
                      )}
                    </div>
                    <p className="text-xs sm:text-sm text-[#476282] dark:text-[#C5DCED] leading-relaxed">
                      {concept.definition}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Paragraphs if present */}
          {activeParagraphs && activeParagraphs.length > 0 && (
            <div className="space-y-3 text-sm sm:text-base text-[#476282] dark:text-[#C5DCED] leading-relaxed">
              {activeParagraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          )}

          {section.subsections?.map((part,index)=><section key={index} className="ge-lesson-subsection"><h3>{part.title}</h3><div className="space-y-3 text-sm sm:text-base text-[#476282] dark:text-[#C5DCED] leading-relaxed">{part.paragraphs.map((paragraph,i)=><p key={i}>{paragraph}</p>)}</div></section>)}

          {/* Key Takeaways */}
          {activeTakeaways && activeTakeaways.length > 0 && (
            <div className="p-4 rounded-xl bg-[#EAF6F1]/70 dark:bg-[#123023]/40 border border-[#A5DEC4]/60 dark:border-[#1E5039] space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-[#1E7051] dark:text-[#78D3AB] flex items-center gap-1.5">
                <Sparkles size={14} />
                <span>Kết luận trọng tâm</span>
              </div>
              <ul className="space-y-1 text-xs sm:text-sm text-[#1E7051] dark:text-[#97E4C2]">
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

      {section.sourceReferences && section.sourceReferences.length > 0 && (
        <details className="ge-section-source-details"><summary>Nguồn của mục ({section.sourceReferences.length})</summary><div className="ge-section-sources">{section.sourceReferences.map((source,index)=>source.url?<a key={index} href={source.url} target="_blank" rel="noreferrer">{source.title} ↗</a>:<span key={index}>{source.title}</span>)}</div></details>
      )}
      {/* Footer completion action */}
      <div className="pt-4 border-t border-[#DDE6EA]/70 dark:border-[#315066]/70 flex flex-wrap gap-3 items-center justify-between">
        <span className="text-xs text-[#607284] dark:text-[#B1C6D6]">
          {isCompleted ? 'Bạn đã đánh dấu hoàn thành mục này' : 'Đánh dấu sau khi đã đọc và nắm vững'}
        </span>
        <button
          type="button"
          onClick={() => onToggleCompleted(section.id)}
          aria-pressed={isCompleted}
          className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
            isCompleted
              ? 'bg-emerald-600 text-white hover:bg-emerald-700 shadow-xs'
              : 'bg-white dark:bg-[#152E45] text-[#3B5374] dark:text-[#E9F4FC] border border-[#DDE6EA] dark:border-[#315066] hover:border-[#367EC7] dark:hover:border-[#79B9F2]'
          }`}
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
    </article>
  );
};
