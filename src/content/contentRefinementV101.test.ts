import test from 'node:test';
import assert from 'node:assert/strict';
import {GRADE_LEARNING_CONTENT} from './learningContent';
import review from '../utils/fixtures/contentRefinementV101.json';
import theoryReview from '../utils/fixtures/lessonTheoryReview20261209.json';
import {beforeContentRefinementV101} from '../utils/fixtures/contentRefinementV101';
import type {GradeLearningContent} from '../types/learning';
import {beforeGrade6ReferenceReview} from '../utils/fixtures/grade6ReferenceReview20261219';
import {beforeEdusStudentReview} from '../utils/fixtures/edusStudentReview20261221';

type Path=(string|number)[];
const oldSentence='GDP năm 2020 cao hơn 2000 nhưng thấp hơn 2019; tốc độ tăng in riêng trong SGK năm 2020 là 0,0%, theo cách tính và làm tròn của nguồn.';
const clarifiedSentence='GDP hiện hành năm 2020 cao hơn 2000 nhưng thấp hơn 2019; SGK ghi riêng tốc độ tăng năm 2020 là 0,0%. Bảng chưa đủ thuyết minh để đối chiếu hai thước đo.';
const paragraphs=(text:string)=>text.split(/\n\s*\n/).map(point=>point.trim()).filter(Boolean);
const digits=(text:string)=>text.match(/\d+(?:[.,]\d+)*/g)??[];

function isClarification(bank:GradeLearningContent,path:Path):boolean {
  if(bank.grade!==11||path[0]!=='lessons'||typeof path[1]!=='number'||bank.lessons[path[1]]?.lessonId!=='geo11-b29')return false;
  return [
    ['topics',3,'body'],
    ['topics',3,'summary'],
    ['topics',3,'readingGroups',0,'points',1],
    ['inquiryPath','sections',3,'keyIdeas',1],
  ].some(expected=>JSON.stringify(path.slice(2))===JSON.stringify(expected));
}

function authorized(bank:GradeLearningContent,path:Path):boolean {
  if(path[0]!=='lessons'||typeof path[1]!=='number')return false;
  const p=path.slice(2);
  return p[0]==='takeaways'&&(p.length===1||p.length===2&&typeof p[1]==='number')
    ||p.length===2&&p[0]==='inquiryPath'&&p[1]==='updatedAt'
    ||p.length===4&&p[0]==='inquiryPath'&&p[1]==='sections'&&typeof p[2]==='number'&&p[3]==='example'
    ||isClarification(bank,path);
}

/** Every question, source, textbook anchor, numeric fact and exam field stays in this projection. */
function protectedProjection(bank:GradeLearningContent):GradeLearningContent {
  const snapshot=structuredClone(bank);
  for(const lesson of snapshot.lessons){
    Reflect.deleteProperty(lesson,'takeaways');
    if(lesson.inquiryPath){
      Reflect.deleteProperty(lesson.inquiryPath,'updatedAt');
      for(const section of lesson.inquiryPath.sections)Reflect.deleteProperty(section,'example');
    }
    if(lesson.lessonId==='geo11-b29'){
      const topic=lesson.topics[3];
      topic.body=topic.body.replace(oldSentence,clarifiedSentence);
      topic.summary=topic.summary.replace(oldSentence,clarifiedSentence);
      topic.readingGroups![0].points[1]=topic.readingGroups![0].points[1].replace(oldSentence,clarifiedSentence);
      lesson.inquiryPath!.sections[3].keyIdeas[1]=lesson.inquiryPath!.sections[3].keyIdeas[1].replace(oldSentence,clarifiedSentence);
    }
  }
  return snapshot;
}

