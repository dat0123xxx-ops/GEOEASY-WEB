import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import review from './contentRefinementV101.json';
import type {GradeLearningContent} from '../../types/learning';
import {beforeGrade6ReferenceReview} from './grade6ReferenceReview20261219';
import {beforeEdusStudentReview} from './edusStudentReview20261221';

type Path=(string|number)[];
interface BankRefinement {
  file:string;
  baseCanonicalSha256:string;
  currentCanonicalSha256:string;
  changes:{path:Path;hasBefore:boolean;hasAfter:boolean;before?:unknown;after?:unknown}[];
  baseKeyOrders:{path:Path;keys:string[]}[];
}

/** Restore the exact v100 bank before applying the historical theory, prose and administrative guards. */
export function beforeContentRefinementV101(bank:GradeLearningContent):GradeLearningContent {
  bank=beforeEdusStudentReview(bank);
  bank=beforeGrade6ReferenceReview(bank);
  const record=(review.banks as Record<string,BankRefinement>)[String(bank.grade)];
  const hash=(value:unknown)=>createHash('sha256').update(JSON.stringify(value)).digest('hex');
  assert.equal(hash(bank),record.currentCanonicalSha256,record.file+': unreviewed content refinement');
  const restored=structuredClone(bank);
  for(const change of record.changes){
    let node:any=restored;
    for(const key of change.path.slice(0,-1))node=node[key];
    const key=change.path.at(-1)!;
    assert.equal(Object.hasOwn(node,key),change.hasAfter,record.file+':'+change.path.join('.')+': key presence');
    assert.deepEqual(node[key],change.hasAfter?change.after:undefined,record.file+':'+change.path.join('.'));
    if(change.hasBefore)node[key]=structuredClone(change.before);else delete node[key];
  }
  for(const order of [...record.baseKeyOrders].reverse()){
    let parent:any=restored;
    for(const key of order.path.slice(0,-1))parent=parent[key];
    const key=order.path.at(-1)!;
    const node=parent[key];
    assert.deepEqual(Object.keys(node).sort(),[...order.keys].sort(),record.file+': restored keys');
    parent[key]=Object.fromEntries(order.keys.map(key=>[key,node[key]]));
  }
  assert.equal(hash(restored),record.baseCanonicalSha256,record.file+': complete original v100 bank');
  return restored;
}
