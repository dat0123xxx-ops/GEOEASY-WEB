import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {MascotArtwork,CatPrey} from '../features/mascot/GeoMascot';
import type {CatPose} from '../features/mascot/catMotion';
import type {PetEmotion} from '../features/mascot/mascotBrain';

test('all cat poses, moods and prey resolve their same-origin SVG geometry and retain interactive gaze groups',()=>{
 const geometries=new Map<string,Set<string>>(),used=new Set<string>();
 for(const file of ['tabby-art.svg','tabby-play.svg']){
  const svg=readFileSync(new URL(`../../public/assets/geoeasy/cat/${file}`,import.meta.url),'utf8');
  assert.doesNotMatch(svg,/<script\b|<foreignObject\b|\son\w+\s*=|(?:href|src)\s*=\s*["'](?:https?:|javascript:|data:)/i);
  const ids=[...svg.matchAll(/\bid="([^"]+)"/g)].map(match=>match[1]);assert.equal(ids.length,new Set(ids).size);geometries.set(file,new Set(ids));
 }
 const check=(markup:string)=>{
  assert.match(markup,/aria-hidden="true"/);
  const references=[...markup.matchAll(/href="([^"]+)"/g)];assert(references.length>0);
  for(const [,reference]of references){const match=reference.match(/^\/assets\/geoeasy\/cat\/(tabby-(?:art|play)\.svg)#([a-z0-9-]+)$/);assert(match,reference);const [,file,id]=match;assert(geometries.get(file)?.has(id),reference);used.add(`${file}#${id}`);}
 };
 for(const pose of ['idle','scratch','land','study','sleep','crouch','pounce','stretch','groom','roll','yawn'] as CatPose[]){
  for(const emotion of ['grumpy','curious','happy','annoyed','sleepy','alert','playful','startled'] as PetEmotion[]){
   for(const joy of [0,1,2] as const){
   const markup=renderToStaticMarkup(React.createElement(MascotArtwork,{pose,emotion,joy}));check(markup);
   assert.match(markup,/class="ge-mascot-head"/);
   if(!['sleep','yawn'].includes(pose)&&!['sleepy','happy'].includes(emotion))assert.match(markup,/class="ge-mascot-eyes"/);
   assert(markup.includes(`data-cat-pose="${pose}"`));
   }
  }
 }
 for(const kind of ['butterfly','bird'] as const)check(renderToStaticMarkup(React.createElement(CatPrey,{kind})));
 assert.equal(used.size,[...geometries.values()].reduce((sum,ids)=>sum+ids.size,0),'every shipped fragment belongs to a rendered pose or prey');
});
