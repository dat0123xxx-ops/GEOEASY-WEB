from pathlib import Path
import subprocess,json,hashlib
root=Path(__file__).resolve().parents[3]
base='e5fd9cdb495d8ee6497ebd0f00d4baf82078f7f3'
allowed=set(['src/features/earth3d/EarthRuntime.lifecycle.test.ts', 'src/features/earth3d/EarthRuntime.ts', 'src/features/earth3d/EarthViewer.tsx', 'src/features/earthSystems3d/EarthScene.tsx', 'src/features/earthSystems3d/EarthSystemsPanel.tsx', 'src/features/earthSystems3d/TectonicSimulation.tsx', 'src/features/earthSystems3d/WeatherLearning.tsx', 'src/features/earthSystems3d/tectonicScenes.ts', 'src/features/earthSystems3d/useEarthSession.ts', 'src/features/earthSystems3d/weatherScenes.ts', 'src/features/orographicLearning/OrographicLearningPage.tsx', 'src/features/orographicLearning/OrographicScene.tsx', 'src/features/solarLearning/SolarLearningPage.tsx', 'src/features/solarLearning/SolarScene.tsx', 'src/features/terrainLearning/TerrainLearningPage.tsx', 'src/features/terrainLearning/TerrainScene.tsx', 'src/features/terrainLearning/terrainSceneObjects.ts', 'src/features/waterLearning/WaterLearningPage.tsx', 'src/features/waterLearning/WaterScene.tsx', 'src/utils/expansionPagesInteraction.test.ts', 'src/utils/globeToolsInteraction.test.ts', 'src/utils/orographicModel.test.ts', 'src/utils/solarSceneControls.test.ts', 'src/utils/terrainPageInteraction.test.ts', 'src/utils/terrainSceneControls.test.ts', 'src/utils/waterPageInteraction.test.ts'])
def old(p):return subprocess.check_output(['git','show',base+':'+p],cwd=root)
def sha(b):return hashlib.sha256(b).hexdigest()
files=subprocess.check_output(['git','ls-tree','-r','--name-only',base,'src','public','package.json','pnpm-lock.yaml','pnpm-workspace.yaml','vite.config.ts','tsconfig.json','index.html','.openai/hosting.json'],cwd=root,text=True).splitlines()
protected={}
for p in files:
 if p not in allowed:
  assert old(p)==(root/p).read_bytes(),p
  protected[p]=sha(old(p))
for rel in ['handoff/QA_CHECKLIST_V1_2026-12-03.csv','handoff/U72_DEVICE_MEASUREMENTS_2026-11-24.csv','handoff/U87_PILOT_MATRIX_2026-11-25.csv']:
 assert old(rel)==(root/rel).read_bytes(),rel
lessons=mcq=cases=guides=checks=0
for grade in range(6,13):
 path='src/content/grades/grade'+str(grade)+'.json';assert old(path)==(root/path).read_bytes();d=json.loads((root/path).read_text());lessons+=len(d['lessons']);mcq+=len(d['mcq']);cases+=len(d['caseStudies'])
 for l in d['lessons']:
  if l.get('studyGuide'):guides+=1;checks+=len(l['studyGuide']['selfChecks'])
assert (lessons,mcq,cases,guides,checks)==(196,340,56,18,36)
r={'baselineCommit':base,'allowedChangedExistingFiles':sorted(allowed),'protectedUnchangedFileCount':len(protected),'protectedHashes':protected,'authoredLessonsUnchanged':lessons,'MCQ':mcq,'caseStudies':cases,'studyGuides':guides,'selfChecks':checks,'academicBaselineAndOriginalGLBUnchanged':True,'V1DeviceWorksheetsUnchanged':True,'curriculumSourcesAndPhysicsHelpersUnchanged':True}
(root/'handoff/evidence/blender-animation-2026-11-25/integrity.json').write_text(json.dumps(r,ensure_ascii=False,indent=2)+'\n')
print(json.dumps({k:v for k,v in r.items() if k not in ['protectedHashes','allowedChangedExistingFiles']}))
