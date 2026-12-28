import {CanvasScene,createSceneRenderer} from '../modelMotion/CanvasScene';
import React,{forwardRef,useEffect,useImperativeHandle,useRef,useState} from 'react';
import * as THREE from 'three';
import {OrbitControls} from 'three/examples/jsm/controls/OrbitControls.js';
import {SVGRenderer} from 'three/examples/jsm/renderers/SVGRenderer.js';
import geography from '../../content/data/earth-geography.json';
import {PLATE_LABELS} from '../../content/earthSystems';
import {EarthGeoData} from '../../types/earthSystems';
import {globePoint} from '../../utils/earthSystems';
import {buildEarthScene,BuiltScene,EarthSceneState,SceneLabel} from './sceneBuilders';
import {disposeObject} from './geometry';
import {getMonsoonRegion} from '../../content/atmosphere';
import {thermalColumns} from '../../utils/atmosphere';
import {tectonicFrame} from '../../utils/tectonicProcesses';
import {clearSceneMomentum,createSceneTapGesture} from '../../utils/earthSceneInteractions';
import {visibleSceneTarget} from './sceneSelection';
import {addStudioLights,EARTH_ATLAS_URL,prepareEarthAtlas,applyEarthAtlas} from '../modelMotion/cinematicMaterials';

export interface EarthSceneHandle {previewWind?:(progress:number)=>void;zoom:(inward:boolean)=>void;rotate:(horizontal:number,vertical?:number)=>void;reset:()=>void;}
interface Props {state:EarthSceneState;autoRotate:boolean;reducedMotion:boolean;onSelect:(id:string)=>void;onBoundary:(id:string)=>void;onPause:()=>void;onTogglePlayback?:()=>void;onAvailabilityChange?:(value:boolean)=>void;onRunningChange?:(value:boolean)=>void;}
interface Runtime {atlas?:THREE.Texture;scene:THREE.Scene;camera:THREE.PerspectiveCamera;renderer:THREE.WebGLRenderer|SVGRenderer|CanvasScene;software:boolean;controls:OrbitControls;built:BuiltScene|null;stateKey?:string;available:boolean;failed:boolean;setAvailable:(value:boolean)=>void;syncActivity:()=>void;requestDraw:()=>void;reset:()=>void;}

