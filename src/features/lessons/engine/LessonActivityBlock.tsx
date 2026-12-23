import React, { useState, useEffect, useRef } from 'react';
import { CheckCircle2, RotateCcw } from 'lucide-react';
import { LearningActivity } from '../../../types/lessonEngine';
import { saveQuizResult, getSavedQuizResult } from '../../../utils/learningProgress';
import { ActivityChoices, ActivityStatus, useActivityResetFocus } from '../../../components/learning/ActivityUI';
import {getLessonById} from '../../../utils/curriculum';
import {ChoiceQuestionFeedback,QuestionHint,QuestionLessonLinks,useQuestionSupport} from '../../../components/learning/QuestionSupport';

interface LessonActivityBlockProps {
  activities: LearningActivity[];
  lessonId: string;
  onProgressChange?: () => void;
}

export function LessonActivityQuestion({ activity, index, selected, checked, onSelect, onCheck, onReset, lessonId }: {
  activity: LearningActivity;
  index: number;
  selected?: string | boolean;
  checked: boolean;
  onSelect: (value: string) => void;
  onCheck: () => void;
  onReset: () => void;
  lessonId?:string;
}) {
  const focus = useActivityResetFocus(checked);
  const correct = String(selected) === String(activity.correctAnswer);
  const support=useQuestionSupport(checked,correct);
  const answer = activity.options?.find(option => String(option.id) === String(activity.correctAnswer));
  const typeLabel = activity.type === 'true_false' ? 'Đúng hay sai' : activity.type === 'geo_identification' ? 'Nhận biết khái niệm và vị trí' : 'Trắc nghiệm một đáp án';
  const reviewLabel = activity.reviewStatus === 'published' ? 'Câu hỏi đã thẩm định' : activity.reviewStatus === 'in_review' ? 'Chờ giáo viên duyệt' : 'Bản thử nghiệm định dạng';
  return <article className="ge-lesson-practice-card" aria-label={`Câu ${index + 1}`}>
    <div className="ge-lesson-practice-meta"><strong>CÂU {index + 1} · {typeLabel}</strong><span>{reviewLabel}</span></div>
    <ActivityChoices inputRef={focus.ref} question={activity.question}
      options={(activity.options ?? []).map(option => ({ id: option.id, letter: option.label, text: option.text }))}
      value={selected === undefined ? undefined : String(selected)} onChange={onSelect} locked={checked}
      correct={support.showSolution ? String(activity.correctAnswer) : undefined} incorrect={checked&&!correct}/>
    <div className="ge-activity-actions">
      <ActivityStatus answered={selected === undefined ? 0 : 1} checked={checked} solutionShown={support.showSolution}/>
      <button type="button" className={`ge-button ${checked ? 'ge-button-quiet' : 'ge-button-primary'}`}
        disabled={!checked && selected === undefined} onClick={checked ? () => { focus.request(); onReset(); } : onCheck}>
        {checked ? <RotateCcw size={15} aria-hidden="true"/> : <CheckCircle2 size={15} aria-hidden="true"/>}
        {checked ? 'Làm lại câu này' : 'Kiểm tra kết quả'}
      </button>
      {!checked&&<button type="button" className="ge-button ge-button-quiet" aria-expanded={support.hintOpen} aria-controls={support.hintId} onClick={support.toggleHint}>{support.hintOpen?'Ẩn gợi ý':'Em cần gợi ý'}</button>}
    </div>
    {!checked&&<QuestionHint id={support.hintId} open={support.hintOpen} hint={activity.feedback?.hint||activity.hint}/>}
    <ChoiceQuestionFeedback checked={checked} correct={correct} showSolution={support.showSolution} selected={selected}
      answer={`Đáp án: ${answer ? `${answer.label} · ${answer.text}` : String(activity.correctAnswer)}`} explanation={activity.explanation}
      feedback={activity.feedback} hint={activity.hint} onSolution={support.toggleSolution}/>
    {checked&&lessonId&&<QuestionLessonLinks lessonIds={[lessonId.split(':')[0]]} sectionIds={activity.sectionIds}/>}
    {activity.verificationSource && <p className="ge-lesson-practice-source">Nguồn: {activity.verificationSource}</p>}
  </article>;
}

