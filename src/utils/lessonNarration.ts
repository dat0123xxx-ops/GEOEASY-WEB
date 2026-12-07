import type {LessonDetailContent, LessonSection, ReportOutlineItem} from '../types/lessonEngine';
import {getStudyPoints, withoutListMarker} from './studyPoints';
import {readingPoints, readingGroups} from './lessonReadingContent';
import type {ReadingGroup} from '../types/learning';
import {resolveTextbookParts} from './textbookHierarchy';
import type {LessonIllustration} from '../types/lessonIllustration';
import type {LessonVideo} from '../types/lessonVideo';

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

/** Read the unified lesson, never locked theory, answers, hidden hints or feedback. */
export function buildLessonNarration(
  lesson: LessonDetailContent,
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
  const theory=(label:string,items:string[],groups?:ReadingGroup[])=>{
    const organized=readingGroups(items,groups);
    if(!organized){for(const item of items)add(label,item);return;}
    for(const group of organized){add(label,group.title);for(const item of group.points)add(label,item);}
  };
  const illustrations=(label:string,figures:LessonIllustration[]=[])=>{
    for(const figure of figures)add(label,`Hình minh họa. ${figure.title}`,figure.caption,figure.observation?`Quan sát. ${figure.observation}`:undefined,figure.scientificNote);
  };
  const videos=(label:string,items:LessonVideo[]=[])=>{
    for(const video of items){add(label,`Video tham khảo. ${video.title}`,...video.summary,'Câu hỏi quan sát.',...video.observationQuestions,video.contextNote);}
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
    for (const concept of section.detailedContent?.concepts ?? section.concepts ?? []) {
      add(label, concept.term, concept.keyCharacteristic);
      add(label,concept.definition);
    }
    const paragraphs=readingPoints(section.detailedContent?.paragraphs, section.paragraphs, section.summaryContent?.summaryPoints);
    if(section.isApplication)points(label,paragraphs);
    else theory(label,paragraphs,section.detailedContent?.readingGroups);
    illustrations(label,section.illustrations);
    videos(label,section.videos);
    if(section.reportOutline){
      add(label,'Khung báo cáo gợi ý trong sách giáo khoa.',section.reportOutline.title);
      const readItems=(items:ReportOutlineItem[])=>{for(const item of items){add(label,item.title);if(item.children)readItems(item.children);}};
      readItems(section.reportOutline.items);
    }
    for (const part of section.subsections ?? []) {
      add(label, part.title);
      const body=readingPoints(part.paragraphs,part.summaryPoints);
      const organized=resolveTextbookParts(body,part.textbookHierarchy);
      if(organized){
        theory(label,organized.introduction);
        for(const detail of organized.parts){add(label,detail.title);theory(label,detail.points);}
        theory(label,organized.conclusion);
      }else theory(label,body,part.readingGroups);
      illustrations(label,part.illustrations);
      videos(label,part.videos);
    }
    for(const takeaway of section.detailedContent?.keyTakeaways ?? section.keyTakeaways ?? [])add(label,takeaway);
    const table = section.summaryContent?.quickTable;
    if (table) {
      add(label, 'Bảng so sánh.');
      for (const row of table.rows) row.forEach((cell, i) => add(label, `${table.headers[i] ?? ''}: ${cell}`));
    }
    add(label, section.summaryContent?.coreRule);
    if (section.example) {
      add(label, 'Ví dụ minh họa.');
      for(const example of section.example.split(/\n\s*\n/))add(label,example);
    }
  };

  add(lesson.title, `Địa lí lớp ${lesson.grade}. ${typeof lesson.lessonNumber==='number'?`Bài ${lesson.lessonNumber}. `:''}${lesson.title}`, lesson.subtitle);
  if (lesson.objectives.length) {
    add('Mục tiêu bài học', 'Bài này giúp em hiểu gì?');
    for(const objective of lesson.objectives)add('Mục tiêu bài học',objective);
  }
  for (const section of knowledge) readSection(section);
  if (allUnlocked) {
    for (const section of lesson.sections.filter(section => section.isApplication)) readSection(section);
    if (lesson.keyTakeaways?.length) {
      add('Kiến thức trọng tâm', 'Kiến thức trọng tâm.');
      for(const takeaway of lesson.keyTakeaways)add('Kiến thức trọng tâm',takeaway);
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
