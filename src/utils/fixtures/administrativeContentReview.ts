import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import review from './administrativeContentReview.json';
import type {GradeLearningContent} from '../../types/learning';

/** Replay only the explicitly reviewed content delta backwards to retain older scope guards. */
export function beforeAdministrativeReview(bank: GradeLearningContent): GradeLearningContent {
  const record=review.banks[String(bank.grade) as keyof typeof review.banks];
  const restored=structuredClone(bank);
  for(const change of record.changes){
    let node:any=restored;
    for(const key of change.path.slice(0,-1))node=node[key];
    const key=change.path.at(-1)!;
    assert.deepEqual(node[key],change.hasAfter?change.after:undefined,`${record.file}:${change.path.join('.')}: unreviewed change`);
    if(change.hasBefore)node[key]=structuredClone(change.before);
    else delete node[key];
  }
  assert.equal(createHash('sha256').update(JSON.stringify(restored)).digest('hex'),record.baseCanonicalSha256,record.file+': complete original bank');
  return restored;
}
