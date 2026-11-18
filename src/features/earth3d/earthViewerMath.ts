import * as THREE from 'three';

/** Distance to fit a sphere in both dimensions of a perspective viewport. */
export function globeFitDistance(radius:number,aspect:number,fovDeg:number,padding=1.1) {
  const vertical=THREE.MathUtils.degToRad(fovDeg)/2;
  const horizontal=Math.atan(Math.tan(vertical)*Math.max(0.05,aspect));
  return radius/Math.sin(Math.min(vertical,horizontal))*padding;
}

export function globeZoomDistance(distance:number,inward:boolean,min:number,max:number) {
  return THREE.MathUtils.clamp(distance*(inward?0.85:1/0.85),min,max);
}

/** Rotate in screen directions, including after the camera has been orbited. */
export function globeKeyboardRotation(current:THREE.Quaternion,key:string,camera:THREE.Quaternion) {
  const axis=key==='ArrowLeft'||key==='ArrowRight'?new THREE.Vector3(0,1,0):key==='ArrowUp'||key==='ArrowDown'?new THREE.Vector3(1,0,0):null;
  if(!axis)return null;
  const sign=key==='ArrowLeft'||key==='ArrowUp'?-1:1;
  return new THREE.Quaternion().setFromAxisAngle(axis.applyQuaternion(camera),sign*Math.PI/36).multiply(current).normalize();
}

/** Keep the landmark facing the current camera, with geographic north upright. */
export function globeNavigationQuaternion(localPoint:THREE.Vector3,cameraDirection:THREE.Vector3,cameraUp=new THREE.Vector3(0,1,0)) {
  const basis=(forward:THREE.Vector3,up:THREE.Vector3)=>{
    const z=forward.clone().normalize();
    const y=up.clone().addScaledVector(z,-up.dot(z));
    if(y.lengthSq()<1e-10)y.set(0,0,1).addScaledVector(z,-z.z);
    if(y.lengthSq()<1e-10)y.set(1,0,0).addScaledVector(z,-z.x);
    y.normalize();
    const x=new THREE.Vector3().crossVectors(y,z).normalize();
    y.crossVectors(z,x).normalize();
    return new THREE.Matrix4().makeBasis(x,y,z);
  };
  const source=basis(localPoint,new THREE.Vector3(0,1,0));
  const target=basis(cameraDirection,cameraUp);
  return new THREE.Quaternion().setFromRotationMatrix(target.multiply(source.transpose())).normalize();
}

/** Bound GPU fill work without detecting or classifying the user's device. */
export function globePixelRatio(width:number,height:number,deviceRatio:number) {
  const ratio=Number.isFinite(deviceRatio)&&deviceRatio>0?deviceRatio:1;
  return Math.min(ratio,1.5,Math.sqrt(2_000_000/Math.max(1,width*height)));
}

interface FrameClock {request:(callback:(time:number)=>void)=>number;cancel:(id:number)=>void}
export function createGlobeFrameScheduler(draw:(time:number)=>boolean,clock:FrameClock={request:callback=>requestAnimationFrame(callback),cancel:id=>cancelAnimationFrame(id)}) {
  let frame:number|null=null,active=true,disposed=false;
  const invalidate=()=>{
    if(disposed||!active||frame!==null)return;
    frame=clock.request(time=>{frame=null;if(disposed||!active)return;if(draw(time))invalidate();});
  };
  return {invalidate,setActive(value:boolean){active=value;if(!active&&frame!==null){clock.cancel(frame);frame=null;}if(active)invalidate();},dispose(){disposed=true;if(frame!==null)clock.cancel(frame);frame=null;}};
}
