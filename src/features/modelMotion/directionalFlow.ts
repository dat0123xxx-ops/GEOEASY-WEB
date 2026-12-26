import * as THREE from 'three';

/** Increasing t follows the process being illustrated. Sample only when the scene is built.
 * One indexed mesh per batch, also usable by Three's vector renderer. */
export interface FlowLane {
  at:(t:number)=>THREE.Vector3;
  offset?:number;
  radius?:number;
  color?:THREE.ColorRepresentation;
}
interface FlowStyle {
  name:string;
  color:THREE.ColorRepresentation;
  radius:number;
  tail:number; // fraction of this route, never a physical speed
  count?:number;
  opacity?:number;
  samples?:number;
  software?:boolean;
  selectable?:boolean;
  // One specific head can be the object's origin for tracking and inspection.
  followHead?:boolean;
  once?:boolean;
}

export function directionalFlow(lanes:FlowLane[],style:FlowStyle){
  const count=style.count??1, sides=style.software?3:5, segments=style.software?6:10;
  const samples=style.samples??96,vertices=lanes.length*count*(segments+1)*sides;
  const position=new THREE.BufferAttribute(new Float32Array(vertices*3),3).setUsage(THREE.DynamicDrawUsage);
  const colors=new THREE.BufferAttribute(new Float32Array(vertices*3),3),indices:number[]=[];
  const geometry=new THREE.BufferGeometry().setAttribute('position',position).setAttribute('color',colors);
  const material=new THREE.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:style.opacity??.96,depthWrite:false,toneMapped:false});
  const mesh=new THREE.Mesh(geometry,material);
  mesh.name=style.name;
  mesh.frustumCulled=false;
  if(!style.selectable)mesh.raycast=()=>{};
  const white=new THREE.Color(0xffffff);
  const paths=lanes.map((lane,li)=>{
    const points=Array.from({length:samples+1},(_,i)=>lane.at(i/samples));
    const base=new THREE.Color(lane.color??style.color);
    // Transport the cross-section along the tangent to avoid flips on bends.
    const right=new THREE.Vector3(),up=new THREE.Vector3(),tangent=new THREE.Vector3();
    const offsets:THREE.Vector3[]=[];
    const radius=lane.radius??style.radius;
    for(let i=0;i<=samples;i++){
      tangent.subVectors(points[Math.min(i+1,samples)],points[Math.max(0,i-1)]).normalize();
      if(i===0)right.set(0,Math.abs(tangent.y)<.9?1:0,Math.abs(tangent.y)<.9?0:1);
      up.crossVectors(tangent,right).normalize();
      right.crossVectors(up,tangent).normalize();
      for(let k=0;k<sides;k++){
        const a=2*Math.PI*k/sides;
        offsets.push(right.clone().multiplyScalar(Math.cos(a)*radius).addScaledVector(up,Math.sin(a)*radius));
      }
    }
    for(let j=0;j<count;j++)for(let i=0;i<=segments;i++){
      const start=((li*count+j)*(segments+1)+i)*sides;
      const tint=base.clone().lerp(white,.78*Math.pow(i/segments,3)).multiplyScalar(.5+.5*i/segments);
      for(let k=0;k<sides;k++){
        const a=start+k,b=start+(k+1)%sides;
        colors.setXYZ(a,tint.r,tint.g,tint.b);
        if(i<segments)indices.push(a,b,a+sides,b,b+sides,a+sides);
      }
    }
    return {points,offsets,phase:lane.offset??0};
  });
  geometry.setIndex(indices);
  const width=Array.from({length:segments+1},(_,i)=>i===segments?0:Math.pow(i/(segments-1),.76));
  const center=new THREE.Vector3(),offset=new THREE.Vector3();
  let last=NaN;
  function setPhase(value:number){
    if(value===last)return;
    last=value;
    let vi=0;
    for(const lane of paths)for(let j=0;j<count;j++){
      const phase=value+lane.phase+j/count,head=style.once?THREE.MathUtils.clamp(phase,0,1):phase-Math.floor(phase);
      // Clip the tail at the inlet. Never connect an outlet to the next inlet.
      for(let i=segments;i>=0;i--){
        const t=Math.max(0,head-style.tail*(1-i/segments))*samples,n=Math.min(samples-1,Math.floor(t)),u=t-n;
        center.copy(lane.points[n]).lerp(lane.points[n+1],u);
        if(style.followHead&&vi===0&&i===segments)mesh.position.copy(center);
        center.sub(mesh.position);
        const w=width[i]*Math.min(1,t/(samples*.018), style.once?1:(1-head)/.024);
        for(let k=0;k<sides;k++){
          offset.copy(lane.offsets[n*sides+k]).lerp(lane.offsets[(n+1)*sides+k],u);
          position.setXYZ(vi+i*sides+k,center.x+w*offset.x,center.y+w*offset.y,center.z+w*offset.z);
        }
      }
      vi+=(segments+1)*sides;
    }
    position.needsUpdate=true;
    if(style.selectable)geometry.computeBoundingSphere();
  }
  setPhase(0);
  return {mesh,setPhase};
}
export function straightLane(from:THREE.Vector3,to:THREE.Vector3,offset=0):FlowLane{
  return {at:t=>from.clone().lerp(to,t),offset};
}
