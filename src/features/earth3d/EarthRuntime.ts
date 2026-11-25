import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { EARTH_MODEL_CONFIG } from './earthModelConfig';
import { loadEarthModel } from './EarthModel';
import { EarthGrid } from './EarthGrid';
import { EarthMarkers, type MarkerMeshUserData } from './EarthMarkers';
import { earthWorldToLocal,latLonToLocalPosition,localPositionToLatLon,type CalibrationConfig,type LandmarkPoint } from './geoCoordinates';
import { createGlobeFrameScheduler,globeFitDistance,globeKeyboardRotation,globeNavigationQuaternion,globePixelRatio,globeZoomDistance } from './earthViewerMath';

export interface EarthRuntimeOptions {
  calibration:CalibrationConfig;showGrid:boolean;showMarkers:boolean;showPolarAxis:boolean;
  autoRotate:boolean;reducedMotion:boolean;calibrating:boolean;
}
interface Callbacks {onProgress:(percent:number)=>void;onSelect:(landmark:LandmarkPoint|null,coord:{lat:number;lon:number}|null)=>void;onError:(message:string)=>void;onKeyboardInteraction:()=>void;onTogglePlayback?:()=>void}

/** One disposable viewer instance. A late asset load cannot resurrect an old scene. */
export class EarthRuntime {
  private disposed=false;
  private scene=new THREE.Scene();
  private camera:THREE.PerspectiveCamera;
  private renderer:THREE.WebGLRenderer;
  private controls:OrbitControls;
  private root:THREE.Group|null=null;
  private surface:THREE.Mesh|null=null;
  private grid:EarthGrid|null=null;
  private markers:EarthMarkers|null=null;
  private fit=1;
  private interacting=false;
  private viewportVisible=true;
  private resizeObserver:ResizeObserver|null=null;
  private intersectionObserver:IntersectionObserver|null=null;
  private down:{x:number;y:number;time:number;pointer:number}|null=null;
  private activePointers=new Set<number>();
  private navigation:{start:number;duration:number;from:THREE.Quaternion;to:THREE.Quaternion}|null=null;
  private pendingPoint:{lat:number;lon:number}|null=null;
  private lastFrame:number|null=null;
  private frames=createGlobeFrameScheduler(time=>this.draw(time));

  constructor(private host:HTMLDivElement,private options:EarthRuntimeOptions,private callbacks:Callbacks) {
    const config=EARTH_MODEL_CONFIG;
    this.camera=new THREE.PerspectiveCamera(config.camera.fov,1,config.camera.near,config.camera.far);
    this.camera.position.set(config.camera.initialPosition.x,config.camera.initialPosition.y,config.camera.initialPosition.z);
    this.renderer=new THREE.WebGLRenderer({antialias:true,alpha:true,powerPreference:'default'});
    this.renderer.outputColorSpace=THREE.SRGBColorSpace;
    this.renderer.toneMapping=THREE.ACESFilmicToneMapping;this.renderer.toneMappingExposure=1.05;
    host.appendChild(this.renderer.domElement);
    this.renderer.domElement.tabIndex=0;
    this.renderer.domElement.setAttribute('role','img');
    this.renderer.domElement.setAttribute('aria-label','Địa cầu tương tác. Phím mũi tên để xoay, cộng hoặc trừ để thu phóng, Home để đặt lại góc nhìn.');
    this.renderer.domElement.addEventListener('keydown',this.onKeyDown);
    this.controls=new OrbitControls(this.camera,this.renderer.domElement);
    // Keep the globe at the orbit target so zoom and landmark navigation share its centre.
    this.controls.enablePan=false;
    this.controls.enableDamping=!options.reducedMotion;this.controls.dampingFactor=0.05;
    this.controls.minDistance=config.camera.minDistance;this.controls.maxDistance=config.camera.maxDistance;
    this.controls.target.set(0,0,0);
    this.controls.addEventListener('change',this.invalidate);
    this.controls.addEventListener('start',this.onControlStart);
    this.controls.addEventListener('end',this.onControlEnd);
    const light=config.lighting;
    this.scene.add(new THREE.AmbientLight(light.ambientColor,light.ambientIntensity));
    const key=new THREE.DirectionalLight(light.directionalColor,light.directionalIntensity);key.position.set(light.directionalPosition.x,light.directionalPosition.y,light.directionalPosition.z);this.scene.add(key);
    const fill=new THREE.DirectionalLight(light.fillLightColor,light.fillLightIntensity);fill.position.set(light.fillLightPosition.x,light.fillLightPosition.y,light.fillLightPosition.z);this.scene.add(fill);
    this.renderer.domElement.addEventListener('pointerdown',this.onPointerDown);
    this.renderer.domElement.addEventListener('pointerup',this.onPointerUp);
    this.renderer.domElement.addEventListener('pointercancel',this.onPointerCancel);
    this.renderer.domElement.addEventListener('webglcontextlost',this.onContextLost);
    document.addEventListener('visibilitychange',this.onVisibility);
    document.addEventListener('fullscreenchange',this.resize);
    window.addEventListener('resize',this.resize);
    if(typeof ResizeObserver!=='undefined'){this.resizeObserver=new ResizeObserver(this.resize);this.resizeObserver.observe(host);}
    if(typeof IntersectionObserver!=='undefined'){this.intersectionObserver=new IntersectionObserver(entries=>{this.viewportVisible=entries.some(e=>e.isIntersecting);this.onVisibility();});this.intersectionObserver.observe(host);}
    this.resize();this.onVisibility();
  }

