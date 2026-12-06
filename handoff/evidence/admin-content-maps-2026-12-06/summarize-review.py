import json,subprocess,hashlib
from pathlib import Path
root=Path('/workspace/sites/geoeasy');out=Path('/workspace/work/content-admin-audit-20261206');base='7b332f0'
s={'asOf':'2026-12-06','baseCommit':base,'academicAcceptance':'in_review','grades':[],'totals':{k:0 for k in ['lessonsReviewed','mainHeadings','branches','openingQuestions','reviewQuestions','examMCQ','caseStudies','statements','changedLessons','changedOpenings','changedReviews','changedExamMCQ','changedCases','changedMainBodies','changedBranchBodies']}}
for n in range(6,13):
 file=f'src/content/grades/grade{n}.json';b=json.loads((root/file).read_text());old=json.loads(subprocess.check_output(['git','show',f'{base}:{file}'],cwd=root));r={'grade':n,'lessonsReviewed':len(b['lessons']),'mainHeadings':sum(len(l['topics']) for l in b['lessons']),'branches':sum(len(t.get('subtopics',[])) for l in b['lessons'] for t in l['topics']),'openingQuestions':sum(len(l['inquiryPath']['sections']) for l in b['lessons']),'reviewQuestions':sum(len(l['inquiryPath']['reviewQuestions']) for l in b['lessons']),'examMCQ':len(b['mcq']),'caseStudies':len(b['caseStudies']),'statements':sum(len(c['statements']) for c in b['caseStudies'])}
 for k in ['changedLessons','changedOpenings','changedReviews','changedExamMCQ','changedCases','changedMainBodies','changedBranchBodies']:r[k]=0
 for a,l in zip(old['lessons'],b['lessons']):
  r['changedLessons']+=a!=l
  r['changedOpenings']+=sum(x['question']!=y['question'] for x,y in zip(a['inquiryPath']['sections'],l['inquiryPath']['sections']))
  r['changedReviews']+=sum(x!=y for x,y in zip(a['inquiryPath']['reviewQuestions'],l['inquiryPath']['reviewQuestions']))
  for x,y in zip(a['topics'],l['topics']):
   r['changedMainBodies']+=x['body']!=y['body'];r['changedBranchBodies']+=sum(p['body']!=q['body'] for p,q in zip(x.get('subtopics',[]),y.get('subtopics',[])))
 r['changedExamMCQ']=sum(x!=y for x,y in zip(old['mcq'],b['mcq']));r['changedCases']=sum(x!=y for x,y in zip(old['caseStudies'],b['caseStudies']))
 s['grades'].append(r)
 for k in s['totals']:s['totals'][k]+=r[k]
reg=json.loads((root/'src/content/lessonIllustrations.json').read_text());maps=[x for x in reg['figures'] if x['kind']=='map'];pos=[x for x in reg['placements'] if x['figureId'].startswith('map-')]
s['maps']={'assets':len(maps),'worldAndContinentMaps':sum(x['mapMeta']['adminLevel']=='none' for x in maps),'vietnamMaps':sum(x['mapMeta']['adminLevel']=='province' for x in maps),'placements':len(pos),'lessons':len({x['lessonId'] for x in pos}),'reviewStatus':'in_review','optionalGrade11PlacementsIncluded':False}
s['retainedContext']=['Số liệu SGK/điều tra 2024 và bảng, địa giới 2025 giữ mốc riêng.','Thị trấn trong định nghĩa vùng đô thị thế giới không bị thay bằng xã Việt Nam.','Ba chuyển loại2026 giữ toàn bộ diện tích; chưa áp dụng thay đổi01Jan2027.','Giữ các đáp án đúng, mã câu hỏi và đề mục.','Không tự chốt giáo viên/HS/thiết bị/hiệu chuẩn/U109U110/V1/22of24.']
(out/'content-audit.json').write_text(json.dumps(s,ensure_ascii=False,indent=2)+'\n');print(json.dumps({'totals':s['totals'],'maps':s['maps']},ensure_ascii=False))