test('v101 refines only takeaways and examples, with one exact synchronized GDP clarification and complete v100 restoration',()=>{
  assert.equal(review.id,'content-refinement-v101');
  assert.equal(review.baseSourceCommit,'4778528ce71b8057368ebef41844fdbb80bebf97');
  assert.equal(review.baseNativeVersion,100);
  assert.equal(review.date,'2026-12-16');
  const changed=new Set<string>();
  let clarifications=0;
  for(const current of Object.values(GRADE_LEARNING_CONTENT)){
    const bank=beforeGrade6ReferenceReview(beforeEdusStudentReview(current));
    const original=beforeContentRefinementV101(bank);
    const key=String(bank.grade) as keyof typeof review.banks;
    const record=review.banks[key];
    assert.equal(record.baseCanonicalSha256,theoryReview.banks[key].currentCanonicalSha256,record.file+': v100 canonical hash');
    assert.equal(review.files[record.file as keyof typeof review.files].before,theoryReview.files[record.file as keyof typeof theoryReview.files].after,record.file+': v100 file hash');
    assert.deepEqual(protectedProjection(bank),protectedProjection(original),record.file+': questions, sources, SGK and facts');
    for(const edit of record.changes){
      assert(authorized(bank,edit.path),record.file+':'+edit.path.join('.'));
      if(isClarification(bank,edit.path)){
        clarifications++;
        assert.equal(edit.after,(edit.before as string).replace(oldSentence,clarifiedSentence));
        assert.deepEqual(digits(edit.after as string),digits(edit.before as string));
      }
      if(edit.path.at(-1)==='updatedAt')assert.equal(edit.after,review.date);
    }
    for(const [index,lesson]of bank.lessons.entries()){
      const before=original.lessons[index];
      const differs=JSON.stringify(lesson)!==JSON.stringify(before);
      if(differs){changed.add(lesson.lessonId);assert.equal(lesson.inquiryPath!.updatedAt,review.date);}
      else assert.equal(lesson.inquiryPath!.updatedAt,before.inquiryPath!.updatedAt,lesson.lessonId+': original date');
      assert(lesson.takeaways.length>=3&&lesson.takeaways.length<=6,lesson.lessonId+': takeaway count');
      assert(lesson.takeaways.every(point=>point.trim()&&point.trim().split(/\s+/).length<=45),lesson.lessonId+': short complete takeaways');
      assert(lesson.inquiryPath!.sections.some(section=>section.example?.trim()),lesson.lessonId+': concrete example');
      for(const [sectionIndex,section]of lesson.inquiryPath!.sections.entries()){
        const old=before.inquiryPath!.sections[sectionIndex];
        if(section.example!==old.example)assert(section.example?.trim()&&section.example.trim().split(/\s+/).length<=90,lesson.lessonId+': concise example');
      }
    }
  }
  assert.equal(clarifications,4);
  assert.deepEqual([...changed].sort(),[...review.updatedLessonIds].sort());
  assert.equal(new Set(review.updatedLessonIds).size,review.updatedLessonIds.length);
  assert.deepEqual(Object.keys(review.files).sort(),[6,7,8,9,10,11,12].map(grade=>`src/content/grades/grade${grade}.json`).sort());
});

test('v101 preserves all theory numbers and reading groups, including the independently printed 0,0% in the SGK GDP example',()=>{
  for(const current of Object.values(GRADE_LEARNING_CONTENT)){
    const bank=beforeGrade6ReferenceReview(beforeEdusStudentReview(current));
    const original=beforeContentRefinementV101(bank);
    for(const [lessonIndex,lesson]of bank.lessons.entries()){
      const before=original.lessons[lessonIndex];
      for(const [topicIndex,topic]of lesson.topics.entries()){
        assert.deepEqual(lesson.inquiryPath!.sections[topicIndex].keyIdeas,paragraphs(topic.body),lesson.lessonId+': body/key ideas');
        for(const [partIndex,node]of [topic,...topic.subtopics??[]].entries()){
          const old=partIndex===0?before.topics[topicIndex]:before.topics[topicIndex].subtopics![partIndex-1];
          assert.deepEqual(digits(node.body),digits(old.body),lesson.lessonId+': theory numbers');
          assert.deepEqual(digits(node.summary),digits(old.summary),lesson.lessonId+': summary numbers');
          if(node.readingGroups)assert.deepEqual(node.readingGroups.flatMap(group=>group.points),paragraphs(node.body),lesson.lessonId+': synchronized reading groups');
        }
      }
    }
  }
  const lesson=GRADE_LEARNING_CONTENT[11].lessons.find(lesson=>lesson.lessonId==='geo11-b29')!;
  assert.equal(paragraphs(lesson.topics[3].body)[1],clarifiedSentence);
  assert.doesNotMatch(lesson.topics[3].body,/theo cách tính và làm tròn của nguồn/);
  assert.match(lesson.topics[3].body,/SGK ghi riêng tốc độ tăng năm 2020 là 0,0%/);
});
