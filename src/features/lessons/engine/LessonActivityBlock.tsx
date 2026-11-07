import React, { useState, useEffect } from 'react';
import {
  HelpCircle,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Sparkles,
  Info,
  ShieldCheck,
  Award
} from 'lucide-react';
import { LearningActivity, ActivityType, ContentReviewStatus } from '../../../types/lessonEngine';
import { saveQuizResult, getSavedQuizResult } from '../../../utils/learningProgress';

interface LessonActivityBlockProps {
  activities: LearningActivity[];
  lessonId: string;
}

function getActivityTypeMeta(type: ActivityType) {
  switch (type) {
    case 'multiple_choice':
      return {
        label: 'Trắc nghiệm 1 đáp án',
        bg: 'bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-300'
      };
    case 'true_false':
      return {
        label: 'Đúng hay Sai',
        bg: 'bg-purple-50 text-purple-700 dark:bg-purple-950/40 dark:text-purple-300'
      };
    case 'geo_identification':
      return {
        label: 'Nhận biết khái niệm & vị trí',
        bg: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300'
      };
  }
}

function getReviewStatusMeta(status: ContentReviewStatus) {
  switch (status) {
    case 'published':
      return {
        label: 'Câu hỏi đã thẩm định',
        bg: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-200'
      };
    case 'in_review':
      return {
        label: 'Bản thẩm định chờ đối chiếu SGK',
        bg: 'bg-sky-100 text-sky-800 dark:bg-sky-900/60 dark:text-sky-200'
      };
    case 'needs_source':
    case 'draft':
    default:
      return {
        label: 'Bản thử nghiệm định dạng',
        bg: 'bg-amber-100 text-amber-800 dark:bg-amber-900/60 dark:text-amber-200'
      };
  }
}

