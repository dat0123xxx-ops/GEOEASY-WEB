import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import review from './lessonProseReview20261209.json';
import type {GradeLearningContent} from '../../types/learning';

/** Replay only the reviewed prose delta so earlier academic guards keep their exact baselines. */
export function beforeProseReview(bank:GradeLearningContent):GradeLearningContent {
  const record=review.banks[String(bank.grade) as keyof typeof review.banks];
  const hash=(value:unknown)=>createHash('sha256').update(JSON.stringify(value)).digest('hex');
  assert.equal(hash(bank),record.currentCanonicalSha256,record.file+': unreviewed bank change');
  const restored=structuredClone(bank);
  for(const change of record.changes){
    let node:any=restored;
    for(const key of change.path.slice(0,-1))node=node[key];
    const key=change.path.at(-1)!;
    assert.deepEqual(node[key],change.after,record.file+':'+change.path.join('.'));
    node[key]=change.before;
  }
  assert.equal(hash(restored),record.baseCanonicalSha256,record.file+': original v98 bank');
  return restored;
}
