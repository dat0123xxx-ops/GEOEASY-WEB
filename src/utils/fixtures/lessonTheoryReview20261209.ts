import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import review from './lessonTheoryReview20261209.json';
import type {GradeLearningContent} from '../../types/learning';

type Path=(string|number)[];
interface BankReview {file:string;baseCanonicalSha256:string;currentCanonicalSha256:string;changes:{path:Path;hasBefore:boolean;hasAfter:boolean;before?:unknown;after?:unknown}[];baseKeyOrders:{path:Path;keys:string[]}[];}
/** Restore precisely the v99 prose and grouping before running historical content guards. */
export function beforeTheoryReview(bank:GradeLearningContent):GradeLearningContent {
  const record=(review.banks as Record<string,BankReview>)[String(bank.grade)];
  const hash=(value:unknown)=>createHash('sha256').update(JSON.stringify(value)).digest('hex');
  assert.equal(hash(bank),record.currentCanonicalSha256,record.file+': unreviewed theory edit');
  const restored=structuredClone(bank);
  for(const change of record.changes){
    let node:any=restored;for(const key of change.path.slice(0,-1))node=node[key];const key=change.path.at(-1)!;
    assert.deepEqual(node[key],change.hasAfter?change.after:undefined,record.file+':'+change.path.join('.'));
    if(change.hasBefore)node[key]=structuredClone(change.before);else delete node[key];
  }
  for(const order of record.baseKeyOrders){
    let parent:any=restored;for(const key of order.path.slice(0,-1))parent=parent[key];const key=order.path.at(-1)!;const node=parent[key];
    assert.deepEqual(Object.keys(node).sort(),[...order.keys].sort());parent[key]=Object.fromEntries(order.keys.map(key=>[key,node[key]]));
  }
  assert.equal(hash(restored),record.baseCanonicalSha256,record.file+': original v99 bank');return restored;
}
