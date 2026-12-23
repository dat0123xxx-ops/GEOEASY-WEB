import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {GRADE_LEARNING_CONTENT} from './learningContent';
import {getLessonDetailContent} from './lessonData';
import {beforeQuestionFeedback} from '../utils/fixtures/questionFeedbackRevision20261223';
import revision from '../utils/fixtures/questionFeedbackRevision20261223.json';

test('the question revision preserves every lesson heading, paragraph, opening gate, existing answer and exam scope exactly',()=>{
  assert.equal(revision.baseSourceCommit,'0f32781b44be2fb2f417c64baba38e93ce51f3bd');
  let lessons=0,mains=0,branches=0,reviewed=0,mcq=0,cases=0,statements=0;
  for(const bank of Object.values(GRADE_LEARNING_CONTENT)){
    const before=beforeQuestionFeedback(bank),record=revision.banks[String(bank.grade) as keyof typeof revision.banks];
    assert.equal(createHash('sha256').update(JSON.stringify(before)).digest('hex'),record.baseCanonicalSha256);
    assert.deepEqual(bank.sources,before.sources);assert.deepEqual(bank.examScopes,before.examScopes);
    for(const [i,current]of bank.lessons.entries()){
      lessons++;mains+=current.topics.length;branches+=current.topics.reduce((n,t)=>n+(t.subtopics?.length??0),0);
      const previous=before.lessons[i],normalized=structuredClone(current);
      normalized.inquiryPath!.reviewQuestions=previous.inquiryPath!.reviewQuestions;
      normalized.inquiryPath!.updatedAt=previous.inquiryPath!.updatedAt;
      assert.deepEqual(normalized,previous,current.lessonId+': all non-question knowledge and gates');
      if(!revision.updatedLessonIds.includes(current.lessonId)){assert.deepEqual(current,previous);continue;}
      assert.equal(current.inquiryPath!.updatedAt,revision.date);
      const built=getLessonDetailContent(current.lessonId)!;assert.equal(built.reviewStatus,'in_review');
      assert.equal(built.contentUpdatedAt,revision.date);
      assert.deepEqual(current.inquiryPath!.reviewQuestions.map(q=>[q.id,q.answer]),previous.inquiryPath!.reviewQuestions.map(q=>[q.id,q.answer]));
      for(const q of current.inquiryPath!.reviewQuestions){
        reviewed++;
        const activity=built.activities.find(a=>a.id===q.id)!;
        assert.deepEqual(activity.feedback,q.feedback);assert.deepEqual(activity.sectionIds,q.sectionIds);
      }
    }
    assert.equal(bank.mcq.length,before.mcq.length);
    assert.deepEqual(bank.mcq.map(q=>[q.id,q.answer,q.lessonIds]),before.mcq.map(q=>[q.id,q.answer,q.lessonIds]));
    mcq+=bank.mcq.filter(q=>q.feedback).length;
    assert.deepEqual(bank.caseStudies.slice(0,before.caseStudies.length),before.caseStudies,'all existing multi-lesson evidence cases retained');
    const added=bank.caseStudies.slice(before.caseStudies.length);assert.equal(added.length,1);
    cases+=added.length;statements+=added.reduce((n,c)=>n+c.statements.length,0);
  }
  assert.deepEqual({lessons,mains,branches,reviewed,mcq,cases,statements},{lessons:196,mains:543,branches:645,reviewed:29,mcq:14,cases:7,statements:28});
});

test('all seven pilot lessons have complete option feedback, linked SGK sections, sufficient evidence and explicit hypothetical labels',()=>{
  let questions=0;
  for(const bank of Object.values(GRADE_LEARNING_CONTENT)){
    const sourceIds=new Set(bank.sources.map(s=>s.id));
    const lesson=bank.lessons.find(l=>revision.updatedLessonIds.includes(l.lessonId))!;
    const sectionIds=new Set(lesson.topics.map(t=>t.id));
    const items=[...lesson.inquiryPath!.reviewQuestions,...bank.mcq.filter(q=>q.feedback)];
    for(const q of items){
      questions++;
      assert.deepEqual(q.options.map(o=>o.id),['A','B','C','D']);
      assert.equal(new Set(q.options.map(o=>o.text.trim())).size,4);assert(q.options.some(o=>o.id===q.answer));
      assert(q.sourceIds.length>0&&q.sourceIds.every(id=>sourceIds.has(id)),q.id);
      assert(q.sectionIds?.length&&q.sectionIds.every(id=>sectionIds.has(id)),q.id);
      assert(q.feedback?.hint.trim());assert(q.explanation.trim());
      assert.deepEqual(Object.keys(q.feedback!.optionExplanations).sort(),['A','B','C','D']);
      for(const reason of Object.values(q.feedback!.optionExplanations)){
        assert(reason?.trim());assert.doesNotMatch(reason!,/(?:đáp án|chọn)\s+[ABCD](?:[. :]|$)/i,'option feedback follows the shuffled content, not a hard-coded letter');
      }
    }
    const c=bank.caseStudies.find(c=>c.id.includes('20261223'))!;
    assert.deepEqual(c.lessonIds,[lesson.lessonId]);assert.equal(c.simulated,true);
    assert.match(c.passage,/giả định/i);assert(c.passage.trim().length>50);
    assert.equal(c.statements.length,4);assert.deepEqual(c.statements.map(s=>s.id),['a','b','c','d']);
    assert.equal(new Set(c.statements.map(s=>s.text)).size,4);
    assert(c.sourceIds.length>0&&c.sourceIds.every(id=>sourceIds.has(id)));
    assert(c.sectionIds?.length&&c.sectionIds.every(id=>sectionIds.has(id)));
    for(const statement of c.statements){assert.equal(typeof statement.answer,'boolean');assert(statement.explanation.trim()&&statement.hint?.trim());}
  }
  assert.equal(questions,43);
  const hydro=GRADE_LEARNING_CONTENT[10].caseStudies.find(q=>q.id==='geo10-b11-case-feedback-20261223')!;
  assert.deepEqual(hydro.table!.rows,[['Lần 1',600,20],['Lần 2',300,20]]);
  assert.match(hydro.statements[0].explanation,/600 : 20 = 30 m³\/s/);
  assert.match(hydro.statements[1].explanation,/300 : 20 = 15 m³\/s/);
  const eu=GRADE_LEARNING_CONTENT[11].lessons.find(l=>l.lessonId==='geo11-b09')!.inquiryPath!.reviewQuestions[3];
  assert.match(eu.prompt,/27.*19.*2021/);assert.match(eu.explanation,/năm 2021/);
});

test('a changed or missing reviewed value cannot pass the historical baseline restoration',()=>{
  const bank=structuredClone(GRADE_LEARNING_CONTENT[8]);
  bank.lessons.find(l=>l.lessonId==='geo8-b09')!.inquiryPath!.reviewQuestions[0].explanation='Unreviewed replacement';
  assert.throws(()=>beforeQuestionFeedback(bank),/unreviewed question revision/);
});
