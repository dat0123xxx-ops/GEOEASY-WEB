import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {GRADE_LEARNING_CONTENT} from './learningContent';
import protectedBanks from '../utils/fixtures/coreKnowledgeProtectedBanks.json';

test('core-knowledge editing preserves all detailed text, SGK structure, sources, questions and study guides',()=>{
  for(const [grade,bank] of Object.entries(GRADE_LEARNING_CONTENT)){
    const protectedContent=structuredClone(bank);
    for(const lesson of protectedContent.lessons){
      Reflect.deleteProperty(lesson,'inquiryPath');
      Reflect.deleteProperty(lesson,'takeaways');
      for(const topic of lesson.topics){
        Reflect.deleteProperty(topic,'summary');
        for(const part of topic.subtopics??[])Reflect.deleteProperty(part,'summary');
      }
    }
    const hash=createHash('sha256').update(JSON.stringify(protectedContent)).digest('hex');
    assert.equal(hash,protectedBanks[grade as keyof typeof protectedBanks],`grade ${grade}`);
  }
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
