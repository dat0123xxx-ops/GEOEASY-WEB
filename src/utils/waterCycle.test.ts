import test,{after} from 'node:test';
import assert from 'node:assert/strict';
import {createRequire,registerHooks} from 'node:module';
import React from 'react';
import {MemoryRouter} from 'react-router-dom';
import {FeedbackContext} from '../components/ui/InteractionFeedback';
import {getLessonDetailContent} from '../content/lessonData';
import {getLessonThreeDLinks} from '../content/lessonThreeDLinks';
import {CYCLE_LESSONS,CYCLE_ROUTE,cycleLessonHref,cycleModelHref} from '../features/waterCycle/cycleNavigation';
import {DEFAULT_VIEW,HALF_DEPTH,altitude,mouth,orbit,pinLocations,projection,river,snowmelt,track} from '../features/waterCycle/cycleGeometry';
import {routes,questions,processes} from '../features/waterCycle/cycleModel';
import {prepareTracks} from '../features/waterCycle/cycleMotion';

test('six links return to existing knowledge headings including lessons without a study guide',()=>{
  assert.deepEqual(CYCLE_LESSONS.map(([id])=>id),['geo6-b19','geo6-b16','geo6-b20','geo8-b06','geo10-b09','geo10-b11']);
  for(const [id] of CYCLE_LESSONS){
    const lesson=getLessonDetailContent(id)!;
    const url=new URL(cycleLessonHref(id)!,'https://geoeasy.example');
    assert.equal(url.pathname,'/lop/'+lesson.grade+'/'+id);
    assert.ok(lesson.sections.some(s=>!s.isApplication&&'#section-'+s.id===url.hash),id);
    assert.equal(getLessonThreeDLinks(id).find(item=>item.id==='water-cycle')!.href,CYCLE_ROUTE+'?from='+id);
  }
  for(const id of ['','geo6-b10','__proto__','https://example.net','geo6-b19#other']){
    assert.equal(cycleLessonHref(id),null);
    assert.equal(cycleModelHref(id),CYCLE_ROUTE);
  }
});

test('short loop returns rain to the sea and only the long loop carries water over land',()=>{
  assert.deepEqual(routes.small,['evaporation','condensation','seaRain']);
  assert.equal(routes.large.length,7);
  assert.ok(track('seaRain',1,'small')[0]<mouth);
  assert.ok(track('rain',1,'large')[0]>mouth);
  assert.deepEqual(track('wind',0,'large'),track('evaporation',1,'large'));
  const [x,y]=track('aquifer',0,'large');
  assert.equal(y,altitude(x,HALF_DEPTH));
  assert.ok(track('aquifer',1,'large')[0]<mouth);
  assert.ok(track('aquifer',1,'large')[1]<0);
  const camera=projection(900,550,DEFAULT_VIEW,false);
  assert.deepEqual(prepareTracks(camera,'small').map(s=>s.id),routes.small);
  assert.equal(prepareTracks(camera,'large').filter(s=>s.tributary).length,1);
});

test('snowmelt reaches the stream without running uphill and the stream reaches the sea',()=>{
  for(const path of [river,snowmelt]){
    let prev=path(0);
    for(let i=1;i<=160;i++){
      const p=path(i/160);
      assert.ok(p[1]<=prev[1],String(i));
      assert.ok(Math.abs(p[1]-altitude(p[0],p[2])-.025)<1e-6);
      prev=p;
    }
  }
  assert.ok(snowmelt(1).every((v,i)=>Math.abs(v-river(0)[i])<1e-6));
  assert.ok(Math.abs(river(1)[0]-mouth)<1e-6);
});

