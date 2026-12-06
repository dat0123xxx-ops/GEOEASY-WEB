import test,{after} from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import {registerHooks} from 'node:module';
import {renderToStaticMarkup} from 'react-dom/server';
const css=registerHooks({load:(url,context,next)=>url.endsWith('.css')?{format:'module',shortCircuit:true,source:''}:next(url,context)});
const {ModelPlaybackBar}=await import('../features/modelMotion/ModelPlaybackBar');
after(()=>css.deregister());

test('playback controls identify loading/failed scenes and never announce playback while unavailable',()=>{
 const html=renderToStaticMarkup(React.createElement(ModelPlaybackBar,{playing:true,available:false,running:false,reducedMotion:false,label:'Quan sát mô hình',onToggle(){}}));
 assert.match(html,/<button[^>]*disabled=""/);assert.match(html,/aria-pressed="false"/);
 assert.match(html,/3D chưa sẵn sàng/);assert.doesNotMatch(html,/Đang phát/);
 const twoD=renderToStaticMarkup(React.createElement(ModelPlaybackBar,{playing:true,available:false,unavailableMessage:'Chế độ 2D · Quan sát sơ đồ',reducedMotion:false,label:'Địa hình',onToggle(){}}));
 assert.match(twoD,/Chế độ 2D/);assert.doesNotMatch(twoD,/3D chưa sẵn sàng/);
});

test('playback focus describes the real running state and gives unique status and keyboard-hint references',()=>{
 const html=renderToStaticMarkup(React.createElement(React.Fragment,null,
  React.createElement(ModelPlaybackBar,{playing:true,running:false,reducedMotion:false,label:'Địa cầu',onToggle(){}}),
  React.createElement(ModelPlaybackBar,{playing:false,reducedMotion:true,label:'Địa hình',onToggle(){}}),
  React.createElement(ModelPlaybackBar,{playing:true,running:true,reducedMotion:false,label:'Gió mùa',onToggle(){}}),
 ));
 const ids=[...html.matchAll(/\sid="([^"]+)"/g)].map(match=>match[1]);assert.equal(ids.length,6);assert.equal(new Set(ids).size,6);
 for(const match of html.matchAll(/aria-describedby="([^"]+)"/g))for(const id of match[1].split(' '))assert(ids.includes(id),id);
 assert.match(html,/aria-keyshortcuts="Space"/);assert.match(html,/Mô hình đang ngoài màn hình hoặc tab đang ẩn/);
 assert.match(html,/Quan sát tĩnh bằng các nút điều khiển/);assert.match(html,/Đang phát/);
 assert.doesNotMatch(html,/Dùng từng bước/,'static models do not promise a time-step control they do not have');
});
