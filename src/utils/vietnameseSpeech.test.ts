import test from 'node:test';
import assert from 'node:assert/strict';
import {createVietnameseSpeech, supportsVietnameseSpeech} from './vietnameseSpeech';
import {makeVietnameseSpeechFixture} from './fixtures/vietnameseSpeechFixture';

const utterance = (text = 'Chúng ta học Địa lí Việt Nam.') => ({text, rate: 1}) as SpeechSynthesisUtterance;
const flush = async () => { await Promise.resolve(); await Promise.resolve(); };

test('the bundled Vietnamese engine loads only on click and unlocks audio before worker loading, without native English speech', async () => {
  const f = makeVietnameseSpeechFixture(), port = createVietnameseSpeech(f.host);
  const u = utterance(); let starts = 0, ends = 0;
  u.onstart = () => { starts++; }; u.onend = () => { ends++; };
  try {
    assert(supportsVietnameseSpeech(f.host)); assert.equal(f.workers.length, 0); assert.equal(f.contexts.length, 0);
    assert.equal(port.getVoices()[0].lang, 'vi-VN');
    port.speak(u); assert.deepEqual(f.events, ['context', 'resume', 'worker', 'request']);
    assert.match(f.workers[0].url, /\/vi-v1\/reader-worker.js\?a=1$/); assert.equal(starts, 0);
    f.workers[0].reply(); await flush(); assert.equal(starts, 1); assert.equal(f.sources.length, 1);
    f.sources[0].onended(); assert.equal(ends, 1);
  } finally { port.dispose(); }
  assert(f.workers.every(w => w.terminated)); assert(f.contexts.every(c => c.closed));
});

test('one prepared next idea is reused without another synthesis request and is discarded on stop or speed changes', async () => {
  const f = makeVietnameseSpeechFixture(), port = createVietnameseSpeech(f.host);
  try {
    port.speak(utterance('Ý đầu tiên.')); f.workers[0].reply(); await flush();
    port.prefetch('Ý tiếp theo.', 1); port.prefetch('Không được xếp thêm.', 1);
    assert.equal(f.requests.length, 2);
    f.workers[0].reply(); await flush(); f.sources[0].onended();
    port.speak(utterance('Ý tiếp theo.')); await flush(); assert.equal(f.requests.length, 2); assert.equal(f.sources.length, 2);
    port.cancel(); port.speak({...utterance('Ý tiếp theo.'), rate: 0.8});
    assert.equal(f.requests.length, 3); assert.equal(f.requests.at(-1).rate, 0.8);
  } finally { port.dispose(); }
});

test('a failed prepared idea is retried on demand; non-finite PCM is never played', async () => {
  const f = makeVietnameseSpeechFixture(), port = createVietnameseSpeech(f.host);
  try {
    port.speak(utterance('Đoạn một.')); f.workers[0].reply(); await flush();
    port.prefetch('Đoạn hai.', 1); f.workers[0].reply({error: 'temporary failure'}); await flush();
    f.sources[0].onended();
    const u = utterance('Đoạn hai.'); let error = '';
    u.onerror = event => { error = event.error; };
    port.speak(u); assert.equal(f.requests.length, 3);
    f.workers[0].reply({pcm: new Float32Array([NaN])}); await flush();
    assert.equal(error, 'language-unavailable'); assert.equal(f.sources.length, 1);
  } finally { port.dispose(); }
});

test('cancelling during download, playback or disposal blocks late PCM and releases workers, sources and audio contexts', async () => {
  const f = makeVietnameseSpeechFixture(), port = createVietnameseSpeech(f.host); let starts = 0;
  const u = utterance(); u.onstart = () => { starts++; };
  port.speak(u); const old = f.workers[0]; port.cancel(); old.reply(); await flush(); assert.equal(starts, 0);
  port.speak(u); f.workers[1].reply(); await flush(); assert.equal(starts, 1);
  port.cancel(); assert(f.sources[0].stopped); assert(f.sources[0].disconnected);
  port.speak(u); const last = f.workers[2]; port.dispose(); last.reply(); await flush(); port.speak(u);
  assert.equal(starts, 1); assert.equal(f.workers.length, 3); assert(f.workers.every(w => w.terminated)); assert(f.contexts.every(c => c.closed));
});

test('wrong-language, malformed, stale and failed worker responses cannot produce an English or invalid audio fallback', async () => {
  for (const message of [{language: 'en-US'}, {pcm: new Float64Array([1])}, {error: 'Load failed'}]) {
    const f = makeVietnameseSpeechFixture(), port = createVietnameseSpeech(f.host), u = utterance(); let errors = 0;
    u.onerror = () => { errors++; };
    try {
      port.speak(u); f.workers[0].reply({id: -1}); await flush(); assert.equal(f.sources.length, 0); assert.equal(errors, 0);
      f.workers[0].reply(message); await flush(); assert.equal(f.sources.length, 0); assert.equal(errors, 1); assert(f.workers[0].terminated);
    } finally { port.dispose(); }
  }
  const f = makeVietnameseSpeechFixture(), port = createVietnameseSpeech(f.host), u = utterance(); let error = '';
  u.onerror = event => { error = event.error; };
  try { f.denyAudio(); port.speak(u); await flush(); assert.equal(error, 'not-allowed'); assert(f.workers[0].terminated); }
  finally { port.dispose(); }
});
