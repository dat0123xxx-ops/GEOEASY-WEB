import test,{after} from 'node:test';
import assert from 'node:assert/strict';
import {createRequire,registerHooks} from 'node:module';
import React from 'react';
import {MemoryRouter} from 'react-router-dom';
import {FeedbackContext} from '../components/ui/InteractionFeedback';
import {getLessonDetailContent} from '../content/lessonData';
import {getLessonThreeDLinks} from '../content/lessonThreeDLinks';
import * as THREE from 'three';
import {labs,choiceFor,options,natureLinks,returnUrl,routes,targets,type Lab} from '../features/natureLab/navigation';
import {observation,stageAt,stopTimes,tours} from '../features/natureLab/guide';
import {checks} from '../features/natureLab/practice';
import {buildWorld,initial,orient,turn} from '../features/natureLab/world';
import {latitudeAt,parallelAt} from '../features/natureLab/zonality';
import {basin} from '../features/natureLab/basins';
import {landState} from '../features/natureLab/dryland';
import {CanvasScene} from '../features/modelMotion/CanvasScene';
import {disposeObject} from '../features/earthSystems3d/geometry';

test('three nature models open 15 curated links and return only to actual textbook sections',()=>{
  assert.equal(labs.length,3);
  assert.equal(Object.values(targets).flat().length,15);
  assert.equal(natureLinks('geo7-b09').length,2);
  for(const kind of labs){
    assert.equal(choiceFor(kind,'__proto__'),options[kind][0]);
    for(const [id,suffix,,scene] of targets[kind]){
      const lesson=getLessonDetailContent(id)!;
      const url=getLessonThreeDLinks(id).find(m=>m.id===kind)!.href;
      assert.equal(url,routes[kind]+'?from='+id+(scene?'&canh='+scene:''));
      for(const option of options[kind]){
        assert.equal(choiceFor(kind,option),option);
        const section=id+'-'+(id==='geo10-b18'&&option!=='latitude'?'sgk-2':suffix);
        assert(lesson.sections.find(s=>s.id===section&&!s.isApplication),section);
        assert.equal(returnUrl(kind,id,option),'/lop/'+lesson.grade+'/'+id+'#section-'+section);
      }
    }
    for(const id of ['#section','__proto__','https://example.org','geo6-b20#frag','']){
      assert.equal(returnUrl(kind,id),null);
    }
  }
});
test('latitude, longitude and height demonstrate distinct transects with matching labels',()=>{
  const heights=buildWorld('height');
  const zones=['Lá rộng','Lá kim','Cỏ núi cao','Băng tuyết'];
  try{
    stopTimes.forEach((t,i)=>{
      assert.equal(stageAt(t),i);
      const lat=latitudeAt(t);
      assert(Math.abs(lat+latitudeAt(t,true))<1e-6);
      assert(lat>=[0,1,23,67][i]&&lat<=[0,23,66,90][i]);
      assert(heights.frame(t,false).some(p=>p.text===zones[i]),zones[i]);
      if(i)assert(parallelAt(t)>parallelAt(stopTimes[i-1]));
    });
  }finally{disposeObject(heights.scene);}
});
test('flood fill of the 3D floodplain separates the old loop while retaining a continuous new river',()=>{
  const w=buildWorld('oxbow');
  try{
    const field=(w.scene.children.find(m=>m instanceof THREE.Mesh) as THREE.Mesh).geometry.getAttribute('position');
    const cols=121;
    function connected(t:number){
      w.frame(t,false);
      const wet=(i:number)=>field.getY(i)<.05;
      const first=Array.from({length:field.count},(_,i)=>i).find(i=>i%cols===0&&wet(i))!;
      assert(first>0);
      const q=new Set([first]);
      for(const i of q){
        for(const j of [i-1,i+1,i-cols,i+cols]){
          if(j>=0&&j<field.count&&Math.abs(j%cols-i%cols)<=1&&wet(j))q.add(j);
        }
      }
      assert([...q].some(i=>i%cols===cols-1),'unbroken main stream at '+t);
      const loop=11*cols+60;
      assert(wet(loop),'water remains in bend');
      return q.has(loop);
    }
    for(const t of [0,.07,.39,.5,.61,.675,1,.39])assert.equal(connected(t),t<.79,'loop at '+t);
  }finally{disposeObject(w.scene);}
});
test('natural basins fill after the depression forms and the reservoir rises behind its dam',()=>{
  for(const id of ['volcano','glacier','tectonic'] as const){
    const start=basin(id,0),empty=basin(id,.48),end=basin(id,1);
    assert(start.ground(0,0)>empty.ground(0,0));
    assert(empty.level<empty.ground(0,0)&&end.level>end.ground(0,0),id);
    assert(end.ground(0,1.82)>end.level,id);
  }
  const a=basin('dam',0),b=basin('dam',1);
  assert(a.level<b.level&&a.ground(0,1)>a.level&&b.ground(0,1)<b.level);
  for(const z of [-1.39,1.55])assert(b.ground(2.18,z)>b.level);
});
test('controls start from the same soil, partial recovery after short drought preserves cumulative loss',()=>{
  assert.deepEqual(landState(0,true,true),landState(0,false,false));
  for(const short of [true,false]){
    const grazed=landState(1,false,short),rested=landState(1,true,short);
    assert(rested.cover>grazed.cover&&rested.topsoil>grazed.topsoil&&rested.wind<grazed.wind);
    for(let i=0;i<100;i++)assert(landState(i/100,false,short).loss<=landState((i+1)/100,false,short).loss);
  }
  assert(landState(1,false,true).cover>landState(.58,false,true).cover);
  assert(landState(1,false,true).topsoil<landState(0,false,true).topsoil);
  assert.equal(observation('compare',2,true)[0],'Mưa trở lại');
});
test('all 11 scenes retain labelled geometry, motion and visible surfaces in software mode',()=>{
  let image!:ImageData;
  const ctx={
    createImageData(width:number,height:number){return {width,height,data:new Uint8ClampedArray(width*height*4)};},
    putImageData(frame:ImageData){image=frame;},
  };
  const canvas={setAttribute(){},style:{},width:0,height:0,getContext:()=>ctx};
  const renderer=new CanvasScene(canvas as unknown as HTMLCanvasElement);
  renderer.setSize(240,180,false);
  const camera=new THREE.PerspectiveCamera(18,1,.1,200);
  try{
    for(const id of Object.values(options).flat()){
      const w=buildWorld(id);
      try{
        const pixels=(t:number)=>{
          const pins=w.frame(t,false);
          assert(pins.length>=2);
          const view=initial;
          orient(camera,w,view,240,180);
          pins.forEach(p=>assert(p.text&&p.point.clone().project(camera).toArray().every(x=>Math.abs(x)<=1),id+' '+p.text));
          renderer.render(w.scene,camera);
          const data=image.data;
          let visible=0;
          for(let i=3;i<data.length;i+=4)if(data[i])visible++;
          assert(visible>1400,id);
          return data.slice();
        };
        const start=pixels(.07),end=pixels(1);
        assert(start.some((x,i)=>end[i]!==x),id);
        const turned=turn(initial,.45,.12,id==='latitude');
        orient(camera,w,turned,326,256);
        renderer.render(w.scene,camera);
        assert(end.some((x,i)=>image.data[i]!==x),id);
      }finally{disposeObject(w.scene);}
    }
  }finally{renderer.dispose();}
});
const {create,act}=createRequire(import.meta.url)('react-test-renderer');
(globalThis as typeof globalThis&{IS_REACT_ACT_ENVIRONMENT:boolean}).IS_REACT_ACT_ENVIRONMENT=true;
const css=registerHooks({load:(url,ctx,next)=>url.endsWith('.css')?{format:'module',source:'',shortCircuit:true}:next(url,ctx)});
const {default:Page}=await import('../features/natureLab/NaturePage');
after(()=>css.deregister());
const read=(n:any):string=>typeof n==='string'?n:(n.children??[]).map(read).join('');
async function mount(kind:Lab,reducedMotion=false){
  let tree:any;
  await act(async()=>{tree=create(React.createElement(MemoryRouter,{initialEntries:[routes[kind]+'?from='+targets[kind][0][0]]},
    React.createElement(FeedbackContext.Provider,{value:{notify(){},reducedMotion}},React.createElement(Page,{kind}))));});
  const button=(name:string)=>tree.root.findAllByType('button').find((b:any)=>read(b)===name||b.props['aria-label']===name);
  const click=async(name:string)=>{
    const b=button(name);assert(b&&!b.props.disabled,name);
    await act(async()=>b.props.onClick({detail:1}));
  };
  return {tree,button,click,close:async()=>act(async()=>tree.unmount())};
}
for(const kind of labs){
  test(kind+' handles playback, manual steps, changing the scene, labels, camera, restart and reset',async()=>{
    const ui=await mount(kind);
    try{
      const input=()=>ui.tree.root.findByType('input').props;
      const back=()=>ui.tree.root.findAllByType('a').find((a:any)=>read(a)==='Trở lại bài đang học').props.href;
      assert.equal(back(),returnUrl(kind,targets[kind][0][0]));
      await ui.click('Tạm dừng');await ui.click('2×');await ui.click('Xoay trái');
      await ui.click('Ẩn nhãn');assert(ui.button('Hiện nhãn'));
      await act(async()=>input().onChange({currentTarget:{valueAsNumber:736}}));
      assert.equal(input().defaultValue,736);
      if(kind==='dryland')await ui.click('Hạn ngắn');
      if(kind==='zonality')await ui.click('Bán cầu Nam');
      assert.equal(input().defaultValue,736);
      const other=options[kind][1];
      await ui.click(tours[other].name);
      assert.equal(input().defaultValue,kind==='dryland'?736:0);
      assert.equal(back(),returnUrl(kind,targets[kind][0][0],other));
      await ui.click('Từ trên');assert(ui.button('Từ trên').props['aria-pressed']);
      await ui.click('4'+tours[other].stops[3][0]);assert(ui.button('Phát lại'));
      await ui.click('Phát lại');assert(ui.button('Tạm dừng'));
      await ui.click('Đặt lại cảnh');
      assert.equal(input().defaultValue,0);
      assert(ui.button('1×').props['aria-pressed']&&ui.button('Góc nghiêng').props['aria-pressed']);
      assert(ui.button('Ẩn nhãn')&&ui.button('Phát'));
    }finally{await ui.close();}
  });
  test(kind+' supports all stops and four practice questions with feedback in reduced motion',async()=>{
    const ui=await mount(kind,true);
    try{
      assert(ui.button('Phát').props.disabled);
      for(const id of options[kind]){
        await ui.click(tours[id].name);
        for(const [i,step] of tours[id].stops.entries()){
          await ui.click(String(i+1)+step[0]);assert(read(ui.tree.root).includes(observation(id,i,false)[1]));
        }
      }
      const lesson={questions:checks[kind]};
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
