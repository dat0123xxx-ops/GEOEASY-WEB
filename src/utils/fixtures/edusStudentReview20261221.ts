import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import review from './edusStudentReview20261221.json';
import type {GradeLearningContent} from '../../types/learning';
import {beforeQuestionFeedback} from './questionFeedbackRevision20261223';

interface BankRevision {
  file:string;
  baseCanonicalSha256:string;
  currentCanonicalSha256:string;
  changes:{path:(string|number)[];hasBefore:boolean;hasAfter:boolean;before?:unknown;beforeFromCurrentPrefixLength?:number;afterCanonicalSha256:string}[];
  baseKeyOrders:{path:(string|number)[];keys:string[]}[];
}

/** Undo only the exact documented Edus revision before evaluating older content contracts. */
export function beforeEdusStudentReview(bank:GradeLearningContent):GradeLearningContent {
  bank=beforeQuestionFeedback(bank);
  const record=(review.banks as unknown as Record<string,BankRevision>)[String(bank.grade)];
  if(!record)return bank;
  const hash=(value:unknown)=>createHash('sha256').update(JSON.stringify(value)).digest('hex');
  const current=hash(bank);
  if(current===record.baseCanonicalSha256)return bank;
  // Older restored snapshots predate this source appendix and retain their own exact guards.
  if(current!==record.currentCanonicalSha256&&!bank.sources.some(source=>/^g\d+-edus-.+-20261221$/.test(source.id)))return bank;
  assert.equal(current,record.currentCanonicalSha256,record.file+': unreviewed Edus revision');
  const restored=structuredClone(bank);
  for(const change of record.changes){
    let node:any=restored;
    for(const key of change.path.slice(0,-1))node=node[key];
    const key=change.path.at(-1)!;
    assert.equal(Object.hasOwn(node,key),change.hasAfter,change.path.join('.')+': presence');
    assert.equal(hash({present:change.hasAfter,...change.hasAfter?{value:node[key]}:{}}),change.afterCanonicalSha256,change.path.join('.')+': reviewed value');
    if(change.beforeFromCurrentPrefixLength!==undefined){
      // Source appendices preserve the exact old prefix; do not duplicate private reference metadata in fixtures.
      assert.deepEqual(change.path,['sources']);
      assert(Array.isArray(node[key])&&Number.isInteger(change.beforeFromCurrentPrefixLength)&&change.beforeFromCurrentPrefixLength>=0&&change.beforeFromCurrentPrefixLength<=node[key].length);
      node[key]=structuredClone(node[key].slice(0,change.beforeFromCurrentPrefixLength));
    }else if(change.hasBefore)node[key]=structuredClone(change.before);else delete node[key];
  }
  for(const order of [...record.baseKeyOrders].reverse()){
    let parent:any=restored;
    for(const key of order.path.slice(0,-1))parent=parent[key];
    const key=order.path.at(-1)!;
    assert.deepEqual(Object.keys(parent[key]).sort(),[...order.keys].sort(),order.path.join('.'));
    parent[key]=Object.fromEntries(order.keys.map(name=>[name,parent[key][name]]));
  }
  assert.equal(hash(restored),record.baseCanonicalSha256,record.file+': complete pre-Edus bank');
  return restored;
}
