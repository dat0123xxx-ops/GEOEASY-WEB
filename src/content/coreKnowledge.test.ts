import test from 'node:test';
import assert from 'node:assert/strict';
import {GRADE_LEARNING_CONTENT} from './learningContent';

test('concise knowledge is integrated into the main body with every existing main heading and branch retained',()=>{
  let topics=0,branches=0;
  for(const bank of Object.values(GRADE_LEARNING_CONTENT))for(const lesson of bank.lessons){
    for(const topic of lesson.topics){
      topics++;
      const ideas=lesson.inquiryPath!.sections.find(section=>section.sectionId===topic.id)!.keyIdeas;
      assert.deepEqual(topic.body.split(/\n\s*\n/).map(x=>x.trim()).filter(Boolean),ideas,topic.id);
      for(const part of topic.subtopics??[]){branches++;assert(part.body.trim(),topic.id+':'+part.title);}
    }
  }
  assert.equal(topics,543);assert.equal(branches,645);
});

test('every existing lesson has three to five distinct core points',()=>{
  const lessons=Object.values(GRADE_LEARNING_CONTENT).flatMap(bank=>bank.lessons);
  assert.equal(lessons.length,196);
  for(const lesson of lessons){
    assert(lesson.takeaways.length>=3&&lesson.takeaways.length<=5,lesson.lessonId);
    const points=lesson.takeaways.map(point=>point.trim());
    assert(points.every(Boolean),lesson.lessonId);
    assert.equal(new Set(points).size,points.length,lesson.lessonId);
  }
});
