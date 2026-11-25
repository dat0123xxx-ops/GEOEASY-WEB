import test,{after} from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {FeedbackContext} from '../components/ui/InteractionFeedback';
import {MemoryRouter} from 'react-router-dom';
import {createRequire,registerHooks} from 'node:module';
import {OROGRAPHIC_LESSONS,orographicLessonHref} from '../features/orographicLearning/orographicNavigation';
import {REASONING_LESSONS,REASONING_ACTIVITIES,reasoningLessonHref} from '../features/reasoningLearning/reasoningNavigation';
const {create,act}=createRequire(import.meta.url)('react-test-renderer');
(globalThis as typeof globalThis&{IS_REACT_ACT_ENVIRONMENT:boolean}).IS_REACT_ACT_ENVIRONMENT=true;
// UI/state and SSR only; CSS and the WebGL surface are replaced, no browser/GPU result.
const hook=registerHooks({load:(url,context,next)=>url.endsWith('.css')?{format:'module',shortCircuit:true,source:''}:url.endsWith('/OrographicScene.tsx')?{format:'module',shortCircuit:true,source:`import React,{useEffect} from 'react';export function OrographicScene(props){const f=globalThis.__oroUi??{mounts:0,unmounts:0};f.error=props.onError;f.props=props;useEffect(()=>{f.mounts++;return()=>f.unmounts++;},[]);return React.createElement('div',{'data-fixture':'oro-scene'});}`}:next(url,context)});
const {OrographicLearningPage}=await import('../features/orographicLearning/OrographicLearningPage');const {ReasoningLearningPage}=await import('../features/reasoningLearning/ReasoningLearningPage');after(()=>hook.deregister());
const withMotion=(element:React.ReactNode)=>React.createElement(FeedbackContext.Provider,{value:{reducedMotion:false,systemReduced:false,notify(){},toggleMotion(){}}},element);
const textOf=(n:any):string=>typeof n==='string'?n:(n.children??[]).map(textOf).join('');
async function fixture(kind:'weather'|'reasoning'){
 const original=Object.getOwnPropertyDescriptor(globalThis,'__oroUi'),scene:any={mounts:0,unmounts:0};Object.defineProperty(globalThis,'__oroUi',{configurable:true,value:scene});let tree:any;
 try{
  await act(async()=>{tree=create(React.createElement(MemoryRouter,{initialEntries:[kind==='weather'?'/mo-hinh-3d/gio-vuot-nui?from=geo8-b04':'/thuc-hanh/lap-luan?from=geo11-b02']},withMotion(React.createElement(kind==='weather'?OrographicLearningPage:ReasoningLearningPage))));});
  const button=(label:string)=>tree.root.findAllByType('button').find((n:any)=>textOf(n)===label);
  return{tree,scene,button,async click(label:string){const b=button(label);assert(b&&!b.props.disabled,label);await act(async()=>b.props.onClick());},async change(id:string,value:string,checked?:boolean){await act(async()=>tree.root.findByProps({id}).props.onChange({target:{value,checked}}));},async close(){try{await act(async()=>tree.unmount());assert.equal(scene.mounts,scene.unmounts);}finally{if(original)Object.defineProperty(globalThis,'__oroUi',original);else Reflect.deleteProperty(globalThis,'__oroUi');}}};
 }catch(e){if(tree)await act(async()=>tree.unmount());if(original)Object.defineProperty(globalThis,'__oroUi',original);else Reflect.deleteProperty(globalThis,'__oroUi');throw e;}
}
test('weather fallback/retry retains scientific controls and step; a dry scenario never shows model rain',async()=>{
 const f=await fixture('weather');try{await f.change('oro-wind','east-west');await f.change('oro-height','2500');await f.change('oro-moisture','limited');await f.change('oro-step','3');assert(f.scene.error);await act(async()=>f.scene.error());assert.match(textOf(f.tree.root),/Chưa mở được 3D/);assert(f.tree.root.findAllByType('svg').length);assert.equal(f.tree.root.findByProps({id:'oro-height'}).props.value,2500);await f.click('Không gian 3D');assert.equal(f.scene.props.config.wind,'east-west');assert.equal(f.scene.props.step,3);assert.match(textOf(f.tree.root),/Chưa đủ giả định cho mưa/);await f.click('Đặt lại tình huống');assert.equal(f.tree.root.findByProps({id:'oro-step'}).props.value,0);assert.equal(f.tree.root.findByProps({id:'oro-moisture'}).props.value,'rich');}finally{await f.close();}
});
test('weather trial freezes A/B and guards held variables; field inference and model inference reveal different scoped guidance',async()=>{
 const f=await fixture('weather');try{assert(f.button('Ghi lượt A').props.disabled);await f.change('oro-prediction','Nguồn ẩm khác sẽ khác ngưng tụ.');await f.click('Chuẩn bị A');await f.click('Ghi lượt A');await f.click('Chuẩn bị B');await f.click('Ghi lượt B');assert.match(textOf(f.tree.root),/Cặp thử chỉ đổi biến/);
  const before=textOf(f.tree.root.findByProps({'aria-label':'Hai lượt gió vượt núi'}));await f.change('oro-height','2500');assert.equal(textOf(f.tree.root.findByProps({'aria-label':'Hai lượt gió vượt núi'})),before);await f.click('Ghi lượt B');assert.match(textOf(f.tree.root),/Chưa so được một biến: độ cao núi/);await f.change('oro-height','1500');await f.click('Ghi lượt B');
  await f.change('oro-claim','conditional');for(const id of ['oro-evidence','oro-reason','oro-missing'])await f.change(id,'Em so đúng cặp và nêu dữ liệu quan trắc còn thiếu.');await f.click('Đối chiếu lời giải thích');assert.match(textOf(f.tree.root),/hai lượt cùng có mưa chưa chứng minh/);
  await f.change('oro-scope','field');await f.change('oro-claim','insufficient');await f.click('Đối chiếu lời giải thích');assert.match(textOf(f.tree.root),/Chưa đủ dữ kiện cho nguyên nhân mưa ở địa phương thật/);await f.change('oro-variable','wind');assert(f.button('Đối chiếu lời giải thích').props.disabled);assert.equal(f.tree.root.findByProps({id:'oro-evidence'}).props.value,'Em so đúng cặp và nêu dữ liệu quan trắc còn thiếu.');
 }finally{await f.close();}
});
async function fillResponse(f:any,id:string,a:string,b:string){for(const suffix of ['conclusion','reason','missing'])await f.change(`${id}-${suffix}`,'Em dùng dữ kiện, nêu giới hạn và kiểm thêm nguồn.');await f.change(`${id}-fact-1`,a);await f.change(`${id}-fact-2`,b);}
test('detective needs real distinct evidence, keeps notes through axis zoom, and distinguishes support/refute/insufficient cases',async()=>{
 const f=await fixture('reasoning');try{await f.change('detective-judgement','refute');await fillResponse(f,'detective','0:3','0:3');assert(f.button('Đối chiếu lập luận').props.disabled);await f.change('detective-fact-2','fake');assert(f.button('Đối chiếu lập luận').props.disabled);await f.change('detective-fact-2','1:3');await f.click('Đối chiếu lập luận');assert.match(textOf(f.tree.root),/bác bỏ nhận định ban đầu/);
  const notes=f.tree.root.findByProps({id:'detective-reason'}).props.value;await f.change('detective-axis','',true);assert.equal(f.tree.root.findByProps({id:'detective-reason'}).props.value,notes);assert.match(textOf(f.tree.root),/miền 15–35/);await f.change('detective-judgement','support');assert.equal(f.tree.root.findAllByProps({className:'ge-terrain-reflection'}).length,0);
  await f.change('detective-claim','beyond');await f.change('detective-judgement','insufficient');await fillResponse(f,'detective','0:3','1:3');await f.click('Đối chiếu lập luận');assert.match(textOf(f.tree.root),/chưa đủ cho kết luận về mọi cư dân/);await f.change('detective-dataset','density');assert.equal(f.tree.root.findByProps({id:'detective-reason'}).props.value,'');
 }finally{await f.close();}
});
test('supply and source activities retain truthful units, reset changed scenarios and hide guidance until own evidence-based attempt',async()=>{
 const f=await fixture('reasoning');try{await f.click('Chuỗi cung ứng');assert(f.button('Đối chiếu lập luận').props.disabled);await f.change('supply-choice','two');await fillResponse(f,'supply','two:cost','one:delivered');await f.click('Đối chiếu lập luận');assert.match(textOf(f.tree.root),/Không có gói tốt nhất/);await f.change('supply-scenario','m-stop');assert.equal(f.tree.root.findByProps({id:'supply-reason'}).props.value,'');assert.match(textOf(f.tree.root),/Chia M và N/);
  await f.click('Kiểm chứng nguồn');assert.equal(f.tree.root.findAllByProps({className:'ge-source-card'}).length,2);assert.doesNotMatch(textOf(f.tree.root),/4,81%/);await fillResponse(f,'sources','wb-current:2020','wb-constant:basis');await f.click('Đối chiếu lập luận');assert.match(textOf(f.tree.root),/4,81%/);assert.match(textOf(f.tree.root),/1,67%/);await f.change('sources-reason','Sửa giới hạn kết luận.');assert.equal(f.tree.root.findAllByProps({className:'ge-terrain-reflection'}).length,0);
 }finally{await f.close();}
});
test('new pages SSR accept only whitelisted lesson returns and keep unique IDs, source attribution and scientific limits',()=>{
 for(const id of [...OROGRAPHIC_LESSONS,'https://example.test','__proto__','']){const html=renderToStaticMarkup(React.createElement(MemoryRouter,{initialEntries:[`/mo-hinh-3d/gio-vuot-nui?from=${encodeURIComponent(id)}`]},withMotion(React.createElement(OrographicLearningPage)))),back=orographicLessonHref(id);assert.equal(html.includes('← Trở lại bài đang học'),!!back);if(back)assert(html.includes(`href="${back}"`));assert(html.includes('không dùng để dự báo'));assert(html.includes('WMO'));const ids=[...html.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1]);assert.equal(ids.length,new Set(ids).size);}
 for(const id of [...REASONING_LESSONS,'https://example.test',''])for(const {id:activity} of REASONING_ACTIVITIES){const html=renderToStaticMarkup(React.createElement(MemoryRouter,{initialEntries:[`/thuc-hanh/lap-luan?hoat-dong=${activity}&from=${encodeURIComponent(id)}`]},React.createElement(ReasoningLearningPage))),back=reasoningLessonHref(id);assert.equal(html.includes('← Trở lại bài đang học'),!!back);if(back)assert(html.includes(`href="${back}"`));const ids=[...html.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1]);assert.equal(ids.length,new Set(ids).size);if(activity==='kiem-nguon'){assert(html.includes('World Bank'));assert(html.includes('NY.GDP.PCAP.KD'));assert(html.includes('2020'));assert(html.includes('cùng World Bank'));}}
});
