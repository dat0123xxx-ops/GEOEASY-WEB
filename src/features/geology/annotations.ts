import {bedrock,calcite,cave,drop,fractX,horizon,mineral,phaseAt,soil,solute,surface,type Camera,type Point} from './geometry';
import {line,spot,type Pen} from './drawing';

export type Label={top:boolean;point:Point;text:string;ink:string};
export function labels(cam:Camera,t:number,alt:boolean):Label[]{
  const {p,mode}=cam, stage=phaseAt(t);
  const blue='#6ae6f1',gold='#ffd282';
  const above=(point:Point,text:string,ink=blue)=>({top:true,point,text,ink});
  const below=(point:Point,text:string,ink=gold)=>({top:false,point,text,ink});
  if(cam.kind==='feralit'){
    const {weathered:u}=soil(t,alt);
    const at=(n:number)=>p(...solute(n,t,alt));
    if(stage===0)return [
      above(p(-235,22),'Tầng mặt',gold),above(p(218,horizon(218,u)+19),'Đá phong hóa'),
      below(p(-120,bedrock(-120,u)+55),'Đá gốc'),
    ];
    if(stage===1)return [
      above(p(-376,45),'Nước thấm'),above(at(16),'Chất dễ tan','#ddffff'),
      below(p(104,bedrock(104,.11)),'Ranh giới ban đầu'),
    ];
    return [
      above(p(-223,14),'Tầng mặt',gold),above(p(...mineral(12)),'Hợp chất Fe, Al',gold),
      below(p(-182,horizon(-182,u)-20),alt?'Ít rửa trôi':'Tầng đỏ vàng'),
      below(p(238,bedrock(238,u)+30),'Đá gốc'),
    ];
  }
  const {opening,growth,drained}=cave(t,alt);
  const centre=calcite(3,growth),left=calcite(1,growth),right=calcite(4,growth);
  if(stage<2){
    return [
      ...(mode==='inside'?[]:[above(p(-208,surface('karst',-208)),'Phễu hút'),above(p(247,65),'Đá vôi',gold)]),
      below(p(fractX(78),78),'Khe nứt',blue),
      below(p(45,218),opening>.6?'Hang động':'Dòng ngầm',blue),
    ];
  }
  if(alt||growth<.073)return [
    above(p(-160,left.top),'Nước nhỏ giọt'),
    below(p(139,right.base-7),drained<.95?'Mực nước hạ':'Nền hang',gold),
  ];
  const bead=drop(3,t,growth);
  return [
    above(p(left.x,left.top+(left.tip-left.top)*.54),'Thạch nhũ',gold),
    ...(centre.joined?[above(p(centre.x,centre.tip),'Cột đá',gold)]:[]),
    below(p(right.x,right.base+(right.mound-right.base)*.52),'Măng đá',gold),
    ...(bead.visible?[below(p(bead.x,bead.y),'Giọt nước',blue)]:[]),
  ];
}
export function drawLabels(c:Pen,cam:Camera,t:number,alt:boolean){
  const all=labels(cam,t,alt);
  const {w,h}=cam;
  c.save();
  c.font='600 14px "Be Vietnam Pro", sans-serif';c.textAlign='center';c.textBaseline='middle';
  for(const top of [true,false]){
    const row=all.filter(l=>l.top===top).sort((l,r)=>l.point[0]-r.point[0]);
    row.forEach(({text,ink,point},i)=>{
      const [x,y]=point;
      const width=Math.min(w/row.length-9,c.measureText(text).width+22);
      const cy=top?20:h-20;
      const cx=w/row.length*(i+.5);
      const leader:Point[]=[[cx,cy],[cx,cy+(top?19:-19)],[x,y]];
      line(c,leader,'#102734aa',3.4);line(c,leader,ink,1.7);
      spot(c,x,y,5.3,5.3,'#0f2436');spot(c,x,y,3.6,3.6,ink);
      c.fillStyle='#0b2637f7';
      c.beginPath();c.roundRect(cx-width/2,cy-14,width,28,9);c.fill();
      c.strokeStyle=ink;c.lineWidth=1.1;c.stroke();
      c.fillStyle='#fff';c.fillText(text,cx,cy+.5,width-10);
    });
  }
  c.restore();
}
