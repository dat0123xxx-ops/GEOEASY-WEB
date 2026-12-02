import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {MemoryRouter} from 'react-router-dom';
import {InteractionFeedback,useFeedback} from '../components/ui/InteractionFeedback';
import {Header} from '../components/layout/Header';
import {ThemeProvider} from '../components/layout/ThemeProvider';

test('the real feedback provider defaults to motion with no toggle API; the header retains theme and navigation but offers no motion switch',()=>{
 const descriptors=new Map(['window','document','localStorage'].map(key=>[key,Object.getOwnPropertyDescriptor(globalThis,key)]));
 function Probe(){const context=useFeedback();return React.createElement('output',{'data-reduced':String(context.reducedMotion),'data-fields':Object.keys(context).sort().join(',')});}
 try{
  Object.defineProperty(globalThis,'document',{configurable:true,value:undefined});
  for(const system of [false,true])for(const theme of ['light','dark']){
   const reads:string[]=[];
   Object.defineProperty(globalThis,'window',{configurable:true,value:{matchMedia:()=>({matches:system})}});
   Object.defineProperty(globalThis,'localStorage',{configurable:true,value:{getItem:(key:string)=>{reads.push(key);return key==='geoeasy_theme'?theme:'true';}}});
   const html=renderToStaticMarkup(React.createElement(ThemeProvider,null,React.createElement(InteractionFeedback,null,React.createElement(MemoryRouter,{initialEntries:['/lop/6/geo6-b05']},React.createElement(Header),React.createElement(Probe)))));
   assert.match(html,new RegExp(`data-reduced="${system}"`));assert.match(html,/data-fields="notify,reducedMotion"/);
   assert.doesNotMatch(html,/ge-motion-toggle|Giảm chuyển động|toggleMotion/);
   assert.match(html,/Chuyển sang giao diện/);assert.match(html,/Mở menu điều hướng/);assert.match(html,/href="\/#chon-lop"/);
   assert.deepEqual(reads,['geoeasy_theme']);
  }
 }finally{for(const [key,d]of descriptors)if(d)Object.defineProperty(globalThis,key,d);else Reflect.deleteProperty(globalThis,key);}
});
