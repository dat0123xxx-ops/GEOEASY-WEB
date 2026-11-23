import type { GradeNumber } from '../../types';
import type { GradeLearningContent, ReviewAttempt, ReviewSettings } from '../../types/learning';
import { loadGradeLearningContent } from '../../content/gradeContentLoader';
import { finishAttempt, isExamPeriod, restoreReviewAttempt } from '../../utils/review';
import { getLessonById } from '../../utils/curriculum';

export type BankLoader = (grade:GradeNumber) => Promise<GradeLearningContent>;
export const defaultScope=(bank:GradeLearningContent,period:ReviewSettings['period'])=>bank.examScopes.find(scope=>scope.period===period)?.lessonIds.filter(id=>getLessonById(id)?.catalogRole!=='supplement')??[];
export function reviewGrade(params:URLSearchParams):GradeNumber {
  const n=Number(params.get('lop'));
  return (n>=6&&n<=12&&Number.isInteger(n)?n:6) as GradeNumber;
}
export function settingsFromParams(params:URLSearchParams,bank:GradeLearningContent):ReviewSettings {
  const dot=params.get('dot'),period=isExamPeriod(dot)?dot:'mid1',id=params.get('bai');
  return {grade:bank.grade,period,lessonIds:id&&bank.lessons.some(l=>l.lessonId===id)?[id]:defaultScope(bank,period),mode:'practice',mcqCount:10,caseCount:2,durationMinutes:30};
}
export interface ReviewBootstrap {banks:Record<number,GradeLearningContent>;settings:ReviewSettings;attempt:ReviewAttempt|null;query:string;}
export async function loadReviewBootstrap(params:URLSearchParams,snapshot:unknown,loadBank:BankLoader=loadGradeLearningContent):Promise<ReviewBootstrap> {
  const grade=reviewGrade(params),hint=(snapshot as ReviewAttempt|null)?.settings?.grade;
  const grades:GradeNumber[]=[grade];
  if(typeof hint==='number'&&Number.isInteger(hint)&&hint>=6&&hint<=12&&hint!==grade)grades.push(hint);
  const loaded=await Promise.all(grades.map(async id=>[id,await loadBank(id)] as const));
  const banks=Object.fromEntries(loaded),attempt=restoreReviewAttempt(snapshot,banks);
  return {banks,settings:settingsFromParams(params,banks[grade]),attempt:attempt?finishAttempt(attempt,'timeout'):null,query:params.toString()};
}
