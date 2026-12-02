import type {LessonDetailContent, LessonSection} from '../types/lessonEngine';
import {getStudyPoints, withoutListMarker} from './studyPoints';

export interface NarrationSegment {
  text: string;
  label: string;
}

// Short utterances avoid the long-utterance limits of some mobile speech engines.
// Split at word boundaries, without changing the lesson's wording or numbers.
export function splitNarrationText(text: string, limit = 220): string[] {
  let remaining = withoutListMarker(text).replace(/\s+/gu, ' ').trim();
  const chunks: string[] = [];
  while (remaining.length > limit) {
    let end = remaining.lastIndexOf(' ', limit);
    if (end < 1) end = remaining.indexOf(' ', limit);
    if (end < 1) break;
    chunks.push(remaining.slice(0, end));
    remaining = remaining.slice(end).trimStart();
  }
  if (remaining) chunks.push(remaining);
  return chunks;
}

/** Read the selected view, never locked theory, answers, hidden hints or feedback. */
export function buildLessonNarration(
  lesson: LessonDetailContent,
  mode: 'detailed' | 'summary',
  answers: Readonly<Record<string, string>>,
): NarrationSegment[] {
  const result: NarrationSegment[] = [];
  const add = (label: string, ...items: (string | undefined)[]) => {
    for (const item of items) if (item) {
      for (const text of splitNarrationText(item)) result.push({label, text});
    }
  };
  const points = (label: string, items: readonly string[] = []) => {
    for (const point of items.flatMap(getStudyPoints)) add(label, point);
  };
  const knowledge = lesson.sections.filter(section => !section.isApplication);
  const unlocked = (section: LessonSection) => !section.entryQuestion || answers[section.entryQuestion.id] === section.entryQuestion.answer;
  const allUnlocked = knowledge.every(unlocked);
  const readSection = (section: LessonSection) => {
    const label = section.title;
    add(label, section.title);
    if (!unlocked(section)) {
      const question = section.entryQuestion!;
      add(label, question.preparation, question.prompt);
      for (const option of question.options) add(label, `${option.id}. ${option.text}`);
      add(label, 'Trả lời đúng câu dẫn dắt để mở nội dung của đề mục này.');
      return;
    }
    if (mode === 'summary') {
      points(label, section.summaryContent?.summaryPoints ?? section.keyTakeaways);
      for (const part of section.subsections ?? []) {
        add(label, part.title);
        points(label, part.summaryPoints);
      }
      const table = section.summaryContent?.quickTable;
      if (table) {
        add(label, 'Bảng so sánh nhanh.');
        for (const row of table.rows) {
          row.forEach((cell, i) => add(label, `${table.headers[i] ?? ''}: ${cell}`));
        }
      }
      add(label, section.summaryContent?.coreRule);
    } else {
      for (const concept of section.detailedContent?.concepts ?? section.concepts ?? []) {
        add(label, concept.term, concept.keyCharacteristic);
        points(label, [concept.definition]);
      }
      points(label, section.detailedContent?.paragraphs ?? section.paragraphs);
      for (const part of section.subsections ?? []) {
        add(label, part.title);
        points(label, part.paragraphs);
      }
      points(label, section.detailedContent?.keyTakeaways ?? section.keyTakeaways);
    }
    if (section.example) {
      add(label, 'Ví dụ minh họa.');
      points(label, [section.example]);
    }
  };

  add(lesson.title, `Địa lí lớp ${lesson.grade}. ${lesson.title}`, lesson.subtitle);
  if (lesson.objectives.length) {
    add('Mục tiêu bài học', 'Bài này giúp em hiểu gì?');
    points('Mục tiêu bài học', lesson.objectives);
  }
  for (const section of knowledge) readSection(section);
  if (allUnlocked) {
    for (const section of lesson.sections.filter(section => section.isApplication)) readSection(section);
    if (lesson.keyTakeaways?.length) {
      add('Kiến thức trọng tâm', 'Kiến thức trọng tâm.');
      points('Kiến thức trọng tâm', lesson.keyTakeaways);
    }
    if (lesson.activities.length) {
      add('Ôn tập bài này', 'Ôn tập bài này. Em tự chọn đáp án trong bài học.');
      lesson.activities.forEach((activity, i) => {
        add('Ôn tập bài này', `Câu ${i + 1}. ${activity.question}`);
        for (const option of activity.options ?? []) add('Ôn tập bài này', `${option.label}. ${option.text}`);
      });
    }
  }
  return result;
}
