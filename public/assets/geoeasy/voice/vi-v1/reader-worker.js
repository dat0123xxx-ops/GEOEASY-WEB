/* GEOEASY Vietnamese speech worker, GPL-3.0-or-later. See NOTICE.txt.
 * Separate, same-origin worker; lesson text never goes to a speech service.
 */
let runtime;

async function loadRuntime() {
  importScripts('./snt_g2p.js', './snt_voice.js');
  const locateFile = name => new URL(name, self.location.href).href;
  let cache;
  try { cache = await self.caches?.open('geoeasy-voice-vi-v1'); } catch { /* Private mode or full storage: use the network. */ }
  const sizes = {'front_f32.bin': 3339620, 'dec_f32.bin': 2923300, 'snt_g2p.data': 3266545};
  const binary = async name => {
    const url = locateFile(name);
    try {
      const stored = await cache?.match(url);
      if (stored) {
        const bytes = new Uint8Array(await stored.arrayBuffer());
        if (bytes.length === sizes[name]) return bytes;
        await cache.delete(url);
      }
    } catch { /* A cache failure must not prevent listening. */ }
    const response = await fetch(locateFile(name));
    if (!response.ok) throw Error('Voice asset unavailable');
    const copy = response.clone();
    const bytes = new Uint8Array(await response.arrayBuffer());
    if (bytes.length !== sizes[name]) throw Error('Incomplete voice asset');
    try { await cache?.put(url, copy); } catch { /* Listening works without persistent cache. */ }
    return bytes;
  };
  const [g2p, voice, front, decoder, meta] = await Promise.all([
    binary('snt_g2p.data').then(bytes => SaanoG2P({locateFile, getPreloadedPackage: () => bytes.buffer})), SaanoVoice({locateFile}),
    binary('front_f32.bin'), binary('dec_f32.bin'),
    fetch(locateFile('meta.json')).then(response => {
      if (!response.ok) throw Error('Voice metadata unavailable');
      return response.json();
    }),
  ]);
  // Fixed Vietnamese model AND Vietnamese phonemizer: never use OS defaults.
  if (meta.key !== 'vietnamese' || meta.espeak_voice !== 'vi' || meta.g2p_voice_slot !== 3) throw Error('Not a Vietnamese voice');
  if (g2p._snt_g2p_init() !== 0 || g2p.cwrap('snt_g2p_set_voice', 'number', ['string', 'number'])('vi', 3) !== 0) throw Error('Vietnamese phonemizer unavailable');
  const toHeap = (module, bytes) => {
    const pointer = module._malloc(bytes.byteLength);
    if (!pointer) throw Error('Voice memory unavailable');
    module.HEAPU8.set(bytes, pointer);
    return pointer;
  };
  const frontPointer = toHeap(voice, front), decoderPointer = toHeap(voice, decoder);
  return {g2p, voice, meta, toHeap, frontPointer, decoderPointer};
}

function synthesize(engine, text, rate) {
  const {g2p, voice, meta, toHeap, frontPointer, decoderPointer} = engine;
  const textBytes = g2p.lengthBytesUTF8(text) + 1;
  const textPointer = g2p._malloc(textBytes), idsPointer = g2p._malloc(1024 * 4);
  let ids;
  try {
    g2p.stringToUTF8(text, textPointer, textBytes);
    const count = g2p._snt_g2p_text_to_ids(textPointer, idsPointer, 1024);
    if (count <= 0 || count > 1024) throw Error('Invalid Vietnamese phonemes');
    ids = g2p.HEAP32.slice(idsPointer >> 2, (idsPointer >> 2) + count);
  } finally { g2p._free(textPointer); g2p._free(idsPointer); }

  // Vietnamese tone marks add tokens. Split again before exceeding the model's
  // fixed token capacity, at word boundaries, without discarding any words.
  if (ids.length > meta.front_dims.d_max_tokens) {
    const space = text.lastIndexOf(' ', Math.floor(text.length / 2));
    if (space < 1) throw Error('Vietnamese word exceeds voice capacity');
    return [...synthesize(engine, text.slice(0, space), rate), ...synthesize(engine, text.slice(space + 1), rate)];
  }
  const input = toHeap(voice, new Uint8Array(ids.buffer));
  const capacity = meta.sample_rate * 40;
  const output = voice._malloc(capacity * 4);
  if (!output) { voice._free(input); throw Error('Voice memory unavailable'); }
  try {
    const length = voice._snt_voice_synthesize(frontPointer, decoderPointer, input, ids.length, meta.length_scale / rate, output, capacity);
    if (length <= 0 || length > capacity) throw Error('Vietnamese synthesis failed: ' + length);
    const pcm = voice.HEAPF32.slice(output >> 2, (output >> 2) + length);
    if (!pcm.every(Number.isFinite)) throw Error('Invalid Vietnamese audio');
    return [pcm];
  } finally { voice._free(input); voice._free(output); }
}

self.onmessage = async event => {
  const {id, text, rate} = event.data ?? {};
  if (!Number.isInteger(id) || typeof text !== 'string' || !text.trim() || text.length > 500 || ![0.8, 1, 1.2].includes(rate)) {
    self.postMessage({id, error: 'Invalid voice request'});
    return;
  }
  try {
    runtime ??= loadRuntime();
    const engine = await runtime;
    const parts = synthesize(engine, text.normalize('NFC'), rate);
    const pcm = new Float32Array(parts.reduce((sum, part) => sum + part.length, 0));
    let offset = 0;
    for (const part of parts) { pcm.set(part, offset); offset += part.length; }
    self.postMessage({id, pcm, sampleRate: engine.meta.sample_rate, language: 'vi-VN'}, [pcm.buffer]);
  } catch (error) {
    self.postMessage({id, error: error instanceof Error ? error.message : 'Vietnamese voice unavailable'});
  }
};
