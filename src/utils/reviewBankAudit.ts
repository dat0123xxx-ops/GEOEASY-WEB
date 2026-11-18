import type { GradeNumber } from '../types';
import type { ChoiceId, GradeLearningContent } from '../types/learning';
import { getScopedQuestions, REVIEW_PERIODS } from './review';

interface CatalogEntry { id: string; grade: GradeNumber; catalogRole?: string }
export interface BankAuditIssue {
  severity: 'error' | 'warning';
  code: string;
  grade: GradeNumber;
  ids: string[];
  detail: string;
}
const normalise = (text: string) => text.normalize('NFC').trim().replace(/\s+/g, ' ').toLocaleLowerCase('vi-VN');

/** Structural and coverage audit. This does not certify geographic facts or pedagogical quality. */
export function auditReviewBanks(banks: GradeLearningContent[], catalog: CatalogEntry[]) {
  const issues: BankAuditIssue[] = [];
  const globalIds = new Set<string>();
  const itemSignatures = new Map<string, { id: string; answer: string; grade: GradeNumber }>();
  const caseSignatures = new Map<string, {id:string;answers:string}>();
  const stemGroups = new Map<string, string[]>();
  const grades = banks.map(bank => {
    const grade = bank.grade;
    const add = (severity: BankAuditIssue['severity'], code: string, ids: string[], detail: string) => issues.push({ severity, code, grade, ids, detail });
    const lessons = new Set(bank.lessons.map(l => l.lessonId));
    const entries = catalog.filter(l => l.grade === grade);
    const catalogIds = new Set(entries.map(l => l.id));
    const sources = new Set(bank.sources.map(s => s.id));
    if(lessons.size !== bank.lessons.length) add('error','duplicate_lesson_id',[], 'Duplicate lesson IDs.');
    if(sources.size !== bank.sources.length) add('error','duplicate_source_id',[], 'Duplicate source IDs.');
    for(const lessonId of new Set([...lessons,...catalogIds])) {
      if(!lessons.has(lessonId)||!catalogIds.has(lessonId)) add('error','catalog_mismatch',[lessonId], 'Authored lessons and catalog must match.');
    }
    const allQuestions = [...bank.mcq,...bank.caseStudies];
    for(const q of allQuestions) {
      if(globalIds.has(q.id)) add('error','duplicate_question_id',[q.id], 'Question IDs must be unique across grades and formats.');
      globalIds.add(q.id);
      if(!q.lessonIds.length||new Set(q.lessonIds).size!==q.lessonIds.length||q.lessonIds.some(id=>!lessons.has(id))) add('error','invalid_lesson_links',[q.id], 'Lesson links must be nonempty, unique and in this grade.');
      if(!q.sourceIds.length||new Set(q.sourceIds).size!==q.sourceIds.length||q.sourceIds.some(id=>!sources.has(id))) add('error','invalid_sources',[q.id], 'Source links must be nonempty, unique and resolve within this bank.');
    }
    for(const q of bank.mcq) {
      const optionIds=q.options.map(o=>o.id);
      const texts=q.options.map(o=>normalise(o.text));
      if(!q.question.trim()||!q.explanation.trim()) add('error','missing_question_or_explanation',[q.id], 'Question and explanation are required.');
      if(q.options.length!==4||new Set(optionIds).size!==4||!['A','B','C','D'].every(id=>optionIds.includes(id as ChoiceId))||texts.some(t=>!t)||new Set(texts).size!==4) add('error','invalid_choices',[q.id], 'Four distinct nonempty choices labelled A–D are required.');
      const correct=q.options.filter(o=>o.id===q.answer);
      if(correct.length!==1) add('error','invalid_answer',[q.id], 'Exactly one option must resolve the answer key.');
      const answerLabels=[...q.explanation.matchAll(/(?:[Cc]họn\s+|[Đđ]áp\s*án\s*)([ABCD])(?=[.:]|\s+là\b)/g)].map(m=>m[1]);
      if(answerLabels.some(label=>label!==q.answer)) add('error','explanation_answer_mismatch',[q.id], 'An explicit authored answer label disagrees with the answer key.');
      const stem=normalise(q.question);
      stemGroups.set(stem,[...(stemGroups.get(stem)??[]),q.id]);
      const signature=JSON.stringify([stem,[...texts].sort()]);
      const answer=correct[0]?normalise(correct[0].text):'';
      const prior=itemSignatures.get(signature);
      if(prior) add('error',prior.answer===answer?'duplicate_mcq':'conflicting_mcq_answers',[prior.id,q.id], 'Same stem and choice contents, ignoring case/spacing and choice order.');
      else itemSignatures.set(signature,{id:q.id,answer,grade});
    }
    for(const q of bank.caseStudies) {
      if(!q.passage.trim()||q.statements.length!==4||new Set(q.statements.map(s=>s.id)).size!==4||new Set(q.statements.map(s=>normalise(s.text))).size!==4) add('error','invalid_case',[q.id], 'A passage and four distinct labelled statements are required.');
      if(q.statements.some(s=>!s.text.trim()||!s.explanation.trim()||typeof s.answer!=='boolean')) add('error','invalid_case_answer',[q.id], 'Each statement needs text, a boolean answer and an explanation.');
      if(q.simulated&&!/giả định|giả lập|mô phỏng/i.test(q.passage)) add('error','missing_simulation_label',[q.id], 'Simulated case data need a visible label in the passage.');
      if(q.table&&(!q.table.columns.length||q.table.rows.some(row=>row.length!==q.table!.columns.length))) add('error','invalid_case_table',[q.id], 'Table rows must match the header width.');
      const statements=q.statements.map(s=>({text:normalise(s.text),answer:s.answer})).sort((a,b)=>a.text.localeCompare(b.text));
      const signature=JSON.stringify([normalise(q.passage),q.table??null,statements.map(s=>s.text)]);
      const answers=JSON.stringify(statements.map(s=>s.answer));
      const prior=caseSignatures.get(signature);
      if(prior) add('error',prior.answers===answers?'duplicate_case':'conflicting_case_answers',[prior.id,q.id], 'Same passage, table and statement content, ignoring statement order.');
      else caseSignatures.set(signature,{id:q.id,answers});
    }
    if(bank.examScopes.length!==4||new Set(bank.examScopes.map(s=>s.period)).size!==4||REVIEW_PERIODS.some(p=>!bank.examScopes.some(s=>s.period===p.id))) add('error','invalid_periods',[], 'Exactly four distinct review periods are required.');
    const scopes=bank.examScopes.map(scope=>{
      if(!scope.lessonIds.length||new Set(scope.lessonIds).size!==scope.lessonIds.length||scope.lessonIds.some(id=>!lessons.has(id))) add('error','invalid_scope',[scope.period], 'Scope lesson IDs must be nonempty, unique and resolve in this grade.');
      if(!scope.sourceIds.length||scope.sourceIds.some(id=>!sources.has(id))) add('error','invalid_scope_sources',[scope.period], 'Scope sources must resolve.');
      const raw=getScopedQuestions(bank,scope.lessonIds);
      // Same supplement exclusion as the review setup's defaultScope; custom selection remains available.
      const ids=scope.lessonIds.filter(id=>entries.find(l=>l.id===id)?.catalogRole!=='supplement');
      const preset=getScopedQuestions(bank,ids);
      if(!preset.mcq.length||!preset.cases.length) add('error','empty_preset',[scope.period], 'The suggested scope must offer both formats.');
      return { period:scope.period,rawLessonCount:scope.lessonIds.length,presetLessonCount:ids.length,rawMCQ:raw.mcq.length,rawCases:raw.cases.length,presetMCQ:preset.mcq.length,presetCases:preset.cases.length };
    });
    const coverage=entries.map(entry=>{
      const single=getScopedQuestions(bank,[entry.id]);
      return {lessonId:entry.id,catalogRole:entry.catalogRole??'lesson',linkedMCQ:bank.mcq.filter(q=>q.lessonIds.includes(entry.id)).length,linkedCases:bank.caseStudies.filter(q=>q.lessonIds.includes(entry.id)).length,singleLessonMCQ:single.mcq.length,singleLessonCases:single.cases.length};
    });
    for(const l of coverage) {
      if(!l.linkedMCQ) add('error','uncovered_lesson',[l.lessonId], 'No MCQ linked to this catalog item.');
      else if(l.linkedMCQ<5) add('warning','limited_mcq_coverage',[l.lessonId], `${l.linkedMCQ} linked MCQ; this is coverage, not a sufficient sample for mastery assessment.`);
    }
    const outsidePresets=allQuestions.filter(q=>!bank.examScopes.some(s=>q.lessonIds.every(id=>s.lessonIds.includes(id)))).map(q=>q.id);
    if(outsidePresets.length) add('warning','custom_scope_required',outsidePresets, 'No complete raw period scope contains these items; custom all-lesson selection may still include them.');
    return {grade,lessons:coverage.length,mcq:bank.mcq.length,cases:bank.caseStudies.length,statements:bank.caseStudies.reduce((n,q)=>n+q.statements.length,0),answerDistribution:Object.fromEntries(['A','B','C','D'].map(key=>[key,bank.mcq.filter(q=>q.answer===key).length])),coverage,scopes,outsidePresets};
  });
  const repeatedStems=[...stemGroups.entries()].filter(([,ids])=>ids.length>1).map(([stem,ids])=>({stem,ids}));
  return {
    schemaVersion:1,
    scope:'Structural/coverage checks only. Pools require every linked lesson. Counts do not certify facts, one unambiguous correct choice or teacher acceptance; those need semantic review.',
    totals:{grades:grades.length,lessons:grades.reduce((n,g)=>n+g.lessons,0),mcq:grades.reduce((n,g)=>n+g.mcq,0),cases:grades.reduce((n,g)=>n+g.cases,0),statements:grades.reduce((n,g)=>n+g.statements,0),errors:issues.filter(i=>i.severity==='error').length,warnings:issues.filter(i=>i.severity==='warning').length},
    grades,repeatedStems,issues,
  };
}
