import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import {createRequire} from 'node:module';
import {MemoryRouter,Routes,Route} from 'react-router-dom';
import {GradePage} from '../features/lessons/GradePage';
import {getLessonThreeDLinks} from '../content/threeDLibrary';
import {getLessonCardBackground} from '../content/lessonCardBackgrounds';
import illustrations from '../content/lessonIllustrations.json';
import {existsSync} from 'node:fs';

const {create,act}=createRequire(import.meta.url)('react-test-renderer');
(globalThis as typeof globalThis&{IS_REACT_ACT_ENVIRONMENT:boolean}).IS_REACT_ACT_ENVIRONMENT=true;
const textOf=(n:any):string=>typeof n==='string'?n:(n.children??[]).map(textOf).join('');
const hasClass=(n:any,c:string)=>typeof n.type==='string'&&n.props.className?.split(/\s+/).includes(c);
// Rendered React elements verify card/link ownership; this is not a browser layout/touch result.
test('all 196 grade cards show related decorative artwork and exactly the 65 related 3D tags/actions, preserving separate detail links and multiple model choices',async()=>{
 let cards=0,tagged=0,tags=0,actions=0;
 for(const grade of [6,7,8,9,10,11,12]){let tree:any;
  try{
   await act(async()=>{tree=create(React.createElement(MemoryRouter,{initialEntries:[`/lop/${grade}`]},React.createElement(Routes,null,React.createElement(Route,{path:'/lop/:grade',element:React.createElement(GradePage)}))));});
   for(const card of tree.root.findAll((n:any)=>hasClass(n,'ge-grade-lesson-card'))){
    cards++;const detail=card.findAllByType('a').find((n:any)=>n.props['aria-label']?.startsWith('Xem bài:'));assert(detail);
    const lessonId=detail.props.href.split('/').pop(),models=getLessonThreeDLinks(lessonId);
    const art=card.find((n:any)=>hasClass(n,'ge-grade-card-art'));
    const img=art.findByType('img'), background=getLessonCardBackground(lessonId);
    assert(background);assert.equal(img.props.src,background.src);
    assert.equal(art.props['aria-hidden'],'true');assert.equal(img.props.alt,'');
    assert.equal(img.props.loading,'lazy');assert(existsSync('public'+background.src));
    assert(illustrations.placements.some(p=>p.lessonId===lessonId&&illustrations.figures.some(f=>f.id===p.figureId&&f.src===background.src&&f.kind===background.kind)));
    const badges=card.findAll((n:any)=>hasClass(n,'ge-grade-model-tag')),links=card.findAllByType('a').filter((n:any)=>hasClass(n,'ge-grade-model-link'));
    assert.equal(card.props['data-has-model'],models.length>0||undefined);
    assert.deepEqual(badges.map(textOf),models.map(m=>m.tagLabel));assert.deepEqual(links.map((n:any)=>n.props.href),models.map(m=>m.href));
    assert.equal(detail.findAllByType('a').length,1);
    const lessonHeading=card.find((node:{type:unknown})=>node.type==='h4'||node.type==='h5');
    for(const [index,link] of links.entries()){assert(link.props['aria-label'].includes(models[index].title));assert(link.props['aria-label'].includes(textOf(lessonHeading)));assert.equal(textOf(link),models.length===1?'Mở 3D':`Mở ${models[index].tagLabel}`);}
    if(models.length)tagged++;tags+=badges.length;actions+=links.length;
   }
  }finally{if(tree)await act(async()=>tree.unmount());}
 }
 assert.deepEqual({cards,tagged,tags,actions},{cards:196,tagged:37,tags:65,actions:65});
});
