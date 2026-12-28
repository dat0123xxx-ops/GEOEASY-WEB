import assert from 'node:assert/strict';
import test,{after} from 'node:test';
import React from 'react';
import {MemoryRouter} from 'react-router-dom';
import {createRequire,registerHooks} from 'node:module';
import {FeedbackContext} from '../components/ui/InteractionFeedback';
import {getLessonDetailContent} from '../content/lessonData';
import {getLessonThreeDLinks} from '../content/lessonThreeDLinks';
import {erosionModelHref,erosionLessonHref,EROSION_LESSONS,EROSION_ROUTE} from '../features/erosion/navigation';
import {stages,questions,progress,stageAt,startErosion,startTravel,startSettling,initial,compare,outcome,kinds,type Experiment} from '../features/erosion/model';
import {camera,orbit,level,material,river,slope,destination,width,join,edge,mouth,bed,D,pins,type Point} from '../features/erosion/geometry';

const setups:Experiment[]=[
  {grain:'coarse',flow:'moderate'},{grain:'coarse',flow:'strong'},
  {grain:'fine',flow:'moderate'},{grain:'fine',flow:'strong'},
];
const close=(a:Point,b:Point)=>a.every((v,k)=>Math.abs(v-b[k])<1e-9);
test('erosion links to nine actual knowledge sections, including the shared topic and the grade 12 outline',()=>{
  assert.equal(new Set(EROSION_LESSONS.map(row=>row[0])).size,9);
  for(const [id,key] of EROSION_LESSONS){
    const lesson=getLessonDetailContent(id)!;
    const section=lesson.sections.find(s=>s.id===id+'-'+key);
    assert.ok(section&&!section.isApplication);
    assert.match(JSON.stringify(section),/phong hoá|bồi tụ|ngoại lực|ngoại sinh/iu);
    assert.equal(erosionLessonHref(id),'/lop/'+lesson.grade+'/'+id+'#section-'+section.id);
    assert.equal(getLessonThreeDLinks(id).find(m=>m.id==='erosion')?.href,EROSION_ROUTE+'?from='+id);
  }
  for(const bad of ['geo6-b10','https://example.com','geo6-b11#test','__proto__','']){
    assert.equal(erosionLessonHref(bad),null);
    assert.equal(erosionModelHref(bad),EROSION_ROUTE);
  }
});
test('rock fractures in place and the eroded grain reaches the channel continuously',()=>{
  for(const [i,s] of stages.entries())assert.equal(stageAt(s.at),i);
  assert.ok(progress(.19).fracture>progress(.05).fracture);
  for(let i=0;i<46;i++){
    for(let k=0;k<=20;k++)assert.deepEqual(material(startErosion*k/20,initial,i),slope(0));
  }
  let y=slope(0)[1];
  for(let i=1;i<=150;i++){
    const p=material(startErosion+(startTravel-startErosion)*i/150,initial);
    assert.ok(y>p[1]);y=p[1];
  }
  assert.ok(close(slope(1),river(join)));
  assert.ok(close(material(startTravel,initial),river(join)));
  assert.ok(close(material(startTravel-1e-12,initial),material(startTravel+1e-12,initial)));
});
test('grains stay within the channel and settle, with no jump upstream or reappearance on the slope',()=>{
  for(const e of setups){
    for(let i=0;i<46;i++){
      let prev=join;
      for(let k=0;k<=210;k++){
        const [x,y,z]=material(k/210,e,i);
        if(x<join)continue;
        assert.ok(x>=prev-1e-9&&x<edge);
        assert.ok(level(x)<=level(prev)+1e-8);
        assert.ok(Math.abs(z-river(x)[2])<=width(x));
        assert.ok(y>=level(x)-1e-8&&y<level(x)+.09);
        prev=x;
      }
      assert.ok(close(material(.96,e,i),material(1,e,i)));
    }
    assert.equal(progress(startSettling).settled,0);
    assert.equal(progress(.93).settled,1);
    assert.ok(close(destination(e),material(1,e)));
  }
});
test('one-variable comparisons distinguish current, particle size and final position',()=>{
  const [cm,cs,fm,fs]=setups;
  for(const [a,b] of [[cm,fm],[cs,fs],[cm,cs],[fm,fs]]){
    assert.ok(outcome(a).u<outcome(b).u);
    assert.ok(destination(a)[0]<destination(b)[0]);
    assert.match(compare(b,a),/xa hơn/);
    assert.match(compare(a,b),/gần chân dốc hơn/);
  }
  assert.ok(Math.abs(destination(fm)[0]-mouth)<.15);
  assert.ok(destination(fs)[0]>mouth);
});
test('the entire terrain, trajectory and four interactive targets fit both views and all camera stops',()=>{
  for(const w of [270,300,341,375,560,630,631,720,918]){
    const h=Math.max(w/1.63,286);
    for(const yaw of [-.44,-.2,0,.2,.42])for(const pitch of [.29,.46,.75])for(const map of [true,false]){
      const cam=camera(w,h,orbit(yaw,pitch),map);
      for(const x of [-edge,edge])for(const z of [-D,D])for(const y of [bed,3.6]){
        const [u,v]=cam.project([x,y,z]);assert.ok(u>0&&u<w&&v>0&&v<h);
      }
      for(const e of setups){
        const anchors=pins(cam,e);
        const margin=w>630?70:22;
        anchors.forEach(({x,y,px,py},k)=>{
          assert.ok(x>margin&&x<w-margin&&y>=22&&py>y+38&&px>10&&px<w-10);
          if(k)assert.ok(x-anchors[k-1].x>=2*margin);
        });
        for(let k=0;k<=70;k++){
          const [u,v]=cam.project(material(k/70,e));
          assert.ok(u>14&&u<w-14&&v>anchors[0].y+38&&v<h-16);
        }
      }
    }
  }
});

