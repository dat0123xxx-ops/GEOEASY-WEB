import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {MascotArtwork,CatPrey} from '../features/mascot/GeoMascot';
import type {CatPose} from '../features/mascot/catMotion';
import type {PetEmotion} from '../features/mascot/mascotBrain';

test('all cat poses, moods and prey resolve their same-origin SVG geometry and retain interactive gaze groups',()=>{
 const svg=readFileSync(new URL('../../public/assets/geoeasy/cat/tabby-art.svg',import.meta.url),'utf8');
 assert.doesNotMatch(svg,/<script\b|<foreignObject\b|\son\w+\s*=|(?:href|src)\s*=\s*["'](?:https?:|javascript:|data:)/i);
 const ids=[...svg.matchAll(/\bid="([^"]+)"/g)].map(match=>match[1]);assert.equal(ids.length,new Set(ids).size);
 const used=new Set<string>();
 const check=(markup:string)=>{
  assert.match(markup,/aria-hidden="true"/);
  const references=[...markup.matchAll(/href="([^"]+)"/g)];assert(references.length>0);
  for(const [,reference]of references){assert(reference.startsWith('/assets/geoeasy/cat/tabby-art.svg#'));const id=reference.split('#')[1];assert(ids.includes(id),id);used.add(id);}
 };
 for(const pose of ['idle','scratch','land','study','sleep','crouch','pounce'] as CatPose[]){
  for(const emotion of ['grumpy','curious','happy','annoyed','sleepy','alert','playful','startled'] as PetEmotion[]){
   const markup=renderToStaticMarkup(React.createElement(MascotArtwork,{pose,emotion}));check(markup);
   assert.match(markup,/class="ge-mascot-head"/);
   if(pose!=='sleep'&&!['sleepy','happy'].includes(emotion))assert.match(markup,/class="ge-mascot-eyes"/);
   assert(markup.includes(`data-cat-pose="${pose}"`));
  }
 }
 for(const kind of ['butterfly','bird'] as const)check(renderToStaticMarkup(React.createElement(CatPrey,{kind})));
 assert.equal(used.size,ids.length,'every shipped fragment belongs to a rendered pose or prey');
});
