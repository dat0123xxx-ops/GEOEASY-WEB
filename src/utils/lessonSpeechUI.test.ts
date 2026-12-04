import test, {after} from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import {createRequire, registerHooks} from 'node:module';
import {getLessonDetailContent} from '../content/lessonData';
import {makeVietnameseSpeechFixture} from './fixtures/vietnameseSpeechFixture';
const css = registerHooks({load: (url, context, next) => url.endsWith('.css') ? {format: 'module', source: '', shortCircuit: true} : next(url, context)});
const {LessonAudioReader} = await import('../features/lessons/engine/LessonAudioReader');
after(() => css.deregister());
const {create, act} = createRequire(import.meta.url)('react-test-renderer');
(globalThis as typeof globalThis & {IS_REACT_ACT_ENVIRONMENT: boolean}).IS_REACT_ACT_ENVIRONMENT = true;
const textOf = (node: any): string => typeof node === 'string' ? node : (node.children ?? []).map(textOf).join('');

// React/Worker/Web Audio ports, not actual sound, phone gestures or screenreader QA.
async function fixture(supported = true) {
  const previous = new Map<string, PropertyDescriptor | undefined>();
  const set = (key: string, value: unknown) => { previous.set(key, Object.getOwnPropertyDescriptor(globalThis, key)); Object.defineProperty(globalThis, key, {configurable: true, value}); };
  const voice = makeVietnameseSpeechFixture(), listeners = new Map<string, () => void>();
  const documentMock = {hidden: false, addEventListener: (event: string, callback: () => void) => listeners.set(event, callback), removeEventListener: (event: string) => listeners.delete(event)};
  Object.assign(voice.host, {addEventListener: documentMock.addEventListener, removeEventListener: documentMock.removeEventListener});
  if (!supported) Object.assign(voice.host, {Worker: undefined});
  set('window', voice.host); set('document', documentMock);
  let tree: any, closed = false, lesson = getLessonDetailContent('geo6-b03')!;
  let answers: Record<string, string> = {};
  const element = () => React.createElement(LessonAudioReader, {lesson, answers});
  await act(async () => { tree = create(element()); });
  const button = (name: string) => tree.root.findAllByType('button').find((node: any) => textOf(node) === name);
  return {tree, voice, listeners, documentMock, button,
    async click(name: string) { const node = button(name); assert(node && !node.props.disabled, name); await act(async () => node.props.onClick()); },
    async ready() { await act(async () => voice.workers.at(-1).reply()); },
    async event(name: string) { await act(async () => listeners.get(name)?.()); },
    async change(kind: 'content' | 'unlock' | 'lesson') {
      if (kind === 'content') lesson = {...lesson, subtitle: 'Nội dung bài vừa cập nhật.'};
      if (kind === 'unlock') answers = Object.fromEntries(lesson.sections.flatMap(s => s.entryQuestion ? [[s.entryQuestion.id, s.entryQuestion.answer]] : []));
      if (kind === 'lesson') lesson = getLessonDetailContent('geo7-b01')!;
      await act(async () => tree.update(element()));
    },
    async close() { if (closed) return; closed = true; try { await act(async () => tree.unmount()); assert.equal(listeners.size, 0); } finally { for (const [key, descriptor] of previous) if (descriptor) Object.defineProperty(globalThis, key, descriptor); else Reflect.deleteProperty(globalThis, key); } },
  };
}

test('reader uses integrated Vietnamese without OS voices, shows loading and supports toggle, pause/resume and three speeds', async () => {
  const f = await fixture();
  try {
    assert.equal(f.voice.workers.length, 0); assert.equal(f.button('Nghe bài').props['aria-pressed'], false);
    assert.match(textOf(f.tree.root), /Giọng tiếng Việt tích hợp/);
    await f.click('Nghe bài'); assert.match(textOf(f.tree.root), /Đang chuẩn bị giọng tiếng Việt/); assert.equal(f.voice.sources.length, 0);
    await f.ready(); assert.match(textOf(f.tree.root), /Đang đọc bài bằng tiếng Việt/); assert.equal(f.button('Tắt giọng đọc').props['aria-pressed'], true);
    await f.click('Tạm dừng'); assert.match(textOf(f.tree.root), /Đã tạm dừng/); assert(f.voice.workers[0].terminated);
    await f.click('Tiếp tục đọc'); await f.ready(); assert.equal(f.voice.sources.length, 2);
    await act(async () => f.tree.root.findByType('select').props.onChange({target: {value: '0.8'}})); assert.equal(f.voice.requests.at(-1).rate, 0.8);
    await f.click('Tắt giọng đọc'); assert.equal(f.button('Nghe bài').props['aria-pressed'], false);
  } finally { await f.close(); }
});

test('visibility, content changes, unlocking, navigation, pagehide and unmount stop both preparing and playing Vietnamese audio', async () => {
  const f = await fixture();
  try {
    await f.click('Nghe bài'); f.documentMock.hidden = true; await f.event('visibilitychange'); assert(f.button('Tiếp tục đọc'));
    const count = f.voice.requests.length; f.documentMock.hidden = false; await f.event('visibilitychange'); assert.equal(f.voice.requests.length, count);
    await f.click('Tiếp tục đọc'); await f.ready();
    for (const kind of ['content', 'unlock', 'lesson'] as const) {
      await f.change(kind); assert(f.button('Nghe bài')); await f.click('Nghe bài');
    }
    await f.event('pagehide'); assert(f.button('Nghe bài'));
    await f.click('Nghe bài'); await f.close();
    assert(f.voice.workers.every(w => w.terminated)); assert(f.voice.contexts.every(c => c.closed));
  } finally { await f.close(); }
});

test('unsupported browsers and failed voice downloads show guidance without using a native English voice', async () => {
  const unsupported = await fixture(false);
  try { assert(unsupported.button('Nghe bài').props.disabled); assert.match(textOf(unsupported.tree.root), /chưa hỗ trợ đọc bài/); }
  finally { await unsupported.close(); }
  const f = await fixture();
  try {
    await f.click('Nghe bài'); await act(async () => f.voice.workers.at(-1).reply({error: 'Network failed'}));
    assert.match(textOf(f.tree.root), /Giọng đọc bị gián đoạn/); assert(f.button('Nghe bài'));
    await f.click('Nghe bài'); await f.ready(); assert.match(textOf(f.tree.root), /Đang đọc bài bằng tiếng Việt/);
  } finally { await f.close(); }
});
