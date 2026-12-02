import test from 'node:test';
import assert from 'node:assert/strict';
import {GRADE_LEARNING_CONTENT} from '../content/learningContent';
import {getLessonDetailContent} from '../content/lessonData';
import {buildLessonNarration, splitNarrationText} from './lessonNarration';
import {getStudyPoints, withoutListMarker} from './studyPoints';
import type {LessonDetailContent, LessonSection} from '../types/lessonEngine';

const original = getLessonDetailContent('geo6-b03')!;
const fixture = (): LessonDetailContent => ({...original,
  objectives: ['MỤC TIÊU CÔNG KHAI'], keyTakeaways: ['TỔNG KẾT BÍ MẬT'],
  sections: original.sections.filter(s => !s.isApplication).slice(0, 2).map((section, i): LessonSection => ({...section,
    detailedContent: {paragraphs: [`CHI TIẾT BÍ MẬT ${i}`]},
    summaryContent: {summaryPoints: [`Ý CHÍNH BÍ MẬT ${i}`], quickTable: {headers: ['Cột'], rows: [[`Ô BẢNG BÍ MẬT ${i}`]]}, coreRule: `QUY TẮC BÍ MẬT ${i}`},
    subsections: [{title: `Nhánh ${i}`, paragraphs: [`NHÁNH CHI TIẾT ${i}`], summaryPoints: [`NHÁNH TÓM TẮT ${i}`]}],
    example: `VÍ DỤ BÍ MẬT ${i}`,
    entryQuestion: {...section.entryQuestion!, id: `entry-${i}`, preparation: `Thông tin nền ${i}`, prompt: `Câu hỏi dẫn dắt ${i}?`,
      options: [{id: 'A', text: 'Lựa chọn A'}, {id: 'B', text: 'Lựa chọn B'}], answer: 'B', hint: 'GỢI Ý ẨN', explanation: 'ĐÁP ÁN BÍ MẬT'},
  })).concat([{...original.sections[0], id: 'application', title: 'Vận dụng', isApplication: true, entryQuestion: undefined,
    detailedContent: {paragraphs: ['VẬN DỤNG BÍ MẬT']}, summaryContent: {summaryPoints: ['VẬN DỤNG BÍ MẬT']}, subsections: undefined, example: undefined}]),
  activities: [{...original.activities[0], question: 'CÂU ÔN TẬP BÍ MẬT', explanation: 'LỜI GIẢI ÔN TẬP KHÔNG ĐỌC'}],
});
const spoken = (lesson: LessonDetailContent, mode: 'detailed' | 'summary', answers: Record<string, string>) => buildLessonNarration(lesson, mode, answers).map(s => s.text).join(' ');

test('locked and wrong answers read only the introduction and entry prompts, never hidden theory, hints or solutions', () => {
  const lesson = fixture(), before = structuredClone(lesson);
  const attempts: Record<string, string>[] = [{}, {'entry-0': 'A'}];
  for (const mode of ['detailed', 'summary'] as const) for (const answers of attempts) {
    const text = spoken(lesson, mode, answers);
    assert.match(text, /MỤC TIÊU CÔNG KHAI/);
    assert.match(text, /Thông tin nền 0.*Câu hỏi dẫn dắt 0.*Lựa chọn A.*Lựa chọn B/);
    assert.doesNotMatch(text, /BÍ MẬT|GỢI Ý ẨN|NHÁNH CHI TIẾT|NHÁNH TÓM TẮT|KHÔNG ĐỌC/);
  }
  assert.deepEqual(lesson, before);
});

test('partial unlock respects the selected view; application and review appear only after every gate is correct', () => {
  const lesson = fixture();
  const partial = spoken(lesson, 'summary', {'entry-0': 'B'});
  assert.match(partial, /Ý CHÍNH BÍ MẬT 0.*NHÁNH TÓM TẮT 0.*Ô BẢNG BÍ MẬT 0.*QUY TẮC BÍ MẬT 0.*VÍ DỤ BÍ MẬT 0/);
  assert.doesNotMatch(partial, /CHI TIẾT BÍ MẬT|Ý CHÍNH BÍ MẬT 1|VẬN DỤNG BÍ MẬT|TỔNG KẾT BÍ MẬT|CÂU ÔN TẬP BÍ MẬT/);
  const full = spoken(lesson, 'detailed', {'entry-0': 'B', 'entry-1': 'B'});
  assert.match(full, /CHI TIẾT BÍ MẬT 0.*NHÁNH CHI TIẾT 0.*VÍ DỤ BÍ MẬT 0.*CHI TIẾT BÍ MẬT 1/);
  assert.match(full, /VẬN DỤNG BÍ MẬT.*TỔNG KẾT BÍ MẬT.*CÂU ÔN TẬP BÍ MẬT/);
  assert.doesNotMatch(full, /Ý CHÍNH BÍ MẬT|Ô BẢNG BÍ MẬT|LỜI GIẢI ÔN TẬP KHÔNG ĐỌC|ĐÁP ÁN BÍ MẬT/);
});

test('all 196 lessons have readable main sections, subheadings, examples and review prompts in both views', () => {
  let count = 0;
  for (const bank of Object.values(GRADE_LEARNING_CONTENT)) for (const item of bank.lessons) {
    const lesson = getLessonDetailContent(item.lessonId)!;
    const answers = Object.fromEntries(lesson.sections.flatMap(s => s.entryQuestion ? [[s.entryQuestion.id, s.entryQuestion.answer]] : []));
    for (const mode of ['detailed', 'summary'] as const) {
      const text = spoken(lesson, mode, answers);
      const has = (value: string) => assert(text.includes(withoutListMarker(value).replace(/\s+/gu, ' ').trim()), `${item.lessonId}/${mode}: ${value}`);
      has(lesson.title);
      for (const section of lesson.sections) {
        has(section.title);
        const ideas = mode === 'summary'
          ? section.summaryContent?.summaryPoints ?? section.keyTakeaways ?? []
          : section.detailedContent?.paragraphs ?? section.paragraphs ?? [];
        for (const point of ideas.flatMap(getStudyPoints)) has(point);
        for (const part of section.subsections ?? []) {
          has(part.title);
          for (const point of (mode === 'summary' ? part.summaryPoints : part.paragraphs).flatMap(getStudyPoints)) has(point);
        }
        for (const point of (section.example ? getStudyPoints(section.example) : [])) has(point);
      }
      for (const activity of lesson.activities) has(activity.question);
    }
    count++;
  }
  assert.equal(count, 196);
});

test('utterance splitting preserves Vietnamese words, decimal numbers and abbreviations', () => {
  const text = '  - Khoảng cách TP. Hồ Chí Minh là 123,45 km; diện tích là 4.567 km².  Việt Nam có  hai mùa. ';
  const parts = splitNarrationText(text, 40);
  assert(parts.length > 1);
  assert(parts.every(p => p.length <= 40));
  assert.equal(parts.join(' '), withoutListMarker(text).replace(/\s+/gu, ' ').trim());
  assert.deepEqual(splitNarrationText('   '), []);
});
