import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp, mkdir, writeFile, readFile, rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import path from 'node:path';
import {createRelease, validateRelease, checkRelease, checkDeployment} from '../../scripts/release.mjs';

const commit = 'a'.repeat(40);
async function fixture() {
  const root = await mkdtemp(path.join(tmpdir(), 'geoeasy-release-'));
  await mkdir(path.join(root, 'dist/assets/geoeasy/voice/vi-v1'), {recursive: true});
  await mkdir(path.join(root, '.openai'));
  await writeFile(path.join(root, '.openai/hosting.json'), JSON.stringify({project_id: 'fixture'}));
  await writeFile(path.join(root, 'dist/index.html'), '<html lang="vi"><script src="/assets/main.js"></script></html>');
  await writeFile(path.join(root, 'dist/assets/main.js'), 'console.log("GEOEASY");');
  for (const name of ['snt_voice.wasm', 'snt_g2p.wasm', 'snt_g2p.data', 'front_f32.bin', 'dec_f32.bin', 'reader-worker.js']) await writeFile(path.join(root, 'dist/assets/geoeasy/voice/vi-v1', name), 'voice');
  const release = await createRelease(root, {commit, dirty: false});
  const fetcher = async (url: URL, options: any = {}) => {
    const name = url.pathname.startsWith('/assets/') || url.pathname === '/release.json' ? url.pathname.slice(1) : 'index.html';
    const type = name.endsWith('.json') ? 'application/json' : name.endsWith('.html') ? 'text/html' : name.endsWith('.wasm') ? 'application/wasm' : name.endsWith('.js') ? 'text/javascript' : 'application/octet-stream';
    const bytes = await readFile(path.join(root, 'dist', name));
    return new Response(options.method === 'HEAD' ? null : bytes, {headers: {'content-type': type, 'content-length': String(bytes.length)}});
  };
  return {root, release, fetcher, close: () => rm(root, {recursive: true, force: true})};
}

test('release hashes identify the exact source and reject changed, missing, dirty, duplicate or unsafe artifacts', async () => {
  const f = await fixture();
  try {
    assert.equal((await checkRelease(f.root, {expectedCommit: commit})).files, 8);
    assert.throws(() => validateRelease({...f.release, dirty: true}), /uncommitted/);
    assert.throws(() => validateRelease(f.release, {expectedCommit: 'b'.repeat(40)}), /commit/);
    assert.throws(() => validateRelease({...f.release, files: [...f.release.files, f.release.files[0]]}), /duplicate/);
    assert.throws(() => validateRelease({...f.release, files: [...f.release.files, {...f.release.files[0], path: '../private'}]}), /Invalid/);
    await writeFile(path.join(f.root, 'dist/assets/main.js'), 'tampered');
    await assert.rejects(checkRelease(f.root), /changed/);
  } finally { await f.close(); }
});

test('deployment checks prove SPA paths and voice MIME sizes, rejecting stale commits and HTML asset fallbacks', async () => {
  const f = await fixture();
  try {
    const result = await checkDeployment('https://fixture.test/', {expectedCommit: commit, fetcher: f.fetcher});
    assert.equal(result.routes.length, 5); assert.equal(result.voiceAssets, 6);
    await assert.rejects(checkDeployment('https://fixture.test/', {expectedCommit: 'b'.repeat(40), fetcher: f.fetcher}), /commit/);
    const wrongAsset = async (url: URL, options: any) => url.pathname.endsWith('snt_voice.wasm') ? new Response(null, {headers: {'content-type': 'text/html'}}) : f.fetcher(url, options);
    await assert.rejects(checkDeployment('https://fixture.test/', {fetcher: wrongAsset}), /MIME/);
    const noManifest = async () => new Response('<html>SPA fallback</html>', {headers: {'content-type': 'text/html'}});
    await assert.rejects(checkDeployment('https://fixture.test/', {fetcher: noManifest}), /release.json/);
    await assert.rejects(checkDeployment('https://fixture.test/lop/6', {fetcher: f.fetcher}), /origin/);
  } finally { await f.close(); }
});
