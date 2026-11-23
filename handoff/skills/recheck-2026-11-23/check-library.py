from pathlib import Path
import ast,hashlib,json,re,subprocess

r=Path('/workspace/sites/geoeasy');w=Path('/workspace/work/skill-recheck-2026-11-23');reg=json.loads((r/'handoff/skills/REGISTRY_2026-11-18.json').read_text())
roots=[Path('/workspace/work/skill-intake-2026-11-17/extracted'),Path('/workspace/work/ponytail-intake-2026-11-18/extracted')]
sha=lambda p:hashlib.sha256(p.read_bytes()).hexdigest()
sources=[p for root in roots for p in root.rglob('SKILL.md')]
rows=[];allhashes={};syntax=[];jsonchecks=[];referenceChecks=[]
for s in reg['skills']:
    p=r/s['path'];skill=p/'SKILL.md';body=skill.read_text();front=body.split('---',2)[1] if body.startswith('---\n') else ''
    names=re.findall(r'^name:\s*[\"\']?([^\"\'\n]+)',front,re.M)
    fs=sorted(f for f in p.rglob('*') if f.is_file() and '__pycache__' not in f.parts and f.suffix!='.pyc')
    candidates=[q.parent for q in sources if q.parent.name==s['name'] and sha(q)==sha(skill)]
    unmatched=[];matched=0;licenses=[]
    for f in fs:
        rel=f.relative_to(p);digest=sha(f);allhashes[str(f.relative_to(r))]=digest
        baseline=[candidate/rel for candidate in candidates if (candidate/rel).is_file()]
        if 'license' in f.name.lower() or f.name.lower().startswith('notice'):
            licenses.append(str(rel))
            for candidate in candidates:
                for ancestor in [candidate.parent,candidate.parent.parent,candidate.parent.parent.parent]:
                    baseline.extend(q for q in ancestor.glob('LICENSE*') if q.is_file())
        if any(sha(q)==digest for q in baseline):matched+=1
        else:unmatched.append(str(rel))
        if f.suffix=='.py':
            try:ast.parse(f.read_text(encoding='utf-8-sig'),filename=str(f));syntax.append({'path':str(f.relative_to(r)),'kind':'Python AST','passed':True})
            except Exception as ex:syntax.append({'path':str(f.relative_to(r)),'kind':'Python AST','passed':False,'message':str(ex)})
        if f.suffix in ['.js','.mjs','.cjs']:
            result=subprocess.run(['node','--check',str(f)],cwd=r,capture_output=True,text=True)
            syntax.append({'path':str(f.relative_to(r)),'kind':'Node syntax only','passed':result.returncode==0,**({'message':result.stderr[-1200:]} if result.returncode else {})})
        if f.suffix=='.json':
            try:json.loads(f.read_text());jsonchecks.append({'path':str(f.relative_to(r)),'passed':True})
            except Exception as ex:jsonchecks.append({'path':str(f.relative_to(r)),'passed':False,'message':str(ex)})
    bundled=set(re.findall(r'(?<![\w/-])((?:\.\./[a-z0-9-]+/)?(?:references|scripts|data|templates)/[a-zA-Z0-9_./-]+\.(?:md|py|cjs|mjs|js|json|csv|html))',body))
    shared=[];missing=[]
    for target in sorted(bundled):
        found=(p/target).is_file()
        if not found and s.get('package')=='ponytail':
            found=(r/'.agents/skill-packages/ponytail-5.3.3'/target).is_file()
            if found:shared.append(target)
        referenceChecks.append({'skill':s['name'],'target':target,'exists':found})
        if not found:missing.append(target)
    rows.append({'name':s['name'],'mode':s['mode'],'path':s['path'],'frontmatterNameMatches':bool(names and names[0].strip()==s['name']),'descriptionPresent':bool(re.search(r'^description:\s*\S',front,re.M)),'skillHashMatches':sha(skill)==s['skillSha256'],'expectedFiles':s['files'],'actualFiles':len(fs),'sourceFilesMatched':matched,'sourceUnmatched':unmatched,'licenseFiles':licenses,'localScriptCount':sum(f.suffix in ['.py','.js','.cjs','.mjs'] for f in fs),'literalBundledReferencesMissing':missing,'sharedPackageReferencesResolved':shared})
result={'date':'2026-11-23','timezone':'Asia/Bangkok','scope':'16 user-loaded local skills; read-only integrity/static syntax and safe smoke tests, not activation of every workflow','registry':'handoff/skills/REGISTRY_2026-11-18.json','skills':rows,'fullFileSha256':allhashes,'syntaxChecks':syntax,'jsonChecks':jsonchecks,'referenceChecks':referenceChecks,'totals':{'skills':len(rows),'hashesMatched':sum(x['skillHashMatches'] for x in rows),'countsMatched':sum(x['actualFiles']==x['expectedFiles'] for x in rows),'fullFiles':len(allhashes),'fullSourceMatched':sum(x['sourceFilesMatched'] for x in rows),'frontmatterValid':sum(x['frontmatterNameMatches'] and x['descriptionPresent'] for x in rows),'syntaxChecked':len(syntax),'syntaxFailures':sum(not x['passed'] for x in syntax),'jsonChecked':len(jsonchecks),'jsonFailures':sum(not x['passed'] for x in jsonchecks),'literalReferenceMissing':sum(not x['exists'] for x in referenceChecks)}}
(w/'integrity.json').write_text(json.dumps(result,ensure_ascii=False,indent=2)+'\n')
print(json.dumps({'totals':result['totals'],'unmatched':[{'skill':x['name'],'files':x['sourceUnmatched']} for x in rows if x['sourceUnmatched']],'referenceWarnings':[{'skill':x['name'],'paths':x['literalBundledReferencesMissing']} for x in rows if x['literalBundledReferencesMissing']],'syntaxFailures':[x for x in syntax if not x['passed']]},ensure_ascii=False,indent=2))
