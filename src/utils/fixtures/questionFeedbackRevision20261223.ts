import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import revision from './questionFeedbackRevision20261223.json';
import type {GradeLearningContent} from '../../types/learning';

const hash=(value:unknown)=>createHash('sha256').update(JSON.stringify(value)).digest('hex');
/** Reverse the exact seven-lesson question revision; historical source contracts stay strict. */
export function beforeQuestionFeedback(bank:GradeLearningContent):GradeLearningContent{
  const row=(revision.banks as Record<string,{file:string;baseCanonicalSha256:string;currentCanonicalSha256:string;changes:{path:(string|number)[];before:unknown;afterCanonicalSha256:string}[]}>)[String(bank.grade)];
  if(!row)return bank;
  const current=hash(bank);
  if(current===row.baseCanonicalSha256)return bank;
  // Earlier fixtures contain no new feedback or case IDs and have their own exact guards.
  if(!bank.caseStudies.some(q=>q.id.includes('20261223')))return bank;
  assert.equal(current,row.currentCanonicalSha256,row.file+': unreviewed question revision');
  const restored=structuredClone(bank);
  for(const change of row.changes){
    let node:any=restored;for(const key of change.path.slice(0,-1))node=node[key];const key=change.path.at(-1)!;
    assert.equal(hash(node[key]),change.afterCanonicalSha256,change.path.join('.'));
    node[key]=structuredClone(change.before);
  }
  assert.equal(hash(restored),row.baseCanonicalSha256,row.file+': complete v103 question baseline');
  return restored;
}
