import {GRADE_LEARNING_CONTENT} from '../../content/learningContent';
import {getLessonDetailContent} from '../../content/lessonData';
import {INQUIRY_STORAGE_KEY} from '../lessonInquiry';

/** Seed genuine correct receipts when an SSR test specifically examines unlocked content. */
let snapshot:string|undefined;
export function unlockedInquiryFixture(key:string):string|null{
  if(key!==INQUIRY_STORAGE_KEY)return null;
  return snapshot??=JSON.stringify({version:1,lessons:Object.fromEntries(Object.values(GRADE_LEARNING_CONTENT).flatMap(bank=>bank.lessons).map(authored=>{
    const lesson=getLessonDetailContent(authored.lessonId)!;
    return [lesson.lessonId,{revision:lesson.inquiryRevision,answers:Object.fromEntries(lesson.sections.flatMap(s=>s.entryQuestion?[[s.entryQuestion.id,s.entryQuestion.answer]]:[]))}];
  }))});
}
