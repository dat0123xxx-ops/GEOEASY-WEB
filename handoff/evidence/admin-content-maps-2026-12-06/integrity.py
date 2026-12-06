import subprocess,json,hashlib
from pathlib import Path
root=Path('/workspace/sites/geoeasy');work=Path('/workspace/work/content-admin-audit-20261206');base='7b332f0'
allowed={f'src/content/grades/grade{g}.json' for g in range(6,13)}|set('''src/content/lessonIllustrations.json
src/content/lessonIllustrations.ts
src/content/lessonInquiryContent.test.ts
src/content/teacherEditorialContent.test.ts
src/content/grade8OpeningReview.test.ts
src/features/lessons/engine/LessonIllustrations.tsx
src/features/lessons/lessonLayout.css
src/types/lessonIllustration.ts
src/utils/lessonIllustrationContent.test.ts
src/utils/lessonIllustrationsUI.test.ts
src/utils/gradeContentLoading.test.ts
src/utils/solarLessonGuide.test.ts
src/utils/terrainLessonGuide.test.ts'''.splitlines())
files=subprocess.check_output(['git','ls-tree','-r','--name-only','-z',base,'--','src','public','pnpm-lock.yaml','package.json','pnpm-workspace.yaml','.openai/hosting.json','wrangler.jsonc'],cwd=root).decode().split('\0');protected={};changed=[]
for file in filter(None,files):
 if file in allowed:continue
 before=subprocess.check_output(['git','show',f'{base}:{file}'],cwd=root);after=(root/file).read_bytes()
 assert before==after,file
 protected[file]=hashlib.sha256(after).hexdigest()
for file in subprocess.check_output(['git','diff','--name-only',base,'--','src','public','package.json','pnpm-lock.yaml','pnpm-workspace.yaml','.openai/hosting.json','wrangler.jsonc'],cwd=root,text=True).splitlines():
 assert file in allowed,file
 changed.append(file)
r={'baseCommit':base,'protectedCount':len(protected),'protectedFileHashes':protected,'authorizedExistingSourceChanges':sorted(changed),'baselineUnchanged':True,'threeDStorageMathAndExistingAssetsUnchanged':True,'historicalFixturesUnchanged':True}
(work/'source-integrity.json').write_text(json.dumps(r,indent=2)+'\n');print(json.dumps({'protectedCount':len(protected),'authorizedChangedFiles':len(changed)}))
