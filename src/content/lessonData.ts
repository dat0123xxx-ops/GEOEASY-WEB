import { LessonDetailContent, LessonReference } from '../types/lessonEngine';
import { getLessonById, getGradeCurriculum } from '../utils/curriculum';
import { getAuthoredLesson } from './learningContent';
import { CONTENT_UPDATED_AT } from './contentIndex';

const cache = new Map<string, LessonDetailContent>();
export function getLessonDetailContent(lessonId: string | undefined): LessonDetailContent | null {
  if (!lessonId) return null;
  const id = lessonId.toLowerCase();
  if (cache.has(id)) return cache.get(id)!;
  const item = getLessonById(id);
  if (!item) return null;
  const curriculum = getGradeCurriculum(item.grade);
  const group = curriculum.groups.find(group => group.lessons.some(lesson => lesson.id === id));
  const authored = getAuthoredLesson(id);
  if (!authored) return {
    lessonId:id,grade:item.grade,chapterId:group?.id || '',chapterTitle:item.group,title:item.title,
    subtitle:'Nội dung chi tiết đang được chuẩn bị.',reviewStatus:'needs_source',objectives:[],sources:[item.source],references:[],activities:[],
    sections:[{id:`${id}-pending`,order:1,title:'Nội dung đang biên soạn',contentType:'text',reviewStatus:'needs_source',unverifiedNotice:'Chưa có nội dung đủ căn cứ để hiển thị bài học chi tiết.',paragraphs:['Giáo viên đang chuẩn bị và đối chiếu nội dung.']}],
  };
  const { lesson, bank } = authored;
  const questions = bank.mcq.filter(question => question.lessonIds.length === 1 && question.lessonIds[0] === id);
  const used = new Set([...lesson.topics.flatMap(topic=>topic.sourceIds),...lesson.application.sourceIds,...questions.flatMap(question=>question.sourceIds)]);
  const refs = bank.sources.filter(source=>used.has(source.id));
  const references: LessonReference[] = refs.map(source=>({title:source.title,authorOrPublisher:source.publisher,type:source.kind,url:source.url,note:source.note}));
  const result: LessonDetailContent = {
    lessonId:id,grade:item.grade,chapterId:group?.id || '',chapterTitle:item.group,title:item.title,subtitle:lesson.overview,
    objectives:lesson.objectives,estimatedMinutes:20,reviewStatus:'in_review',contentUpdatedAt:CONTENT_UPDATED_AT,keyTakeaways:lesson.takeaways,
    sources:[item.source],references,relatedSimulationIds:item.simulationId?[item.simulationId]:[],
    relatedAtlasIds:['geo7-b01','geo7-b05','geo7-b09'].includes(id)?['G01']:[],
    sections:[...lesson.topics.map((topic,index)=>({id:topic.id,order:index+1,title:`${index+1}. ${topic.title}`,contentType:'text' as const,reviewStatus:'in_review' as const,
      curriculumSourceNote:'Tóm lược từ các nguồn đối chiếu của bài.',sourceReferences:bank.sources.filter(source=>topic.sourceIds.includes(source.id)).map(source=>({title:source.publisher,url:source.url})),
      detailedContent:{paragraphs:[topic.body]},summaryContent:{summaryPoints:[topic.summary]}})),
      {id:`${id}-application`,order:lesson.topics.length+1,title:`${lesson.topics.length+1}. Vận dụng: ${lesson.application.title}`,contentType:'text',reviewStatus:'in_review',
        detailedContent:{paragraphs:[lesson.application.text]},summaryContent:{summaryPoints:[lesson.application.text]}}],
    activities:questions.map(question=>({id:question.id,type:'multiple_choice',question:question.question,options:question.options.map(option=>({...option,label:option.id})),correctAnswer:question.answer,explanation:question.explanation,reviewStatus:'in_review',verificationSource:bank.sources.filter(source=>question.sourceIds.includes(source.id)).map(source=>source.publisher).join(' · ')})),
  };
  cache.set(id,result);
  return result;
}
export const PILOT_LESSON_GEO6_B01 = getLessonDetailContent('geo6-b01')!;