export const LessonActivityBlock: React.FC<LessonActivityBlockProps> = ({
  activities,
  lessonId
}) => {
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string | boolean>>({});
  const [checkedQuestions, setCheckedQuestions] = useState<Record<string, boolean>>({});

  // Restore saved quiz results on mount if available
  useEffect(() => {
    const saved = getSavedQuizResult(lessonId);
    if (saved && saved.answers) {
      setSelectedAnswers(saved.answers);
      const checked: Record<string, boolean> = {};
      Object.keys(saved.answers).forEach((k) => {
        checked[k] = true;
      });
      setCheckedQuestions(checked);
    }
  }, [lessonId]);

  if (activities.length === 0) {
    return null;
  }

  const handleSelectOption = (activityId: string, optionId: string | boolean) => {
    // If already checked, prevent modification until reset
    if (checkedQuestions[activityId]) return;

    setSelectedAnswers((prev) => ({
      ...prev,
      [activityId]: optionId
    }));
  };

  const handleCheckQuestion = (activity: LearningActivity) => {
    const currentAnswer = selectedAnswers[activity.id];
    if (currentAnswer === undefined) return;

    const nextChecked = {
      ...checkedQuestions,
      [activity.id]: true
    };
    setCheckedQuestions(nextChecked);

    // Calculate score across all checked
    let score = 0;
    activities.forEach((act) => {
      const ans = selectedAnswers[act.id];
      if (ans !== undefined && String(ans) === String(act.correctAnswer)) {
        score++;
      }
    });

    saveQuizResult(lessonId, score, activities.length, selectedAnswers);
  };

  const handleResetQuestion = (activityId: string) => {
    setSelectedAnswers((prev) => {
      const next = { ...prev };
      delete next[activityId];
      return next;
    });
    setCheckedQuestions((prev) => {
      const next = { ...prev };
      delete next[activityId];
      return next;
    });
  };

  const handleResetAll = () => {
    setSelectedAnswers({});
    setCheckedQuestions({});
    saveQuizResult(lessonId, 0, activities.length, {});
  };

  // Calculate overall completion & score
  const totalChecked = Object.keys(checkedQuestions).length;
  let correctCount = 0;
  activities.forEach((act) => {
    if (checkedQuestions[act.id] && String(selectedAnswers[act.id]) === String(act.correctAnswer)) {
      correctCount++;
    }
  });

  return (
    <section
      id="section-activities"
      aria-labelledby="heading-activities"
      className="p-6 sm:p-8 rounded-[24px] bg-white dark:bg-[#152E45] border border-[#DDE6EA] dark:border-[#315066] shadow-[0_4px_24px_rgba(59,83,116,0.04)] space-y-6"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#DDE6EA]/70 dark:border-[#315066]/70">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400">
              <HelpCircle size={18} />
            </div>
            <h3
              id="heading-activities"
              className="text-xl sm:text-2xl font-bold text-[#3B5374] dark:text-[#E9F4FC] tracking-tight"
            >
              Hoạt động luyện tập & Củng cố kiến thức
            </h3>
          </div>
          <p className="text-xs text-[#607284] dark:text-[#B1C6D6] pl-4">
            Khung 3 dạng hoạt động học tập: Trắc nghiệm, Đúng/Sai, và Nhận biết khái niệm.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          {totalChecked > 0 && (
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EAF6F1] dark:bg-[#133527] text-[#1E7051] dark:text-[#78D3AB] text-xs font-bold">
              <Award size={14} />
              <span>
                Đã làm đúng: {correctCount}/{totalChecked}
              </span>
            </div>
          )}
          {totalChecked > 0 && (
            <button
              type="button"
              onClick={handleResetAll}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold text-[#607284] hover:text-[#367EC7] dark:hover:text-[#79B9F2] transition-colors"
              title="Làm lại toàn bộ câu hỏi"
            >
              <RotateCcw size={12} />
              <span>Làm lại tất cả</span>
            </button>
          )}
        </div>
      </div>

      {/* Verification Notice */}
      <div className="p-4 rounded-xl bg-[#F0F7FB] dark:bg-[#0E253A] border border-[#CDE5F6] dark:border-[#1E4566] text-xs text-[#3B5374] dark:text-[#B8D5EB] flex items-start gap-2.5">
        <Info size={16} className="text-[#367EC7] dark:text-[#79B9F2] shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          <strong>Lưu ý kiểm duyệt:</strong> Mọi câu hỏi luyện tập đều được gắn nhãn trạng thái thẩm định rõ ràng kèm nguồn tài liệu đối chiếu. GEOEASY tuân thủ nguyên tắc không tạo câu hỏi giả định chưa được kiểm định sư phạm.
        </p>
      </div>

      {/* Activity Cards List */}
      <div className="space-y-6">
        {activities.map((act, index) => {
          const typeMeta = getActivityTypeMeta(act.type);
          const reviewMeta = getReviewStatusMeta(act.reviewStatus);
          const isChecked = checkedQuestions[act.id] === true;
          const selected = selectedAnswers[act.id];
          const isCorrect = isChecked && String(selected) === String(act.correctAnswer);

          return (
            <div
              key={act.id}
              className={`p-5 sm:p-6 rounded-2xl border transition-all ${
                isChecked
                  ? isCorrect
                    ? 'border-emerald-300 dark:border-emerald-700 bg-emerald-50/30 dark:bg-emerald-950/20'
                    : 'border-rose-300 dark:border-rose-700 bg-rose-50/30 dark:bg-rose-950/20'
                  : 'border-[#DDE6EA] dark:border-[#315066] bg-[#F9FBFA] dark:bg-[#0C1F31]'
              } space-y-4`}
            >
              {/* Question Meta */}
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-[#3B5374] dark:text-[#E9F4FC]">
                    Câu {index + 1}
                  </span>
                  <span aria-hidden="true" className="text-[#607284]">·</span>
                  <span className={`px-2 py-0.5 rounded-full font-semibold ${typeMeta.bg}`}>
                    {typeMeta.label}
                  </span>
                </div>

                <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${reviewMeta.bg}`}>
                  {reviewMeta.label}
                </span>
              </div>

              {/* Question Text */}
              <h4 className="text-sm sm:text-base font-bold text-[#17202B] dark:text-[#E4EEF6] leading-relaxed">
                {act.question}
              </h4>

              {/* Options selection */}
              <div className="space-y-2 pt-1">
                {act.options?.map((opt) => {
                  const isOptionSelected = String(selected) === String(opt.id);
                  const isThisCorrect = String(opt.id) === String(act.correctAnswer);

                  let optionStyle = 'border-[#DDE6EA] dark:border-[#315066] bg-white dark:bg-[#152E45] text-[#3B5374] dark:text-[#E9F4FC] hover:border-[#367EC7]';

                  if (isChecked) {
                    if (isThisCorrect) {
                      optionStyle = 'border-emerald-500 bg-emerald-100/60 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-100 font-bold';
                    } else if (isOptionSelected) {
                      optionStyle = 'border-rose-500 bg-rose-100/60 dark:bg-rose-950/60 text-rose-900 dark:text-rose-100';
                    } else {
                      optionStyle = 'border-[#DDE6EA] dark:border-[#315066] opacity-50 bg-white dark:bg-[#152E45]';
                    }
                  } else if (isOptionSelected) {
                    optionStyle = 'border-[#367EC7] bg-[#EBF5FB] dark:bg-[#1C3D5A] text-[#367EC7] dark:text-[#79B9F2] font-bold shadow-xs';
                  }

                  return (
                    <button
                      key={String(opt.id)}
                      type="button"
                      disabled={isChecked}
                      aria-pressed={isOptionSelected}
                      onClick={() => handleSelectOption(act.id, opt.id)}
                      className={`w-full flex items-start gap-3 p-3.5 rounded-xl border text-left text-xs sm:text-sm transition-all ${optionStyle}`}
                    >
                      <span className="w-5 h-5 rounded-full border border-current flex items-center justify-center shrink-0 font-bold text-xs mt-0.5">
                        {opt.label}
                      </span>
                      <span className="flex-1">{opt.text}</span>
                      {isOptionSelected && <CheckCircle2 size={16} className="ge-success-icon shrink-0" aria-hidden="true" />}
                    </button>
                  );
                })}
              </div>

              {/* Check Action / Feedback Banner */}
              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                {!isChecked ? (
                  <button
                    type="button"
                    disabled={selected === undefined}
                    onClick={() => handleCheckQuestion(act)}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-[#367EC7] disabled:bg-[#367EC7]/40 text-white font-bold text-xs transition-colors shadow-xs"
                  >
                    <CheckCircle2 size={14} />
                    <span>Kiểm tra kết quả</span>
                  </button>
                ) : (
                  <div role="status" className="ge-content-switch flex items-center gap-2">
                    {isCorrect ? (
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                        <CheckCircle2 size={16} />
                        <span>Chính xác! Hoan hô bạn.</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-600 dark:text-rose-400">
                        <XCircle size={16} />
                        <span>Chưa chính xác, hãy đọc phần giải thích bên dưới.</span>
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => handleResetQuestion(act.id)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#607284] hover:text-[#367EC7] dark:hover:text-[#79B9F2] ml-2"
                    >
                      <RotateCcw size={12} />
                      <span>Làm lại</span>
                    </button>
                  </div>
                )}

                {act.verificationSource && (
                  <span className="text-[11px] text-[#607284] dark:text-[#B1C6D6] italic">
                    Nguồn: {act.verificationSource}
                  </span>
                )}
              </div>

              {/* Explanation Reveal */}
              {isChecked && (
                <div className="ge-content-switch p-4 rounded-xl bg-white dark:bg-[#152E45] border border-[#DDE6EA] dark:border-[#315066] space-y-1.5 text-xs">
                  <div className="font-bold text-[#3B5374] dark:text-[#E9F4FC] flex items-center gap-1.5">
                    <Sparkles size={13} className="text-[#367EC7] dark:text-[#79B9F2]" />
                    <span>Giải thích chi tiết:</span>
                  </div>
                  <p className="text-[#476282] dark:text-[#C5DCED] leading-relaxed">
                    {act.explanation}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};
