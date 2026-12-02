import {spawnSync, execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {createRelease} from './release.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const build = spawnSync(process.execPath, [fileURLToPath(new URL('../node_modules/vite/bin/vite.js', import.meta.url)), 'build'], {cwd: root, stdio: 'inherit'});
if (build.status !== 0) process.exit(build.status ?? 1);
const commit = execFileSync('git', ['rev-parse', 'HEAD'], {cwd: root, encoding: 'utf8'}).trim();
const dirty = !!execFileSync('git', ['status', '--porcelain'], {cwd: root, encoding: 'utf8'}).trim();
const release = await createRelease(root, {commit, dirty});
console.log(`GEOEASY release: ${release.commit.slice(0, 7)} (${dirty ? 'working tree' : 'clean source'}), ${release.files.length} files verified.`);
