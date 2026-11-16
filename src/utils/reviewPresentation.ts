import type { CaseStudy, ReviewAttempt, ReviewMCQ } from '../types/learning';
import { caseAnswerKey } from './review';

export type QuestionState = 'unanswered' | 'partial' | 'answered' | 'correct' | 'incorrect';

/** Feedback stays hidden until submission; false is a valid answered choice. */
export function getReviewQuestionState(question: ReviewMCQ | CaseStudy, answers: ReviewAttempt['answers'], submitted: boolean) {
  const isCase = 'statements' in question;
  const total = isCase ? question.statements.length : 1;
  const answered = isCase
    ? question.statements.filter(s => typeof answers[caseAnswerKey(question.id, s.id)] === 'boolean').length
    : Number(question.options.some(option => option.id === answers[question.id]));
  let status: QuestionState = !answered ? 'unanswered' : answered < total ? 'partial' : 'answered';
  if (submitted && answered === total) {
    const correct = isCase ? question.statements.every(s => answers[caseAnswerKey(question.id, s.id)] === s.answer)
      : answers[question.id] === question.answer;
    status = correct ? 'correct' : 'incorrect';
  }
  return { answered, total, status };
}
