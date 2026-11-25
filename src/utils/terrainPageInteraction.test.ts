import test,{after} from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {FeedbackContext} from '../components/ui/InteractionFeedback';
import {MemoryRouter} from 'react-router-dom';
import {createRequire,registerHooks} from 'node:module';
import {TERRAIN_LESSONS,terrainLessonHref} from '../features/terrainLearning/terrainNavigation';
import {terrainById,terrainContours,terrainNode,terrainRoute} from '../features/terrainLearning/terrainGeometry';
import {TerrainMap,TerrainProfiles} from '../features/terrainLearning/TerrainDiagrams';
const {create,act}=createRequire(import.meta.url)('react-test-renderer');
(globalThis as typeof globalThis&{IS_REACT_ACT_ENVIRONMENT:boolean}).IS_REACT_ACT_ENVIRONMENT=true;
const hook=registerHooks({load:(url,context,next)=>url.endsWith('.css')?{format:'module',shortCircuit:true,source:''}:url.endsWith('/TerrainScene.tsx')?{format:'module',shortCircuit:true,source:`import React,{useEffect} from 'react';export function TerrainScene(props){const f=globalThis.__terrainUi;f.error=props.onError;f.props=props;useEffect(()=>{f.mounts++;return()=>f.unmounts++;},[]);return React.createElement('div',{'data-fixture':'terrain-scene'});}`}:next(url,context)});
const {TerrainLearningPage}=await import('../features/terrainLearning/TerrainLearningPage');after(()=>hook.deregister());
const withMotion=(element:React.ReactNode)=>React.createElement(FeedbackContext.Provider,{value:{reducedMotion:false,systemReduced:false,notify(){},toggleMotion(){}}},element);
const textOf=(n:any):string=>typeof n==='string'?n:(n.children??[]).map(textOf).join('');
async function fixture(){
 const original=Object.getOwnPropertyDescriptor(globalThis,'__terrainUi'),scene:any={mounts:0,unmounts:0,error:null,props:null};
 Object.defineProperty(globalThis,'__terrainUi',{configurable:true,value:scene});let tree:any;
 try{
  await act(async()=>{tree=create(React.createElement(MemoryRouter,{initialEntries:['/mo-hinh-3d/dia-hinh?from=geo6-b14']},withMotion(React.createElement(TerrainLearningPage))));});
  const button=(label:string)=>tree.root.findAllByType('button').find((n:any)=>textOf(n)===label);
  return{tree,scene,button,async click(label:string){const b=button(label);assert(b&&!b.props.disabled,label);await act(async()=>b.props.onClick());},
   async change(id:string,value:string){await act(async()=>tree.root.findByProps({id}).props.onChange({target:{value}}));},
   async close(){try{await act(async()=>tree.unmount());assert.equal(scene.mounts,scene.unmounts);}finally{if(original)Object.defineProperty(globalThis,'__terrainUi',original);else Reflect.deleteProperty(globalThis,'__terrainUi');}},
  };
 }catch(error){if(tree)await act(async()=>tree.unmount());if(original)Object.defineProperty(globalThis,'__terrainUi',original);else Reflect.deleteProperty(globalThis,'__terrainUi');throw error;}
}
test('terrain renderer failure preserves source, endpoints, exaggeration and 2D/profile access through retry',async()=>{
 const f=await fixture();
 try{
  await f.change('terrain-exaggeration','2.5');await f.change('terrain-point-A','14');
  assert.equal(f.scene.props.exaggeration,2.5);assert(f.scene.error);await act(async()=>f.scene.error());
  assert(f.tree.root.findAllByType('svg').length>=2);assert.match(textOf(f.tree.root),/Chưa mở được 3D/);
  assert.equal(f.tree.root.findByProps({id:'terrain-point-A'}).props.value,14);assert.equal(f.tree.root.findByProps({id:'terrain-exaggeration'}).props.value,2.5);
  await f.click('Không gian 3D');assert.equal(f.scene.mounts,2);assert.equal(f.scene.props.exaggeration,2.5);
  await f.change('terrain-point-B','14');assert.match(textOf(f.tree.root),/A và B đang trùng nhau/);assert.equal(f.tree.root.findAllByProps({id:'terrain-reason'}).length,0);
  await f.change('terrain-point-A','bad-value');assert.equal(f.tree.root.findByProps({id:'terrain-point-A'}).props.value,0);
 }finally{await f.close();}
});
test('terrain argument requires two real distinct facts and own reasoning, retains notes for view changes, resets changed evidence',async()=>{
 const f=await fixture();
 try{
  assert(f.button('Đối chiếu lập luận').props.disabled);
  await f.change('terrain-goal','grade');await f.change('terrain-choice','direct');
  for(const [id,value]of [['terrain-reason','Tôi cân nhắc mục tiêu và các đánh đổi.'],['terrain-counter','Tuyến kia ít dốc nhưng dài hơn; cần xem điều kiện.'],['terrain-missing','Cần thêm địa chất, mặt đường và thời tiết.']])await f.change(id,value);
  await f.change('terrain-evidence-1','direct:maxGrade');await f.change('terrain-evidence-2','direct:maxGrade');assert(f.button('Đối chiếu lập luận').props.disabled);
  await f.change('terrain-evidence-2','fake:metric');assert(f.button('Đối chiếu lập luận').props.disabled);
  await f.change('terrain-evidence-2','rim:maxGrade');assert(!f.button('Đối chiếu lập luận').props.disabled);
  await f.click('Đối chiếu lập luận');assert.match(textOf(f.tree.root),/không tự chấm câu trả lời mở/);
  const notes=f.tree.root.findByProps({id:'terrain-reason'}).props.value;
  await f.change('terrain-exaggeration','3');await f.change('terrain-interval','50');await f.click('Bản đồ 2D');assert.equal(f.tree.root.findByProps({id:'terrain-reason'}).props.value,notes);
  await f.change('terrain-counter','Tôi sửa lập luận.');assert.equal(f.tree.root.findAllByProps({className:'ge-terrain-reflection'}).length,0);
  await f.change('terrain-point-A','7');assert.equal(f.tree.root.findByProps({id:'terrain-reason'}).props.value,'');assert(f.button('Đối chiếu lập luận').props.disabled);
  await f.change('terrain-dataset','flat');assert.equal(f.tree.root.findByProps({id:'terrain-choice'}).props.value,'');
 }finally{await f.close();}
});
test('terrain SSR keeps safe lesson returns, unique diagram IDs, units and scientific limits',()=>{
 for(const id of [...TERRAIN_LESSONS,'https://example.test','__proto__','']){
  const html=renderToStaticMarkup(React.createElement(MemoryRouter,{initialEntries:[`/mo-hinh-3d/dia-hinh?from=${encodeURIComponent(id)}`]},withMotion(React.createElement(TerrainLearningPage))));
  const expected=terrainLessonHref(id);assert.equal(html.includes('← Trở lại bài đang học'),!!expected);if(expected)assert(html.includes(`href="${expected}"`));
  const ids=[...html.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1]);assert.equal(ids.length,new Set(ids).size);assert(html.includes('không dùng để tìm đường'));assert(html.includes('Dốc lớn nhất (%)'));
 }
 const data=terrainById('hill'),a=terrainNode(data,21),b=terrainNode(data,27),routes=[terrainRoute(data,'direct',a,b),terrainRoute(data,'rim',a,b)];
 const html=renderToStaticMarkup(React.createElement(React.Fragment,null,React.createElement(TerrainMap,{data,contours:terrainContours(data,100),routes,a,b,showContours:true}),React.createElement(TerrainProfiles,{data,routes})));
 const ids=[...html.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1]);assert.equal(ids.length,new Set(ids).size);assert.equal((html.match(/role="img"/g)??[]).length,2);assert(html.includes('Cự li ngang tích lũy'));
});