export const EarthScene=forwardRef<EarthSceneHandle,Props>(function EarthScene({state,autoRotate,reducedMotion,onSelect,onBoundary,onPause,onTogglePlayback,onAvailabilityChange,onRunningChange},ref){
  const host=useRef<HTMLDivElement>(null),runtime=useRef<Runtime|null>(null),current=useRef({state,autoRotate,reducedMotion,onSelect,onBoundary,onPause,onTogglePlayback,onAvailabilityChange,onRunningChange});
  current.current={state,autoRotate,reducedMotion,onSelect,onBoundary,onPause,onTogglePlayback,onAvailabilityChange,onRunningChange};
  const labelNodes=useRef<Record<string,HTMLElement|null>>({}),[labels,setLabels]=useState<SceneLabel[]>([]),[error,setError]=useState(''),[attempt,setAttempt]=useState(0),[ready,setReady]=useState(false);
  const [backend,setBackend]=useState<'webgl'|'canvas'|'vector'>('webgl');
  useImperativeHandle(ref,()=>({
    previewWind(progress){
      const r=runtime.current;
      if(!r?.available||r.failed||(r.renderer instanceof SVGRenderer)||current.current.reducedMotion)return;
      r.built?.advance?.({...current.current.state,progress});
      r.requestDraw();
    },
    zoom(inward){const r=runtime.current;if(!r)return;onPause();r.controls.autoRotate=false;clearSceneMomentum(r.controls);r.camera.position.setLength(THREE.MathUtils.clamp(r.camera.position.length()*(inward?.85:1.18),r.controls.minDistance,r.controls.maxDistance));r.controls.update();r.requestDraw();},
    rotate(horizontal,vertical=0){const r=runtime.current;if(!r)return;onPause();r.controls.autoRotate=false;clearSceneMomentum(r.controls);const position=new THREE.Spherical().setFromVector3(r.camera.position);position.theta+=horizontal*Math.PI/12;position.phi=THREE.MathUtils.clamp(position.phi+vertical*Math.PI/12,.12,Math.PI-.12);r.camera.position.setFromSpherical(position);r.controls.update();r.requestDraw();},
    reset(){onPause();const r=runtime.current;if(!r)return;r.controls.autoRotate=false;r.reset();},
  }),[onPause]);

  useEffect(()=>{
    const container=host.current;if(!container)return;
    let renderer:THREE.WebGLRenderer|SVGRenderer|CanvasScene,software=false;
    setError('');setReady(false);current.current.onAvailabilityChange?.(false);current.current.onRunningChange?.(false);
    try{
      renderer=createSceneRenderer({alpha:true,antialias:true,powerPreference:'low-power'},1.1);
      software=renderer instanceof CanvasScene;
    }catch{
      try{
        renderer=new SVGRenderer();renderer.setQuality('high');renderer.setPrecision(2);
        renderer.setClearColor(new THREE.Color('#102b40'),1);software=true;
      }catch{
        setError('Trình duyệt chưa mở được mô hình 3D. Em vẫn có thể đọc chú giải và tự kiểm tra ở phần bên cạnh.');
        current.current.onPause();return;
      }
    }
    setBackend(renderer instanceof CanvasScene?'canvas':software?'vector':'webgl');
    renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.7));renderer.outputColorSpace=THREE.SRGBColorSpace;
    const canvas=renderer.domElement;canvas.setAttribute('aria-label','Mô hình 3D tương tác. Kéo để xoay, chụm hoặc dùng các nút để phóng to. Khi vùng này có tiêu điểm, dùng phím mũi tên, dấu cộng, dấu trừ và Home.');canvas.setAttribute('role','img');canvas.tabIndex=0;container.appendChild(canvas);
    const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(40,1,.1,80),controls=new OrbitControls(camera,canvas as unknown as HTMLElement);
    controls.enablePan=false;controls.enableDamping=!current.current.reducedMotion;controls.dampingFactor=.09;controls.minDistance=3;controls.maxDistance=18;controls.autoRotateSpeed=.65;controls.target.set(0,0,0);
    if(software){scene.add(new THREE.AmbientLight('#d9eaf2',.65));const light=new THREE.DirectionalLight('#fff0dd',.8);light.position.set(4,6,8);scene.add(light);const fill=new THREE.DirectionalLight('#8bb8e0',.25);fill.position.set(-5,2,-4);scene.add(fill);}else addStudioLights(scene);
    let frame:number|null=null,disposed=false,visible=true,available=false,sized=false,lastDraw=0,lastMotion:number|null=null;
    const syncActivity=()=>{if(!disposed)current.current.onRunningChange?.(available&&controls.autoRotate&&!current.current.reducedMotion&&visible&&!document.hidden);};
    const setAvailable=(value:boolean)=>{value=value&&sized;available=value;if(runtime.current)runtime.current.available=value;controls.autoRotate=value&&current.current.autoRotate&&!current.current.reducedMotion;if(!value){if(frame!==null)cancelAnimationFrame(frame);frame=null;lastMotion=null;}current.current.onAvailabilityChange?.(value);syncActivity();if(value)requestDraw();};
    const world = new THREE.Vector3(), point = new THREE.Vector3(), direction = new THREE.Vector3(), eye = new THREE.Vector3();
    const positionLabels = () => {
      const built = runtime.current?.built;
      if (!built) return;
      eye.copy(camera.position).normalize();
      const containerWidth=container.clientWidth;
      const pads=built.labels.map(label=>label.onGlobe||label.caption?(labelNodes.current[label.id]?.offsetWidth||30)/2+5:0);
      for (const [i,label] of built.labels.entries()) {
        const node = labelNodes.current[label.id];
        if (!node) continue;
        world.copy(label.point).applyMatrix4(built.root.matrixWorld);
        point.copy(world).project(camera);
        const shown = label.visible !== false && point.z > -1 && point.z < 1 && Math.abs(point.x) < .94 && Math.abs(point.y) < .9
          && (!label.onGlobe || direction.copy(world).normalize().dot(eye) > .17)
          && (!label.normal || label.normal.dot(direction.subVectors(camera.position,world).normalize()) > .04);
        const visibility = shown ? 'visible' : 'hidden';
        if (node.style.visibility !== visibility) node.style.visibility = visibility;
        if (!shown) continue;
        const left = ((point.x+1)*50).toFixed(3) + '%', top = ((1-point.y)*50).toFixed(3) + '%';
        if(label.number&&node.dataset.side!==(point.x>=0?'left':'right'))node.dataset.side=point.x>=0?'left':'right';
        let offset = Math.abs(point.x) > .65 ? -Math.sign(point.x) * Math.abs(label.offsetX ?? 0) : (label.offsetX ?? 0);
        if(label.onGlobe||label.caption){
          const x=(point.x+1)*containerWidth/2,pad=pads[i];
          offset=Math.max(pad-x,Math.min(containerWidth-pad-x,offset));
        }
        if (node.dataset.x !== left) { node.style.left = left; node.dataset.x = left; }
        if (node.dataset.y !== top) { node.style.top = top; node.dataset.y = top; }
        if (node.style.marginLeft !== offset + 'px') node.style.marginLeft = offset + 'px';
      }
    };
    const draw=(now:number)=>{frame=null;if(disposed||!available||!visible||document.hidden){lastMotion=null;return;}if(controls.autoRotate&&now-lastDraw<(software?60:1000/30-.5)){requestDraw();return;}lastDraw=now;const delta=lastMotion===null?0:Math.min((now-lastMotion)/1000,.1);lastMotion=controls.autoRotate?now:null;
      const built=runtime.current?.built;
      if(controls.autoRotate&&delta>0)built?.animate?.(delta);
      controls.update(built?.holdView?0:delta);renderer.render(scene,camera);positionLabels();if(controls.autoRotate)requestDraw();};
    const requestDraw=()=>{if(frame===null&&!disposed&&available&&visible&&!document.hidden)frame=requestAnimationFrame(draw);};
    const reset=()=>{
      clearSceneMomentum(controls);
      const s = current.current.state;
      let fit = 6.55;
      let direction = new THREE.Vector3(.5, 1.1, 6);
      if (s.module === 'atmosphere') {
        if (s.weather.view === 'formation') {
          fit = 5.93;
          direction = new THREE.Vector3(2.8, 2, 6);
        } else if (s.weather.view === 'circulation') {
          direction = new THREE.Vector3(0, 6, .001);
        } else {
          const [lon, lat] = s.weather.view === 'monsoon' ? getMonsoonRegion(s.weather.region)!.focus : [15, 18];
          direction.set(...globePoint(lon, lat, 1));
        }
      } else if (s.module === 'spheres' || s.module === 'plates' && s.plateView === 'contact') {
        if(s.module==='plates'){
          fit=7.2;
          direction.set(2.65,1.93,6.4);
        }else direction.set(3.8, 2.6, 5.4);
      } else if (s.module === 'structure') {
        direction.set(-1.3, 1.15, 6.2);
      }
      const distance = fit / Math.min(1, camera.aspect);
      camera.position.copy(direction.normalize().multiplyScalar(Math.min(distance,16)));controls.target.set(0,0,0);controls.update();requestDraw();
    };
    runtime.current={scene,camera,renderer,software,controls,built:null,available:false,failed:false,setAvailable,syncActivity,requestDraw,reset};
    let atlasTexture:THREE.Texture|undefined;
    if(!(renderer instanceof SVGRenderer)&&typeof Image!=='undefined'){
      atlasTexture=new THREE.TextureLoader().load(EARTH_ATLAS_URL,texture=>{
        const r=runtime.current;if(disposed||!r||r.scene!==scene||r.failed)return;
        r.atlas=prepareEarthAtlas(texture);if(r.built)applyEarthAtlas(r.built.root,r.atlas);r.requestDraw();
      },undefined,()=>{});
    }
    let previousFit=0;
    const resize=()=>{const width=container.clientWidth,height=container.clientHeight;sized=width>0&&height>0;if(!sized){setAvailable(false);return;}camera.aspect=width/height;const nextFit=Math.min(6.55/Math.min(1,camera.aspect),16);if(previousFit&&nextFit!==previousFit&&camera.position.length())camera.position.setLength(THREE.MathUtils.clamp(camera.position.length()*nextFit/previousFit,controls.minDistance,controls.maxDistance));previousFit=nextFit;camera.updateProjectionMatrix();controls.update();renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5,Math.sqrt(1800000/(width*height))));renderer.setSize(width,height);runtime.current?.built?.wideLines.forEach(material=>material.resolution.set(width,height));if(runtime.current?.built&&!runtime.current.failed)setAvailable(true);requestDraw();};
    const observer=new ResizeObserver(resize);observer.observe(container);resize();reset();
    const syncVisibility=()=>{lastMotion=null;if(!visible||document.hidden){if(frame!==null)cancelAnimationFrame(frame);frame=null;}syncActivity();requestDraw();};
    const intersectObserver=new IntersectionObserver(entries=>{visible=entries[0]?.isIntersecting??true;syncVisibility();},{rootMargin:'80px'});intersectObserver.observe(container);
    const visibility=()=>syncVisibility();document.addEventListener('visibilitychange',visibility);
    controls.addEventListener('change',requestDraw);const pause=()=>{controls.autoRotate=false;syncActivity();current.current.onPause();};controls.addEventListener('start',pause);
    const tap=createSceneTapGesture();
    const pointerDown=(event:PointerEvent)=>tap.pointerDown(event);
    const pointerMove=(event:PointerEvent)=>tap.pointerMove(event);
    const pointerCancel=(event:PointerEvent)=>tap.pointerCancel(event);
    const pointerUp=(event:PointerEvent)=>{if(!tap.pointerUp(event)||!runtime.current?.built)return;const rect=canvas.getBoundingClientRect();if(!rect.width||!rect.height)return;camera.updateMatrixWorld(true);runtime.current.built.root.updateMatrixWorld(true);const pointer=new THREE.Vector2((event.clientX-rect.left)/rect.width*2-1,-(event.clientY-rect.top)/rect.height*2+1),raycaster=new THREE.Raycaster();raycaster.params.Line.threshold=.025;raycaster.setFromCamera(pointer,camera);const target=visibleSceneTarget(raycaster.intersectObject(runtime.current.built.root,true));if(target?.kind==='selection')current.current.onSelect(target.id);else if(target?.kind==='boundary')current.current.onBoundary(target.id);};
    const keyDown=(event:KeyboardEvent)=>{if(event.altKey||event.ctrlKey||event.metaKey)return;if(event.key===' '||event.code==='Space'){event.preventDefault();if(!event.repeat)current.current.onTogglePlayback?.();return;}const delta:Record<string,[number,number]>={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]};if(!delta[event.key]&&!['+','=','-','_','Home'].includes(event.key))return;event.preventDefault();pause();clearSceneMomentum(controls);if(delta[event.key]){const p=new THREE.Spherical().setFromVector3(camera.position);p.theta+=delta[event.key][0]*Math.PI/12;p.phi=THREE.MathUtils.clamp(p.phi+delta[event.key][1]*Math.PI/12,.12,Math.PI-.12);camera.position.setFromSpherical(p);}else if(event.key==='Home')reset();else camera.position.setLength(THREE.MathUtils.clamp(camera.position.length()*(['+','='].includes(event.key)?.85:1.18),controls.minDistance,controls.maxDistance));controls.update();requestDraw();};
    const contextLost=(event:Event)=>{event.preventDefault();if(runtime.current)runtime.current.failed=true;setAvailable(false);pause();setError('Kết nối đồ họa 3D đã tạm dừng. Nhấn Thử mở lại 3D để khởi động lại mô hình.');};
    canvas.addEventListener('pointerdown',pointerDown as EventListener);canvas.addEventListener('pointermove',pointerMove as EventListener);canvas.addEventListener('pointerup',pointerUp as EventListener);canvas.addEventListener('pointercancel',pointerCancel as EventListener);canvas.addEventListener('lostpointercapture',pointerCancel as EventListener);canvas.addEventListener('keydown',keyDown as EventListener);canvas.addEventListener('webglcontextlost',contextLost);
    setReady(true);
    return ()=>{setAvailable(false);disposed=true;if(frame!==null)cancelAnimationFrame(frame);observer.disconnect();intersectObserver.disconnect();document.removeEventListener('visibilitychange',visibility);canvas.removeEventListener('pointerdown',pointerDown as EventListener);canvas.removeEventListener('pointermove',pointerMove as EventListener);canvas.removeEventListener('pointerup',pointerUp as EventListener);canvas.removeEventListener('pointercancel',pointerCancel as EventListener);canvas.removeEventListener('lostpointercapture',pointerCancel as EventListener);canvas.removeEventListener('keydown',keyDown as EventListener);canvas.removeEventListener('webglcontextlost',contextLost);controls.removeEventListener('change',requestDraw);controls.removeEventListener('start',pause);controls.dispose();if(runtime.current?.built){disposeObject(runtime.current.built.root);scene.remove(runtime.current.built.root);}atlasTexture?.dispose();if(!(renderer instanceof SVGRenderer))renderer.dispose();canvas.remove();runtime.current=null;};
  },[attempt]);

  useEffect(() => {
    const r = runtime.current;
    if (!r || !ready || r.failed) return;
    try {
      let key: string | undefined;
      if(state.module==='plates'&&state.plateView==='contact'){const f=tectonicFrame(state.tectonicScenario,state.progress);key=JSON.stringify({...state,progress:0,release:f.release,volcanoActive:f.volcano>0});}
      if(state.module==='atmosphere'&&state.weather.view==='formation'){const c=thermalColumns(state.progress);key=JSON.stringify({...state,progress:0,upper:state.progress>=.5,arrows:state.progress>=.25,developed:c.developed,returnFlow:c.returnFlow});}
      if (state.module === 'atmosphere' && state.weather.view !== 'formation') {
        const weather = ['belts','monsoon'].includes(state.weather.view) ? { ...state.weather, season: 0 } : state.weather;
        key = JSON.stringify({ ...state, progress: 0, weather });
      }
      if (key && r.built && r.stateKey === key) {
        r.built.advance?.(state);
        r.requestDraw();
        return;
      }
      const next = buildEarthScene(state, geography as EarthGeoData, r.software);
      if (r.built) {
        r.scene.remove(r.built.root);
        disposeObject(r.built.root);
      }
      if(r.atlas)applyEarthAtlas(next.root,r.atlas);
      r.built = next;
      r.stateKey = key;
      next.advance?.(state);
      r.scene.add(next.root);
      next.wideLines.forEach(mat => mat.resolution.set(host.current!.clientWidth, host.current!.clientHeight));
      setLabels(next.labels);
      r.setAvailable(true);
      r.requestDraw();
    } catch {
      r.failed=true;r.setAvailable(false);
      setError('Chưa dựng được mô hình. Em có thể thử mở lại và tiếp tục đọc phần chú giải.');
      current.current.onPause();
    }
  }, [state, ready, attempt]);
  useEffect(()=>{const r=runtime.current;if(!r)return;r.controls.enableDamping=!reducedMotion;r.controls.autoRotate=r.available&&autoRotate&&!reducedMotion;r.syncActivity();r.requestDraw();},[autoRotate,reducedMotion,ready,attempt]);
  useEffect(()=>{runtime.current?.reset();},[state.module,state.plateView,state.weather.view,state.weather.region,state.interaction,ready]);
  useEffect(()=>{const r=runtime.current;if(!r||state.module!=='plates'||state.plateView!=='globe')return;const plate=PLATE_LABELS.find(p=>p.id===state.selected);if(plate){clearSceneMomentum(r.controls);r.camera.position.set(...globePoint(plate.longitude,plate.latitude,r.camera.position.length()));r.controls.update();r.requestDraw();}},[state.selected,state.module,state.plateView,ready]);
  useEffect(()=>{runtime.current?.requestDraw();},[labels]);
  return <div className="ge-earth-scene" data-render-status={error?'error':ready?'ready':'loading'} data-renderer={backend} data-environment={state.module==='spheres'||(state.module==='plates'&&state.plateView==='contact')||(state.module==='atmosphere'&&state.weather.view==='formation')?'hills':'orbit'}>
    <div className="ge-earth-canvas-host" ref={host}/>
    {!error && <div className="ge-earth-labels">{labels.map(label => {
      const id = label.selectionId ?? label.id;
      const bind = (node: HTMLElement | null) => { labelNodes.current[label.id] = node; };
      const caption = label.caption ?? label.number ?? label.name;
      if (label.interactive === false) {
        return <span key={label.id} ref={bind} className="ge-weather-static-label" style={{ visibility: 'hidden' }}>{caption}</span>;
      }
      let active = state.selected;
      if (state.module === 'atmosphere') active = state.weather.feature;
      if (state.module === 'plates' && state.plateView === 'contact') active = state.tectonicFeature;
      const selected = active === id;
      const labelClass = label.caption ? 'is-weather-label' : label.onGlobe ? 'is-plate-label' : '';
      const style: React.CSSProperties = { visibility: 'hidden' };
      if (label.color) {
        style.borderColor = label.color;
        style.color = selected ? '#17392e' : label.color;
      }
      return <button type="button" key={label.id} ref={bind} className={labelClass + (selected ? ' is-selected' : '')} style={style} aria-label={'Chọn ' + label.name} aria-pressed={selected} onClick={() => onSelect(id)}>{caption}{selected&&label.number&&<span className="ge-active-part" aria-hidden="true">{label.name}</span>}</button>;
    })}</div>}
    {!ready&&!error&&<p className="ge-earth-scene-loading" role="status">Đang dựng mô hình 3D…</p>}
    {error&&<div className="ge-earth-render-error" role="status"><strong>Mô hình 3D chưa sẵn sàng</strong><p>{error}</p><button type="button" onClick={()=>setAttempt(value=>value+1)}>Thử mở lại 3D</button></div>}
    {backend==='vector'&&!error&&<span className="ge-earth-vector-label">3D vector · chi tiết rút gọn</span>}
  </div>;
});
