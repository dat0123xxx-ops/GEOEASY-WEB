import test,{after} from 'node:test';
import assert from 'node:assert/strict';
import {createRequire,registerHooks} from 'node:module';
import React from 'react';
import {MemoryRouter} from 'react-router-dom';
import {FeedbackContext} from '../components/ui/InteractionFeedback';
import {getLessonDetailContent} from '../content/lessonData';
import {getLessonThreeDLinks} from '../content/lessonThreeDLinks';
import {geologyLinks,lessonUrl,models,routes,sections,type Geology} from '../features/geology/navigation';
import {lessons,phaseInfo} from '../features/geology/learning';
import {
  bedrock,bottom,calcite,camera,cave,caveBounds,channel,channels,drop,edge,horizon,
  phaseAt,rotate,soil,solute,soluteCount,startView,surface,vents,type Mode,
} from '../features/geology/geometry';
import {labels} from '../features/geology/annotations';

test('ten geology links target actual sections across nine lessons, including grade 12 and both models',()=>{
  const ids=new Set<string>();
  for(const kind of models){
    assert.equal(Object.keys(sections[kind]).length,5);
    for(const [id,suffix] of Object.entries(sections[kind])){
      ids.add(id);
      const lesson=getLessonDetailContent(id)!;
      const target=lesson.sections.find(s=>s.id===id+'-'+suffix);
      assert(target&&!target.isApplication,id);
      assert.match(JSON.stringify(target),kind==='feralit'?/feralit|đất đỏ vàng|rửa trôi/iu:/ngoại sinh|hoá học|các-xtơ/iu);
      assert.equal(lessonUrl(kind,id),'/lop/'+lesson.grade+'/'+id+'#section-'+target.id);
      assert.equal(getLessonThreeDLinks(id).find(m=>m.id===kind)?.href,routes[kind]+'?from='+id);
    }
    for(const other of ['__proto__','toString','https://example.org','geo12-b02#frag','geo6-b02','']){
      assert.equal(lessonUrl(kind,other),null);
      assert.deepEqual(geologyLinks(other),[]);
    }
    lessons[kind].phases.forEach(({at},i)=>assert.equal(phaseAt(at),i));
  }
  assert.equal(ids.size,9);
  assert.equal(geologyLinks('geo12-b02').length,2);
});
test('the soil horizons keep their order, chemical weathering deepens and the same parent material starts both trials',()=>{
  assert.deepEqual(soil(0,true),soil(0,false));
  for(const less of [false,true]){
    let old=0;
    for(let frame=0;frame<=100;frame++){
      const {weathered:u,pigment}=soil(frame/100,less);
      assert(u>=old&&u<=1&&pigment>=0&&pigment<=1);
      old=u;
      for(let x=-edge;x<=edge;x+=7){
        assert(surface('feralit',x)<horizon(x,u));
        assert(horizon(x,u)<bedrock(x,u));
        assert(bedrock(x,u)<bottom);
      }
    }
  }
  assert(soil(1,true).pigment<soil(1,false).pigment);
});
test('solute tracers start in the same place and follow a visible percolation channel down, fewer exit in the low setting',()=>{
  const retained:number[]=[];
  for(const less of [true,false]){
    let remains=0;
    for(let i=0;i<soluteCount;i++){
      const start=solute(i,0,false);
      assert.deepEqual(solute(i,0,less),start);
      let old=start[1];
      for(let n=1;n<=145;n++){
        const [x,y]=solute(i,n/145,less);
        assert(y>=old);old=y;
        if(y-start[1]>48&&y<bottom){
          assert(Array.from({length:channels(less)},(_,j)=>channel(j,y,less)[0]).includes(x));
        }
      }
      if(old<bottom)remains++;
    }
    retained.push(remains);
  }
  assert(retained[0]>retained[1]&&retained[0]<soluteCount&&retained[1]>0);
});
test('widening precedes deposition, holding dissolved CO2 keeps the same opening but prevents mineral growth',()=>{
  let prior=0;
  for(let frame=0;frame<=250;frame++){
    const t=frame/250,regular=cave(t,false),control=cave(t,true);
    assert(regular.opening>=prior);prior=regular.opening;
    assert.equal(regular.opening,control.opening);assert.equal(regular.drained,control.drained);
    assert.equal(control.growth,0);
    if(regular.growth>0)assert(regular.opening===1&&regular.drained===1);
    for(const x of vents){
      const [top,floor]=caveBounds(x,regular.opening);
      assert(top<=floor&&top>surface('karst',x)&&floor<bottom);
    }
  }
});
test('stalactites descend, stalagmites rise, a single pair joins and the drops never pass through either face',()=>{
  const last=vents.map((_,i)=>calcite(i,0));
  for(let n=500;n<=1000;n++){
    const t=n/1000,g=cave(t,false).growth;
    for(const [i] of vents.entries()){
      const f=calcite(i,g),water=drop(i,t,g);
      assert(f.tip>=last[i].tip&&f.mound<=last[i].mound&&f.tip<=f.mound);
      assert(water.y>=f.tip&&water.y<=f.mound);
      if(f.joined)assert.equal(water.visible,false);
      if(i===3)assert.equal(f.joined,phaseAt(t)===3);
      last[i]=f;
    }
  }
  assert.equal(last.filter(r=>r.joined).length,1);
  const cam=camera(800,480,startView,'inside','karst');
  assert(!labels(cam,1,true).some(l=>l.text==='Cột đá'));
  assert(labels(cam,1,false).some(l=>l.text==='Cột đá'));
  for(const t of [.65,.71,.73,.77,.8]){
    const mark=labels(cam,t,false).find(l=>l.text==='Giọt nước')!;
    const point=drop(3,t,cave(t,false).growth);
    assert.deepEqual(mark.point,cam.p(point.x,point.y));
  }
});
test('bounded camera and stage labels fit narrow screens and desktop for both experiments at extreme angles',()=>{
  for(const w of [270,286,326,341,375,530,751,918]){
    const h=Math.max(w/1.56,284);
    for(const kind of models)for(const mode of ['block','section','inside'] as Mode[]){
      if(mode==='inside'&&kind!=='karst')continue;
      for(const view of [startView,rotate(-3,-3),rotate(3,3),rotate(-3,3),rotate(3,-3)]){
        const cam=camera(w,h,view,mode,kind);
        if(mode!=='inside'){
          for(const x of [-edge,edge])for(const z of mode==='block'?[0,260]:[0]){
            const [u,v]=cam.p(x,bottom,z);assert(u>0&&u<w&&v>0&&v<h);
          }
        }
        for(const alt of [false,true])for(const t of [0,.13,.2,.25,.36,.395,.45,.49,.5,.62,.73,.85,.91,1]){
          if(mode==='inside'&&t<.5)continue;
          const pins=labels(cam,t,alt);
          for(const pin of pins){
            const [x,y]=pin.point;
            assert(x>6&&x<w-6&&y>10&&y<h-10,kind+' '+pin.text);
            assert(pins.filter(l=>l.top===pin.top).length<=2);
          }
        }
      }
    }
  }
});

