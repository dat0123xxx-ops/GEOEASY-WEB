import assert from 'node:assert/strict';
import test from 'node:test';
import { GRADE_LEARNING_CONTENT } from '../content/learningContent';
import { caseAnswerKey, createReviewAttempt, getAttemptQuestions, restoreReviewAttempt } from './review';
import { getReviewQuestionState } from './reviewPresentation';

const bank = GRADE_LEARNING_CONTENT[8];
const attempt = createReviewAttempt(bank, {
  grade: 8, period: 'mid1', lessonIds: bank.lessons.map(l => l.lessonId),
  mode: 'exam', mcqCount: 3, caseCount: 1, durationMinutes: 30,
}, 17, 1000);
const paper = getAttemptQuestions(bank, attempt);

test('paper navigation counts false and partial answers without exposing correctness before submission', () => {
  const q = paper.mcq[0], c = paper.cases[0];
  const wrong = q.options.find(o => o.id !== q.answer)!.id;
  assert.deepEqual(getReviewQuestionState(q, {}, false), { answered: 0, total: 1, status: 'unanswered' });
  assert.equal(getReviewQuestionState(q, { [q.id]: q.answer }, false).status, 'answered');
  assert.equal(getReviewQuestionState(q, { [q.id]: wrong }, false).status, 'answered');
  assert.deepEqual(getReviewQuestionState(c, { [caseAnswerKey(c.id, c.statements[0].id)]: false }, false), { answered: 1, total: 4, status: 'partial' });
  assert.equal(getReviewQuestionState(q, { [q.id]: true }, false).answered, 0);
});

test('submitted navigation distinguishes incorrect, unattempted and partially completed evidence cases', () => {
  const q = paper.mcq[0], c = paper.cases[0];
  assert.equal(getReviewQuestionState(q, { [q.id]: q.answer }, true).status, 'correct');
  assert.equal(getReviewQuestionState(q, { [q.id]: q.options.find(o => o.id !== q.answer)!.id }, true).status, 'incorrect');
  assert.equal(getReviewQuestionState(c, {}, true).status, 'unanswered');
  const answers = Object.fromEntries(c.statements.map(s => [caseAnswerKey(c.id, s.id), s.answer]));
  assert.equal(getReviewQuestionState(c, answers, true).status, 'correct');
  const firstKey = caseAnswerKey(c.id, c.statements[0].id);
  assert.equal(getReviewQuestionState(c, { ...answers, [firstKey]: !answers[firstKey] }, true).status, 'incorrect');
  delete answers[firstKey];
  assert.equal(getReviewQuestionState(c, answers, true).status, 'partial');
});

test('shuffled explanations name the displayed answer and saved choices keep the same meaning', () => {
  const original = JSON.stringify(GRADE_LEARNING_CONTENT);
  let checked = 0, changedLetter = false;
  for (const grade of [6, 8] as const) {
    const b = GRADE_LEARNING_CONTENT[grade];
    for (const seed of [0, 1, 17, 421]) {
      const a = createReviewAttempt(b, { ...attempt.settings, grade, lessonIds: b.lessons.map(l => l.lessonId), mcqCount: 999, caseCount: 0 }, seed, 1000);
      const shuffled = getAttemptQuestions(b, a);
      for (const q of shuffled.mcq) {
        const source = b.mcq.find(item => item.id === q.id)!;
        if (!/^Chọn [ABCD]\.\s/.test(source.explanation)) continue;
        checked++;
        changedLetter ||= q.answer !== source.answer;
        assert.ok(q.explanation.startsWith(`Chọn ${q.answer}. `));
        assert.equal(q.explanation.replace(/^Chọn [ABCD]\.\s/, ''), source.explanation.replace(/^Chọn [ABCD]\.\s/, ''));
        a.answers[q.id] = q.answer;
      }
      const restored = restoreReviewAttempt(JSON.parse(JSON.stringify(a)), GRADE_LEARNING_CONTENT)!;
      assert.deepEqual(getAttemptQuestions(b, restored), shuffled);
      assert.deepEqual(restored.answers, a.answers);
    }
  }
  assert.ok(checked >= 16 && changedLetter);
  assert.equal(JSON.stringify(GRADE_LEARNING_CONTENT), original);
});
