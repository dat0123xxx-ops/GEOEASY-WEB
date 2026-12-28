import * as THREE from 'three';
import {cinematicRenderer} from './cinematicMaterials';

/** Keep the same animated meshes, transforms, picking and camera on devices without WebGL 2.
 * This small depth renderer supports the subset used by the learning scenes. No separate clock. */
type Paint = THREE.MeshStandardMaterial & THREE.LineDashedMaterial;
type Atlas = {w:number;h:number;data:Uint8ClampedArray};
const stride=8; // screen x, y, reciprocal camera depth, rgb (0..255), u/depth, v/depth
const byte=(n:number)=>Math.max(0,Math.min(255,n));
const linearToByte=(c:number)=>255*(c<=.0031308?12.92*c:1.055*Math.pow(c,1/2.4)-.055);

export class CanvasScene {
 readonly domElement:HTMLCanvasElement;
 outputColorSpace=THREE.SRGBColorSpace;
 private ctx:CanvasRenderingContext2D;
 private image!:ImageData;
 private z=new Float32Array(0);
 private projected=new Float32Array(0);
 private ratio=1;
 private atlas=new WeakMap<object,Atlas|null>();
 private matrix=new THREE.Matrix4();
 private view=new THREE.Matrix4();
 private normals=new THREE.Matrix3();
 private light=new THREE.Vector3();
 private solar=false;
 constructor(canvas=document.createElement('canvas')){
  const ctx=canvas.getContext('2d',{alpha:true});
  if(!ctx?.createImageData)throw new Error('Canvas 2D unavailable');
  this.domElement=canvas;this.ctx=ctx;
  canvas.setAttribute('data-graphics','canvas-3d');
 }
 setPixelRatio(value:number){this.ratio=value;}
 setSize(w:number,h:number,style=true){
  const scale=Math.min(this.ratio,1.5,Math.sqrt(480000/Math.max(1,w*h)));
  const width=Math.max(1,Math.floor(w*scale)),height=Math.max(1,Math.floor(h*scale));
  const c=this.domElement;
  if(style){c.style.width=w+'px';c.style.height=h+'px';}
  if(this.image&&this.image.width===width&&this.image.height===height)return;
  c.width=width;c.height=height;
  this.image=this.ctx.createImageData(width,height);this.z=new Float32Array(width*height);
 }
 dispose(){this.atlas=new WeakMap();this.projected=new Float32Array(0);this.z=new Float32Array(0);this.domElement.width=0;}
 forceContextLoss(){/* No GPU context to release. */}

