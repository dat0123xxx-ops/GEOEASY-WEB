import { LessonDetailContent, LessonReference } from '../types/lessonEngine';
import { getLessonById, getGradeCurriculum } from '../utils/curriculum';
import type { GradeLearningContent } from '../types/learning';
import { CONTENT_UPDATED_AT } from './contentIndex';
import { getVisualLesson } from './visualLearning';
import { getLessonReviewStatus, lessonRevision } from './lessonApproval';
import textbookHierarchy from './textbookHierarchy.json';
import {JAPAN_REPORT_OUTLINE} from './textbookReportOutline';
import {getTextbookCurriculumPath} from '../utils/textbookCurriculumPath';
import {getLessonIllustrations,getLessonIllustrationsUpdatedAt} from './lessonIllustrations';
import {getLessonVideos,getLessonVideosUpdatedAt} from './lessonVideos';

const cache = new Map<string, LessonDetailContent>();
const paragraphs = (text: string) => text.split(/\n\s*\n|\n/).map(part => part.trim()).filter(Boolean);
export function buildLessonDetailContent(lessonId: string | undefined, gradeBank: GradeLearningContent): LessonDetailContent | null {
  if (!lessonId) return null;
  const id = lessonId.toLowerCase();
  if (cache.has(id)) return cache.get(id)!;
  const item = getLessonById(id);
  if (!item) return null;
  const curriculum = getGradeCurriculum(item.grade);
  const group = curriculum.groups.find(group => group.lessons.some(lesson => lesson.id === id));
  const authoredLesson = gradeBank.lessons.find(lesson => lesson.lessonId === id);
  const authored = authoredLesson ? {lesson:authoredLesson,bank:gradeBank} : null;
  if (!authored) return {
    lessonId:id,grade:item.grade,chapterId:group?.id || '',chapterTitle:item.group,curriculumPath:getTextbookCurriculumPath(item.grade,item.group,item.lessonNumber),lessonNumber:item.lessonNumber??undefined,title:item.title,
    subtitle:'Nội dung chi tiết đang được chuẩn bị.',reviewStatus:'needs_source',objectives:[],sources:[item.source],references:[],activities:[],
    sections:[{id:`${id}-pending`,order:1,title:'Nội dung đang biên soạn',contentType:'text',reviewStatus:'needs_source',unverifiedNotice:'Chưa có nội dung đủ căn cứ để hiển thị bài học chi tiết.',paragraphs:['Giáo viên đang chuẩn bị và đối chiếu nội dung.']}],
  };
  const { lesson, bank } = authored;
  const reviewStatus = getLessonReviewStatus(lesson);
  const visualLearning = getVisualLesson(id);
  const questions = bank.mcq.filter(question => question.lessonIds.length === 1 && question.lessonIds[0] === id);
  const inquiry=lesson.inquiryPath;
  const activityQuestions=inquiry?.reviewQuestions.map(q=>({...q,question:q.prompt}))??questions;
  const used = new Set([
    ...lesson.topics.flatMap(topic=>[...topic.sourceIds,...(topic.subtopics??[]).flatMap(part=>part.sourceIds)]),
    ...lesson.application.sourceIds,...questions.flatMap(question=>question.sourceIds),...(lesson.textbookAlignment?.sourceIds??[]),
    ...(lesson.studyGuide?.sourceIds??[]),...(lesson.studyGuide?.selfChecks.flatMap(check=>check.sourceIds)??[]),
    ...(inquiry?.sections.flatMap(s=>s.question.sourceIds)??[]),...(inquiry?.reviewQuestions.flatMap(q=>q.sourceIds)??[]),
  ]);
  const refs = bank.sources.filter(source=>used.has(source.id));
  const references: LessonReference[] = refs.map(source=>({title:source.title,authorOrPublisher:source.publisher,type:source.kind,url:source.url,note:source.note}));
  const result: LessonDetailContent = {
    lessonId:id,grade:item.grade,chapterId:group?.id || '',chapterTitle:item.group,curriculumPath:getTextbookCurriculumPath(item.grade,item.group,item.lessonNumber),lessonNumber:item.lessonNumber??undefined,title:item.title,subtitle:lesson.overview,
    objectives:lesson.objectives,reviewStatus,contentUpdatedAt:visualLearning?.updatedAt && visualLearning.updatedAt > CONTENT_UPDATED_AT ? visualLearning.updatedAt : CONTENT_UPDATED_AT,keyTakeaways:lesson.takeaways,
    textbookAlignment:lesson.textbookAlignment,
    studyGuide:lesson.studyGuide,
    inquiryRevision:inquiry?lessonRevision(lesson):undefined,
    visualLearning,
    textbookLinks:refs.filter(source=>source.kind==='textbook'&&source.url&&lesson.textbookAlignment?.sourceIds.includes(source.id)).map(source=>({title:source.title,url:source.url!})),
    sources:[item.source],references,relatedSimulationIds:item.simulationId?[item.simulationId]:[],
    relatedAtlasIds:['geo7-b01','geo7-b05','geo7-b09'].includes(id)?['G01']:[],
    sections:[...lesson.topics.map((topic,index)=>({id:topic.id,order:index+1,title:topic.headingLabel||topic.title,contentType:'text' as const,reviewStatus,
      sourceReferences:bank.sources.filter(source=>[...topic.sourceIds,...(topic.subtopics??[]).flatMap(part=>part.sourceIds)].includes(source.id)).map(source=>({title:source.title,url:source.url})),
      entryQuestion:inquiry?.sections.find(s=>s.sectionId===topic.id)?.question,
      example:inquiry?.sections.find(s=>s.sectionId===topic.id)?.example,
      ...(id==='geo11-b25'&&index===2?{reportOutline:JAPAN_REPORT_OUTLINE}:{}),
      ...(getLessonIllustrations(id,topic.id)?{illustrations:getLessonIllustrations(id,topic.id)}:{}),
      ...(getLessonVideos(id,topic.id)?{videos:getLessonVideos(id,topic.id)}:{}),
      detailedContent:{paragraphs:paragraphs(topic.body),readingGroups:topic.readingGroups},summaryContent:{summaryPoints:inquiry?.sections.find(s=>s.sectionId===topic.id)?.keyIdeas??[topic.summary]},
      subsections:topic.subtopics?.map((part,partIndex)=>{
        const entry=textbookHierarchy.find(entry=>entry.lessonId===id&&entry.topicIndex===index&&entry.subtopicIndex===partIndex);
        return {title:part.title,paragraphs:paragraphs(part.body),summaryPoints:[part.summary],readingGroups:part.readingGroups,
          ...(entry?{textbookHierarchy:{bodySignature:entry.bodySignature,sourceIds:entry.sourceIds,pages:entry.pages,parts:entry.parts}}:{}),
          ...(id==='geo10-b06'&&index===1?{outlineRole:'editorial' as const}:{}),
          ...(getLessonIllustrations(id,topic.id,partIndex)?{illustrations:getLessonIllustrations(id,topic.id,partIndex)}:{}),
          ...(getLessonVideos(id,topic.id,partIndex)?{videos:getLessonVideos(id,topic.id,partIndex)}:{}),
        };
      }),
    })),
      {id:`${id}-application-sgk2`,order:lesson.topics.length+1,title:lesson.application.title,contentType:'text',reviewStatus,isApplication:true,
        detailedContent:{paragraphs:paragraphs(lesson.application.text)},summaryContent:{summaryPoints:[lesson.application.text]}}],
    activities:activityQuestions.map(question=>({id:question.id,type:'multiple_choice',question:question.question,options:question.options.map(option=>({...option,label:option.id})),correctAnswer:question.answer,explanation:question.explanation,reviewStatus:'in_review',verificationSource:bank.sources.filter(source=>question.sourceIds.includes(source.id)).map(source=>source.publisher).join(' · '),
      ...question.feedback?{feedback:question.feedback}: {},...question.feedback&&question.sectionIds?{sectionIds:question.sectionIds}: {}})),
  };
  if(lesson.studyGuide && lesson.studyGuide.updatedAt>(result.contentUpdatedAt??''))result.contentUpdatedAt=lesson.studyGuide.updatedAt;
  if(inquiry && inquiry.updatedAt>(result.contentUpdatedAt??''))result.contentUpdatedAt=inquiry.updatedAt;
  for(const date of [getLessonIllustrationsUpdatedAt(id),getLessonVideosUpdatedAt(id)])if(date&&date>(result.contentUpdatedAt??''))result.contentUpdatedAt=date;
  cache.set(id,result);
  return result;
}

