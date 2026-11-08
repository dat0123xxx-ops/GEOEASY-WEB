import {readFileSync,writeFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import path from 'node:path';

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const index={updatedAt:'2026-11-08',grades:{},lessons:{}};
for(const grade of [6,7,8,9,10,11,12]){
  const bank=JSON.parse(readFileSync(path.join(root,`src/content/grades/grade${grade}.json`),'utf8'));
  const byStatus=status=>bank.lessons.filter(lesson=>lesson.textbookAlignment?.status===status).length;
  index.grades[grade]={lessons:bank.lessons.length,mcq:bank.mcq.length,cases:bank.caseStudies.length,statements:bank.caseStudies.reduce((sum,item)=>sum+item.statements.length,0),verifiedOutlines:byStatus('verified_outline'),partialOutlines:byStatus('partial_outline'),unverifiedOutlines:bank.lessons.filter(lesson=>!lesson.textbookAlignment||lesson.textbookAlignment.status==='unverified_outline').length,supplements:byStatus('supplement')};
  for(const lesson of bank.lessons)index.lessons[lesson.lessonId]={grade,topics:lesson.topics.length,mcq:bank.mcq.filter(question=>question.lessonIds.includes(lesson.lessonId)).length,alignment:lesson.textbookAlignment?.status??'unverified_outline'};
}
writeFileSync(path.join(root,'src/content/contentIndex.json'),JSON.stringify(index,null,2)+'\n');
console.log(`Indexed ${Object.keys(index.lessons).length} lessons.`);
