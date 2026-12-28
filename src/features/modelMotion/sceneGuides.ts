import * as THREE from 'three';

type Note={anchor:THREE.Vector3;parent:THREE.Object3D;text:string;gold:boolean;below:boolean};
export function annotate(parent:THREE.Object3D,anchor:THREE.Vector3,text:string,gold=false,below=false){
 // Do not create a cycle in Object3D.userData (Three serializes it when cloning).
 const notes:Omit<Note,'parent'>[]=(parent.userData.sceneNotes??=[]);
 notes.push({anchor,text,gold,below});
}
const ns='http://www.w3.org/2000/svg';
function svg<K extends keyof SVGElementTagNameMap>(tag:K,parent:Element,attrs:Record<string,string|number>){
 const el=document.createElementNS(ns,tag);
 for(const [k,v] of Object.entries(attrs))el.setAttribute(k,String(v));
 parent.append(el);
 return el;
}

/** Reproject the leaders when the model changes. Deliberately no RAF or additional controls loop. */
export function sceneGuides(host:HTMLElement,root:THREE.Object3D){
 if(typeof document==='undefined'||!document.createElementNS||!host.append)return;
 const notes:Note[]=[];
 root.traverse(parent=>{
  for(const note of parent.userData.sceneNotes??[])notes.push({...note,parent});
 });
 if(!notes.length)return;
 const layer=svg('svg',host,{class:'ge-scene-guides','aria-hidden':'true'});
 const toggle=document.createElement('button');
 toggle.className='ge-scene-toggle';toggle.type='button';
 host.append(toggle);
 let visible=true;
 function show(){
  toggle.textContent=visible?'Ẩn nhãn':'Hiện nhãn';
  toggle.setAttribute('aria-expanded',String(visible));
  layer.toggleAttribute('hidden',!visible);
 }
 toggle.onclick=()=>{visible=!visible;show();};show();
 const rows=notes.map(note=>{
  const color=note.gold?'#ffdc87':'#86f0ec';
  const group=svg('g',layer,{});
  const leader=svg('path',group,{stroke:color,'stroke-width':1.6,fill:'none'});
  const dot=svg('circle',group,{fill:color,stroke:'#0d2938','stroke-width':1.4,r:4});
  const label=svg('g',group,{});
  const box=svg('rect',label,{x:0,y:-14,rx:8,width:40,height:28,fill:'#0b253af2',stroke:color});
  const title=svg('text',label,{fill:'#fff','text-anchor':'middle',y:4});
  title.textContent=note.text;
  const width=Math.ceil(Math.max(title.getComputedTextLength(),note.text.length*6.3)+22);
  box.setAttribute('width',String(width));title.setAttribute('x',String(width/2));
  return {note,group,leader,dot,label,width,x:0,y:0};
 });
 const point=new THREE.Vector3();
 function draw(camera:THREE.PerspectiveCamera,width:number,height:number){
  for(let i=0;i<rows.length;i++){
   const row=rows[i],{note,group,leader,dot,label,width:w}=row;
   point.copy(note.anchor).applyMatrix4(note.parent.matrixWorld).project(camera);
   const x=Math.round(width*(1+point.x)/2),y=Math.round(height*(1-point.y)/2);
   if(x<5||x>width-5||y<4||y>height-4||Math.abs(point.z)>1){group.style.display='none';row.x=-500;continue;}
   group.style.display='';
   const dir=(x===width/2?i%2===0:x<width/2)?-1:1;
   const left=Math.max(6,Math.min(width-6-w,x-w/2+dir*Math.min(width*.075,48)));
   const minY=20,maxY=height-54;
   const side=note.below&&y<maxY-25||y<minY+26?1:-1;
   let mid=Math.min(maxY,Math.max(minY,y+side*Math.min(height*.18,67)));
   for(let j=0;j<i;j++){
    const other=rows[j];
    if(left<other.x+other.width+4&&left+w+4>other.x&&Math.abs(mid-other.y)<34){
     mid=other.y-36>=minY?other.y-36:other.y+36;
    }
   }
   row.x=left;row.y=mid;
   dot.setAttribute('cx',String(x));dot.setAttribute('cy',String(y));
   leader.setAttribute('d','M'+x+' '+y+'V'+(y+(mid-y)*.36)+'L'+(left+w/2)+' '+mid);
   label.setAttribute('transform','translate('+left+' '+mid+')');
  }
 }
 return {draw,dispose(){toggle.onclick=null;toggle.remove();layer.remove();}};
}