  async start() {
    const data=await loadEarthModel(percent=>{if(!this.disposed)this.callbacks.onProgress(percent);});
    if(this.disposed)return null;
    this.root=data.rootGroup;
    this.root.traverse(object=>{if(!this.surface&&(object as THREE.Mesh).isMesh)this.surface=object as THREE.Mesh;});
    this.scene.add(this.root);
    this.grid=new EarthGrid(this.options.calibration,{showPolarAxis:this.options.showPolarAxis});this.root.add(this.grid.group);
    this.markers=new EarthMarkers(this.options.calibration);this.root.add(this.markers.group);
    this.grid.setVisible(this.options.showGrid);this.markers.setVisible(this.options.showMarkers);
    if(this.pendingPoint)this.navigate(this.pendingPoint.lat,this.pendingPoint.lon);
    this.invalidate();return data;
  }

  setOptions(next:EarthRuntimeOptions) {
    const old=this.options;this.options=next;
    this.controls.enableDamping=!next.reducedMotion;
    if(old.calibration!==next.calibration)this.navigation=null;
    if(old.calibration!==next.calibration||old.showPolarAxis!==next.showPolarAxis)this.grid?.updateCalibration(next.calibration,{showPolarAxis:next.showPolarAxis});
    if(old.calibration!==next.calibration)this.markers?.updateCalibration(next.calibration);
    this.grid?.setVisible(next.showGrid);this.markers?.setVisible(next.showMarkers);
    if(next.reducedMotion&&this.navigation&&this.root){this.root.quaternion.copy(this.navigation.to);this.navigation=null;}
    this.invalidate();
  }

  navigate(lat:number,lon:number) {
    if(!this.root){this.pendingPoint={lat,lon};return;}
    this.pendingPoint=null;
    this.clearDamping();
    const point=latLonToLocalPosition(lat,lon,this.options.calibration.earthRadius,this.options.calibration);
    const direction=this.camera.position.clone().sub(this.controls.target).normalize();
    const to=globeNavigationQuaternion(point,direction,this.camera.up);
    this.navigation={start:performance.now(),duration:this.options.reducedMotion?0:650,from:this.root.quaternion.clone(),to};
    if(this.options.reducedMotion){this.root.quaternion.copy(to);this.navigation=null;}
    this.invalidate();
  }

  zoom(inward:boolean) {
    const offset=this.camera.position.clone().sub(this.controls.target);
    const distance=globeZoomDistance(offset.length(),inward,this.controls.minDistance,this.controls.maxDistance);
    this.camera.position.copy(this.controls.target).add(offset.normalize().multiplyScalar(distance));
    this.controls.update();this.invalidate();
  }

  reset() {
    this.navigation=null;this.pendingPoint=null;
    this.clearDamping();
    this.root?.quaternion.identity();this.controls.target.set(0,0,0);
    const p=EARTH_MODEL_CONFIG.camera.initialPosition;
    this.camera.position.set(p.x,p.y,p.z).normalize().multiplyScalar(this.fit);
    this.controls.update();this.invalidate();
  }

