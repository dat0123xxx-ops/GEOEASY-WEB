import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import {createRequire} from 'node:module';
import {MemoryRouter,Routes,Route} from 'react-router-dom';
import {GradePage} from '../features/lessons/GradePage';

const {create,act}=createRequire(import.meta.url)('react-test-renderer');
(globalThis as typeof globalThis & {IS_REACT_ACT_ENVIRONMENT:boolean}).IS_REACT_ACT_ENVIRONMENT=true;
const page=()=>React.createElement(MemoryRouter,{initialEntries:['/lop/6']},React.createElement(Routes,null,React.createElement(Route,{path:'/lop/:grade',element:React.createElement(GradePage)})));
const lessonLinks=(tree:any)=>tree.root.findAllByType('a').filter((node:any)=>/^\/lop\/6\/geo6-/.test(node.props.href));
const renderedText=(node:any):string=>typeof node==='string'?node:(node.children??[]).map(renderedText).join('');

test('class search has a persistent visible label and describes its full result summary',async()=>{
  let tree:any;
  try{
    await act(async()=>{tree=create(page());});
    const input=tree.root.findByType('input');
    assert.equal(typeof input.props.id,'string');
    const label=tree.root.findByProps({htmlFor:input.props.id});
    assert.ok(label.children.join('').includes('Tìm bài trong lớp'));
    const query='kinhvi'.repeat(60);
    await act(async()=>input.props.onChange({target:{value:query}}));
    const current=tree.root.findByType('input');
    assert.equal(current.props.value,query);
    const result=tree.root.findByProps({id:current.props['aria-describedby']});
    assert.equal(result.props.role,'status');
    assert.ok(renderedText(result).includes(query));
    assert.equal(lessonLinks(tree).length,0);
  }finally{if(tree)await act(async()=>tree.unmount());}
});

test('each search reset restores lesson links and returns focus to the existing input',async()=>{
  let tree:any;const focused:unknown[]=[];
  try{
    await act(async()=>{tree=create(page(),{createNodeMock:(element:any)=>element.type==='input'?{focus:(options:unknown)=>focused.push(options)}:null});});
    const all=lessonLinks(tree).length;assert.equal(all,31);
    for(const reset of ['Xóa từ khóa tìm kiếm','Hiện tất cả bài học','Xóa tìm kiếm']){
      await act(async()=>tree.root.findByType('input').props.onChange({target:{value:'zzzzzzkhongcoketqua'}}));
      assert.equal(lessonLinks(tree).length,0);
      const button=tree.root.findAllByType('button').find((node:any)=>node.props['aria-label']===reset||node.children.includes(reset));
      assert.ok(button);
      const count=focused.length;
      await act(async()=>button.props.onClick());
      assert.equal(tree.root.findByType('input').props.value,'');
      assert.equal(lessonLinks(tree).length,all);
      assert.equal(focused.length,count+1);
      assert.deepEqual(focused.at(-1),{preventScroll:true});
    }
  }finally{if(tree)await act(async()=>tree.unmount());}
});