const {create,act}=createRequire(import.meta.url)('react-test-renderer');
(globalThis as typeof globalThis&{IS_REACT_ACT_ENVIRONMENT:boolean}).IS_REACT_ACT_ENVIRONMENT=true;
const css=registerHooks({load:(url,context,next)=>url.endsWith('.css')?{format:'module',source:'',shortCircuit:true}:next(url,context)});
const {default:Page}=await import('../features/erosion/ErosionPage');
after(()=>css.deregister());
const read=(node:any):string=>typeof node==='string'?node:(node.children??[]).map(read).join('');
async function mount(reducedMotion=false){
  let tree:any;
  await act(async()=>{tree=create(React.createElement(MemoryRouter,{initialEntries:[erosionModelHref('geo10-b07')]},
    React.createElement(FeedbackContext.Provider,{value:{notify(){},reducedMotion}},React.createElement(Page))));});
  const button=(name:string)=>tree.root.findAllByType('button').find((b:any)=>read(b)===name||b.props['aria-label']===name);
  return {tree,button,click:async(name:string)=>{
    const b=button(name);assert.ok(b&&!b.props.disabled,name);
    await act(async()=>b.props.onClick());
  },close:async()=>act(async()=>tree.unmount())};
}
test('manual stage selection pauses, scrub updates text, changes compare outcomes, reset clears the marker',async()=>{
  const f=await mount();
  try{
    assert.equal(f.tree.root.findAllByType('a').find((a:any)=>read(a)==='Trở lại bài đang học').props.href,erosionLessonHref('geo10-b07'));
    await f.click('2Bóc mòn');assert.ok(f.button('Phát'));
    await act(async()=>f.tree.root.findByType('input').props.onChange({currentTarget:{valueAsNumber:530}}));
    assert.ok(f.button('3Vận chuyển').props['aria-pressed']);
    await f.click('Nhìn từ trên');assert.ok(!f.button('Xoay phải'));
    await f.click('Mạnh');assert.ok(f.button('Phát lại'));
    assert.match(read(f.tree.root),/Cát lắng ngoài cửa sông/);
    assert.match(read(f.tree.root),/Lần trước gần cửa sông/);
    await f.click('Cát thô');assert.match(read(f.tree.root),/Cát lắng ở hạ lưu/);
    await f.click('Phát lại');assert.ok(f.button('Tạm dừng'));
    await f.click('2×');await f.click('Đặt lại thí nghiệm');
    assert.ok(f.button('1Phong hóa').props['aria-pressed']&&f.button('1×').props['aria-pressed']);
    assert.ok(f.button('Địa hình 3D').props['aria-pressed']&&f.button('Cát mịn').props['aria-pressed']);
    assert.ok(!read(f.tree.root).includes('Lần trước'));
  }finally{await f.close();}
});
test('reduced motion retains step exploration, three weathering details and four checks with retry',async()=>{
  const f=await mount(true);
  try{
    assert.ok(f.button('Phát').props.disabled);
    for(const [i,s] of stages.entries()){
      await f.click(String(i+1)+s.name);assert.ok(read(f.tree.root).includes(s.text));
    }
    for(const kind of kinds){await f.click(kind.name);assert.ok(read(f.tree.root).includes(kind.body));}
    for(const [i,q] of questions.entries()){
      assert.equal(q.choices.length,4);assert.equal(new Set(q.choices).size,4);
      const wrong=(q.answer+1)%4;
      await f.click('ABCD'[wrong]+q.choices[wrong]);assert.ok(read(f.tree.root).includes(q.hint));
      await f.click('ABCD'[q.answer]+q.choices[q.answer]);assert.ok(read(f.tree.root).includes(q.why));
      await f.click(i===questions.length-1?'Luyện lại':'Câu tiếp theo');
    }
    assert.ok(read(f.tree.root).includes(questions[0].prompt));
  }finally{await f.close();}
});
