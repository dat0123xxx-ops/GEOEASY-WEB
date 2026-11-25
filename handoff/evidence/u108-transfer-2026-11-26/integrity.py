from pathlib import Path
import subprocess,json,hashlib,copy
root=Path('/workspace/sites/geoeasy');base='1923a4bd077191643772ad747deb7da220ed9255'
allowed=set('''src/content/grades/grade7.json
src/content/grades/grade11.json
src/content/grades/grade12.json
src/features/lessons/engine/LessonEngine.tsx
src/features/lessons/engine/LessonStudyGuide.tsx
src/features/reasoningLearning/ReasoningLearningPage.tsx
src/features/reasoningLearning/ReasoningResponse.tsx
src/features/reasoningLearning/reasoningLearning.css
src/features/reasoningLearning/reasoningNavigation.ts
src/features/waterLearning/waterNavigation.ts
src/utils/gradeContentLoading.test.ts
src/utils/u100u104LessonGuide.test.ts
src/utils/waterLessonGuide.test.ts
src/utils/solarLessonGuide.test.ts
src/utils/expansionPagesInteraction.test.ts'''.splitlines())
def old(p):return subprocess.check_output(['git','show',base+':'+p],cwd=root)
files=subprocess.check_output(['git','ls-tree','-r','--name-only',base,'src','public','package.json','pnpm-lock.yaml','pnpm-workspace.yaml','vite.config.ts','tsconfig.json','index.html','.openai/hosting.json'],cwd=root,text=True).splitlines()
protected={}
for p in files:
 if p not in allowed:
  assert old(p)==(root/p).read_bytes(),p
  protected[p]=hashlib.sha256(old(p)).hexdigest()
for rel in ['handoff/QA_CHECKLIST_V1_2026-12-03.csv','handoff/U72_DEVICE_MEASUREMENTS_2026-11-24.csv','handoff/U87_PILOT_MATRIX_2026-11-25.csv']:
 assert old(rel)==(root/rel).read_bytes(),rel
changed={'geo7-b17','geo11-b03','geo12-b31'};unchanged=guides=checks=mcq=cases=0
for grade in range(6,13):
 path=f'src/content/grades/grade{grade}.json';before=json.loads(old(path));after=json.loads((root/path).read_text());a=copy.deepcopy(after);b=copy.deepcopy(before)
 assert len(a['lessons'])==len(b['lessons'])
 for first,second in zip(a.pop('lessons'),b.pop('lessons')):
  if first['lessonId'] not in changed:assert first==second;unchanged+=1
  else:
   for l in [first,second]:
    l.pop('studyGuide',None);l.pop('takeaways')
    for t in l['topics']:
     t.pop('summary')
     for s in t.get('subtopics',[]):s.pop('summary')
   assert first==second
 assert a==b,'Bank/source metadata changed'
 mcq+=len(after['mcq']);cases+=len(after['caseStudies'])
 for l in after['lessons']:
  if l.get('studyGuide'):guides+=1;checks+=len(l['studyGuide']['selfChecks'])
assert (unchanged,guides,checks,mcq,cases)==(193,21,42,340,56)
r={'baselineCommit':base,'protectedFileCount':len(protected),'protectedHashes':protected,'unchangedOtherAuthoredLessons':193,'changedLessons':sorted(changed),'unchangedDetailsAndStructure':True,'catalogItems':196,'studyGuides':21,'selfChecks':42,'MCQ':340,'caseStudies':56,'banksSourcesScopesUnchanged':True,'modelsOriginalGLBAndApprovalBaselineUnchanged':True,'oldAcceptanceWorksheetsUnchanged':True}
(root/'handoff/evidence/u108-transfer-2026-11-26/integrity.json').write_text(json.dumps(r,ensure_ascii=False,indent=2)+'\n')
print(json.dumps({k:v for k,v in r.items() if k!='protectedHashes'}))
