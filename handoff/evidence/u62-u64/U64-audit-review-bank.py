#!/usr/bin/env python3
"""Read-only GEOEASY bank audit; writes only --output. Python 3 + project tsx.
Run: python /workspace/work/u62-u64/U64-audit-review-bank.py --root /workspace/sites/geoeasy --output /workspace/work/u62-u64/U64-audit.json
Near-match and distractor metrics are screening signals, not factual verdicts.
"""
import argparse, collections, datetime, difflib, hashlib, itertools, json, math, re, subprocess, unicodedata
from pathlib import Path
from urllib.parse import urlparse
p=argparse.ArgumentParser();p.add_argument('--root',type=Path,default=Path(__file__).resolve().parents[3]);p.add_argument('--output',type=Path,default=Path(__file__).with_name('U64-audit.json'));a=p.parse_args();root=a.root
paths=[f'src/content/grades/grade{g}.json' for g in range(6,13)]+['src/utils/review.ts','src/content/curriculumData.ts','src/content/contentIndex.json']
hashfiles=lambda:{name:hashlib.sha256((root/name).read_bytes()).hexdigest() for name in paths}
start_hashes=hashfiles(); banks={g:json.loads((root/f'src/content/grades/grade{g}.json').read_text()) for g in range(6,13)}
node=r'''
import { CURRICULUM_GROUPS } from './src/content/curriculumData.ts';
import { GRADE_LEARNING_CONTENT } from './src/content/learningContent.ts';
import { createReviewAttempt, getAttemptQuestions } from './src/utils/review.ts';
const result={catalog:Object.fromEntries(Object.entries(CURRICULUM_GROUPS).map(([g,groups])=>[g,groups.flatMap(group=>group.lessons).map(({id,grade,title,catalogRole})=>({id,grade,title,catalogRole}))])), labels:[],papers:[]};
const label=/((?:[Cc]họn|[Đđ]áp\s*án)\s*)([ABCD])(?=\s|[.:,;]|$)/g;
for(const bank of Object.values(GRADE_LEARNING_CONTENT)){
 const whole=bank.lessons.map(l=>l.lessonId), settings={grade:bank.grade,period:'mid1',lessonIds:whole,mode:'practice',mcqCount:999,caseCount:0,durationMinutes:0};
 const firstBad=new Map();
 for(let seed=0;seed<64;seed++){
  const paper=getAttemptQuestions(bank,createReviewAttempt(bank,settings,seed,1000));
  for(const q of paper.mcq){const refs=[...q.explanation.matchAll(label)].map(m=>m[2]);if(refs.some(x=>x!==q.answer)&&!firstBad.has(q.id))firstBad.set(q.id,{id:q.id,seed,displayedAnswer:q.answer,labels:refs,explanation:q.explanation});}
 }
 result.labels.push(...firstBad.values());
 for(const scope of bank.examScopes){
  const ids=scope.lessonIds.filter(id=>!result.catalog[bank.grade].some(l=>l.id===id&&l.catalogRole==='supplement'));
  const sets=new Set();
  for(let seed=0;seed<256;seed++){
   const x=createReviewAttempt(bank,{...settings,period:scope.period,lessonIds:ids,mcqCount:10,caseCount:2},seed,1000);
   sets.add(JSON.stringify([[...x.mcqIds].sort(),[...x.caseIds].sort()]));
  }
  result.papers.push({grade:bank.grade,period:scope.period,seedsTested:256,distinctQuestionSetsObserved:sets.size});
 }
}
console.log(JSON.stringify(result));
'''
runtime=json.loads(subprocess.check_output(['node','--import','tsx','--input-type=module','-e',node],cwd=root,text=True));catalog=runtime['catalog']
norm=lambda t:re.sub(r'[^\w\s]','',unicodedata.normalize('NFC',t).casefold()).strip()
optionnorm=lambda t:re.sub(r'\s+',' ',unicodedata.normalize('NFC',t).casefold()).strip().rstrip('.')
flat=[];cases=[];errors=[];grade_rows=[];index=json.loads((root/'src/content/contentIndex.json').read_text());index_diff=[]
add=lambda code,grade,item,detail:errors.append({'code':code,'grade':grade,'id':item,'detail':detail})
for g,b in banks.items():
 lids={x['lessonId'] for x in b['lessons']};cids={x['id'] for x in catalog[str(g)]}; sources={s['id']:s for s in b['sources']};counts=collections.Counter(l['lessonId'] for l in b['lessons'])
 for k,v in counts.items():
  if v!=1:add('duplicate_lesson_id',g,k,v)
 if lids!=cids:add('catalog_mismatch',g,'catalog',{'bankOnly':sorted(lids-cids),'catalogOnly':sorted(cids-lids)})
 for kind,items in [('mcq',b['mcq']),('case',b['caseStudies'])]:
  ids=collections.Counter(q['id'] for q in items)
  for id,n in ids.items():
   if n>1:add('duplicate_question_id',g,id,n)
  for q in items:
   item={'grade':g,'file':f'src/content/grades/grade{g}.json',**q};(flat if kind=='mcq' else cases).append(item)
   if not q['lessonIds'] or len(set(q['lessonIds']))!=len(q['lessonIds']) or not set(q['lessonIds'])<=lids:add('invalid_lesson_ids',g,q['id'],q['lessonIds'])
   if not q['sourceIds'] or not set(q['sourceIds'])<=sources.keys():add('invalid_source_ids',g,q['id'],q['sourceIds'])
   if kind=='mcq':
    if len(q['options'])!=4 or {x['id'] for x in q['options']}!=set('ABCD'):add('invalid_options',g,q['id'],q['options'])
    if len({optionnorm(x['text']) for x in q['options']})!=4:add('duplicate_options',g,q['id'],q['options'])
    if sum(x['id']==q['answer'] for x in q['options'])!=1:add('invalid_answer',g,q['id'],q['answer'])
    if not q['explanation'].strip():add('empty_explanation',g,q['id'],'')
   else:
    if len(q['statements'])!=4 or len({s['id'] for s in q['statements']})!=4:add('invalid_statements',g,q['id'],q['statements'])
    for s in q['statements']:
     if type(s['answer'])!=bool or not s['explanation'].strip():add('invalid_case_answer',g,q['id']+':'+s['id'],s)
    if q['simulated'] and not re.search('giả định|giả lập|mô phỏng',q['passage'],re.I):add('unlabelled_simulated',g,q['id'],q['passage'])
    if q.get('table') and any(len(row)!=len(q['table']['columns']) for row in q['table']['rows']):add('ragged_table',g,q['id'],q['table'])
 source_issues=[]
 for s in b['sources']:
  if not all(s.get(k) for k in ['id','title','publisher','kind','note']):source_issues.append({'id':s.get('id'),'issue':'missing metadata'})
  if 'url' in s and not(urlparse(s['url']).scheme in ['https','http'] and urlparse(s['url']).netloc):source_issues.append({'id':s['id'],'issue':'invalid URL syntax','url':s['url']})
 if len(sources)!=len(b['sources']):add('duplicate_source_ids',g,'sources','')
 coverage=[]
 for l in b['lessons']:
  id=l['lessonId'];entry=next(c for c in catalog[str(g)] if c['id']==id)
  mq=[q['id'] for q in b['mcq'] if id in q['lessonIds']];cq=[q['id'] for q in b['caseStudies'] if id in q['lessonIds']]
  current={'grade':g,'topics':len(l['topics']),'mcq':len(mq),'alignment':l.get('textbookAlignment',{}).get('status','unverified_outline')};old=index['lessons'].get(id,{})
  diff={k:{'index':old.get(k),'bank':v} for k,v in current.items() if old.get(k)!=v}
  if diff:index_diff.append({'lessonId':id,'differences':diff})
  coverage.append({'lessonId':id,'title':entry['title'],'catalogRole':entry.get('catalogRole','lesson'),'mcq':len(mq),'mcqIds':mq,'linkedCases':len(cq),'linkedCaseIds':cq,'singleLessonCases':sum(q['lessonIds']==[id] for q in b['caseStudies'])})
 periods=[]
 for s in b['examScopes']:
  ids=set(s['lessonIds']);preset={i for i in ids if not any(c['id']==i and c.get('catalogRole')=='supplement' for c in catalog[str(g)])}
  if not ids<=lids or len(ids)!=len(s['lessonIds']):add('invalid_exam_scope',g,s['period'],s['lessonIds'])
  if not s['sourceIds'] or not set(s['sourceIds'])<=sources.keys():add('invalid_scope_sources',g,s['period'],s['sourceIds'])
  mq=[q['id'] for q in b['mcq'] if set(q['lessonIds'])<=preset];cq=[q['id'] for q in b['caseStudies'] if set(q['lessonIds'])<=preset];shown=[q['id'] for q in b['caseStudies'] if set(q['lessonIds'])&preset and not set(q['lessonIds'])<=preset]
  m,c=min(10,len(mq)),min(2,len(cq));periods.append({'period':s['period'],'rawLessonCount':len(ids),'presetLessonCount':len(preset),'rawMCQ':sum(set(q['lessonIds'])<=ids for q in b['mcq']),'rawCases':sum(set(q['lessonIds'])<=ids for q in b['caseStudies']),'presetMCQ':len(mq),'presetCases':len(cq),'defaultMCQ':m,'defaultCases':c,'defaultQuestionSetCombinatorialUpperBound':str(math.comb(len(mq),m)*math.comb(len(cq),c)),'caseIds':cq,'caseIntersectsButNotContained':shown,'note':s['note']})
 grade_rows.append({'grade':g,'lessons':len(b['lessons']),'mcq':len(b['mcq']),'cases':len(b['caseStudies']),'statements':sum(len(c['statements']) for c in b['caseStudies']),'MCQPerLessonHistogram':dict(collections.Counter(x['mcq'] for x in coverage)),'lessonsWithCaseLink':sum(x['linkedCases']>0 for x in coverage),'lessonsWithoutCaseLink':[x['lessonId'] for x in coverage if not x['linkedCases']],'lessonsBelow5MCQ':sum(x['mcq']<5 for x in coverage),'gapTo5MCQ':sum(max(0,5-x['mcq']) for x in coverage),'answerKeys':dict(collections.Counter(q['answer'] for q in b['mcq'])),'trueFalsePatternHistogram':dict(collections.Counter(''.join('T' if s['answer'] else 'F' for s in c['statements']) for c in b['caseStudies'])),'caseSelectableInOneLesson':sum(len(c['lessonIds'])==1 for c in b['caseStudies']),'mcqOutsideEveryDefaultPreset':[q['id'] for q in b['mcq'] if not any(set(q['lessonIds'])<=set(s['lessonIds'])-{c['id'] for c in catalog[str(g)] if c.get('catalogRole')=='supplement'} for s in b['examScopes'])],'caseAvailability':[{'id':q['id'],'lessonIds':q['lessonIds'],'periods':[s['period'] for s in b['examScopes'] if set(q['lessonIds'])<=set(s['lessonIds'])]} for q in b['caseStudies']],'sources':{'total':len(sources),'withURL':sum(bool(s.get('url')) for s in sources.values()),'kinds':dict(collections.Counter(s['kind'] for s in sources.values())),'structuralIssues':source_issues,'networkChecked':False},'coverage':coverage,'periods':periods})
