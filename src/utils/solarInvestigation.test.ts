import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import {createRequire} from 'node:module';
import {SolarInvestigation} from '../features/solarLearning/SolarInvestigation';
import {DEFAULT_SOLAR_CONFIG} from '../features/solarLearning/solarGeometry';
const {create,act}=createRequire(import.meta.url)('react-test-renderer');
(globalThis as typeof globalThis&{IS_REACT_ACT_ENVIRONMENT:boolean}).IS_REACT_ACT_ENVIRONMENT=true;
const textOf=(n:any):string=>typeof n==='string'?n:(n.children??[]).map(textOf).join('');

test('investigation requires a prediction and controlled evidence before opening a reasoning guide',async()=>{
 let tree:any,config={...DEFAULT_SOLAR_CONFIG};
 const render=()=>React.createElement(SolarInvestigation,{config,onApply:(c)=>{config=c;}});
 await act(async()=>{tree=create(render());});
 const button=(label:string)=>tree.root.findAllByType('button').find((n:any)=>textOf(n)===label);
 const click=async(label:string)=>{const b=button(label);assert(b);assert(!b.props.disabled,label);await act(async()=>b.props.onClick());};
 const fill=async(id:string,value:string)=>act(async()=>tree.root.findByProps({id}).props.onChange({target:{value}}));
 try{
  assert(button('Ghi dự đoán và bắt đầu thử').props.disabled);
  assert.equal(button('Ghi lượt A'),undefined);
  await fill('solar-prediction','Tôi dự đoán ngày dài hơn khi nghiêng trục.');await click('Ghi dự đoán và bắt đầu thử');
  config={...config,tiltDeg:0};await act(async()=>tree.update(render()));await click('Ghi lượt A');
  config={...config,tiltDeg:23.5,latitudeDeg:50};await act(async()=>tree.update(render()));await click('Ghi lượt B');
  assert.match(textOf(tree.root),/kiểm lại vĩ độ/);
  for(const id of ['solar-observation','solar-reasoning','solar-revision'])await fill(id,'Có bằng chứng và điều kiện cần xét.');
  assert(button('Đối chiếu cách lập luận').props.disabled);
  config={...config,latitudeDeg:35};await act(async()=>tree.update(render()));await click('Ghi lượt B');
  await click('Đối chiếu cách lập luận');assert.match(textOf(tree.root),/Em tự kiểm bài làm/);
  config={...config,tiltDeg:30};await act(async()=>tree.update(render()));
  const rows=tree.root.findAllByType('tbody')[0];assert.match(textOf(rows),/23\.5/);
  await click('Ghi lượt B');assert(!textOf(tree.root).includes('Em tự kiểm bài làm'));
 }finally{await act(async()=>tree.unmount());}
});
