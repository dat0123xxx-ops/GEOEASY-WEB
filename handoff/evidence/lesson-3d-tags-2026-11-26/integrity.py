from pathlib import Path
import subprocess,json,hashlib
root=Path('/workspace/sites/geoeasy');base='4d102f6d08d1946ad6da68cc9374b16e23d6365a'
allowed={'src/content/threeDLibrary.ts','src/content/threeDLibrary.test.ts','src/features/lessons/GradePage.tsx','src/styles/monoInterface.css'}
files=subprocess.check_output(['git','ls-tree','-r','--name-only',base,'src','public','package.json','pnpm-lock.yaml','pnpm-workspace.yaml','vite.config.ts','tsconfig.json','index.html','.openai/hosting.json'],cwd=root,text=True).splitlines();hashes={}
for p in files:
 if p in allowed:continue
 old=subprocess.check_output(['git','show',base+':'+p],cwd=root);current=(root/p).read_bytes();assert old==current,p;hashes[p]=hashlib.sha256(current).hexdigest()
lessons=mcq=cases=guides=checks=0
for grade in range(6,13):
 p=f'src/content/grades/grade{grade}.json';assert (root/p).read_bytes()==subprocess.check_output(['git','show',base+':'+p],cwd=root)
 d=json.loads((root/p).read_text());lessons+=len(d['lessons']);mcq+=len(d['mcq']);cases+=len(d['caseStudies'])
 for l in d['lessons']:
  if l.get('studyGuide'):guides+=1;checks+=len(l['studyGuide']['selfChecks'])
assert (lessons,mcq,cases,guides,checks)==(196,340,56,21,42)
for p in ['handoff/QA_CHECKLIST_V1_2026-12-03.csv','handoff/U72_DEVICE_MEASUREMENTS_2026-11-24.csv','handoff/U87_PILOT_MATRIX_2026-11-25.csv','handoff/U108_MANUAL_QA_2026-11-26.csv']:
 assert (root/p).read_bytes()==subprocess.check_output(['git','show',base+':'+p],cwd=root)
r={'baselineCommit':base,'allowedExistingFileChanges':sorted(allowed),'protectedFileCount':len(hashes),'protectedHashes':hashes,'authoredLessonsUnchanged':lessons,'MCQ':mcq,'caseStudies':cases,'studyGuides':guides,'selfChecks':checks,'academicBaselineGLBAnimationAndPhysicsUnchanged':True,'oldAcceptanceWorksheetsUnchanged':True,'newDependencies':0,'storageChanges':0}
(root/'handoff/evidence/lesson-3d-tags-2026-11-26/integrity.json').write_text(json.dumps(r,ensure_ascii=False,indent=2)+'\n');print(json.dumps({k:v for k,v in r.items() if k not in ['protectedHashes','allowedExistingFileChanges']}))
