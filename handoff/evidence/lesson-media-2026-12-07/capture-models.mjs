import fs from 'node:fs';
import crypto from 'node:crypto';
import {getAllLessons} from '/workspace/sites/geoeasy/src/utils/curriculum.ts';
import {getLessonDetailContent} from '/workspace/sites/geoeasy/src/content/lessonData.ts';
const root='/workspace/sites/geoeasy/src/utils/fixtures';
const old={...JSON.parse(fs.readFileSync(root+'/textbookHierarchyLessonFingerprints.json')),...JSON.parse(fs.readFileSync(root+'/illustrationLessonFingerprints.json')),...JSON.parse(fs.readFileSync(root+'/administrativeMapLessonFingerprints.json'))},next={};
for(const item of getAllLessons()){
 const hash=crypto.createHash('sha256').update(JSON.stringify(getLessonDetailContent(item.id))).digest('hex');
 if(hash!==old[item.id])next[item.id]=hash;
}
fs.writeFileSync(root+'/mediaLessonFingerprints.json',JSON.stringify(next,null,2)+'\n');console.log(JSON.stringify({changedModels:Object.keys(next).length}));
