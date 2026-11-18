// Read-only source audit. Writes only regression-* files beside this runner.
// Run: node /workspace/work/u69/regression-run-audit.mjs
import { build } from '/workspace/sites/geoeasy/node_modules/esbuild/lib/main.js';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { spawnSync } from 'node:child_process';
const here=dirname(fileURLToPath(import.meta.url));
await build({entryPoints:[join(here,'regression-audit.tsx')],outfile:join(here,'regression-audit.bundle.mjs'),bundle:true,platform:'node',format:'esm',target:'node24',loader:{'.css':'empty'},nodePaths:['/workspace/sites/geoeasy/node_modules'],jsx:'automatic',banner:{js:"import { createRequire as U67U68CreateRequire } from 'node:module'; const require=U67U68CreateRequire('/workspace/sites/geoeasy/package.json');"},plugins:[{name:'regression-leaflet-SSR-only-stub',setup(api){api.onResolve({filter:/^leaflet$/},()=>({path:'leaflet',namespace:'u66-leaflet'}));api.onLoad({filter:/.*/,namespace:'u66-leaflet'},()=>({contents:'export default {};'}));}}],logLevel:'error'});
const child=spawnSync(process.execPath,[join(here,'regression-audit.bundle.mjs')],{stdio:'inherit',cwd:'/workspace/sites/geoeasy'});
process.exitCode=child.status??1;