  private invalidate=()=>{if(this.root&&!this.disposed)this.frames.invalidate();};
  private clearDamping() {
    const position=this.camera.position.clone(),target=this.controls.target.clone(),damping=this.controls.enableDamping;
    this.controls.enableDamping=false;this.controls.update();
    this.camera.position.copy(position);this.controls.target.copy(target);this.controls.update();this.controls.enableDamping=damping;
  }
  private onControlStart=()=>{this.interacting=true;this.navigation=null;this.callbacks.onKeyboardInteraction();this.invalidate();};
  private onControlEnd=()=>{this.interacting=false;this.invalidate();};
  private onKeyDown=(event:KeyboardEvent)=>{
    if(event.target!==this.renderer.domElement||event.altKey||event.ctrlKey||event.metaKey||!this.root)return;
    if(event.key===' '||event.code==='Space'){event.preventDefault();if(!event.repeat)this.callbacks.onTogglePlayback?.();return;}
    const rotation=globeKeyboardRotation(this.root.quaternion,event.key,this.camera.quaternion);
    if(!rotation&&!['+','=','-','_','Home'].includes(event.key))return;
    event.preventDefault();this.callbacks.onKeyboardInteraction();this.navigation=null;this.clearDamping();
    if(rotation)this.root.quaternion.copy(rotation);
    else if(event.key==='Home')this.reset();
    else this.zoom(event.key==='+'||event.key==='=');
    this.invalidate();
  };
  private onVisibility=()=>{this.lastFrame=null;this.frames.setActive(this.viewportVisible&&!document.hidden);};
  private resize=()=>{
    if(this.disposed)return;
    const width=this.host.clientWidth||640,height=this.host.clientHeight||480;
    const fit=globeFitDistance(EARTH_MODEL_CONFIG.canonicalRadius,width/height,EARTH_MODEL_CONFIG.camera.fov);
    const previous=this.fit;this.fit=fit;
    this.camera.aspect=width/height;this.camera.updateProjectionMatrix();
    this.controls.maxDistance=Math.max(EARTH_MODEL_CONFIG.camera.maxDistance,fit*1.5);
    const distance=previous===1?fit:THREE.MathUtils.clamp(this.camera.position.distanceTo(this.controls.target)*fit/previous,this.controls.minDistance,this.controls.maxDistance);
    this.camera.position.sub(this.controls.target).normalize().multiplyScalar(distance).add(this.controls.target);
    this.renderer.setPixelRatio(globePixelRatio(width,height,window.devicePixelRatio));this.renderer.setSize(width,height);
    this.controls.update();this.invalidate();
  };
  private draw(time:number) {
    if(this.disposed||!this.root)return false;
    const delta=this.lastFrame===null?0:Math.min(0.1,(time-this.lastFrame)/1000);this.lastFrame=time;
    if(this.navigation){
      const t=this.navigation.duration?Math.min(1,(time-this.navigation.start)/this.navigation.duration):1;
      this.root.quaternion.slerpQuaternions(this.navigation.from,this.navigation.to,1-Math.pow(1-t,3));if(t===1)this.navigation=null;
    } else if(this.options.autoRotate&&!this.options.reducedMotion&&!this.interacting&&!this.options.calibrating) {
      this.root.rotateY(delta*0.048);
    }
    const moved=this.controls.update();this.renderer.render(this.scene,this.camera);
    return !!this.navigation||moved||this.options.autoRotate&&!this.options.reducedMotion&&!this.interacting&&!this.options.calibrating;
  }
  private onPointerDown=(event:PointerEvent)=>{if(event.button!==0)return;this.activePointers.add(event.pointerId);this.down=this.activePointers.size===1?{x:event.clientX,y:event.clientY,time:performance.now(),pointer:event.pointerId}:null;};
  private onPointerCancel=(event:PointerEvent)=>{this.activePointers.delete(event.pointerId);this.down=null;};
  private onPointerUp=(event:PointerEvent)=>{
    this.activePointers.delete(event.pointerId);
    const down=this.down;this.down=null;
    if(!down||down.pointer!==event.pointerId||performance.now()-down.time>500||Math.hypot(event.clientX-down.x,event.clientY-down.y)>8||!this.root||!this.surface)return;
    const rect=this.renderer.domElement.getBoundingClientRect();if(!rect.width||!rect.height)return;
    const mouse=new THREE.Vector2((event.clientX-rect.left)/rect.width*2-1,-(event.clientY-rect.top)/rect.height*2+1);
    this.camera.updateMatrixWorld(true);this.root.updateMatrixWorld(true);
    const ray=new THREE.Raycaster();ray.setFromCamera(mouse,this.camera);
    const hit=ray.intersectObject(this.surface,false)[0];if(!hit)return;
    const marker=this.options.showMarkers&&this.markers?ray.intersectObjects(this.markers.interactiveMeshes,false)[0]:null;
    if(marker&&marker.distance<=hit.distance+0.15){this.callbacks.onSelect((marker.object.userData as MarkerMeshUserData).landmark,null);return;}
    const coord=localPositionToLatLon(earthWorldToLocal(hit.point,this.root),this.options.calibration);
    this.callbacks.onSelect(null,{lat:coord.latDeg,lon:coord.lonDeg});
  };
  private onContextLost=(event:Event)=>{event.preventDefault();this.dispose();this.callbacks.onError('Không gian 3D đã bị gián đoạn. Hãy thử mở lại mô hình.');};

  dispose() {
    if(this.disposed)return;this.disposed=true;this.frames.dispose();
    this.resizeObserver?.disconnect();this.intersectionObserver?.disconnect();
    document.removeEventListener('visibilitychange',this.onVisibility);document.removeEventListener('fullscreenchange',this.resize);window.removeEventListener('resize',this.resize);
    this.controls.removeEventListener('change',this.invalidate);this.controls.removeEventListener('start',this.onControlStart);this.controls.removeEventListener('end',this.onControlEnd);this.controls.dispose();
    this.renderer.domElement.removeEventListener('keydown',this.onKeyDown);
    this.renderer.domElement.removeEventListener('pointerdown',this.onPointerDown);this.renderer.domElement.removeEventListener('pointerup',this.onPointerUp);this.renderer.domElement.removeEventListener('pointercancel',this.onPointerCancel);this.renderer.domElement.removeEventListener('webglcontextlost',this.onContextLost);
    this.grid?.dispose();this.markers?.dispose();this.scene.clear();
    this.renderer.dispose();this.renderer.forceContextLoss();this.renderer.domElement.remove();
    this.root=null;this.surface=null;this.navigation=null;
  }
}
