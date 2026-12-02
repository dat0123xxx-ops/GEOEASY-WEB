import {createHash} from 'node:crypto';
import {readFile, writeFile, readdir} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const hash = bytes => createHash('sha256').update(bytes).digest('hex');
const safePath = name => typeof name === 'string' && name.length > 0 && !name.startsWith('/') && !name.includes('\\') && !name.split('/').some(part => !part || part === '..' || part.startsWith('.'));
async function filesAt(directory, prefix = '') {
  const files = [];
  for (const entry of await readdir(directory, {withFileTypes: true})) {
    if (entry.isSymbolicLink()) throw Error('Release cannot include symbolic links');
    const name = prefix + entry.name;
    if (entry.isDirectory()) files.push(...await filesAt(path.join(directory, entry.name), name + '/'));
    else if (name !== 'release.json') files.push(name);
  }
  return files.sort();
}

export async function createRelease(root, {commit, dirty}) {
  if (!/^[a-f0-9]{40}$/.test(commit)) throw Error('Invalid release commit');
  const hosting = JSON.parse(await readFile(path.join(root, '.openai/hosting.json'), 'utf8'));
  const directory = path.join(root, 'dist');
  const files = [];
  for (const name of await filesAt(directory)) {
    if (!safePath(name)) throw Error('Unsafe release asset path');
    const bytes = await readFile(path.join(directory, name));
    files.push({path: name, bytes: bytes.length, sha256: hash(bytes)});
  }
  const release = {schema: 1, application: 'GEOEASY', phase: 'A', projectId: hosting.project_id, commit, dirty, builtAt: new Date().toISOString(), files};
  await writeFile(path.join(directory, 'release.json'), JSON.stringify(release, null, 2) + '\n');
  return release;
}

/** @param {any} release @param {{expectedCommit?: string, allowDirty?: boolean}} options */
export function validateRelease(release, {expectedCommit, allowDirty = false} = {}) {
  if (release.schema !== 1 || release.application !== 'GEOEASY' || !/^[a-f0-9]{40}$/.test(release.commit) || !release.projectId) throw Error('Invalid GEOEASY release manifest');
  if (!allowDirty && release.dirty !== false) throw Error('Release was built from uncommitted changes');
  if (expectedCommit && release.commit !== expectedCommit) throw Error('Deployed commit does not match expected commit');
  if (!Array.isArray(release.files) || !release.files.some(file => file.path === 'index.html')) throw Error('Missing release index');
  const unique = new Set();
  for (const file of release.files) {
    if (!safePath(file.path) || unique.has(file.path) || !Number.isSafeInteger(file.bytes) || file.bytes < 0 || !/^[a-f0-9]{64}$/.test(file.sha256)) throw Error('Invalid or duplicate release asset');
    unique.add(file.path);
  }
  return release;
}

/** @param {string} root @param {{expectedCommit?: string, allowDirty?: boolean}} options */
export async function checkRelease(root, options = {}) {
  const directory = path.join(root, 'dist');
  const release = validateRelease(JSON.parse(await readFile(path.join(directory, 'release.json'), 'utf8')), options);
  if (JSON.stringify(await filesAt(directory)) !== JSON.stringify(release.files.map(file => file.path).sort())) throw Error('Release file set changed after build');
  for (const file of release.files) {
    const bytes = await readFile(path.join(directory, file.path));
    if (bytes.length !== file.bytes || hash(bytes) !== file.sha256) throw Error(`Release asset changed: ${file.path}`);
  }
  const html = await readFile(path.join(directory, 'index.html'), 'utf8');
  for (const [, name] of html.matchAll(/(?:src|href)="\/([^"?#]+)(?:[?#][^"]*)?"/g)) {
    if (!release.files.some(file => file.path === name)) throw Error(`Missing entry asset: ${name}`);
  }
  return {commit: release.commit, files: release.files.length, dirty: release.dirty};
}

/** @param {string} base @param {{expectedCommit?: string, fetcher?: (url: URL, options?: RequestInit) => Promise<Response>}} options */
export async function checkDeployment(base, {expectedCommit, fetcher = fetch} = {}) {
  const origin = new URL(base);
  if (!['http:', 'https:'].includes(origin.protocol) || origin.username || origin.password || origin.pathname !== '/') throw Error('Use the website origin, without a lesson path or credentials');
  const get = async (route, method = 'GET') => {
    const response = await fetcher(new URL(route, origin), {method, cache: 'no-store', signal: AbortSignal.timeout(20_000)});
    if (!response.ok) throw Error(`Deployment check failed: ${route} (${response.status})`);
    return response;
  };
  const response = await get('/release.json');
  if (!response.headers.get('content-type')?.includes('json')) throw Error('release.json is being replaced by the SPA page');
  const release = validateRelease(await response.json(), {expectedCommit});
  const index = release.files.find(file => file.path === 'index.html');
  const routes = ['/', '/lop/6', '/lop/6/geo6-b02', '/atlat', '/trai-dat-3d'];
  let entryHtml = '';
  for (const route of routes) {
    const page = await get(route);
    const bytes = new Uint8Array(await page.arrayBuffer());
    if (!page.headers.get('content-type')?.includes('text/html') || hash(bytes) !== index.sha256) throw Error(`Wrong SPA build at ${route}`);
    if (route === '/') entryHtml = new TextDecoder().decode(bytes);
  }
  for (const [, name] of entryHtml.matchAll(/(?:src|href)="\/([^"?#]+)(?:[?#][^"]*)?"/g)) {
    const expected = release.files.find(file => file.path === name);
    if (!expected) throw Error(`Entry references an unknown asset: ${name}`);
    const asset = await get('/' + name);
    const type = asset.headers.get('content-type') ?? '';
    if (type.includes('text/html') || hash(new Uint8Array(await asset.arrayBuffer())) !== expected.sha256) throw Error(`Wrong entry asset: ${name}`);
  }
  const voice = '/assets/geoeasy/voice/vi-v1/';
  for (const name of ['snt_voice.wasm', 'snt_g2p.wasm', 'snt_g2p.data', 'front_f32.bin', 'dec_f32.bin', 'reader-worker.js']) {
    const asset = await get(voice + name, 'HEAD');
    const type = asset.headers.get('content-type') ?? '';
    if (type.includes('text/html') || (name.endsWith('.wasm') && !type.includes('application/wasm')) || (name.endsWith('.js') && !/(?:javascript|ecmascript)/.test(type))) throw Error(`Wrong voice asset MIME: ${name}`);
    const expected = release.files.find(file => file.path === (voice + name).slice(1));
    const length = asset.headers.get('content-length');
    if (!expected || (length && !asset.headers.get('content-encoding') && Number(length) !== expected.bytes)) throw Error(`Wrong voice asset size: ${name}`);
  }
  return {commit: release.commit, routes, voiceAssets: 6};
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [mode, value] = process.argv.slice(2);
  try {
    const result = mode === 'live'
      ? await checkDeployment(value, {expectedCommit: process.env.GEOEASY_EXPECT_COMMIT})
      : await checkRelease(fileURLToPath(new URL('../', import.meta.url)), {expectedCommit: process.env.GEOEASY_EXPECT_COMMIT, allowDirty: process.argv.includes('--allow-dirty')});
    console.log(JSON.stringify(result, null, 2));
  } catch (error) { console.error(error.message); process.exitCode = 1; }
}
