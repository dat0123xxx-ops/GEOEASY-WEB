import test,{after} from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {FeedbackContext} from '../components/ui/InteractionFeedback';
import {MemoryRouter} from 'react-router-dom';
import {createRequire,registerHooks} from 'node:module';
import {WATER_LESSONS,waterLessonHref} from '../features/waterLearning/waterNavigation';
import {WaterMap,WaterBudget} from '../features/waterLearning/WaterDiagrams';
import {DEFAULT_WATER,simulateWater} from '../features/waterLearning/waterModel';
const {create,act}=createRequire(import.meta.url)('react-test-renderer');
(globalThis as typeof globalThis&{IS_REACT_ACT_ENVIRONMENT:boolean}).IS_REACT_ACT_ENVIRONMENT=true;
// Real UI/state; only CSS and the WebGL surface are fixtures. No browser/GPU claim.
const hook=registerHooks({load:(url,context,next)=>url.endsWith('.css')?{format:'module',shortCircuit:true,source:''}:url.endsWith('/WaterScene.tsx')?{format:'module',shortCircuit:true,source:`import React,{useEffect} from 'react';export function WaterScene(props){const f=globalThis.__waterUi;f.error=props.onError;f.props=props;useEffect(()=>{f.mounts++;return()=>f.unmounts++;},[]);return React.createElement('div',{'data-fixture':'water-scene'});}`}:next(url,context)});
const {WaterLearningPage}=await import('../features/waterLearning/WaterLearningPage');after(()=>hook.deregister());
const withMotion=(element:React.ReactNode)=>React.createElement(FeedbackContext.Provider,{value:{reducedMotion:false,notify(){},}},element);
const textOf=(n:any):string=>typeof n==='string'?n:(n.children??[]).map(textOf).join('');
async function fixture(){
 const original=Object.getOwnPropertyDescriptor(globalThis,'__waterUi'),scene:any={mounts:0,unmounts:0,error:null,props:null};
 Object.defineProperty(globalThis,'__waterUi',{configurable:true,value:scene});let tree:any;
 try{
  await act(async()=>{tree=create(React.createElement(MemoryRouter,{initialEntries:['/mo-hinh-3d/luu-vuc?from=geo8-b06']},withMotion(React.createElement(WaterLearningPage))));});
  const button=(label:string)=>tree.root.findAllByType('button').find((n:any)=>textOf(n)===label);
  return{tree,scene,button,async click(label:string){const b=button(label);assert(b&&!b.props.disabled,label);await act(async()=>b.props.onClick());},
   async change(id:string,value:string){await act(async()=>tree.root.findByProps({id}).props.onChange({target:{value}}));},
   async close(){try{await act(async()=>tree.unmount());assert.equal(scene.mounts,scene.unmounts);}finally{if(original)Object.defineProperty(globalThis,'__waterUi',original);else Reflect.deleteProperty(globalThis,'__waterUi');}},
  };
 }catch(error){if(tree)await act(async()=>tree.unmount());if(original)Object.defineProperty(globalThis,'__waterUi',original);else Reflect.deleteProperty(globalThis,'__waterUi');throw error;}
}
test('water view failure preserves rain, basin, step and 2D/data access through retry; display changes preserve council notes',async()=>{
 const f=await fixture();try{
  await f.change('water-rain','90');await f.change('water-basin','east');await f.change('water-exaggeration','2.5');await f.change('water-reason','Ghi chép đang làm.');
  await f.change('water-step','8');assert.equal(f.scene.props.raining,false);assert.equal(f.scene.props.exaggeration,2.5);await act(async()=>f.scene.error());
  assert.match(textOf(f.tree.root),/Chưa mở được 3D/);assert(f.tree.root.findAllByType('svg').length>=2);assert.equal(f.tree.root.findByProps({id:'water-rain'}).props.value,90);assert.equal(f.tree.root.findByProps({id:'water-step'}).props.value,8);
  assert.equal(f.tree.root.findByProps({id:'water-reason'}).props.value,'Ghi chép đang làm.');await f.click('Không gian 3D');assert.equal(f.scene.props.basin,'east');assert.equal(f.scene.props.exaggeration,2.5);
  await f.change('water-step','1');assert.equal(f.scene.props.raining,true);await f.change('water-duration','120');assert.equal(f.tree.root.findByProps({id:'water-reason'}).props.value,'');
 }finally{await f.close();}
});
test('water trial requires prediction, freezes captures, detects held changes, and hides rubric after edits or changing the tested variable',async()=>{
 const f=await fixture();try{
  assert(f.button('Ghi kết quả A').props.disabled);await f.change('water-prediction','B sẽ có lượng ra nhiều hơn.');
  await f.click('Chuẩn bị điều kiện A');await f.click('Ghi kết quả A');await f.click('Chuẩn bị điều kiện B');await f.click('Ghi kết quả B');assert.match(textOf(f.tree.root),/Cặp A\/B chỉ đổi biến/);
  const table=f.tree.root.findByProps({'aria-label':'Kết quả thử nghiệm A và B'}),captured=textOf(table);
  await f.change('water-rain','80');assert.equal(textOf(table),captured);
  await f.click('Ghi kết quả B');assert.match(textOf(f.tree.root),/Chưa so được một biến: lượng mưa/);assert(f.button('Đối chiếu phép thử').props.disabled);
  await f.change('water-rain','60');await f.click('Ghi kết quả B');
  for(const id of ['water-evidence','water-explanation','water-revision'])await f.change(id,'Em dẫn số liệu và xem giới hạn của mô hình.');
  await f.click('Đối chiếu phép thử');assert.match(textOf(f.tree.root),/Lượng ra B − A/);await f.change('water-explanation','Sửa cơ chế.');assert.doesNotMatch(textOf(f.tree.root),/Lượng ra B − A/);
  await f.change('water-variable','wetness');assert.equal(f.tree.root.findByProps({id:'water-evidence'}).props.value,'Em dẫn số liệu và xem giới hạn của mô hình.');assert(f.button('Đối chiếu phép thử').props.disabled);assert.match(textOf(f.tree.root),/Cần ghi cả A và B/);
 }finally{await f.close();}
});
test('water council requires a feasible choice, two real distinct facts and own reasoning; changed goals invalidate hints',async()=>{
 const f=await fixture();try{
  await f.change('water-choice','combined');for(const id of ['water-reason','water-counter','water-missing'])await f.change(id,'Xét người dân thượng/hạ lưu, kinh phí và dữ liệu thiếu.');
  await f.change('water-fact-1','combined:out');await f.change('water-fact-2','combined:out');assert(f.button('Đối chiếu lập luận giữ nước').props.disabled);
  await f.change('water-fact-2','fake:cost');assert(f.button('Đối chiếu lập luận giữ nước').props.disabled);await f.change('water-fact-2','retention:cost');
  await f.click('Đối chiếu lập luận giữ nước');assert.match(textOf(f.tree.root),/Nhiều hướng lập luận để đối chiếu/);
  await f.change('water-goal','reserve');assert(f.button('Đối chiếu lập luận giữ nước').props.disabled);assert.doesNotMatch(textOf(f.tree.root),/Nhiều hướng lập luận để đối chiếu/);assert.match(textOf(f.tree.root),/chưa đáp ứng ngân sách/);
  await f.change('water-choice','infiltration');assert(!f.button('Đối chiếu lập luận giữ nước').props.disabled);await f.change('water-budget','4');assert(f.button('Đối chiếu lập luận giữ nước').props.disabled);assert.match(textOf(f.tree.root),/chưa có phương án đáp ứng/);
 }finally{await f.close();}
});
test('water SSR validates all five returns, rejects foreign contexts, and exposes units, sources and unique diagram IDs',()=>{
 for(const id of [...WATER_LESSONS,'https://example.test','__proto__','']){
  const html=renderToStaticMarkup(React.createElement(MemoryRouter,{initialEntries:[`/mo-hinh-3d/luu-vuc?from=${encodeURIComponent(id)}`]},withMotion(React.createElement(WaterLearningPage)))),expected=waterLessonHref(id);
  assert.equal(html.includes('← Trở lại bài đang học'),!!expected);if(expected)assert(html.includes(`href="${expected}"`));
  const ids=[...html.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1]);assert.equal(ids.length,new Set(ids).size);assert(html.includes('Mưa = đã thấm'));assert(html.includes('mm/giờ'));assert(html.includes('không là dự báo'));assert(html.includes('usgs.gov'));assert(!html.includes('Đối chiếu phép thử</button><div class="ge-terrain-reflection'));
 }
 const html=renderToStaticMarkup(React.createElement(React.Fragment,null,React.createElement(WaterMap,{basin:'west'}),React.createElement(WaterMap,{basin:'east'}),React.createElement(WaterBudget,{step:simulateWater(DEFAULT_WATER).final})));
 const ids=[...html.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1]);assert.equal(ids.length,new Set(ids).size);assert.equal((html.match(/role="img"/g)??[]).length,3);assert(html.includes('Đường phân thủy'));assert(html.includes('180.000'));
});

test('rain can fall without visible runoff when all incoming water infiltrates',async()=>{
 const f=await fixture();
 try{
  for(const rain of ['5','120']){
   await f.change('water-rain',rain);
   await f.change('water-step','1');
   assert.equal(f.scene.props.raining,true);
   assert.equal(f.scene.props.flowing,rain==='120');
  }
  await f.change('water-step','0');
  assert.equal(f.scene.props.raining,false);
  assert.equal(f.scene.props.flowing,false);
 }finally{await f.close();}
});
