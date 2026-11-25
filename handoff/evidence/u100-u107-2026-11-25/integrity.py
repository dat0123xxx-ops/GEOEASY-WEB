from pathlib import Path
import subprocess,json,hashlib,copy
root=Path(__file__).resolve().parents[3]
base='28770707f5e9d253673319667c79b0bf12e13c23'
def old(p):return subprocess.check_output(['git','show',f'{base}:{p}'],cwd=root)
def sha(b):return hashlib.sha256(b).hexdigest()
def strip(l):
 l=copy.deepcopy(l);l.pop('studyGuide',None);l.pop('takeaways')
 for t in l['topics']:
  t.pop('summary')
  for s in t.get('subtopics',[]):s.pop('summary')
 return l
ids={'geo7-b01','geo8-b04','geo10-b09','geo12-b03','geo9-b02','geo11-b01','geo11-b02','geo12-b11'}
changes=[];preserved=0;summaries=0;guides=0;checks=0;mcq=0;cases=0
for grade in range(6,13):
 path=f'src/content/grades/grade{grade}.json';before=json.loads(old(path));after=json.loads((root/path).read_bytes())
 for key in before:
  if key!='lessons':assert before[key]==after[key],(path,key)
 assert len(before['lessons'])==len(after['lessons'])
 for a,b in zip(before['lessons'],after['lessons']):
  assert a['lessonId']==b['lessonId']
  if a['lessonId'] in ids:
   assert strip(a)==strip(b),a['lessonId'];assert a!=b
   for t,u in zip(a['topics'],b['topics']):
    assert t['summary']!=u['summary'];summaries+=1
    for s,v in zip(t.get('subtopics',[]),u.get('subtopics',[])):assert s['summary']!=v['summary'];summaries+=1
   changes.append({'id':a['lessonId'],'beforeAuthoredSha256':sha(json.dumps(a,ensure_ascii=False,separators=(',',':')).encode()),'afterAuthoredSha256':sha(json.dumps(b,ensure_ascii=False,separators=(',',':')).encode())})
  else:assert a==b,a['lessonId'];preserved+=1
  guide=b.get('studyGuide')
  if guide:
   guides+=1;checks+=len(guide['selfChecks']);sources={s['id'] for s in after['sources']}
   assert set(guide['sourceIds'])<=sources
   for check in guide['selfChecks']:assert set(check['sourceIds'])<=sources
 mcq+=len(after['mcq']);cases+=len(after['caseStudies'])
allowed={f'src/content/grades/grade{g}.json' for g in [7,8,9,10,11,12]}|{'src/App.tsx','src/content/threeDLibrary.ts','src/content/threeDLibrary.test.ts','src/features/lessons/engine/LessonEngine.tsx','src/features/lessons/engine/LessonStudyGuide.tsx','src/features/simulations/ThreeDPreview.tsx','src/features/lessons/visuals/ConceptVisuals.tsx','src/utils/gradeContentLoading.test.ts','src/utils/solarLessonGuide.test.ts','src/utils/lessonOutline.test.ts'}
files=subprocess.check_output(['git','ls-tree','-r','--name-only',base,'src','public','package.json','pnpm-lock.yaml','pnpm-workspace.yaml','vite.config.ts','tsconfig.json','.openai/hosting.json'],cwd=root,text=True).splitlines()
protected={}
for p in files:
 if p not in allowed:
  assert old(p)==(root/p).read_bytes(),p
  protected[p]=sha(old(p))
report={'baselineCommit':base,'allowedChangedExistingFiles':sorted(allowed),'protectedUnchangedFileCount':len(protected),'protectedHashes':protected,'authoredChanges':changes,'summaryFieldsChanged':summaries,'otherAuthoredLessonsUnchanged':preserved,'totalLessons':preserved+len(changes),'studyGuides':guides,'selfChecks':checks,'MCQ':mcq,'caseStudies':cases,'unchanged':['all detailed bodies/objectives/application/textbookAlignment/topic IDs/order','all grade sources/exam banks/scopes','lessonApprovalBaseline.json','old GLB/calibration/Storage code','Mono tokens/logo and solar files','original u71/u88/u92/u96 fingerprint fixtures']}
assert len(changes)==8 and summaries==53 and preserved==188 and guides==18 and checks==36 and mcq==340 and cases==56
(root/'handoff/evidence/u100-u107-2026-11-25/integrity.json').write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n')
print(json.dumps({k:v for k,v in report.items() if k not in ['protectedHashes','allowedChangedExistingFiles','authoredChanges']},ensure_ascii=False))
