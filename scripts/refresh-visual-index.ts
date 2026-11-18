import { writeFileSync } from 'node:fs';
import { VISUAL_LESSONS } from '../src/content/visualLearning';
writeFileSync(new URL('../src/content/visualLearningIndex.json',import.meta.url),JSON.stringify(VISUAL_LESSONS.map(l=>l.lessonId),null,2)+'\n');
