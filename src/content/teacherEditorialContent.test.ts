import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {GRADE_LEARNING_CONTENT} from './learningContent';
import {teacherProtectedProjection} from '../utils/fixtures/teacherEditorialContract';
import frozen from '../utils/fixtures/teacherProtectedBanks.json';
import {readingGroups} from '../utils/lessonReadingContent';
import {getLessonDetailContent} from './lessonData';
import {beforeContentRefinementV101} from '../utils/fixtures/contentRefinementV101';
import {beforeTheoryReview} from '../utils/fixtures/lessonTheoryReview20261209';
import {beforeProseReview} from '../utils/fixtures/lessonProseReview20261209';
import {beforeAdministrativeReview} from '../utils/fixtures/administrativeContentReview';

test('teacher editing preserves all questions, SGK anchors, source evidence, exam scopes and pilot prompts from v89',()=>{
  for(const [grade,bank]of Object.entries(GRADE_LEARNING_CONTENT)){
    const hash=createHash('sha256').update(JSON.stringify(teacherProtectedProjection(beforeAdministrativeReview(beforeProseReview(beforeTheoryReview(beforeContentRefinementV101(bank))))))).digest('hex');
    assert.equal(hash,frozen[grade as keyof typeof frozen],grade);
  }
});

test('authored theory keeps complete short ideas and each semantic group covers the same ordered prose exactly once',()=>{
  let lessons=0,main=0,branches=0,organized=0;
  for(const bank of Object.values(GRADE_LEARNING_CONTENT))for(const lesson of bank.lessons){
    lessons++;
    const built=getLessonDetailContent(lesson.lessonId)!;
    for(const [topicIndex,topic] of lesson.topics.entries()){
      main++;branches+=topic.subtopics?.length??0;
      const section=built.sections[topicIndex];
      assert.deepEqual(section.detailedContent?.readingGroups,topic.readingGroups,topic.id);
      if(topic.readingGroups)assert(readingGroups(section.detailedContent!.paragraphs!,topic.readingGroups),topic.id);
      for(const [partIndex,part]of (topic.subtopics??[]).entries()){
        assert.deepEqual(section.subsections?.[partIndex].readingGroups,part.readingGroups,part.title);
        if(part.readingGroups)assert(readingGroups(section.subsections![partIndex].paragraphs,part.readingGroups),part.title);
      }
      for(const node of [topic,...topic.subtopics??[]]){
        const points=node.body.split(/\n\s*\n/).map(text=>text.trim()).filter(Boolean);
        assert(points.length,node.title);
        assert(points.every(point=>point.split(/\s+/).length<=45),lesson.lessonId+':'+node.title);
        if(!node.readingGroups)continue;
        organized++;assert(node.readingGroups.length>=2&&node.readingGroups.length<=6,node.title);
        assert(readingGroups(points,node.readingGroups),lesson.lessonId+': stale groups');
        assert.deepEqual(node.readingGroups.flatMap(group=>group.points),points,node.title);
        assert.equal(new Set(node.readingGroups.map(group=>group.title)).size,node.readingGroups.length,node.title);
        for(const group of node.readingGroups){
          assert(group.title.trim()&&group.title.split(/\s+/).length<=10,node.title);
          assert(!/^(?:Nhóm|Nội dung|Ý)\s*\d+$/i.test(group.title),node.title);
        }
      }
    }
  }
  assert.equal(lessons,196);assert.equal(main,543);assert.equal(branches,645);
  assert(organized>100,'substantial theory must have meaningful hierarchy');
});

test('the urban-share explanation belongs to urbanisation rather than the account of the 1492 voyage',()=>{
  const lessons=GRADE_LEARNING_CONTENT[7].lessons;
  const voyage=lessons.find(lesson=>lesson.lessonId==='geo7-b13')!.topics[1];
  const urban=lessons.find(lesson=>lesson.lessonId==='geo7-b15')!.topics[0].subtopics![1];
  assert.doesNotMatch(voyage.body,/tỉ lệ dân đô thị/iu);
  assert.match(urban.body,/cùng tỉ lệ dân đô thị.*khác số dân đô thị.*tổng dân số/siu);
});
