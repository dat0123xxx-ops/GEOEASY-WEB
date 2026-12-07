from pathlib import Path
import subprocess,json,hashlib
root=Path('/workspace/sites/geoeasy');work=Path('/workspace/work/lesson-media-20261207');base='b85adcc'
allowed=set('''src/content/lessonBuilder.ts
src/content/lessonIllustrations.json
src/content/lessonIllustrations.ts
src/content/lessonInquiryContent.test.ts
src/features/lessons/engine/LessonSectionView.tsx
src/features/lessons/lessonLayout.css
src/types/lessonEngine.ts
src/utils/lessonNarration.ts
src/utils/gradeContentLoading.test.ts
src/utils/lessonIllustrationContent.test.ts
src/utils/solarLessonGuide.test.ts
src/utils/terrainLessonGuide.test.ts'''.splitlines())
files=subprocess.check_output(['git','ls-tree','-r','--name-only','-z',base,'--','src','public','package.json','pnpm-lock.yaml','.openai/hosting.json','wrangler.jsonc'],cwd=root).decode().split('\0');protected={}
for file in filter(None,files):
 if file in allowed:continue
 data=subprocess.check_output(['git','show',f'{base}:{file}'],cwd=root);assert data==(root/file).read_bytes(),file;protected[file]=hashlib.sha256(data).hexdigest()
changed=subprocess.check_output(['git','diff','--name-only',base,'--','src','public','package.json','pnpm-lock.yaml','.openai/hosting.json','wrangler.jsonc'],cwd=root,text=True).splitlines();assert set(changed)<=allowed,set(changed)-allowed
before=json.loads(subprocess.check_output(['git','show',base+':src/content/lessonIllustrations.json'],cwd=root));after=json.loads((root/'src/content/lessonIllustrations.json').read_text())
assert after['figures'][:len(before['figures'])]==before['figures']
assert after['placements'][:len(before['placements'])]==before['placements']
r={'baseCommit':base,'protectedCount':len(protected),'allProtectedFilesUnchanged':True,'original44FiguresAnd113PlacementsUnchanged':True,'rawBanksAcademicBaselineAndExistingAssetsUnchanged':True,'protectedFileHashes':protected,'authorizedExistingChanges':changed}
(work/'source-integrity.json').write_text(json.dumps(r,indent=2)+'\n');print(json.dumps({k:r[k] for k in ['protectedCount','allProtectedFilesUnchanged','original44FiguresAnd113PlacementsUnchanged']}))
