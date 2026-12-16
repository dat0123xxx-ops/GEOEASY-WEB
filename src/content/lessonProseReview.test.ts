import test from 'node:test';
import assert from 'node:assert/strict';
import {GRADE_LEARNING_CONTENT} from './learningContent';
import review from '../utils/fixtures/lessonProseReview20261209.json';
import {beforeContentRefinementV101} from '../utils/fixtures/contentRefinementV101';
import {beforeTheoryReview} from '../utils/fixtures/lessonTheoryReview20261209';
import {beforeProseReview} from '../utils/fixtures/lessonProseReview20261209';
import {teacherProtectedProjection} from '../utils/fixtures/teacherEditorialContract';

function authorized(path:(string|number)[]):boolean {
  if(path[0]!=='lessons'||typeof path[1]!=='number')return false;
  const p=path.slice(2);
  if(p.length===1&&p[0]==='overview')return true;
  if(p.length===2&&['objectives','takeaways'].includes(String(p[0]))&&typeof p[1]==='number')return true;
  if(JSON.stringify(p)==='["application","text"]'||JSON.stringify(p)==='["studyGuide","misconception"]'||JSON.stringify(p)==='["inquiryPath","updatedAt"]')return true;
  if(p.length===4&&p[0]==='studyGuide'&&p[1]==='selfChecks'&&typeof p[2]==='number'&&p[3]==='answer')return true;
  if(p[0]==='inquiryPath'&&p[1]==='sections'&&typeof p[2]==='number')return p.length===4&&p[3]==='example'||p.length===5&&p[3]==='keyIdeas'&&typeof p[4]==='number';
  if(p[0]!=='topics'||typeof p[1]!=='number')return false;
  let node=p.slice(2);if(node[0]==='subtopics'&&typeof node[1]==='number')node=node.slice(2);
  return node.length===1&&['body','summary'].includes(String(node[0]))||node.length===3&&node[0]==='readingGroups'&&typeof node[1]==='number'&&node[2]==='title'||node.length===4&&node[0]==='readingGroups'&&typeof node[1]==='number'&&node[2]==='points'&&typeof node[3]==='number';
}

test('the prose revision is limited to readable text and preserves the complete question, source and textbook contract',()=>{
  assert.equal(review.id,'lesson-prose-review-2026-12-09');
  assert.equal(review.baseSourceCommit,'7630413d73d6500cc1d691f4d71b90759b8bf96a');
  const changed=new Set<string>();
  for(const current of Object.values(GRADE_LEARNING_CONTENT)){
    const bank=beforeTheoryReview(beforeContentRefinementV101(current));
    const original=beforeProseReview(bank),record=review.banks[String(bank.grade) as keyof typeof review.banks];
    assert.deepEqual(teacherProtectedProjection(bank),teacherProtectedProjection(original),String(bank.grade));
    for(const edit of record.changes){
      assert(authorized(edit.path),record.file+':'+edit.path.join('.'));
      if(edit.path.at(-1)==='updatedAt'){assert.equal(edit.after,review.date);continue;}
      assert.deepEqual(edit.after.match(/\d+(?:[.,]\d+)*/g),edit.before.match(/\d+(?:[.,]\d+)*/g),edit.path.join('.'));
    }
    for(const [index,lesson]of bank.lessons.entries()){
      if(JSON.stringify(lesson)!==JSON.stringify(original.lessons[index])){changed.add(lesson.lessonId);assert.equal(lesson.inquiryPath!.updatedAt,review.date);}
      for(const [topicIndex,topic]of lesson.topics.entries())for(const [partIndex,node]of [topic,...topic.subtopics??[]].entries()){
        const old=partIndex===0?original.lessons[index].topics[topicIndex]:original.lessons[index].topics[topicIndex].subtopics![partIndex-1];
        assert.equal(node.body.split(/\n\s*\n/).length,old.body.split(/\n\s*\n/).length,lesson.lessonId+': paragraph anchors');
      }
    }
  }
  assert.deepEqual([...changed].sort(),[...review.updatedLessonIds].sort());
  assert.equal(new Set(review.updatedLessonIds).size,review.updatedLessonIds.length);
  assert(Object.keys(review.files).every(file=>/^src\/content\/(?:grades\/grade(?:6|7|8|9|10|11|12)\.json|textbookHierarchy\.json)$/.test(file)));
});

test('the biological adaptation explanation keeps the limiting verb attached to excessive exploitation',()=>{
  const lesson=GRADE_LEARNING_CONTENT[8].lessons.find(lesson=>lesson.lessonId==='geo8-b08')!;
  const topic=lesson.topics.find(topic=>topic.id==='geo8-b08-sgk-2')!;
  const branch=topic.subtopics!.find(part=>part.title.includes('sinh vật'))!;
  assert.match(branch.body,/(?:hạn chế|giảm) khai thác quá mức/);
  assert.doesNotMatch(branch.body,/giảm ô nhiễm và khai thác quá mức giúp/);
});
