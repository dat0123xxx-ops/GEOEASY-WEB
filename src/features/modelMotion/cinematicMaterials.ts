import * as THREE from 'three';

/** Material-only illustration: never displace geography, layers or sample heights. */
export type SurfaceDetail = 'rock' | 'soil' | 'water' | 'metal' | 'cloud' | 'sun';
const styles:Record<SurfaceDetail,{frequency:number;amount:number;direction:[number,number,number]}>={
 rock:{frequency:10,amount:.28,direction:[1,2.4,1]},
 soil:{frequency:16,amount:.22,direction:[1,3.6,1]},
 water:{frequency:7,amount:.13,direction:[1,1,3.5]},
 metal:{frequency:13,amount:.13,direction:[1,1,1]},
 cloud:{frequency:6,amount:.075,direction:[1,1,1]},
 sun:{frequency:9,amount:.32,direction:[1,1,1]},
};
/** Local coordinates keep texture attached during motion and do not require UVs on cut faces. */
export function withSurfaceDetail<T extends THREE.MeshStandardMaterial|THREE.MeshBasicMaterial>(material:T,style:SurfaceDetail):T{
 const {frequency,amount,direction}=styles[style];
 material.onBeforeCompile=shader=>{
  shader.vertexShader=shader.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 geLocal;').replace('#include <begin_vertex>','#include <begin_vertex>\ngeLocal = position;');
  shader.fragmentShader=shader.fragmentShader.replace('#include <common>',`#include <common>
varying vec3 geLocal;
float geHash(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}
float geNoise(vec3 p){
 vec3 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);
 return mix(mix(mix(geHash(i),geHash(i+vec3(1,0,0)),f.x),mix(geHash(i+vec3(0,1,0)),geHash(i+vec3(1,1,0)),f.x),f.y),
 mix(mix(geHash(i+vec3(0,0,1)),geHash(i+vec3(1,0,1)),f.x),mix(geHash(i+vec3(0,1,1)),geHash(i+vec3(1,1,1)),f.x),f.y),f.z);
}`).replace('#include <color_fragment>',`#include <color_fragment>
vec3 geP=geLocal*vec3(${direction.map(n=>n.toFixed(2)).join(',')})*${frequency.toFixed(2)};
float geGrain=geNoise(geP)*.65+geNoise(geP*2.7)*.35;
diffuseColor.rgb *= 1.0+${amount.toFixed(3)}*(geGrain-.5)*2.0;`);
 };
 material.customProgramCacheKey=()=> 'ge-cinematic-v1:'+style;
 material.userData.surfaceDetail=style;
 return material;
}
export function naturalMaterial(color:THREE.ColorRepresentation,style:SurfaceDetail='rock',extra:THREE.MeshStandardMaterialParameters={}){
 const roughness:Record<SurfaceDetail,number>={rock:.94,soil:.98,water:.26,metal:.55,cloud:.96,sun:.8};
 return withSurfaceDetail(new THREE.MeshStandardMaterial({color,roughness:roughness[style],metalness:style==='metal'?.18:0,...extra}),style);
}
export function cinematicRenderer(renderer:THREE.WebGLRenderer,exposure=1.05){
 renderer.outputColorSpace=THREE.SRGBColorSpace;
 renderer.toneMapping=THREE.ACESFilmicToneMapping;
 renderer.toneMappingExposure=exposure;
}
/** Fixed three-point studio illumination. Scientific sun direction is handled separately. */
export function addStudioLights(scene:THREE.Scene){
 const key=new THREE.DirectionalLight(0xffecd3,3.05);key.position.set(-4,7,5);
 const rim=new THREE.DirectionalLight(0xa6ccf5,1.2);rim.position.set(4,3,-6);
 const sky=new THREE.HemisphereLight(0xe7f2ff,0x69605a,.92);
 scene.add(key,rim,sky);
}
/** Thin atmospheric scattering rim, a decorative optical cue, not a layer thickness. */
export function atmosphereRim(radius:number,color=0x65baff,alpha=.65){
 const geometry=new THREE.SphereGeometry(radius*1.018,48,28);
 const material=new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.FrontSide,blending:THREE.AdditiveBlending,
  uniforms:{rimColor:{value:new THREE.Color(color)},strength:{value:alpha}},
  vertexShader:`varying vec3 n; varying vec3 v; void main(){vec4 p=modelViewMatrix*vec4(position,1.0); n=normalize(normalMatrix*normal);v=-p.xyz;gl_Position=projectionMatrix*p;}`,
  fragmentShader:`uniform vec3 rimColor;uniform float strength;varying vec3 n;varying vec3 v;void main(){float f=clamp(dot(normalize(n),normalize(v)),0.0,1.0);float glow=pow(1.0-f,4.2)*strength;gl_FragColor=vec4(rimColor,glow);}`,
 });
 const mesh=new THREE.Mesh(geometry,material);mesh.name='decorative-atmosphere-rim';mesh.raycast=()=>{};mesh.renderOrder=10;return mesh;
}
export const EARTH_ATLAS_URL='/assets/geoeasy/3d/earth-surface.webp';
export function prepareEarthAtlas(texture:THREE.Texture){
 texture.colorSpace=THREE.SRGBColorSpace;texture.wrapS=THREE.RepeatWrapping;texture.anisotropy=4;
 return texture;
}
/** Rebuilt scene owns a clone; the runtime retains the source until it is closed. */
export function applyEarthAtlas(root:THREE.Object3D,source:THREE.Texture){
 root.traverse(o=>{
  const mesh=o as THREE.Mesh<THREE.BufferGeometry,THREE.MeshStandardMaterial>;
  if(!mesh.userData.earthAtlasSurface||!mesh.isMesh||!mesh.material.isMeshStandardMaterial)return;
  const mat=mesh.material;if(mat.map?.userData.earthAtlasClone)return;
  mat.map?.dispose();const map=source.clone();map.userData={earthAtlasClone:true};map.needsUpdate=true;
  mat.map=map;mat.color.set(mesh.userData.atlasTint??0xffffff);mat.needsUpdate=true;
 });
}
/** A bounded, deterministic cloud silhouette with shared geometry/material. */
export function cloudPuffs(software=false,scale=1){
 const root=new THREE.Group(),geometry=new THREE.SphereGeometry(1,software?10:22,software?7:14),mat=software?new THREE.MeshStandardMaterial({color:0xe8f0f5}):naturalMaterial(0xe9f2f8,'cloud');
 for(const [x,y,z,r,h]of [[-.73,-.12,.05,.52,.58],[-.47,.04,-.16,.63,.72],[-.18,.29,.12,.7,.82],[.2,.36,-.1,.75,.75],[.52,.09,.1,.65,.7],[.91,-.11,.04,.43,.65],[-.08,-.13,.4,.58,.58],[.49,-.1,-.39,.54,.65]]){
  const mesh=new THREE.Mesh(geometry,mat);mesh.position.set(x*scale,y*scale,z*scale);mesh.scale.set(r*scale,r*h*scale,r*scale);root.add(mesh);
 }
 return root;
}
