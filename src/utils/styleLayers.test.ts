import assert from 'node:assert/strict';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { build } from 'vite';

test('production entry registers reset, component and utility CSS layers in the intended order', { timeout: 120000 }, async () => {
  // Build in memory: inspecting an existing dist directory could accept stale CSS.
  const result = await build({
    root: fileURLToPath(new URL('../..', import.meta.url)),
    logLevel: 'silent',
    build: { write: false, watch: null, reportCompressedSize: false },
  });
  const bundles = Array.isArray(result) ? result : [result];
  const output = bundles.flatMap(bundle => 'output' in bundle ? bundle.output : []);
  const assetText = (name: string) => {
    const asset = output.find(item => item.type === 'asset' && item.fileName === name);
    assert.ok(asset && asset.type === 'asset', `Missing production asset: ${name}`);
    return typeof asset.source === 'string' ? asset.source : Buffer.from(asset.source).toString('utf8');
  };
  const html = assetText('index.html');
  const localStylesheets = [...html.matchAll(/<link\b[^>]*>/g)].flatMap(([tag]) => {
    if (!/\brel=["']stylesheet["']/.test(tag)) return [];
    const href = /\bhref=["']([^"']+)["']/.exec(tag)?.[1];
    return href?.startsWith('/') ? [href.slice(1)] : [];
  });
  assert.ok(localStylesheets.length, 'The entry must link its compiled stylesheet');
  const css = localStylesheets.map(assetText).join('\n').replace(/\/\*[\s\S]*?\*\//g, '');
  const layers: string[] = [];
  // The first declaration registers precedence, including statements the minifier may merge.
  for (const match of css.matchAll(/@layer\s+([^;{]+)[;{]/g)) {
    for (const name of match[1].split(',').map(value => value.trim())) {
      if (!layers.includes(name)) layers.push(name);
    }
  }
  const canonical = ['theme', 'base', 'components', 'utilities'];
  assert.deepEqual(layers.filter(name => canonical.includes(name)), canonical,
    `Entry CSS must register base before components so reset rules cannot erase spacing and heading sizes. Actual layers: ${layers.join(' → ')}`);
});
