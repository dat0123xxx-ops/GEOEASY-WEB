from pathlib import Path
import subprocess,json,hashlib
root=Path('/workspace/sites/geoeasy');base='7e3e606dcf6fbc2c940971c1a28e6a8cb5871d6a'
allowed=set('''src/features/solarLearning/SolarLearningPage.tsx
src/features/terrainLearning/TerrainLearningPage.tsx
src/features/waterLearning/WaterLearningPage.tsx
src/features/orographicLearning/OrographicLearningPage.tsx
src/features/solarLearning/solarGeometry.ts
src/features/lessons/GradePage.tsx
src/content/threeDLibrary.ts
src/content/threeDLibrary.test.ts'''.splitlines())
files=subprocess.check_output(['git','ls-tree','-r','--name-only',base,'src','public','package.json','pnpm-lock.yaml','pnpm-workspace.yaml','vite.config.ts','tsconfig.json','index.html','.openai/hosting.json'],cwd=root,text=True).splitlines();hashes={}
def old(p):return subprocess.check_output(['git','show',base+':'+p],cwd=root)
for p in files:
 if p in allowed:continue
 current=(root/p).read_bytes();assert old(p)==current,p;hashes[p]=hashlib.sha256(current).hexdigest()
p='src/features/solarLearning/solarGeometry.ts';before=old(p).decode();after=(root/p).read_text();assert before[before.index('const rad='):]==after[after.index('const rad='):]
for p in ['handoff/QA_CHECKLIST_V1_2026-12-03.csv','handoff/U72_DEVICE_MEASUREMENTS_2026-11-24.csv','handoff/U87_PILOT_MATRIX_2026-11-25.csv','handoff/U108_MANUAL_QA_2026-11-26.csv']:
 assert old(p)==(root/p).read_bytes(),p
lessons=mcq=cases=guides=checks=0
for grade in range(6,13):
 p=f'src/content/grades/grade{grade}.json';assert old(p)==(root/p).read_bytes();d=json.loads((root/p).read_text());lessons+=len(d['lessons']);mcq+=len(d['mcq']);cases+=len(d['caseStudies'])
 for l in d['lessons']:
  if l.get('studyGuide'):guides+=1;checks+=len(l['studyGuide']['selfChecks'])
assert (lessons,mcq,cases,guides,checks)==(196,340,56,21,42)
r={'baselineCommit':base,'allowedExistingFileChanges':sorted(allowed),'protectedFileCount':len(hashes),'protectedHashes':hashes,'authoredLessonsUnchanged':lessons,'MCQ':mcq,'caseStudies':cases,'studyGuides':guides,'selfChecks':checks,'solarMathUnchanged':True,'originalGLBRenderersScientificGeometryAndApprovalBaselineUnchanged':True,'storageAndOldAcceptanceWorksheetsUnchanged':True,'newDependencies':0}
(root/'handoff/evidence/u109-model-resilience-2026-11-26/integrity.json').write_text(json.dumps(r,ensure_ascii=False,indent=2)+'\n');print(json.dumps({k:v for k,v in r.items() if k not in ['protectedHashes','allowedExistingFileChanges']}))
