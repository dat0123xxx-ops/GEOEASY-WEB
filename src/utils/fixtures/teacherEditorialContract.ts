import type {GradeLearningContent} from '../../types/learning';

/** Prose may change; every question, source, SGK anchor and exam field stays frozen. */
export function teacherProtectedProjection(bank:GradeLearningContent){
  const snapshot=structuredClone(bank);
  for(const lesson of snapshot.lessons){
    for(const key of ['overview','objectives','takeaways'] as const)Reflect.deleteProperty(lesson,key);
    for(const topic of lesson.topics){
      for(const node of [topic,...topic.subtopics??[]]){
        for(const key of ['body','summary','readingGroups'] as const)Reflect.deleteProperty(node,key);
      }
    }
    Reflect.deleteProperty(lesson.application,'text');
    if(lesson.studyGuide){
      Reflect.deleteProperty(lesson.studyGuide,'misconception');
      for(const check of lesson.studyGuide.selfChecks)Reflect.deleteProperty(check,'answer');
    }
    for(const section of lesson.inquiryPath?.sections??[]){
      Reflect.deleteProperty(section,'keyIdeas');Reflect.deleteProperty(section,'example');
    }
    // The completion date is metadata; the question objects above stay frozen.
    if(lesson.inquiryPath)Reflect.deleteProperty(lesson.inquiryPath,'updatedAt');
  }
  return snapshot;
}
