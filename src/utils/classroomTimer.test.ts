import test from 'node:test';
import assert from 'node:assert/strict';
import {timerMinutes,newClassroomTimer,runClassroomTimer,pauseClassroomTimer,timerRemaining,formatClassroomTime,restoreClassroomTimer} from './classroomTimer';

test('classroom timer accepts only whole durations from5to180 and formats boundary values without negative time',()=>{
  assert.equal(timerMinutes('5'),5);assert.equal(timerMinutes('180'),180);
  for(const value of ['',' ','4','181','5.5','NaN','Infinity','abc'])assert.equal(timerMinutes(value),null,value);
  assert.equal(formatClassroomTime(5*60_000),'00:05:00');assert.equal(formatClassroomTime(180*60_000),'03:00:00');
  assert.equal(formatClassroomTime(1),'00:00:01');assert.equal(formatClassroomTime(-100),'00:00:00');
});

test('absolute deadlines catch up after skipped ticks and pause-resume retains exact remaining milliseconds',()=>{
  const running=runClassroomTimer(newClassroomTimer(5),1000);
  assert.equal(timerRemaining(running,31_000),270_000);
  const paused=pauseClassroomTimer(running,31_123);assert.equal(paused.remainingMs,269_877);assert.equal(paused.phase,'paused');
  assert.equal(timerRemaining(paused,9_000_000),269_877);
  const resumed=runClassroomTimer(paused,9_000_000);assert.equal(resumed.deadline,9_269_877);
  assert.equal(timerRemaining(resumed,9_269_877),0);assert.equal(timerRemaining(resumed,10_000_000),0);
  assert.equal(pauseClassroomTimer(resumed,10_000_000).phase,'finished');
});

test('saved timer recovery preserves active and paused states and safely rejects malformed data',()=>{
  const running=runClassroomTimer(newClassroomTimer(180),10_000);
  const raw=JSON.stringify({version:1,...running});
  assert.equal(timerRemaining(restoreClassroomTimer(raw,70_000),70_000),179*60_000);
  assert.equal(restoreClassroomTimer(raw,20_000_000).phase,'finished');
  const paused=pauseClassroomTimer(running,70_123);
  assert.deepEqual(restoreClassroomTimer(JSON.stringify({version:1,...paused}),20_000_000),paused);
  for(const invalid of ['oops','null','[]',JSON.stringify({version:2,...running}),JSON.stringify({version:1,...running,minutes:181}),JSON.stringify({version:1,...running,deadline:null}),JSON.stringify({version:1,...paused,remainingMs:-1})])assert.deepEqual(restoreClassroomTimer(invalid,0),newClassroomTimer());
});
