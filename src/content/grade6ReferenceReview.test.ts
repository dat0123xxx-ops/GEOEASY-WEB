import test from 'node:test';
import assert from 'node:assert/strict';
import {GRADE_LEARNING_CONTENT} from './learningContent';
import {getLessonDetailContent} from './lessonData';
import review from '../utils/fixtures/grade6ReferenceReview20261219.json';
import {beforeGrade6ReferenceReview} from '../utils/fixtures/grade6ReferenceReview20261219';
import {beforeEdusStudentReview} from '../utils/fixtures/edusStudentReview20261221';
import {expectedMediaDate} from '../utils/fixtures/mediaContract';

const bank=beforeEdusStudentReview(GRADE_LEARNING_CONTENT[6]);
const structure=(lessons:typeof bank.lessons)=>lessons.map(lesson=>({id:lesson.lessonId,topics:lesson.topics.map(topic=>({id:topic.id,title:topic.title,label:topic.headingLabel,subtopics:topic.subtopics?.map(part=>part.title)})),alignment:lesson.textbookAlignment}));
const points=(body:string)=>body.split(/\n\s*\n/).map(point=>point.trim()).filter(Boolean);

test('the full grade6 rewrite preserves every SGK heading, question, answer and exam scope through an exact reversible revision',()=>{
  assert.equal(review.baseSourceCommit,'2f28c35b99bbb1957611c5c955fe19e3aeb91d29');
  const before=beforeGrade6ReferenceReview(bank);
  assert.equal(bank.lessons.length,31);
  assert.deepEqual(structure(bank.lessons),structure(before.lessons));
  assert.equal(bank.lessons.reduce((n,lesson)=>n+lesson.topics.length,0),75);
  assert.equal(bank.lessons.flatMap(lesson=>lesson.topics).reduce((n,topic)=>n+(topic.subtopics?.length??0),0),53);
  for(const key of ['mcq','caseStudies','examScopes'] as const)assert.deepEqual(bank[key],before[key],key);
  assert.deepEqual(bank.sources.slice(0,before.sources.length),before.sources);
  for(const [index,lesson]of bank.lessons.entries()){
    const old=before.lessons[index];
    for(const key of ['objectives','takeaways','application','studyGuide'] as const)assert.deepEqual(lesson[key],old[key],lesson.lessonId+':'+key);
    assert.deepEqual(lesson.inquiryPath!.reviewQuestions,old.inquiryPath!.reviewQuestions,lesson.lessonId);
    for(const [i,section]of lesson.inquiryPath!.sections.entries()){
      assert.deepEqual(section.question,old.inquiryPath!.sections[i].question,section.sectionId);
      assert.equal(section.example,old.inquiryPath!.sections[i].example,section.sectionId);
    }
  }
});

test('each grade6 lesson cites its own user-provided reference as learning material rather than an official textbook',()=>{
  assert.equal(review.sourceSnapshots.length,31);
  const added=bank.sources.filter(source=>source.kind==='learning_reference');assert.equal(added.length,31);
  const urls=new Set<string>();
  for(const lesson of bank.lessons){
    const sourceId='g6-vietjack-'+lesson.lessonId.replace('geo6-','')+'-20261219';
    const reference=added.find(source=>source.id===sourceId)!;
    const snapshot=review.sourceSnapshots.find(source=>source.lessonId===lesson.lessonId)!;
    assert(reference&&snapshot,lesson.lessonId);
    assert.equal(reference.publisher,'VietJack');assert.equal(reference.url,snapshot.url);
    assert.match(reference.url!,/^https:\/\/vietjack\.com\/dia-li-6-ket-noi\/ly-thuyet-bai-/);
    assert.match(snapshot.htmlSha256,/^[a-f0-9]{64}$/);assert.equal(snapshot.access,'read');
    assert(snapshot.quotedExcerpt.trim(),lesson.lessonId);urls.add(reference.url!);
    for(const topic of lesson.topics)for(const node of [topic,...topic.subtopics??[]])assert(node.sourceIds.includes(sourceId),lesson.lessonId+':'+node.title);
    const built=getLessonDetailContent(lesson.lessonId)!;
    assert(built.references.some(ref=>ref.url===reference.url&&ref.type==='learning_reference'));
    assert.equal(built.contentUpdatedAt,expectedMediaDate(lesson.lessonId));assert.equal(built.reviewStatus,'in_review');
  }
  assert.equal(urls.size,31);
});

test('the rewritten text retains quantitative and scientific distinctions instead of copying contradictory reference values',()=>{
  const lesson=(id:string)=>bank.lessons.find(lesson=>lesson.lessonId===id)!;
  assert.match(lesson('geo6-b03').topics[1].body,/200 000 cm = 2 km/);
  assert.match(lesson('geo6-b13').topics[0].subtopics![1].body,/độ cao tương đối.*200 m/s);
  const air=lesson('geo6-b15').topics;
  assert.match(air[0].body,/Không khí khô.*78%.*21%.*1%/);
  assert.match(air[0].body,/không coi hơi nước luôn chiếm 1%/);
  assert.match(air[1].body,/Bình lưu.*50 km/s);assert.doesNotMatch(air[1].body,/16[–-]80/);
  const practice=lesson('geo6-b18').topics.map(topic=>topic.body).join('\n');
  assert.match(practice,/tổng 12 nhiệt độ trung bình tháng ÷ 12/);
  assert.doesNotMatch(practice,/12,8/);assert.match(practice,/giả định/);
  assert.match(lesson('geo6-b24').topics[0].body,/21°C.*1 700 mm/);
  assert.doesNotMatch(lesson('geo6-b24').topics[1].body,/130.*km/);
  assert.match(lesson('geo6-b27').topics[2].body,/2018/);
  assert.match(lesson('geo6-b27').topics[2].body,/37,5.*28,5.*25,6/s);
});

test('all128 teaching nodes keep short complete prose in sync with the text shown after the section unlocks',()=>{
  let nodes=0;
  for(const lesson of bank.lessons){
    assert.equal(lesson.inquiryPath!.updatedAt,review.date);
    for(const topic of lesson.topics){
      const gate=lesson.inquiryPath!.sections.find(section=>section.sectionId===topic.id)!;
      assert.deepEqual(gate.keyIdeas,points(topic.body),topic.id);
      for(const node of [topic,...topic.subtopics??[]]){
        nodes++;assert.equal(node.summary,node.body,node.title);
        assert(points(node.body).length>=2,node.title);
        assert(points(node.body).every(point=>point.split(/\s+/).length<=45),lesson.lessonId+':'+node.title);
        assert.doesNotMatch(node.body,/Quảng cáo|HOT Combo|GV chia nhóm|Giáo viên yêu cầu/);
      }
    }
  }
  assert.equal(nodes,128);
});
