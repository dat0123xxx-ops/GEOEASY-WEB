import json
from pathlib import Path
R=Path('/workspace/sites/geoeasy');W=Path('/workspace/work/lesson-media-20261207');I=Path('/workspace/work/illustrations-completion-20261206')
previous=json.loads((W/'previous-illustrations.json').read_text());reg=json.loads(json.dumps(previous));missing={x['lessonId'] for x in json.loads((I/'missing-lessons.json').read_text())};newpos=[]
for name in ['low','mid','high']:
 p=I/name/'manifest.json'
 if not p.exists():raise RuntimeError(f'Waiting for {name}manifest')
 m=json.loads(p.read_text());reg['figures']+=m['figures'];newpos+=m['placements']
assert len({f['id'] for f in reg['figures']})==len(reg['figures'])
assert {p['lessonId'] for p in newpos}==missing
assert len(newpos)==len(missing)==114
banks={n:json.loads((R/f'src/content/grades/grade{n}.json').read_text()) for n in range(6,13)}
def validate(p):
 grade=int(p['lessonId'][3:p['lessonId'].index('-')]);lesson=next(l for l in banks[grade]['lessons'] if l['lessonId']==p['lessonId']);topic=next(t for t in lesson['topics'] if t['id']==p['sectionId']);node=topic if 'subtopicIndex' not in p else topic['subtopics'][p['subtopicIndex']]
 assert p['sourceIds'] and all(i in node['sourceIds'] for i in p['sourceIds']),p
 return grade
for p in newpos:
 validate(p);f=next(f for f in reg['figures'] if f['id']==p['figureId']);assert (R/'public'/f['src'].lstrip('/')).is_file(),f['id'];p['updatedAt']='2026-12-07'
 if p.get('scientificNote') and f['kind']=='diagram' and f.get('scientificNote') and f['scientificNote'] not in p['scientificNote']:p['scientificNote']=f['scientificNote']+' '+p['scientificNote']
reg['placements']+=newpos;(R/'src/content/lessonIllustrations.json').write_text(json.dumps(reg,ensure_ascii=False,indent=2)+'\n')
vm={'videos':[],'placements':[]}
fields=['id','youtubeId','title','channelTitle','channelUrl','language','minGrade','publishedAt','reviewedAt','reviewStatus','reviewScope','summary','observationQuestions','contextNote','evidence']
for name in ['natgeo','crashcourse','geographynow']:
 m=json.loads((W/name/'videos.json').read_text())
 for video in m['videos']:
  v={k:video[k] for k in fields if k in video}
  if seg:=video.get('recommendedSegment'):
   v['startSeconds']=seg['startSeconds'];v['endSeconds']=seg['endSeconds']
  vm['videos'].append(v)
 for p in m['placements']:
  grade=validate(p);v=next(v for v in vm['videos'] if v['id']==p['videoId']);assert grade>=v['minGrade'],p;vm['placements'].append(p)
assert len({v['id'] for v in vm['videos']})==len(vm['videos'])
(R/'src/content/lessonVideos.json').write_text(json.dumps(vm,ensure_ascii=False,indent=2)+'\n')
updated=sorted(missing|{p['lessonId'] for p in vm['placements']});result={'date':'2026-12-07','previousCoveredLessonCount':82,'previousFigureCount':44,'previousPlacementCount':113,'newImageLessonIds':sorted(missing),'updatedLessonIds':updated,'newVideoIds':[v['id'] for v in vm['videos']]}
(R/'src/utils/fixtures/mediaRevision.json').write_text(json.dumps(result,ensure_ascii=False,indent=2)+'\n');(W/'integration.json').write_text(json.dumps({'figures':len(reg['figures']),'placements':len(reg['placements']),'imageCoveredLessons':len({p['lessonId'] for p in reg['placements']}),'videos':len(vm['videos']),'videoPlacements':len(vm['placements']),'videoLessons':len({p['lessonId'] for p in vm['placements']}),'updatedLessons':len(updated)},ensure_ascii=False,indent=2)+'\n')
print((W/'integration.json').read_text())
