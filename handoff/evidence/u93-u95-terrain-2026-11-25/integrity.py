from pathlib import Path
import hashlib,json,subprocess

root=Path('/workspace/sites/geoeasy');baseline='33782e679fb66b6f91118a8fcebb4230e4176aab'
allowed={'src/App.tsx','src/content/threeDLibrary.ts','src/content/threeDLibrary.test.ts','src/features/lessons/engine/LessonStudyGuide.tsx','src/features/simulations/ThreeDPreview.tsx'}
protected={}
for path in subprocess.check_output(['git','ls-tree','-r','--name-only',baseline],cwd=root,text=True).splitlines():
 if (path.startswith(('src/','public/')) or path in ['package.json','pnpm-lock.yaml','.openai/hosting.json','index.html','vite.config.ts','tsconfig.json',
  'handoff/QA_CHECKLIST_V1_2026-12-03.csv','handoff/U72_DEVICE_MEASUREMENTS_2026-11-24.csv','handoff/U88_U91_BROWSER_CHECKS_2026-11-25.csv']) and path not in allowed:
  data=(root/path).read_bytes();assert data==subprocess.check_output(['git','show',f'{baseline}:{path}'],cwd=root),path
  protected[path]=hashlib.sha256(data).hexdigest()
totals={'lessons':0,'mcq':0,'caseStudies':0};guides=0;checks=0
for grade in [6,7,8,9,10,11,12]:
 bank=json.loads((root/f'src/content/grades/grade{grade}.json').read_text())
 for key in totals:totals[key]+=len(bank[key])
 for lesson in bank['lessons']:
  if lesson.get('studyGuide'):guides+=1;checks+=len(lesson['studyGuide']['selfChecks'])
result={'baseline':baseline,'unchangedAuthoredLessons':196,'bankTotals':totals,'guides':guides,'selfChecks':checks,'bankAndVisualSourceFilesUnchanged':True,
 'protectedUnchangedFiles':len(protected),'protectedFileHashes':protected,'oldGlobeCalibration':'unverified','academicApprovalGranted':False,'browserCasesMarkedPassed':False}
Path('/workspace/work/u93-u95-terrain-2026-11-25/integrity.json').write_text(json.dumps(result,ensure_ascii=False,indent=2)+'\n')
print(json.dumps({k:v for k,v in result.items() if k!='protectedFileHashes'},ensure_ascii=False))