export const LessonActivityBlock: React.FC<LessonActivityBlockProps> = ({
  activities,
  lessonId,
  onProgressChange
}) => {
  const heading = useRef<HTMLHeadingElement>(null);
  const resetAllFocus = useRef(false);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string | boolean>>({});
  const [checkedQuestions, setCheckedQuestions] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const saved = getSavedQuizResult(lessonId);
    const validIds = new Set(activities.map(activity => activity.id));
    const answers = Object.fromEntries(Object.entries(saved?.answers || {}).filter(([id]) => validIds.has(id)));
    setSelectedAnswers(answers);
    setCheckedQuestions(Object.fromEntries((saved?.checkedIds || Object.keys(answers)).filter(id => validIds.has(id)).map(id => [id, true])));
  }, [lessonId, activities]);

  useEffect(() => {
    if (resetAllFocus.current) {
      resetAllFocus.current = false;
      heading.current?.focus({ preventScroll: true });
    }
  }, [selectedAnswers, checkedQuestions]);

  if (activities.length === 0) return null;

  const persist = (answers: Record<string, string | boolean>, checked: Record<string, boolean>) => {
    const ids = activities.filter(activity => checked[activity.id]).map(activity => activity.id);
    const score = activities.filter(activity => checked[activity.id] && String(answers[activity.id]) === String(activity.correctAnswer)).length;
    saveQuizResult(lessonId, score, activities.length, answers, ids);
    onProgressChange?.();
  };
  const handleSelectOption = (id: string, option: string | boolean) => {
    if (checkedQuestions[id]) return;
    const answers = { ...selectedAnswers, [id]: option };
    setSelectedAnswers(answers);
    persist(answers, checkedQuestions);
  };
  const handleCheckQuestion = (activity: LearningActivity) => {
    if (selectedAnswers[activity.id] === undefined) return;
    const checked = { ...checkedQuestions, [activity.id]: true };
    setCheckedQuestions(checked);
    persist(selectedAnswers, checked);
  };
  const handleResetQuestion = (id: string) => {
    const answers = { ...selectedAnswers }, checked = { ...checkedQuestions };
    delete answers[id]; delete checked[id];
    setSelectedAnswers(answers); setCheckedQuestions(checked); persist(answers, checked);
  };
  const handleResetAll = () => {
    resetAllFocus.current = true;
    setSelectedAnswers({}); setCheckedQuestions({}); persist({}, {});
  };
  const wrongIds=activities.filter(activity=>checkedQuestions[activity.id]&&String(selectedAnswers[activity.id])!==String(activity.correctAnswer)).map(activity=>activity.id);
  const handleRetryWrong=()=>{
    const answers={...selectedAnswers},checked={...checkedQuestions};
    for(const id of wrongIds){delete answers[id];delete checked[id];}
    resetAllFocus.current=true;setSelectedAnswers(answers);setCheckedQuestions(checked);persist(answers,checked);
  };

  // Keep the existing per-question persistence and score calculation.
  const totalChecked = Object.keys(checkedQuestions).length;
  const curriculumLesson=getLessonById(lessonId.split(':')[0]);
  let correctCount = 0;
  activities.forEach((act) => {
    if (checkedQuestions[act.id] && String(selectedAnswers[act.id]) === String(act.correctAnswer)) {
      correctCount++;
    }
  });

  return <section id="section-activities" aria-labelledby="heading-activities" className="ge-lesson-practice">
    <div className="ge-lesson-practice-header">
      <div><h2 id="heading-activities" ref={heading} tabIndex={-1}>Em tự kiểm tra</h2>
        <p>Chọn đáp án rồi kiểm tra. Khi còn nhầm, em có thể đọc gợi ý, thử lại hoặc mở lời giải.</p>
      </div>
      <div className="ge-lesson-practice-summary">
        <strong>Đã kiểm tra {totalChecked}/{activities.length} câu{totalChecked > 0 ? ` · đúng ${correctCount}/${totalChecked}` : ''}</strong>
        <button type="button" className="ge-button ge-button-quiet" onClick={handleResetAll}
          disabled={Object.keys(selectedAnswers).length === 0 && totalChecked === 0}>
          <RotateCcw size={14} aria-hidden="true"/>Làm lại tất cả câu hỏi
        </button>
        <button type="button" className="ge-button ge-button-quiet" disabled={!wrongIds.length} onClick={handleRetryWrong}>Làm lại câu sai{wrongIds.length?` (${wrongIds.length})`:''}</button>
      </div>
    </div>
    <p className="ge-lesson-practice-note">Câu hỏi tự luyện do GEOEASY biên soạn, đang chờ giáo viên duyệt.{curriculumLesson&&activities.some(a=>a.feedback)&&<> <a href={`/on-tap?lop=${curriculumLesson.grade}&bai=${curriculumLesson.id}`}>Luyện thêm trắc nghiệm và đúng – sai theo bài</a>.</>}</p>
    <div className="ge-lesson-practice-list">{activities.map((activity, index) => <LessonActivityQuestion
      key={activity.id} activity={activity} index={index} selected={selectedAnswers[activity.id]} lessonId={lessonId}
      checked={checkedQuestions[activity.id] === true} onSelect={option => handleSelectOption(activity.id, option)}
      onCheck={() => handleCheckQuestion(activity)} onReset={() => handleResetQuestion(activity.id)}/>)}</div>
  </section>;
};
