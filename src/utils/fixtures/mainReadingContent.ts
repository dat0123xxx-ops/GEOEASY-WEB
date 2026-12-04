import {GRADE_LEARNING_CONTENT} from '../../content/learningContent';

const normalize=(text:string)=>text.replace(/\s+/g,' ').trim();

// Content guards inspect the prose students now read. A parent includes its own
// subheadings; question text, answer choices and old summaries cannot satisfy it.
export const MAIN_READING_CONTENT=Object.fromEntries(Object.entries(GRADE_LEARNING_CONTENT).map(([grade,bank])=>[grade,{
  ...bank,
  lessons:bank.lessons.map(lesson=>({...lesson,
    application:{...lesson.application,text:normalize(lesson.application.text)},
    topics:lesson.topics.map(topic=>({...topic,
      body:normalize(topic.body),
      readingText:normalize([topic.body,...(topic.subtopics??[]).map(part=>part.body)].join(' ')),
      subtopics:topic.subtopics?.map(part=>({...part,body:normalize(part.body),readingText:normalize(part.body)})),
    })),
  })),
}])) as Record<keyof typeof GRADE_LEARNING_CONTENT, {
  [K in keyof typeof GRADE_LEARNING_CONTENT[6]]: K extends 'lessons'
    ? (Omit<typeof GRADE_LEARNING_CONTENT[6]['lessons'][number],'topics'> & {topics:(typeof GRADE_LEARNING_CONTENT[6]['lessons'][number]['topics'][number] & {readingText:string;subtopics?: (NonNullable<typeof GRADE_LEARNING_CONTENT[6]['lessons'][number]['topics'][number]['subtopics']>[number] & {readingText:string})[]})[]})[]
    : typeof GRADE_LEARNING_CONTENT[6][K]
}>;
