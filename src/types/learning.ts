import { GradeNumber } from './index';
export type ExamPeriod = 'mid1' | 'final1' | 'mid2' | 'final2';
export type ChoiceId = 'A' | 'B' | 'C' | 'D';
export interface LearningSource { id: string; title: string; publisher: string; url?: string; kind: 'textbook' | 'curriculum_doc' | 'official_standard' | 'learning_reference'; note: string; }
export interface TextbookAlignment {
  status: 'verified_outline' | 'partial_outline' | 'unverified_outline' | 'supplement';
  sourceIds: string[];
  note: string;
  checkedAt: string;
}
export interface ReadingGroup { title: string; points: string[]; }
export interface AuthoredSubtopic { title: string; body: string; summary: string; sourceIds: string[]; readingGroups?: ReadingGroup[]; }
export interface AuthoredTopic extends AuthoredSubtopic { id: string; headingLabel?: string; subtopics?: AuthoredSubtopic[]; }
export interface StudyGuide { updatedAt:string; misconception:string; sourceIds:string[]; selfChecks:{id:string;prompt:string;answer:string;sourceIds:string[]}[]; }
export interface QuestionFeedback { hint:string; optionExplanations:Partial<Record<ChoiceId,string>>; }
export interface InquiryQuestion { id:string; prompt:string; options:{id:ChoiceId;text:string}[]; answer:ChoiceId; explanation:string; sourceIds:string[]; preparation?:string; hint?:string; sectionIds?:string[]; feedback?:QuestionFeedback; }
export interface LessonInquiryPath { updatedAt:string; sections:{sectionId:string;question:InquiryQuestion;keyIdeas:string[];example?:string}[]; reviewQuestions:InquiryQuestion[]; }
export interface AuthoredLesson { lessonId: string; overview: string; objectives: string[]; topics: AuthoredTopic[]; takeaways: string[]; application: { title: string; text: string; sourceIds: string[] }; textbookAlignment?: TextbookAlignment; studyGuide?:StudyGuide; inquiryPath?:LessonInquiryPath; }
export interface ReviewMCQ { id: string; lessonIds: string[]; question: string; options: { id: ChoiceId; text: string }[]; answer: ChoiceId; explanation: string; sourceIds: string[]; sectionIds?:string[]; feedback?:QuestionFeedback; }
export interface CaseStudy { id: string; lessonIds: string[]; title: string; passage: string; simulated: boolean; table?: { columns: string[]; rows: (string | number)[][]; unit?: string }; statements: { id: string; text: string; answer: boolean; explanation: string; hint?:string }[]; sourceIds: string[]; sectionIds?:string[]; }
export interface ExamScope { period: ExamPeriod; lessonIds: string[]; note: string; sourceIds: string[]; }
export interface GradeLearningContent { grade: GradeNumber; sources: LearningSource[]; lessons: AuthoredLesson[]; mcq: ReviewMCQ[]; caseStudies: CaseStudy[]; examScopes: ExamScope[]; }
export interface ReviewSettings { grade: GradeNumber; period: ExamPeriod; lessonIds: string[]; mode: 'practice' | 'exam'; mcqCount: number; caseCount: number; durationMinutes: number; }
export interface ReviewAttempt { id: string; bankVersion: string; settings: ReviewSettings; seed: number; mcqIds: string[]; caseIds: string[]; answers: Record<string, ChoiceId | boolean>; checkedIds: string[]; startedAt: number; deadline: number | null; submittedAt: number | null; reason?: 'manual' | 'timeout'; }
export interface ReviewScore { correct: number; answered: number; total: number; unanswered: number; score: number; mcq: { correct: number; total: number }; trueFalse: { correct: number; total: number }; }
export interface ReviewHistoryEntry extends ReviewScore { id: string; grade: GradeNumber; period: ExamPeriod; mode: 'practice' | 'exam'; submittedAt: number; elapsedSeconds: number; lessonCount?: number; }
