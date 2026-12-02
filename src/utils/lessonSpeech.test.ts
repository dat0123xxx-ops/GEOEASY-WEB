import test from 'node:test';
import assert from 'node:assert/strict';
import {chooseVietnameseVoice, createLessonSpeechPlayer, type LessonSpeechState} from './lessonSpeech';

const voice = (lang: string, localService = false, isDefault = false) => ({lang, localService, default: isDefault}) as SpeechSynthesisVoice;
function fixture() {
  const utterances: SpeechSynthesisUtterance[] = [], states: LessonSpeechState[] = [];
  let cancellations = 0;
  const synth = {speak: (u: SpeechSynthesisUtterance) => { utterances.push(u); u.onstart?.call(u, {} as SpeechSynthesisEvent); }, cancel: () => { cancellations++; }, getVoices: () => [voice('en-US', true, true), voice('vi-VN', true)]};
  const player = createLessonSpeechPlayer(synth, text => ({text}) as SpeechSynthesisUtterance, state => states.push(state));
  player.setSegments([{label: 'I', text: 'Một'}, {label: 'II', text: 'Hai'}]);
  const current = () => utterances.at(-1)!;
  const end = () => current().onend?.call(current(), {} as SpeechSynthesisEvent);
  return {player, states, synth, utterances, current, end, get cancellations() { return cancellations; }};
}

test('voice choice prefers Vietnamese local speech and never explicitly selects an English fallback', () => {
  const remote = voice('vi-VN'), local = voice('vi_VN', true);
  assert.equal(chooseVietnameseVoice([voice('en-US', true, true), remote, local]), local);
  assert.equal(chooseVietnameseVoice([remote]), remote);
  assert.equal(chooseVietnameseVoice([voice('en-US', true, true)]), undefined);
  assert.equal(chooseVietnameseVoice([]), undefined);
});

test('speech starts only on demand, queues one short utterance at a time and finishes without looping', () => {
  const f = fixture();
  try {
    assert.equal(f.utterances.length, 0);
    f.player.start();
    assert.equal(f.utterances.length, 1);
    assert.equal(f.current().text, 'Một'); assert.equal(f.current().lang, 'vi-VN'); assert.equal(f.current().voice?.lang, 'vi-VN');
    const duplicate = f.current().onend!;
    f.end(); assert.equal(f.utterances.length, 2); assert.equal(f.current().text, 'Hai');
    duplicate.call(f.utterances[0], {} as SpeechSynthesisEvent); assert.equal(f.utterances.length, 2);
    f.end(); assert.equal(f.states.at(-1)?.phase, 'finished'); assert.equal(f.utterances.length, 2);
    f.player.start(); assert.equal(f.current().text, 'Một');
  } finally { f.player.dispose(); }
});

test('pause, resume, speed changes, stop, content replacement and disposal reject late native callbacks', () => {
  const f = fixture();
  try {
    f.player.start(); f.end();
    const late = f.current().onend!;
    f.player.pause(); assert.equal(f.states.at(-1)?.phase, 'paused');
    late.call(f.current(), {} as SpeechSynthesisEvent); assert.equal(f.utterances.length, 2);
    f.player.setRate(0.8); f.player.resume(); assert.equal(f.current().text, 'Hai'); assert.equal(f.current().rate, 0.8);
    f.player.setRate(1.2); assert.equal(f.current().text, 'Hai'); assert.equal(f.current().rate, 1.2);
    const n = f.utterances.length; f.player.setRate(10); assert.equal(f.utterances.length, n);
    const old = f.current().onerror!;
    f.player.stop(); old.call(f.current(), {error: 'interrupted'} as SpeechSynthesisErrorEvent);
    assert.equal(f.states.at(-1)?.phase, 'idle');
    f.player.start(); const previous = f.current().onend!;
    f.player.setSegments([{label: 'Bài mới', text: 'Mới'}]);
    previous.call(f.current(), {} as SpeechSynthesisEvent); assert.equal(f.states.at(-1)?.phase, 'idle');
    f.player.start(); assert.equal(f.current().text, 'Mới');
    const afterDispose = f.current().onend!, changes = f.states.length;
    f.player.dispose(); afterDispose.call(f.current(), {} as SpeechSynthesisEvent);
    f.player.start(); f.player.pause(); f.player.stop(); assert.equal(f.states.length, changes);
    assert.equal(f.cancellations, 5);
  } finally { f.player.dispose(); }
});

test('language, permission, network and thrown engine failures show a recoverable error', () => {
  for (const [error, pattern] of [['language-unavailable', /tiếng Việt/], ['not-allowed', /cho phép/], ['network', /kết nối/]] as const) {
    const f = fixture();
    try { f.player.start(); f.current().onerror!.call(f.current(), {error} as SpeechSynthesisErrorEvent); assert.equal(f.states.at(-1)?.phase, 'error'); assert.match(f.states.at(-1)!.error, pattern); f.player.start(); assert.equal(f.states.at(-1)?.phase, 'playing'); }
    finally { f.player.dispose(); }
  }
  const f = fixture();
  try { f.synth.speak = () => { throw Error('engine unavailable'); }; f.player.start(); assert.equal(f.states.at(-1)?.phase, 'error'); }
  finally { f.player.dispose(); }
});

test('a silent engine times out; start, cancel and disposal clean up pending watchdogs', t => {
  t.mock.timers.enable({apis: ['setTimeout']});
  const f = fixture();
  f.synth.speak = u => { f.utterances.push(u); };
  try {
    f.player.start(); t.mock.timers.tick(10_001); assert.equal(f.states.at(-1)?.phase, 'error');
    f.player.start(); f.current().onstart!.call(f.current(), {} as SpeechSynthesisEvent);
    t.mock.timers.tick(20_000); assert.equal(f.states.at(-1)?.phase, 'playing');
    f.player.pause(); f.player.resume(); f.player.stop();
    t.mock.timers.tick(20_000); assert.equal(f.states.at(-1)?.phase, 'idle');
  } finally { f.player.dispose(); t.mock.timers.reset(); }
});

test('missing or still-loading Vietnamese voices cannot fall back to the English system default', () => {
  for (const voices of [[], [voice('en-US', true, true)]]) {
    const f = fixture();
    try {
      f.synth.getVoices = () => voices;
      f.player.start();
      assert.equal(f.utterances.length, 0);
      assert.equal(f.states.at(-1)?.phase, 'error');
      assert.match(f.states.at(-1)!.error, /tiếng Việt/);
    } finally { f.player.dispose(); }
  }
});

test('failure to prepare the next idea does not interrupt the current narration',()=>{
 const f=fixture();Object.assign(f.synth,{prefetch(){throw Error('unavailable');}});
 try{f.player.start();assert.equal(f.states.at(-1)?.phase,'playing');f.end();assert.equal(f.current().text,'Hai');assert.equal(f.states.at(-1)?.phase,'playing');}
 finally{f.player.dispose();}
});
