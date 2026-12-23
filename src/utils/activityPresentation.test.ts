import test from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { ActivityChoices, ActivityFeedback } from '../components/learning/ActivityUI';
import { LessonActivityQuestion } from '../features/lessons/engine/LessonActivityBlock';
import { MCQCard, CaseStudyCard } from '../features/review/QuestionCards';
import { MapChoiceCheck } from '../features/lessons/visuals/MapSkillControls';
import { MathCheck } from '../features/lessons/visuals/VisualControls';
import { getLessonDetailContent } from '../content/lessonData';
import { GRADE_LEARNING_CONTENT } from '../content/learningContent';
import { caseAnswerKey } from './review';

const bank = GRADE_LEARNING_CONTENT[7];
const mcq = bank.mcq.find(q => q.id === 'g7-mcq-015')!;
const caseStudy = bank.caseStudies.find(q => q.id === 'g7-case-04')!;
const activity = getLessonDetailContent('geo7-b08')!.activities[0];
const noop = () => {};
const props = { index: 0, answers: {}, reveal: false, canCheck: true, sources: bank.sources, onAnswer: noop, onCheck: noop, onReset: noop };
const escape = (value: string) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#x27;');

test('shared options keep native single-choice grouping and textual checked-result markers', () => {
  const html = renderToStaticMarkup(createElement(ActivityChoices, {
    question: 'Chọn một', options: [{ id: 'a', text: 'Một' }, { id: 'b', text: 'Hai' }],
    value: 'a', correct: 'b', locked: true, onChange: noop,
  }));
  assert.match(html, /<fieldset[^>]*disabled=""/);
  const radios = [...html.matchAll(/<input[^>]+type="radio"[^>]+>/g)].map(match => match[0]);
  assert.equal(radios.length, 2);
  assert.equal(new Set(radios.map(tag => tag.match(/name="([^"]+)"/)![1])).size, 1);
  assert.equal(radios.filter(tag => tag.includes('checked=""')).length, 1);
  assert.match(html, /data-result="correct"/);
  assert.match(html, /data-result="incorrect"/);
  assert.match(html, /Đáp án đúng/);
  assert.match(html, /Chọn chưa đúng/);
});

test('lesson question keeps explanation hidden until checked, then locks choices and exposes retry', () => {
  const render = (selected: string | undefined, checked: boolean) => renderToStaticMarkup(createElement(LessonActivityQuestion, {
    activity, index: 0, selected, checked, onSelect: noop, onCheck: noop, onReset: noop,
  }));
  const empty = render(undefined, false);
  assert.match(empty, /<button[^>]*disabled=""/);
  assert.doesNotMatch(empty, /data-result="correct"|ge-activity-feedback/);
  const selected = render(String(activity.correctAnswer), false);
  assert.doesNotMatch(selected, /<button[^>]*disabled=""|<fieldset[^>]*disabled=""/);
  assert.ok(!selected.includes(escape(activity.explanation)));
  const correct = render(String(activity.correctAnswer), true);
  assert.match(correct, /<fieldset[^>]*disabled=""/);
  assert.match(correct, /data-outcome="correct"/);
  assert.ok(correct.includes(escape(activity.explanation)));
  assert.match(correct, /Làm lại câu này/);
  const wrong = render(activity.options!.find(option => String(option.id) !== String(activity.correctAnswer))!.id, true);
  assert.match(wrong, /data-outcome="incorrect"/);
});

test('exam MCQ never exposes answer or explanation before reveal and has no practice controls', () => {
  const html = renderToStaticMarkup(createElement(MCQCard, { ...props, question: mcq, canCheck: false, answers: { [mcq.id]: mcq.answer } }));
  assert.ok(!html.includes(escape(mcq.explanation)));
  assert.doesNotMatch(html, /data-result=|ge-activity-feedback|<button/);
  assert.match(html, /Đã chọn/);
  const revealed = renderToStaticMarkup(createElement(MCQCard, { ...props, question: mcq, canCheck: false, reveal: true }));
  assert.match(revealed, /Em chưa trả lời câu này/);
  assert.match(revealed, /data-result="correct"/);
  assert.ok(revealed.includes(escape(mcq.explanation)));
  assert.doesNotMatch(revealed, /<button/);
});

test('true-false practice counts false as answered and requires all statements before checking', () => {
  const partial = renderToStaticMarkup(createElement(CaseStudyCard, {
    ...props, question: caseStudy, answers: { [caseAnswerKey(caseStudy.id, caseStudy.statements[0].id)]: false },
  }));
  assert.match(partial, /Đã chọn 1\/4 ý/);
  assert.match(partial, /<button[^>]*disabled=""/);
  assert.doesNotMatch(partial, /Kết luận:|ge-activity-feedback/);
  const answers = Object.fromEntries(caseStudy.statements.map(s => [caseAnswerKey(caseStudy.id, s.id), s.answer]));
  const selected = renderToStaticMarkup(createElement(CaseStudyCard, { ...props, question: caseStudy, answers }));
  assert.match(selected, /Đã chọn 4\/4 ý/);
  assert.doesNotMatch(selected, /<button[^>]*disabled=""/);
  const revealed = renderToStaticMarkup(createElement(CaseStudyCard, { ...props, question: caseStudy, answers, reveal: true }));
  assert.match(revealed, /Đúng 4\/4 ý/);
  assert.match(revealed, /<fieldset[^>]*disabled=""/);
  assert.equal((revealed.match(/role="status"/g) ?? []).length, 1);
  for (const statement of caseStudy.statements) assert.ok(revealed.includes(escape(statement.explanation)));
});

test('unsubmitted exam case keeps every verdict hidden, including when all choices are filled', () => {
  const answers = Object.fromEntries(caseStudy.statements.map(s => [caseAnswerKey(caseStudy.id, s.id), false]));
  const html = renderToStaticMarkup(createElement(CaseStudyCard, { ...props, question: caseStudy, answers, canCheck: false }));
  assert.doesNotMatch(html, /Kết luận:|ge-tf-answer|ge-activity-feedback|<button/);
  for (const s of caseStudy.statements) assert.ok(!html.includes(escape(s.explanation)));
  const captionId = html.match(/role="region"[^>]+aria-labelledby="([^"]+)"/)?.[1];
  assert.ok(captionId);
  assert.ok(html.includes(`<caption id="${captionId}">Bảng dữ kiện: ${escape(caseStudy.title)}`));
  assert.match(html, /tabindex="0"/);
});

test('visual checks start without solutions and number entry exposes units and decimal help', () => {
  const choice = renderToStaticMarkup(createElement(MapChoiceCheck, {
    question: 'Chọn hướng', options: [{ id: 'north', label: 'Bắc' }, { id: 'south', label: 'Nam' }], value: '', onChange: noop,
    correct: 'north', explanation: 'Lời giải chỉ mở khi kiểm tra.', buttonLabel: 'Kiểm tra hướng',
  }));
  assert.match(choice, /<button[^>]*disabled=""/);
  assert.doesNotMatch(choice, /Lời giải chỉ mở|data-result=/);
  const math = renderToStaticMarkup(createElement(MathCheck, { question: 'Tính biên độ', expected: 18, unit: '°C', explanation: 'Lời giải chưa mở.' }));
  assert.match(math, /inputMode="decimal"/);
  assert.match(math, /aria-describedby="[^"]+-hint [^"]+-unit"/);
  assert.match(math, /dấu phẩy hoặc dấu chấm/);
  assert.doesNotMatch(math, /Lời giải chưa mở|Kết quả: 18/);
});

test('feedback announces the result separately from long explanations and keeps invalid input distinct', () => {
  const html = renderToStaticMarkup(createElement(ActivityFeedback, { outcome: 'incorrect', title: 'Chưa chính xác.', explanation: 'Một lời giải dài để đọc theo nhu cầu.' }));
  const announcement = html.match(/<p[^>]+role="status"[^>]*>(.*?)<\/p>/)![1];
  assert.match(announcement, /Chưa chính xác/);
  assert.doesNotMatch(announcement, /Một lời giải dài/);
  const invalid = renderToStaticMarkup(createElement(ActivityFeedback, { outcome: 'invalid', title: 'Nhập một số hợp lệ.' }));
  assert.match(invalid, /data-outcome="invalid"/);
  assert.doesNotMatch(invalid, /VÌ SAO|Đáp án/);
});
