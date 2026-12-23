import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import review from './grade6ReferenceReview20261219.json';
import type {GradeLearningContent} from '../../types/learning';
import {beforeEdusStudentReview} from './edusStudentReview20261221';

interface ScopedReview {
  file:string;
  baseCanonicalSha256:string;
  currentCanonicalSha256:string;
  changes:{path:(string|number)[];hasBefore:boolean;hasAfter:boolean;before?:unknown;after?:unknown;beforeFromCurrentPrefixLength?:number;afterCanonicalSha256?:string}[];
  baseKeyOrders:{path:(string|number)[];keys:string[]}[];
}

/** Restore only this documented grade6 revision before checking earlier historical contracts. */
export function beforeGrade6ReferenceReview(bank:GradeLearningContent):GradeLearningContent {
  if(bank.grade!==6)return bank;
  bank=beforeEdusStudentReview(bank);
  const record=review.bank as ScopedReview;
  const hash=(value:unknown)=>createHash('sha256').update(JSON.stringify(value)).digest('hex');
  if(hash(bank)===record.baseCanonicalSha256)return bank;
  assert.equal(hash(bank),record.currentCanonicalSha256,record.file+': unreviewed grade6 edit');
  const restored=structuredClone(bank);
  for(const change of record.changes){
    let node:any=restored;
    for(const key of change.path.slice(0,-1))node=node[key];
    const key=change.path.at(-1)!;
    assert.equal(Object.hasOwn(node,key),change.hasAfter,change.path.join('.')+': presence');
    if(change.beforeFromCurrentPrefixLength!==undefined){
      // Validate both whole-bank hashes and the complete current source array without copying private metadata.
      assert.deepEqual(change.path,['sources']);
      assert.equal(hash(node[key]),change.afterCanonicalSha256,change.path.join('.')+': reviewed value');
      assert(Array.isArray(node[key])&&Number.isInteger(change.beforeFromCurrentPrefixLength)&&change.beforeFromCurrentPrefixLength>=0&&change.beforeFromCurrentPrefixLength<=node[key].length);
      node[key]=structuredClone(node[key].slice(0,change.beforeFromCurrentPrefixLength));
    }else{
      assert.deepEqual(node[key],change.hasAfter?change.after:undefined,change.path.join('.'));
      if(change.hasBefore)node[key]=structuredClone(change.before);else delete node[key];
    }
  }
  for(const order of [...record.baseKeyOrders].reverse()){
    let parent:any=restored;
    for(const key of order.path.slice(0,-1))parent=parent[key];
    const key=order.path.at(-1)!;
    const node=parent[key];
    assert.deepEqual(Object.keys(node).sort(),[...order.keys].sort(),order.path.join('.'));
    parent[key]=Object.fromEntries(order.keys.map(key=>[key,node[key]]));
  }
  assert.equal(hash(restored),record.baseCanonicalSha256,record.file+': complete previous grade6 bank');
  return restored;
}
