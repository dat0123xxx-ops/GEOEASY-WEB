import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import React, { useState } from 'react';
import { MemoryRouter, useLocation, useNavigate, type NavigateFunction } from 'react-router-dom';
import { RouteErrorBoundary } from '../components/layout/RouteErrorBoundary';

// A React tree in Node, without a DOM/browser or a Storage fallback masking a remount.
const {act,create}=createRequire(import.meta.url)('react-test-renderer');
(globalThis as typeof globalThis & {IS_REACT_ACT_ENVIRONMENT:boolean}).IS_REACT_ACT_ENVIRONMENT=true;

test('healthy query navigation keeps the mounted page and its memory-only review state',async()=>{
  let mounts=0,navigate!:NavigateFunction,update!:React.Dispatch<React.SetStateAction<string>>;
  function MemoryOnlyReview(){
    navigate=useNavigate();
    const [instance]=useState(()=>++mounts);
    const [history,setHistory]=useState('empty');update=setHistory;
    return React.createElement('output',{'data-instance':instance},history);
  }
  let tree:any;
  try {
    await act(async()=>{tree=create(React.createElement(MemoryRouter,{initialEntries:['/on-tap?lop=6&dot=mid1']},React.createElement(RouteErrorBoundary,null,React.createElement(MemoryOnlyReview))));});
    await act(async()=>{update('attempt-12: history retained when Storage fails');});
    for(const target of ['/on-tap?lop=12&dot=final2','/on-tap?lop=7&dot=mid2#review-history']){
      await act(async()=>{await navigate(target,{replace:true});});
      assert.equal(mounts,1,'Changing a query must not discard the healthy page instance');
      assert.deepEqual(tree.root.findByType('output').children,['attempt-12: history retained when Storage fails']);
    }
  } finally {if(tree)await act(async()=>{tree.unmount();});}
});

test('a failed route recovers on a new query without requiring a keyed page remount',async()=>{
  let navigate!:NavigateFunction;
  function Page(){
    const {search}=useLocation();
    if(search==='?bad')throw new Error('Expected test-only route failure');
    return React.createElement('output',null,'route recovered');
  }
  function Shell(){navigate=useNavigate();return React.createElement(RouteErrorBoundary,null,React.createElement(Page));}
  const previousError=console.error;
  // React logs handled component failures and the renderer deprecation warning.
  console.error=(...args:unknown[])=>{const message=String(args[0]);if(!message.includes('Expected test-only route failure')&&!message.includes('react-test-renderer is deprecated'))previousError(...args);};
  let tree:any;
  try {
    await act(async()=>{tree=create(React.createElement(MemoryRouter,{initialEntries:['/atlat?bad']},React.createElement(Shell)));});
    assert.equal(tree.root.findByProps({role:'alert'}).props['aria-labelledby'],'ge-route-recovery-title');
    await act(async()=>{await navigate('/atlat?preset=asia-physical');});
    assert.deepEqual(tree.root.findByType('output').children,['route recovered']);
    assert.equal(tree.root.findAllByProps({role:'alert'}).length,0);
  } finally {if(tree)await act(async()=>{tree.unmount();});console.error=previousError;}
});