 private pixels(texture:THREE.Texture){
  const img=texture.image as HTMLImageElement;
  if(!img?.width||!img.height)return null;
  if(this.atlas.has(img))return this.atlas.get(img)??null;
  try{
   const canvas=document.createElement('canvas'),scale=Math.min(1,2048/img.width,2048/img.height);
   const w=canvas.width=Math.max(1,Math.round(img.width*scale)),h=canvas.height=Math.max(1,Math.round(img.height*scale));
   const ctx=canvas.getContext('2d')!;
   ctx.drawImage(img,0,0,w,h);
   const result={w,h,data:ctx.getImageData(0,0,w,h).data};
   this.atlas.set(img,result);return result;
  }catch{this.atlas.set(img,null);return null;}
 }
 render(scene:THREE.Scene,camera:THREE.PerspectiveCamera){
  if(!this.image)return;
  this.image.data.fill(0);this.z.fill(0);
  scene.updateMatrixWorld();camera.updateMatrixWorld();
  this.view.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
  const opaque:THREE.Mesh[]=[],alpha:THREE.Mesh[]=[],lines:THREE.Mesh[]=[],sprites:THREE.Sprite[]=[];
  this.solar=false;this.light.set(-4,7,5).normalize();
  scene.traverseVisible(o=>{
   const mesh=o as THREE.Mesh,mat=mesh.material as Paint;
   if((o as THREE.DirectionalLight).isDirectionalLight){
    const light=o as THREE.DirectionalLight;
    if(light.target.parent){
     this.solar=true;
     this.light.setFromMatrixPosition(o.matrixWorld).sub(new THREE.Vector3().setFromMatrixPosition(light.target.matrixWorld)).normalize();
    }
   }
   if(!mat||mat.visible===false||mat.opacity===0)return;
   if((o as THREE.Sprite).isSprite){sprites.push(o as THREE.Sprite);return;}
   if(!mesh.geometry||!mat.color)return;
   if((o as THREE.Line).isLine||(o as THREE.Points).isPoints)lines.push(mesh);
   else if(mesh.isMesh)(mat.transparent?alpha:opaque).push(mesh);
  });
  for(const m of opaque)this.draw(m,false);
  for(const m of lines)this.draw(m,true);
  alpha.sort((a,b)=>a.renderOrder-b.renderOrder);
  for(const m of alpha)this.draw(m,false);
  this.ctx.putImageData(this.image,0,0);
  const center=new THREE.Vector3(),size=new THREE.Vector3();
  for(const sprite of sprites){
   const img=sprite.material.map?.image as HTMLImageElement;
   if(!img?.width)continue;
   center.setFromMatrixPosition(sprite.matrixWorld).applyMatrix4(camera.matrixWorldInverse);
   if(center.z>=-camera.near)continue;
   const scale=-.5*this.image.height*camera.projectionMatrix.elements[5]/center.z;
   center.applyMatrix4(camera.projectionMatrix);
   size.setFromMatrixScale(sprite.matrixWorld).multiplyScalar(scale);
   const isHalo=sprite.name==='optical-halo';
   if(!isHalo&&sprite.material.depthTest){
    const px=Math.floor((center.x+1)*.5*this.image.width),py=Math.floor((1-center.y)*.5*this.image.height);
    const inv=scale*2/(this.image.height*camera.projectionMatrix.elements[5]);
    if(px<0||py<0||px>=this.image.width||py>=this.image.height||inv<this.z[py*this.image.width+px])continue;
   }
   this.ctx.globalAlpha=sprite.material.opacity;
   this.ctx.globalCompositeOperation=sprite.material.blending===THREE.AdditiveBlending?'destination-over':'source-over';
   this.ctx.drawImage(img,((1+center.x)*this.image.width-size.x)/2,((1-center.y)*this.image.height-size.y)/2,size.x,size.y);
  }
  this.ctx.globalAlpha=1;this.ctx.globalCompositeOperation='source-over';
 }
 private draw(mesh:THREE.Mesh,line:boolean){
  const g=mesh.geometry,m=mesh.material as Paint,position=g.getAttribute('position');
  if(!position?.count)return;
  const count=position.count,normal=g.getAttribute('normal'),color=m.vertexColors&&g.getAttribute('color'),uv=g.getAttribute('uv');
  const atlas=m.map&&uv?this.pixels(m.map):null;
  const mat=this.matrix.multiplyMatrices(this.view,mesh.matrixWorld).elements;
  const n=this.normals.getNormalMatrix(mesh.matrixWorld).elements;
  const lit=!!(m.isMeshStandardMaterial&&normal);
  const halfW=this.image.width/2,halfH=this.image.height/2;
  if(this.projected.length<count*stride)this.projected=new Float32Array(count*stride);
  const p=this.projected;
  const r=linearToByte(m.color.r),green=linearToByte(m.color.g),b=linearToByte(m.color.b);
  const er=lit?linearToByte(m.emissive.r*m.emissiveIntensity):0,eg=lit?linearToByte(m.emissive.g*m.emissiveIntensity):0,eb=lit?linearToByte(m.emissive.b*m.emissiveIntensity):0;
  for(let i=0,k=0;i<count;i++,k+=stride){
   const x=position.getX(i),y=position.getY(i),z=position.getZ(i);
   const depth=mat[3]*x+mat[7]*y+mat[11]*z+mat[15];
   const inv=depth>.001?1/depth:0;
   p[k]=halfW*(1+(mat[0]*x+mat[4]*y+mat[8]*z+mat[12])*inv);
   p[k+1]=halfH*(1-(mat[1]*x+mat[5]*y+mat[9]*z+mat[13])*inv);
   p[k+2]=inv;
   let shade=1;
   if(lit){
    const a=normal.getX(i),d=normal.getY(i),c=normal.getZ(i);
    const nx=n[0]*a+n[3]*d+n[6]*c,ny=n[1]*a+n[4]*d+n[7]*c,nz=n[2]*a+n[5]*d+n[8]*c;
    const length=Math.sqrt(nx*nx+ny*ny+nz*nz)||1;
    const dot=(nx*this.light.x+ny*this.light.y+nz*this.light.z)/length;
    shade=this.solar?.15+.91*Math.sqrt(Math.max(0,dot)):.68+.37*Math.max(0,dot)+.105*ny/length+.1*Math.max(0,-dot);
   }
   p[k+3]=r*shade*(color?linearToByte(color.getX(i))/255:1)+er;
   p[k+4]=green*shade*(color?linearToByte(color.getY(i))/255:1)+eg;
   p[k+5]=b*shade*(color?linearToByte(color.getZ(i))/255:1)+eb;
   if(atlas){p[k+6]=uv.getX(i)*inv;p[k+7]=(m.map!.flipY?1-uv.getY(i):uv.getY(i))*inv;}
  }
  const idx=g.index?.array,start=g.drawRange.start,end=Math.min(start+g.drawRange.count,idx?.length??count);
  if((mesh as unknown as THREE.Points).isPoints){
   for(let i=start;i<end;i++){
    const k=i*stride,radius=Math.max(1,Math.round((m as unknown as THREE.PointsMaterial).size*halfH*p[k+2]));
    for(let dy=-radius;dy<=radius;dy++)for(let dx=-radius;dx<=radius;dx++){
     if(dx*dx+dy*dy>radius*radius)continue;
     const x=Math.floor(p[k])+dx,y=Math.floor(p[k+1])+dy,j=y*this.image.width+x;
     if(x>=0&&y>=0&&x<this.image.width&&y<this.image.height&&p[k+2]>this.z[j])this.blend(j,r,green,b,m.opacity);
    }
   }
  }else if(line){
   const split=(mesh as unknown as THREE.LineSegments).isLineSegments;
   const distances=g.getAttribute('lineDistance');
   for(let i=start;i+1<end;i+=split?2:1){
    const a=idx?idx[i]:i,b=idx?idx[i+1]:i+1;
    this.line(a*stride,b*stride,m,distances?.getX(a)??0,distances?.getX(b)??0);
   }
   if((mesh as unknown as THREE.LineLoop).isLineLoop&&end>start+2){
    const a=idx?idx[end-1]:end-1,b=idx?idx[start]:start;
    this.line(a*stride,b*stride,m,distances?.getX(a)??0,distances?.getX(b)??0);
   }
  }else for(let i=start;i+2<end;i+=3){
   this.triangle((idx?idx[i]:i)*stride,(idx?idx[i+1]:i+1)*stride,(idx?idx[i+2]:i+2)*stride,m,atlas);
  }
 }
 private blend(i:number,r:number,g:number,b:number,a:number){
  const px=this.image.data,j=i*4;
  if(a<1&&px[j+3]){
   const bg=(1-a)*px[j+3]/255,sum=bg+a;
   r=(r*a+px[j]*bg)/sum;g=(g*a+px[j+1]*bg)/sum;b=(b*a+px[j+2]*bg)/sum;a=sum;
  }
  px[j]=r;px[j+1]=g;px[j+2]=b;px[j+3]=a*255;
 }
 private line(a:number,b:number,m:Paint,from:number,to:number){
  const p=this.projected,{width:w,height:h}=this.image;
  if(!p[a+2]||!p[b+2])return;
  const dx=p[b]-p[a],dy=p[b+1]-p[a+1],steps=Math.max(1,Math.min(w+h,Math.ceil(Math.max(Math.abs(dx),Math.abs(dy)))));
  for(let i=0;i<=steps;i++){
   const f=i/steps,x=Math.floor(p[a]+f*dx),y=Math.floor(p[a+1]+f*dy),k=x+y*w;
   if(x<0||x>=w||y<0||y>=h)continue;
   if(m.isLineDashedMaterial&&((from+(to-from)*f)*m.scale)%(m.dashSize+m.gapSize)>m.dashSize)continue;
   if(m.depthTest&&this.z[k]>(p[a+2]*(1-f)+p[b+2]*f)*1.0007)continue;
   this.blend(k,p[a+3],p[a+4],p[a+5],m.opacity);
   if(m.linewidth>1.3){
    const across=Math.abs(dx)>Math.abs(dy)?w:1;
    if(x>0&&y>0&&x<w-1&&y<h-1)for(const j of [k-across,k+across]){
     if((p[a+2]*(1-f)+p[b+2]*f)*1.001>=this.z[j])this.blend(j,p[a+3],p[a+4],p[a+5],m.opacity*(m.linewidth>2?.94:.49));
    }
   }
  }
 }
 private triangle(a:number,b:number,c:number,m:Paint,atlas:Atlas|null){
  const p=this.projected,{width:w,height:h}=this.image;
  if(!p[a+2]||!p[b+2]||!p[c+2])return;
  const x=p[a],y=p[a+1],bx=p[b],by=p[b+1],cx=p[c],cy=p[c+1];
  const area=(bx-x)*(cy-y)-(by-y)*(cx-x);
  if(Math.abs(area)<1e-6||(m.side===THREE.FrontSide&&area>0)||(m.side===THREE.BackSide&&area<0))return;
  const left=Math.max(0,Math.ceil(Math.min(x,bx,cx)-.5)),right=Math.min(w-1,Math.floor(Math.max(x,bx,cx)-.5));
  const top=Math.max(0,Math.ceil(Math.min(y,by,cy)-.5)),bottom=Math.min(h-1,Math.floor(Math.max(y,by,cy)-.5));
  if(left>right||top>bottom)return;
  const db=(cy-y)/area,dc=(y-by)/area,style=m.userData.surfaceDetail;
  for(let py=top;py<=bottom;py++){
   let u=(left+.5-x)*db+(py+.5-y)*(x-cx)/area,v=(left+.5-x)*dc+(py+.5-y)*(bx-x)/area;
   for(let px=left,k=py*w+left;px<=right;px++,k++,u+=db,v+=dc){
    const t=1-u-v;
    if(u<-.000001||v<-.000001||t<-.000001)continue;
    const d=p[a+2]*t+p[b+2]*u+p[c+2]*v;
    if(m.depthTest&&d<this.z[k])continue;
    let r=p[a+3]*t+p[b+3]*u+p[c+3]*v,g=p[a+4]*t+p[b+4]*u+p[c+4]*v,bv=p[a+5]*t+p[b+5]*u+p[c+5]*v;
    if(atlas){
     const s=(p[a+6]*t+p[b+6]*u+p[c+6]*v)/d,ty=(p[a+7]*t+p[b+7]*u+p[c+7]*v)/d;
     const tx=(m.map!.wrapS===THREE.RepeatWrapping?s-Math.floor(s):Math.max(0,Math.min(.999999,s)));
     const offset=(Math.floor(tx*atlas.w)+Math.floor(Math.min(.999999,Math.max(0,ty))*atlas.h)*atlas.w)*4;
     r*=atlas.data[offset]/255;g*=atlas.data[offset+1]/255;bv*=atlas.data[offset+2]/255;
    }else if(style){
     const grain=(((px*37217^py*71693)*16807)>>>8&255)/255-.5;
     const shade=1+grain*(style==='cloud'?.04:style==='water'?.06:.14);
     r*=shade;g*=shade;bv*=shade;
    }
    if(m.depthWrite)this.z[k]=d;
    this.blend(k,byte(r),byte(g),byte(bv),m.opacity);
   }
  }
 }
}

export function createSceneRenderer(options:THREE.WebGLRendererParameters,exposure=1.05){
 let renderer:THREE.WebGLRenderer;
 try{
  const canvas=typeof document!=='undefined'?document.createElement?.('canvas'):undefined;
  if(canvas?.getContext){
   const context=canvas.getContext('webgl2',options as WebGLContextAttributes);
   if(!context)return new CanvasScene();
   renderer=new THREE.WebGLRenderer({...options,canvas,context});
  }else renderer=new THREE.WebGLRenderer(options);
 }catch{return new CanvasScene();}
 cinematicRenderer(renderer,exposure);
 return renderer;
}
