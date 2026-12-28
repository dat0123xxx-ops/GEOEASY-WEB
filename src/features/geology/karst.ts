import {bottom,calcite,cave,caveBounds,chamberWidth,drop,edge,fractX,mix,seam,seed,surface,vents,type Camera,type Point} from './geometry';
import {across,face,fade,fill,glow,line,path,rain,sample,side,spot,type Pen} from './drawing';

const {sin,cos}=Math;
function limestone(c:Pen,open:number){
  c.fillStyle=fade(c,-30,390,'#8f9c94','#697c7b','#435a60','#566665');
  c.fillRect(-edge,-40,edge*2,bottom+40);
  for(let i=0;i<17;i++){
    const y=i*26-21;
    const bed=(x:number)=>y+6*sin(x*.012+i*.2)+5*cos(x*.032)+1.8*sin(.13*x);
    const contour=across(bed);
    line(c,contour,'#1f38436e',5);
    line(c,across(x=>bed(x)+3),'#e5dcc482',1.9);
    for(let j=0;j<12;j++){
      const x=-450+80*j+32*seed(j+25*i),dir=j%2?1:-1,v=bed(x);
      line(c,[[x,v],[x-dir*8,v+11],[x-dir*3,v+25]],'#182d348c',1.6+seed(i+j)*1.6);
      fill(c,[[x-dir*8,v+11],[x+dir*31,v+21],[x-dir*3,v+25]],'#f2efed17');
    }
  }
  for(let j=0;j<540;j++){
    const x=seed(j*2)*900-450,y=seed(j*2+1)*390,r=seed(j)*9+2;
    line(c,[[x-r,y],[x+r,y+1.8*sin(x*.05)]],j%2?'#111a2133':'#ebf2d12b',1+seed(j*5));
  }
  fill(c,[...across(x=>surface('karst',x)+13),[edge,-35],[-edge,-35]],'#64422b');
  line(c,across(x=>surface('karst',x)+6),'#866044',6);
  line(c,across(x=>surface('karst',x)),'#4c8934',9);
  const shaft=sample(57,u=>{
    const y=mix(surface('karst',-208),seam(-204),u);
    return [fractX(y),y];
  });
  line(c,shaft,'#192f34',6+open*14);
  const joint=across(x=>seam(x));
  line(c,joint,'#1c3740',4+open*12);
}

function crystal(c:Pen,x:number,y:number,tip:number,r:number,main:boolean,neck=0){
  const h=tip-y;
  if(Math.abs(h)<.45)return;
  const down=h>0;
  const width=(u:number)=>r*((down?.06+.94*(1-u)**1.72:.07+.93*(1-u)**.58)+neck*u)*(.98+.055*cos(u*26+x)+.035*sin(u*44));
  const rim=(k:number)=>sample(26,u=>[x+k*width(u),y+h*u]);
  const contour:Point[]=[...rim(-1),...rim(1).reverse()];
  const g=c.createLinearGradient(x-r,y,x+r,y);
  g.addColorStop(0,'#855448');g.addColorStop(.26,'#d99151');
  g.addColorStop(.42,main?'#fff3bf':'#ffe7a7');g.addColorStop(.72,'#d2965a');g.addColorStop(1,'#704037');
  fill(c,contour,g);
  c.save();path(c,contour);c.clip();
  for(let i=-4;i<=4;i++){
    line(c,sample(21,u=>[x+width(u)*(.195*i+.025*sin(u*27+i)),y+h*u]),i%2?'#75453885':'#ffffce8c',r*.065);
  }
  c.restore();
  if(!down&&!neck)spot(c,x,tip,r*.081,1.3,'#fff2c8');
}
function drip(c:Pen,floor:number,{x,y,u,visible}:ReturnType<typeof drop>){
  if(!visible)return;
  if(u<.915){
    const r=Math.min(4.8,2.4+u*6);
    glow(c,x,y,15,'#5efcffad');
    fill(c,[[x,y-r*1.7],[x-r,y],[x+r,y]],'#a8faff');
    spot(c,x,y,r,r,'#9ef5ff');spot(c,x-1,y-1,r*.43,r*.45,'#ffffff');
  }else{
    const spread=(u-.915)*113;
    c.beginPath();c.ellipse(x,floor,spread+2,spread*.3+1,0,0,Math.PI*2);
    c.lineWidth=1.5;c.strokeStyle='#c5ffff';c.stroke();
  }
}

function formation(c:Pen,t:number,growth:number,drained:number,retained:boolean) {
  if(drained<.95)return;
  for(let i=0;i<vents.length;i++){
    const {x,top,base,tip,mound,length,joined}=calcite(i,growth);
    const r=(i===3?37:27)*Math.sqrt(length);
    if(r>0){
      const neck=joined?.19+3.8*(growth-.93):0;
      spot(c,x,base-2,r*1.4,r*.28,'#050d17a6');
      crystal(c,x,top-9,tip+(joined?1:0),r,i===3,neck);
      crystal(c,x,base+6,mound,r*1.03,i===3,neck);
      for(const k of [-1,1]){
        crystal(c,x+k*r*.67,top-7,top+(tip-top)*.42,r*.38,false);
        if(length>.32)crystal(c,x+k*r*.71,base+5,base+(mound-base)*.32,r*.43,false);
      }
    }
    if(!joined)drip(c,mound,drop(i,t,growth));
    if(!retained&&!joined&&length>.015){
      for(let j=0;j<3;j++){
        const v=(t*15+j/3+i*.3)%1;
        c.globalAlpha=1-v;
        spot(c,x+(j%2?-1:1)*(7+14*v),tip-21*v,1.6+v*1.3,1.6+v*1.3,'#fff4c5');
      }
      c.globalAlpha=1;
    }
  }
}

