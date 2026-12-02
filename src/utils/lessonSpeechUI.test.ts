import test, {after} from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import {createRequire, registerHooks} from 'node:module';
import {getLessonDetailContent} from '../content/lessonData';
const css = registerHooks({load: (url, context, next) => url.endsWith('.css') ? {format: 'module', source: '', shortCircuit: true} : next(url, context)});
const {LessonAudioReader} = await import('../features/lessons/engine/LessonAudioReader');
after(() => css.deregister());
const {create, act} = createRequire(import.meta.url)('react-test-renderer');
(globalThis as typeof globalThis & {IS_REACT_ACT_ENVIRONMENT: boolean}).IS_REACT_ACT_ENVIRONMENT = true;
const textOf = (node: any): string => typeof node === 'string' ? node : (node.children ?? []).map(textOf).join('');

// React and speech-port fixtures only. Real voices, sound and native phone gestures require device QA.
async function fixture(supported = true) {
  const previous = new Map<string, PropertyDescriptor | undefined>();
  const set = (key: string, value: unknown) => { previous.set(key, Object.getOwnPropertyDescriptor(globalThis, key)); Object.defineProperty(globalThis, key, {configurable: true, value}); };
  const voices: SpeechSynthesisVoice[] = [], spoken: SpeechSynthesisUtterance[] = [];
  const listeners = new Map<string, () => void>();
  let cancellations = 0, tree: any;
  const documentMock = {hidden: false, addEventListener: (event: string, callback: () => void) => listeners.set(event, callback), removeEventListener: (event: string) => listeners.delete(event)};
  const synthesis = {getVoices: () => voices, speak: (u: SpeechSynthesisUtterance) => spoken.push(u), cancel: () => { cancellations++; }, addEventListener: documentMock.addEventListener, removeEventListener: documentMock.removeEventListener};
  class Utterance { constructor(public text: string) {} }
  set('window', {speechSynthesis: supported ? synthesis : undefined, SpeechSynthesisUtterance: Utterance, addEventListener: documentMock.addEventListener, removeEventListener: documentMock.removeEventListener});
  set('document', documentMock);
  let lesson = getLessonDetailContent('geo6-b03')!, mode: 'summary' | 'detailed' = 'summary';
  let answers: Record<string, string> = {};
  const element = () => React.createElement(LessonAudioReader, {lesson, mode, answers});
  await act(async () => { tree = create(element()); });
  const button = (name: string) => tree.root.findAllByType('button').find((node: any) => textOf(node) === name);
  return {tree, spoken, voices, listeners, documentMock, button, get cancellations() { return cancellations; },
    async click(name: string) { const node = button(name); assert(node && !node.props.disabled, name); await act(async () => node.props.onClick()); },
    async event(name: string) { await act(async () => listeners.get(name)?.()); },
    async change(kind: 'mode' | 'unlock' | 'lesson') {
      if (kind === 'mode') mode = 'detailed';
      if (kind === 'unlock') answers = Object.fromEntries(lesson.sections.flatMap(s => s.entryQuestion ? [[s.entryQuestion.id, s.entryQuestion.answer]] : []));
      if (kind === 'lesson') lesson = getLessonDetailContent('geo7-b01')!;
      await act(async () => tree.update(element()));
    },
    async close() { try { await act(async () => tree.unmount()); assert.equal(listeners.size, 0); } finally { for (const [key, descriptor] of previous) if (descriptor) Object.defineProperty(globalThis, key, descriptor); else Reflect.deleteProperty(globalThis, key); } },
  };
}

test('reader exposes a labelled speaker toggle, pause/resume and speed; voice discovery does not autoplay', async () => {
  const f = await fixture();
  try {
    assert.equal(f.spoken.length, 0); assert.equal(f.button('Nghe bài').props['aria-pressed'], false);
    f.voices.push({lang: 'vi-VN', localService: true} as SpeechSynthesisVoice); await f.event('voiceschanged'); assert.equal(f.spoken.length, 0);
    await f.click('Nghe bài'); assert.equal(f.spoken.length, 1); assert.equal(f.button('Tắt giọng đọc').props['aria-pressed'], true);
    await f.click('Tạm dừng'); assert.match(textOf(f.tree.root), /Đã tạm dừng/);
    await f.click('Tiếp tục đọc'); assert.equal(f.spoken.length, 2);
    await act(async () => f.tree.root.findByType('select').props.onChange({target: {value: '0.8'}})); assert.equal(f.spoken.at(-1)?.rate, 0.8);
    await f.click('Tắt giọng đọc'); assert.equal(f.button('Nghe bài').props['aria-pressed'], false);
  } finally { await f.close(); }
});

test('hiding the page pauses without automatic resume; mode, unlocking, navigation and pagehide stop old content', async () => {
  const f = await fixture();
  try {
    await f.click('Nghe bài'); f.documentMock.hidden = true; await f.event('visibilitychange'); assert(f.button('Tiếp tục đọc'));
    const count = f.spoken.length; f.documentMock.hidden = false; await f.event('visibilitychange'); assert.equal(f.spoken.length, count);
    await f.click('Tiếp tục đọc');
    for (const kind of ['mode', 'unlock', 'lesson'] as const) {
      await f.change(kind); assert(f.button('Nghe bài')); await f.click('Nghe bài');
    }
    await f.event('pagehide'); assert(f.button('Nghe bài'));
    await f.click('Nghe bài'); const before = f.cancellations;
    await f.close(); assert(f.cancellations > before);
  } catch (error) { await f.close(); throw error; }
});

test('unsupported speech and missing Vietnamese voices have readable guidance without breaking lessons', async () => {
  const unsupported = await fixture(false);
  try { assert(unsupported.button('Nghe bài').props.disabled); assert.match(textOf(unsupported.tree.root), /chưa hỗ trợ đọc bài/); }
  finally { await unsupported.close(); }
  const f = await fixture();
  try {
    f.voices.push({lang: 'en-US'} as SpeechSynthesisVoice); await f.event('voiceschanged'); assert.match(textOf(f.tree.root), /Chưa tìm thấy giọng tiếng Việt/);
    await f.click('Nghe bài'); assert.equal(f.spoken.at(-1)?.lang, 'vi-VN'); assert.equal(f.spoken.at(-1)?.voice, undefined);
  } finally { await f.close(); }
});