def dup_groups(key):
 d=collections.defaultdict(list)
 for q in flat:d[key(q)].append(q['id'])
 return [x for x in d.values() if len(x)>1]
near=[]
for x,y in itertools.combinations(flat,2):
 if True:
  nx,ny=norm(x['question']),norm(y['question']);score=difflib.SequenceMatcher(None,nx,ny).ratio()
  if score>=0.84:near.append({'ids':[x['id'],y['id']],'ratio':round(score,3),'questions':[x['question'],y['question']]})
near.sort(key=lambda x:-x['ratio'])
longest=[];strongest=[];absolute=[]
for q in flat:
 correct=next(o for o in q['options'] if o['id']==q['answer']);lengths=[len(o['text']) for o in q['options']]
 if len(correct['text'])==max(lengths):longest.append(q['id'])
 if len(correct['text'])>max(len(o['text']) for o in q['options'] if o['id']!=q['answer']):strongest.append(q['id'])
 if all(re.search(r'\b(chỉ|mọi|hoàn toàn|luôn|không cần|không có|không bao giờ|toàn bộ)\b',o['text'],re.I) for o in q['options'] if o['id']!=q['answer']):absolute.append(q['id'])
refs=[q for q in flat if re.search(r'(?:[Cc]họn\s*|[Đđ]áp\s*án\s*)([ABCD])\b',q['explanation'])]
result={'audit':'U64 independent read-only review bank audit','createdAtUTC':datetime.datetime.now(datetime.timezone.utc).isoformat(),'root':str(root),'scope':{'parsedMCQIds':[q['id'] for q in flat],'parsedCaseIds':[q['id'] for q in cases],'reviewMeaning':'Programmatic parsing of every question, option, key, explanation, case table and statement. Parsed ID lists do not certify semantic review, factual correctness or teacher acceptance.','sourceValidation':'Referential/metadata/URL-syntax checks only; network and page-level evidentiary validation not performed by this script.','nearDuplicateMethod':'NFC casefold, punctuation removed; SequenceMatcher >=0.84 is candidate screening only, not duplicate finding.','defaultPaperCountMeaning':'C(M,min(10,M))*C(C,min(2,C)), unordered question ID sets only; not count of actual seeded papers, orders or option permutations. Actual observed distinct sets in seeds0..255 also provided.'},'snapshotSHA256':start_hashes,'totals':{'lessons':sum(len(b['lessons']) for b in banks.values()),'mcq':len(flat),'cases':len(cases),'statements':sum(len(c['statements']) for c in cases),'answerKeys':dict(collections.Counter(q['answer'] for q in flat)),'trueFalseKeys':dict(collections.Counter(str(s['answer']) for c in cases for s in c['statements'])),'MCQPerLessonHistogram':dict(collections.Counter(row['mcq'] for g in grade_rows for row in g['coverage'])),'gapTo5MCQ':sum(g['gapTo5MCQ'] for g in grade_rows),'lessonsWithCaseLink':sum(g['lessonsWithCaseLink'] for g in grade_rows)},'structuralErrors':errors,'contentIndexDifferences':index_diff,'grades':grade_rows,'duplicates':{'exactQuestion':dup_groups(lambda q:q['question']),'normalizedQuestion':dup_groups(lambda q:norm(q['question'])),'normalizedStemAndSortedOptions':dup_groups(lambda q:tuple([norm(q['question']),*sorted(optionnorm(o['text']) for o in q['options'])])),'nearCandidates':near},'authoredExplanationLabels':{'count':len(refs),'ids':[q['id'] for q in refs],'runtimeMismatchesSeeds0to63':runtime['labels']},'papersObservedSeeds0to255':runtime['papers'],'qualityScreening':{'correctIsLongestIncludingTies':len(longest),'correctUniqueLongest':len(strongest),'correctUniqueLongestIds':strongest,'all3DistractorsContainAbsoluteOrOnlyPhrase':len(absolute),'all3DistractorsContainAbsoluteOrOnlyPhraseIds':absolute,'interpretation':'Text-length and cue words are descriptive; they do not prove an incorrect key or difficulty without learner data.'}}
result['filesChangedDuringAudit']=[name for name,value in hashfiles().items() if start_hashes[name]!=value]
a.output.parent.mkdir(parents=True,exist_ok=True);a.output.write_text(json.dumps(result,ensure_ascii=False,indent=2)+'\n');print(json.dumps({'output':str(a.output),'totals':result['totals'],'structuralErrors':len(errors),'indexDifferences':index_diff,'nearCandidates':len(near),'labelRuntimeMismatches':len(runtime['labels']),'filesChangedDuringAudit':result['filesChangedDuringAudit']},ensure_ascii=False))