export function drawKarst(c:Pen,cam:Camera,t:number,retained:boolean){
  const {opening:o,drained,growth}=cave(t,retained);
  side(c,cam,0,0);
  c.save();face(c,cam);limestone(c,o);
  const half=chamberWidth(o);
  const rim=(k:number)=>sample(171,u=>{
    const x=(2*u-1)*half;return [x,caveBounds(x,o)[k]];
  });
  const hole=[...rim(0),...rim(1).reverse()];
  fill(c,hole,'#102b3a',5);
  c.save();path(c,hole);c.clip();
  c.fillStyle=fade(c,106,336,'#0c1b29','#173448','#164454','#1d323c','#062731');
  c.fillRect(-edge,65,edge*2,300);
  glow(c,-202,253,167,'#1ad1cb8c');glow(c,140,155,204,'#eeb8777c');
  // Recessed layers offset with the camera, clipped by the mouth of the cave.
  c.save();c.translate(80*cam.b,-25*cam.d);
  for(let i=0;i<6;i++){
    const scale=.44+.09*i;
    const pts=sample(105,u=>{
      const x=half*(u*2-1);
      const [a,b]=caveBounds(x,o);
      return [x,mix(a,b,.49-.455*scale+.052*sin(13*u+i)+.025*seed(12*u+i))];
    });
    fill(c,[...pts,[half,38],[-half,38]],'#081c2880');
    line(c,pts,'#99ccbb38',1.7);
  }
  for(let i=0;i<26;i++){
    const x=seed(i+6)*720-360;
    const y=287+seed(i)*42;
    fill(c,[[x-43,341],[x-28,y+8],[x-7,y-3],[x+32,y+5],[x+43,339]],'#0c2633c9');
  }
  c.restore();
  for(let i=0;i<15;i++){
    const x=seed(i+43)*690-345;
    if(!retained&&growth>0){
      const [a,b]=caveBounds(x,1);
      c.globalAlpha=.35;
      crystal(c,x,a-4,a+(b-a)*.24*growth,15*Math.sqrt(growth),false);
      c.globalAlpha=1;
    }
  }
  const waterline=mix(78,363,drained);
  c.fillStyle=fade(c,waterline,waterline+230,'#1496a9c4','#075775cd','#063458db');
  c.fillRect(-edge,waterline,edge*2,300);
  line(c,[[-edge,waterline],[edge,waterline]],'#a4eff5',3);
  for(let i=0;i<87;i++){
    const x=((t*1150+i*59)%842)-421,y=121+seed(i+6)*212;
    if(y>waterline)line(c,[[x,y],[x+seed(i)*26+4,y+sin(x*.072)]],'#bcf8ff80',1.65);
  }
  formation(c,t,growth,drained,retained);
  c.restore();
  line(c,rim(0),'#d9d6ae87',2.7);line(c,rim(1),'#092935a8',4.3);
  // Water leaves the widening conduit, then a separate drip-fed vadose chamber is exposed.
  if(drained<1){
    const tunnel=sample(108,u=>{const x=mix(-204,edge,u);return [x,seam(x)];});
    c.globalAlpha=1-drained;
    line(c,tunnel,'#0b8fab',4+o*6);c.setLineDash([15,23]);c.lineDashOffset=-t*1810;
    line(c,tunnel,'#94f5ff',3.1);c.setLineDash([]);c.globalAlpha=1;
  }
  for(const [i,x] of vents.entries()){
    if(t<.36)continue;
    const end=caveBounds(x,o)[0],start=surface('karst',x);
    const track=sample(30,u=>[x+(sin(i+u*13)*6+sin(u*47)*2)*sin(Math.PI*u),mix(start,end,u)]);
    line(c,track,'#1c353c9e',2.9);
    if(drained>.9){
      c.setLineDash([7,13]);c.lineDashOffset=-t*800-i*7;line(c,track,'#88f0ffee',2.3);c.setLineDash([]);
    }
  }
  const start=surface('karst',-205),end=half>204?caveBounds(-204,o)[0]:seam(-204);
  const shaft=sample(45,u=>{const y=mix(start,end,u);return [fractX(y),y];});
  c.globalAlpha=1-.72*drained;
  line(c,shaft,'#052f40',6+o*7);line(c,shaft,'#18a3be',3+o*5);
  c.setLineDash([11,14]);c.lineDashOffset=-t*1120;
  line(c,shaft,'#ccfcfd',3.3);c.setLineDash([]);c.globalAlpha=1;
  c.restore();rain(c,cam,t);
}
