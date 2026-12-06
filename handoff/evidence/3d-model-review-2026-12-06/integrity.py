from pathlib import Path
import json,subprocess,hashlib
root=Path('/workspace/sites/geoeasy');out=Path('/workspace/work/3d-review-20261206');base='d74eba5'
tracked=subprocess.check_output(['git','ls-tree','-r','--name-only',base],cwd=root,text=True).splitlines()
prefixes=('public/','src/content/','src/types/','src/styles/','src/features/lessons/','src/features/mascot/','src/features/review/')
exact={'.openai/hosting.json','src/App.tsx','package.json','pnpm-lock.yaml','pnpm-workspace.yaml','src/features/earth3d/earthModelConfig.ts','src/features/earth3d/geoCoordinates.ts','src/features/earth3d/calibrationStorage.ts','src/features/waterLearning/waterModel.ts','src/features/orographicLearning/orographicModel.ts','src/features/terrainLearning/terrainGeometry.ts'}
paths=[p for p in tracked if p.startswith(prefixes) or p in exact or (p.startswith('src/utils/') and not p.endswith('.test.ts'))]
rows=[]
for name in paths:
 before=subprocess.check_output(['git','show',base+':'+name],cwd=root)
 after=(root/name).read_bytes();assert before==after,'Unexpected protected change: '+name
 rows.append({'path':name,'sha256':hashlib.sha256(after).hexdigest(),'bytes':len(after)})
report={'date':'2026-12-06','baseCommit':base,'protectedFiles':len(rows),'allUnchanged':True,'scope':'All existing public assets including GLB/voice/photos/SVG, content and sources, lesson/questions/approval, types/theme/routes, mascot/review, non-test math/storage helpers, original scientific models and dependency/hosting configuration. Runtime scene rendering, controls, callbacks and tests are the authorized changes.','files':rows}
(out/'integrity.json').write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n')
print('Protected source/asset files verified unchanged:',len(rows))
