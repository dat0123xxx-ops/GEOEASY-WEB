import test from 'node:test';
import assert from 'node:assert/strict';
import { getLessonDetailContent } from './lessonData';
import { GRADE_LEARNING_CONTENT } from './learningContent';
import { getAllLessons, getLessonsByGrade } from '../utils/curriculum';
import { GradeNumber } from '../types';
import { getLessonReviewStatus } from './lessonApproval';
import approvedLessonFixture from './fixtures/approvedLesson.json';
import type { AuthoredLesson } from '../types/learning';

for (const grade of [6,7,8,9,10,11,12] as GradeNumber[]) {
  test(`grade ${grade}: lesson text follows its revision status and activities stay in review`,()=>{
    const bank=GRADE_LEARNING_CONTENT[grade],catalog=getLessonsByGrade(grade),sourceIds=new Set(bank.sources.map(source=>source.id));
    assert.equal(bank.lessons.length,catalog.length);assert.equal(sourceIds.size,bank.sources.length);
    for(const source of bank.sources)if(source.url)assert.ok(/^https:\/\//.test(source.url));
    for(const item of catalog){
      const raw=bank.lessons.find(l=>l.lessonId===item.id),lesson=getLessonDetailContent(item.id);
      assert.ok(raw,item.id);assert.ok(lesson,item.id);assert.equal(lesson.grade,grade);assert.equal(lesson.title,item.title);assert.equal(lesson.reviewStatus,getLessonReviewStatus(raw));assert.equal(lesson.publishedAt,undefined);
      assert.ok(lesson.activities.every(activity => activity.reviewStatus === 'in_review'));
      assert.ok(raw.topics.length>0);assert.ok(lesson.objectives.length>0);assert.ok(lesson.references.length>0);assert.ok(lesson.keyTakeaways?.length);
      assert.ok(raw.textbookAlignment,item.id);assert.ok(['verified_outline','partial_outline','unverified_outline','supplement'].includes(raw.textbookAlignment.status));
      assert.ok(raw.textbookAlignment.sourceIds.every(id=>sourceIds.has(id)));assert.match(raw.textbookAlignment.checkedAt,/^\d{4}-\d{2}-\d{2}$/);
      if(['verified_outline','partial_outline'].includes(raw.textbookAlignment.status))assert.ok(bank.sources.some(source=>raw.textbookAlignment!.sourceIds.includes(source.id)&&source.kind==='textbook'&&source.url&&!/\/sgv[-.]/.test(source.url)),`${item.id}: actual student textbook`);
      for(const [index,topic] of raw.topics.entries()){
        assert.ok(topic.body.length>=20,`${item.id}: detail`);assert.ok(topic.summary.length>=12,`${item.id}: summary`);assert.ok(topic.sourceIds.length>0);assert.ok(topic.sourceIds.every(id=>sourceIds.has(id)),`${item.id}: source`);
        assert.equal(lesson.sections[index].title,topic.headingLabel||topic.title,'Preserve source hierarchy without adding invented numbering');
        assert.deepEqual(lesson.sections[index].subsections?.map(part=>part.title)??[],topic.subtopics?.map(part=>part.title)??[]);
        for(const part of topic.subtopics??[]){assert.ok(part.body.length>=20);assert.ok(part.summary.length>=8);assert.ok(part.sourceIds.length&&part.sourceIds.every(id=>sourceIds.has(id)));}
      }
      assert.equal(lesson.sections.filter(section=>section.isApplication).length,1,'Keep added application distinct from textbook core');
      for(const section of lesson.sections){assert.equal(section.reviewStatus,lesson.reviewStatus);assert.ok(section.detailedContent?.paragraphs?.length);assert.ok(section.summaryContent?.summaryPoints?.length);}
    }
    const questionIds=new Set(bank.mcq.map(q=>q.id));assert.equal(questionIds.size,bank.mcq.length);
    for(const q of bank.mcq){assert.equal(q.options.length,4);assert.deepEqual(new Set(q.options.map(o=>o.id)),new Set(['A','B','C','D']));assert.equal(new Set(q.options.map(o=>o.text.trim().toLowerCase())).size,4,q.id);assert.equal(q.options.filter(o=>o.id===q.answer).length,1);assert.ok(q.explanation.length>=20,q.id);assert.ok(q.lessonIds.length>0);assert.ok(q.lessonIds.every(id=>catalog.some(l=>l.id===id)));assert.ok(q.sourceIds.length>0&&q.sourceIds.every(id=>sourceIds.has(id)));}
    assert.equal(bank.caseStudies.length,8);
    for(const q of bank.caseStudies){assert.equal(q.statements.length,4);assert.equal(new Set(q.statements.map(s=>s.id)).size,4);assert.equal(new Set(q.statements.map(s=>s.text)).size,4);assert.ok(q.passage.length>80);assert.ok(q.sourceIds.length>0&&q.sourceIds.every(id=>sourceIds.has(id)));assert.ok(q.lessonIds.every(id=>catalog.some(l=>l.id===id)));if(q.simulated)assert.match(q.passage,/giả định|giả lập|mô phỏng/i,q.id);for(const s of q.statements){assert.equal(typeof s.answer,'boolean');assert.ok(s.explanation.length>10);}if(q.table){assert.ok(q.table.columns.length>=2);for(const row of q.table.rows)assert.equal(row.length,q.table.columns.length,q.id);}}
    assert.deepEqual(new Set(bank.examScopes.map(s=>s.period)),new Set(['mid1','final1','mid2','final2']));
    for(const scope of bank.examScopes){assert.ok(scope.lessonIds.length>0);assert.ok(scope.note.length>30);assert.ok(scope.lessonIds.every(id=>catalog.some(l=>l.id===id)));}
  });
}
test('all 196 items remain authored and revised grade 6–12 text returns to review', () => {
  const lessons = getAllLessons().map(item => getLessonDetailContent(item.id)!);
  assert.equal(lessons.length, 196);
  assert.equal(new Set(lessons.map(lesson => lesson.lessonId)).size, 196);
  assert.equal(lessons.filter(lesson => lesson.reviewStatus === 'provisional').length, 0);
  const reviewedGrade10 = new Set(Array.from({ length: 40 }, (_, i) => `geo10-b${String(i + 1).padStart(2, '0')}`));
  assert.deepEqual(lessons.filter(lesson => lesson.grade === 10 && lesson.reviewStatus === 'in_review').map(lesson => lesson.lessonId), [...reviewedGrade10]);
  const reviewedGrade12 = new Set(Array.from({ length: 35 }, (_, i) => `geo12-b${String(i + 1).padStart(2, '0')}`));
  assert.deepEqual(lessons.filter(lesson => lesson.grade === 12 && lesson.reviewStatus === 'in_review').map(lesson => lesson.lessonId), [...reviewedGrade12]);
  const reviewedGrade11 = new Set(Array.from({ length: 31 }, (_, i) => `geo11-b${String(i + 1).padStart(2, '0')}`));
  assert.deepEqual(lessons.filter(lesson => lesson.grade === 11 && lesson.reviewStatus === 'in_review').map(lesson => lesson.lessonId), [...reviewedGrade11]);
  const reviewedGrade7 = new Set(['geo7-b01', 'geo7-b02', 'geo7-b03', 'geo7-b04', 'geo7-b05', 'geo7-b06', 'geo7-b07', 'geo7-b08', 'geo7-b09', 'geo7-b10', 'geo7-b11', 'geo7-b12', 'geo7-b13', 'geo7-b14', 'geo7-b15', 'geo7-b16', 'geo7-b17', 'geo7-b18', 'geo7-b19', 'geo7-chude-51', 'geo7-chude-do-thi']);
  assert.deepEqual(lessons.filter(lesson => lesson.grade === 7 && lesson.reviewStatus === 'in_review').map(lesson => lesson.lessonId), [...reviewedGrade7]);
  assert.ok(lessons.filter(lesson => lesson.reviewStatus !== 'provisional')
    .every(lesson => (lesson.grade === 6 || reviewedGrade7.has(lesson.lessonId) || lesson.grade === 8 || lesson.grade === 9 || reviewedGrade10.has(lesson.lessonId) || reviewedGrade11.has(lesson.lessonId) || reviewedGrade12.has(lesson.lessonId)) && lesson.reviewStatus === 'in_review'));
});
test('temporary approval matches the recorded lesson revision', () => {
  // Historical text verifies the old approval without requiring current lessons to remain unchanged.
  const original = approvedLessonFixture as AuthoredLesson;
  assert.equal(getLessonReviewStatus(original), 'provisional');
  assert.equal(getLessonReviewStatus({ ...original, overview: original.overview + ' Cập nhật.' }), 'in_review');
  assert.equal(getLessonReviewStatus({ ...original, lessonId: 'new-lesson' }), 'in_review');
  assert.equal(getLessonDetailContent('geo6-b09')?.reviewStatus, 'in_review');
});
test('unknown lessons do not fabricate content',()=>{assert.equal(getLessonDetailContent('non-existent'),null);assert.equal(getLessonDetailContent(undefined),null);assert.equal(getLessonDetailContent(''),null);});
test('pilot keeps geographic reference lines and textbook coordinate notation', () => {
  const lesson = getLessonDetailContent('geo6-b01')!;
  const text = lesson.sections.map(section => section.detailedContent?.paragraphs?.join(' ')).join(' ');
  assert.match(text, /Greenwich|Grin-uých/);
  assert.match(text, /180°/);
  assert.match(text, /90°/);
  assert.match(text, /\(20°\s*B,\s*105°\s*Đ\)/);
  assert.match(text, /\(15°\s*N,\s*30°\s*T\)/);
  assert.deepEqual(lesson.relatedSimulationIds, ['trai-dat-3d']);
});
test('student lessons retain missing textbook branches and do not force a three-part template',()=>{
  const headings=(id:string)=>getLessonDetailContent(id)!.sections.filter(section=>!section.isApplication).map(section=>section.title);
  assert.equal(headings('geo6-b01').length,2);
  assert.equal(headings('geo6-b15').length,5);assert.ok(headings('geo6-b15').some(title=>/khối khí/.test(title)));
  const branches = (id: string, section: number) => getLessonDetailContent(id)!.sections[section - 1].subsections ?? [];
  assert.deepEqual(branches('geo6-b09', 1).map(part => part.title), ['a) Cấu tạo la bàn', 'b) Cách sử dụng']);
  assert.equal(branches('geo6-b16', 2).length, 2);
  assert.equal(branches('geo6-b21', 3).length, 3);
  assert.equal(branches('geo6-b26', 1).length, 5);
  assert.equal(branches('geo6-b30', 1).length, 4);
  assert.equal(headings('geo10-b02').length,5);assert.ok(headings('geo10-b02').some(title=>/khoanh vùng/.test(title)));
  assert.equal(headings('geo12-b17').length,7);assert.ok(headings('geo12-b17').some(title=>/đồ uống/.test(title)));assert.ok(headings('geo12-b17').some(title=>/giày, dép/.test(title)));
  const allTitles=(id:string)=>getLessonDetailContent(id)!.sections.flatMap(section=>[section.title,...(section.subsections??[]).map(part=>part.title)]).join(' ');
  assert.match(allTitles('geo9-b13'),/Hà Nội/);assert.match(allTitles('geo9-b17'),/Hồ Chí Minh/);
  assert.ok(getLessonDetailContent('geo7-chude-do-thi')!.textbookAlignment?.sourceIds.length);
});
test('teacher books cannot be labelled as student textbook evidence',()=>{
  for(const bank of Object.values(GRADE_LEARNING_CONTENT))for(const source of bank.sources){if(source.url&&/\/sgv[-.]/.test(source.url))assert.notEqual(source.kind,'textbook',source.id);}
});
test('lesson explanations do not contain teacher lesson-plan instructions',()=>{
  for(const bank of Object.values(GRADE_LEARNING_CONTENT))for(const lesson of bank.lessons){
    const text=lesson.topics.flatMap(topic=>[topic.body,...(topic.subtopics??[]).map(part=>part.body)]).join(' ');
    assert.doesNotMatch(text,/\bGV\s+(tổ chức|hướng dẫn|yêu cầu)|giáo viên\s+(tổ chức|chuẩn bị|yêu cầu)|sản phẩm dự kiến|năng lực được hình thành/i,lesson.lessonId);
  }
});