test('cut face, labels and tracks fit at mobile and desktop widths across both modes',()=>{
  for(const w of [275,285,341,375,560,680,681,740,920]){
    const h=Math.max(290,w/1.55);
    for(const yaw of [-.54,-.3,0,.14,.33,.54])for(const pitch of [.1,.27,.48])for(const flat of [true,false]){
      const cam=projection(w,h,orbit(yaw,pitch),flat);
      for(const x of [-5.1,5.1])for(const z of [-HALF_DEPTH,HALF_DEPTH]){
        const [px,py]=cam.project([x,-1.4,z]);
        assert.ok(px>0&&px<w&&py>0&&py<h);
      }
      for(const mode of ['small','large'] as const){
        const pins=pinLocations(cam,mode);
        for(const pin of pins){
          assert.ok(pin.x>=pin.half&&pin.x<=w-pin.half&&pin.y>=22&&pin.y<h-22);
          for(const other of pins)if(other.id!==pin.id)
            assert.ok(Math.abs(other.y-pin.y)>=44||Math.abs(other.x-pin.x)>=other.half+pin.half);
        }
        for(const {path} of prepareTracks(cam,mode))assert.ok(path.every(([x,y])=>x>0&&x<w&&y>0&&y<h));
      }
    }
  }
});

const {create,act}=createRequire(import.meta.url)('react-test-renderer');
(globalThis as typeof globalThis&{IS_REACT_ACT_ENVIRONMENT:boolean}).IS_REACT_ACT_ENVIRONMENT=true;
const css=registerHooks({load:(url,context,next)=>url.endsWith('.css')?{format:'module',source:'',shortCircuit:true}:next(url,context)});
const {default:Page}=await import('../features/waterCycle/WaterCyclePage');
after(()=>css.deregister());
const read=(node:any):string=>typeof node==='string'?node:(node.children??[]).map(read).join('');
async function mount(reducedMotion=false){
  let tree:any;
  await act(async()=>{tree=create(React.createElement(MemoryRouter,{initialEntries:[cycleModelHref('geo6-b19')]},
    React.createElement(FeedbackContext.Provider,{value:{notify(){},reducedMotion}},React.createElement(Page))));});
  const button=(name:string)=>tree.root.findAllByType('button').find((b:any)=>read(b)===name);
  return {tree,button,click:async(name:string)=>{
    const b=button(name);assert.ok(b&&!b.props.disabled,name);
    await act(async()=>b.props.onClick());
  },close:async()=>act(async()=>tree.unmount())};
}
test('switching the loop clears an irrelevant selection, retains pause and exposes 2D and 3D',async()=>{
  const f=await mount();
  try{
    await f.click('Tạm dừng');await f.click('6'+processes.aquifer.label);
    assert.ok(read(f.tree.root).includes(processes.aquifer.text));
    await f.click('Sơ đồ 2D');assert.ok(!f.button('Xoay trái'));
    assert.equal(f.button('Phát').props['aria-pressed'],false);
    await f.click('Vòng tuần hoàn nhỏ');
    assert.ok(!read(f.tree.root).includes(processes.aquifer.text));
    assert.ok(f.button('3Mưa trên biển'));
    await f.click('Mô hình 3D');await f.click('2×');await f.click('Ẩn nhãn');
    assert.ok(f.button('Hiện nhãn'));assert.ok(f.button('2×').props['aria-pressed']);
    await f.click('Phát');assert.ok(f.button('Tạm dừng'));
  }finally{await f.close();}
});
test('reduced motion keeps exploration and all three self-checks usable with feedback and retry',async()=>{
  const f=await mount(true);
  try{
    assert.ok(f.button('Phát').props.disabled);
    await f.click('Vòng tuần hoàn nhỏ');await f.click('3Mưa trên biển');
    assert.ok(read(f.tree.root).includes(processes.seaRain.text));
    for(const [n,q] of questions.entries()){
      assert.equal(new Set(q.choices).size,4);
      const wrong=(q.answer+1)%4;
      await f.click('ABCD'[wrong]+q.choices[wrong]);
      assert.ok(read(f.tree.root).includes(q.hint));
      await f.click('ABCD'[q.answer]+q.choices[q.answer]);
      assert.ok(read(f.tree.root).includes(q.why));
      await f.click(n===questions.length-1?'Luyện lại':'Câu tiếp theo');
    }
    assert.ok(read(f.tree.root).includes(questions[0].prompt));
  }finally{await f.close();}
});