const {create,act}=createRequire(import.meta.url)('react-test-renderer');
(globalThis as typeof globalThis&{IS_REACT_ACT_ENVIRONMENT:boolean}).IS_REACT_ACT_ENVIRONMENT=true;
const css=registerHooks({load:(url,ctx,next)=>url.endsWith('.css')?{format:'module',source:'',shortCircuit:true}:next(url,ctx)});
const {default:Page}=await import('../features/geology/GeologyPage');
after(()=>css.deregister());
const read=(n:any):string=>typeof n==='string'?n:(n.children??[]).map(read).join('');
async function mount(kind:Geology,reducedMotion=false){
  let tree:any;
  await act(async()=>{tree=create(React.createElement(MemoryRouter,{initialEntries:[routes[kind]+'?from=geo12-b02']},
    React.createElement(FeedbackContext.Provider,{value:{notify(){},reducedMotion}},React.createElement(Page,{kind}))));});
  const button=(name:string)=>tree.root.findAllByType('button').find((b:any)=>read(b)===name||b.props['aria-label']===name);
  const click=async(name:string)=>{
    const b=button(name);assert(b&&!b.props.disabled,name);
    await act(async()=>b.props.onClick({detail:1}));
  };
  return {tree,button,click,close:async()=>act(async()=>tree.unmount())};
}
for(const kind of models){
  const lesson=lessons[kind];
  test(kind+' supports pause, advance, experiment comparison at the same time and full reset',async()=>{
    const ui=await mount(kind);
    try{
      assert.equal(ui.tree.root.findAllByType('a').find((a:any)=>read(a)==='Trở lại bài đang học').props.href,lessonUrl(kind,'geo12-b02'));
      await ui.click('Tạm dừng');await ui.click('2×');await ui.click('Xoay trái');
      await ui.click('Ẩn nhãn');assert(ui.button('Hiện nhãn'));
      await ui.click('Mặt cắt');assert(!ui.button('Xoay phải'));
      if(kind==='karst'){await ui.click('Trong hang');assert(ui.button('Trong hang').props['aria-pressed']);}
      const input=()=>ui.tree.root.findByType('input').props;
      await act(async()=>input().onChange({currentTarget:{valueAsNumber:736}}));
      assert.equal(input().defaultValue,736);
      await ui.click(lesson.choices[1]);assert.equal(input().defaultValue,736);
      assert(read(ui.tree.root).includes(phaseInfo(kind,2,true).title));
      await ui.click('Dừng ở '+lesson.phases[3].name.toLowerCase());
      assert(ui.button('Phát lại'));
      await ui.click(lesson.choices[0]);assert.equal(input().defaultValue,1000);
      assert(read(ui.tree.root).includes(phaseInfo(kind,3,false).title));
      await ui.click('Phát lại');assert(ui.button('Tạm dừng'));
      await ui.click('Đặt lại thí nghiệm');
      assert(ui.button('1×').props['aria-pressed']&&ui.button('Khối 3D').props['aria-pressed']);
      assert(ui.button('Ẩn nhãn')&&ui.button('Phát'));
      assert.equal(input().defaultValue,0);
    }finally{await ui.close();}
  });
  test(kind+' retains four stage stops and four independent practice questions with hints in reduced motion',async()=>{
    const ui=await mount(kind,true);
    try{
      assert(ui.button('Phát').props.disabled);
      for(const step of lesson.phases){
        await ui.click('Dừng ở '+step.name.toLowerCase());assert(read(ui.tree.root).includes(step.text));
      }
      assert.equal(lesson.questions.length,4);
      for(const [i,q] of lesson.questions.entries()){
        assert.equal(q.choices.length,4);assert.equal(new Set(q.choices).size,4);
        const other=(q.answer+2)%4;
        await ui.click('ABCD'[other]+q.choices[other]);assert(read(ui.tree.root).includes(q.hint));
        assert(!ui.button('Câu tiếp theo'));
        await ui.click('ABCD'[q.answer]+q.choices[q.answer]);assert(read(ui.tree.root).includes(q.why));
        await ui.click(i===3?'Luyện lại':'Câu tiếp theo');
      }
      assert(read(ui.tree.root).includes(lesson.questions[0].prompt));
    }finally{await ui.close();}
  });
}
