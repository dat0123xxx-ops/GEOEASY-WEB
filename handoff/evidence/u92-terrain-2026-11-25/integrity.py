from pathlib import Path
import copy,hashlib,json,subprocess

root=Path('/workspace/sites/geoeasy')
baseline='e379c18123b96c25dd1b74a11f4d2148c25abd95'
targets={'geo6-b14','geo7-b05','geo8-b02'}
changed=[];unchanged=[];summaries=0;topics=0;branches=0
totals={'lessons':0,'mcq':0,'caseStudies':0}
def old(path):return subprocess.check_output(['git','show',f'{baseline}:{path}'],cwd=root)
def strip(lesson):
 result=copy.deepcopy(lesson)
 result.pop('takeaways',None);result.pop('studyGuide',None)
 for topic in result['topics']:
  topic.pop('summary',None)
  for branch in topic.get('subtopics',[]):branch.pop('summary',None)
 return result
snapshot=[]
for grade in [6,7,8,9,10,11,12]:
 path=f'src/content/grades/grade{grade}.json'
 before=json.loads(old(path));after=json.loads((root/path).read_bytes())
 assert len(before['lessons'])==len(after['lessons'])
 for a,b in zip(before['lessons'],after['lessons']):
  assert a['lessonId']==b['lessonId']
  if b['lessonId'] in targets:
   assert strip(a)==strip(b),b['lessonId']
   changed.append(b['lessonId']);topics+=len(b['topics'])
   for prior,current in zip(a['topics'],b['topics']):
    assert prior['summary']!=current['summary'];summaries+=1
    for p,q in zip(prior.get('subtopics',[]),current.get('subtopics',[])):
     assert p['summary']!=q['summary'];summaries+=1;branches+=1
   assert len(b['studyGuide']['selfChecks'])==2
   assert 3<=len(b['takeaways'])<=5
   snapshot.append({'lessonId':b['lessonId'],'grade':grade,'baselineAuthoredSha256':hashlib.sha256(json.dumps(a,ensure_ascii=False,separators=(',',':')).encode()).hexdigest(),
    'summaries':[{'id':t['id'],'heading':t['headingLabel'],'summary':t['summary'],'branches':[{'title':x['title'],'summary':x['summary']} for x in t.get('subtopics',[])]} for t in b['topics']],
    'takeaways':b['takeaways'],'studyGuide':b['studyGuide'],'reviewStatus':'in_review'})
  else:
   assert a==b,b['lessonId'];unchanged.append(b['lessonId'])
 for key in before:
  if key!='lessons':assert before[key]==after[key],(grade,key)
 for key in totals:totals[key]+=len(after[key])
assert set(changed)==targets and len(unchanged)==193 and summaries==21 and topics==7 and branches==14
excluded={'src/content/grades/grade6.json','src/content/grades/grade7.json','src/content/grades/grade8.json',
 'src/features/lessons/engine/LessonStudyGuide.tsx','src/utils/gradeContentLoading.test.ts','src/utils/solarLessonGuide.test.ts'}
protected={}
for path in subprocess.check_output(['git','ls-tree','-r','--name-only',baseline],cwd=root,text=True).splitlines():
 if (path.startswith(('src/','public/')) or path in ['package.json','pnpm-lock.yaml','.openai/hosting.json','index.html','vite.config.ts','tsconfig.json',
  'handoff/QA_CHECKLIST_V1_2026-12-03.csv','handoff/U72_DEVICE_MEASUREMENTS_2026-11-24.csv']) and path not in excluded:
  data=(root/path).read_bytes();assert data==old(path),path;protected[path]=hashlib.sha256(data).hexdigest()
result={'baseline':baseline,'changedLessonIds':changed,'unchangedLessonCount':len(unchanged),'allowedChangedFields':['topic.summary','subtopic.summary','takeaways','studyGuide'],
 'summaryFields':summaries,'topics':topics,'branches':branches,'newSelfChecks':6,'bankTotals':totals,'otherBankFieldsUnchanged':True,'protectedUnchangedFiles':len(protected),
 'protectedFileHashes':protected,'academicApprovalGranted':False,'oldGlobeCalibration':'unverified','browserOrDeviceCasesMarkedPassed':False}
scratch=Path('/workspace/work/u92-terrain-2026-11-25');scratch.joinpath('integrity.json').write_text(json.dumps(result,ensure_ascii=False,indent=2)+'\n')
root.joinpath('handoff/learning/U92_CONTENT_2026-11-25.json').write_text(json.dumps({'updatedOn':'2026-11-25','timezone':'Asia/Saigon','baseline':baseline,'status':'integrated_pending_publication','lessons':snapshot},ensure_ascii=False,indent=2)+'\n')
print(json.dumps({k:v for k,v in result.items() if k!='protectedFileHashes'},ensure_ascii=False))
