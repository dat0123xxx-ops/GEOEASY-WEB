/** Paint into the cached ground layer only. All positions come from the scene's projection. */
export function tree(c:CanvasRenderingContext2D,x:number,y:number,size:number,seed:number,broad:boolean,overhead=false){
 const ellipse=(dx:number,dy:number,rx:number,ry:number,ink:string)=>{
  c.beginPath();c.ellipse(x+size*dx,y+size*dy,size*rx,size*ry,0,0,Math.PI*2);c.fillStyle=ink;c.fill();
 };
 ellipse(.13,.03,.45,.096,'#10291f4d');
 const sun=Math.sin(seed*8)>.25;
 const low=sun?'#345831':'#114937',middle=sun?'#64913a':'#24724a',top=sun?'#abd45a':'#71b95e';
 if(!overhead){
  c.fillStyle='#5e3b26';c.fillRect(x-size*.044,y-size*.56,size*.088,size*.58);
  c.fillStyle='#a17f47';c.fillRect(x-size*.043,y-size*.56,size*.031,size*.53);
 }
 if(broad||overhead){
  const base=overhead?0:-.56;
  ellipse(.012,base,.4,.36,low);
  for(let j=0;j<7;j++){
   const a=j*2.399+seed,dx=.237*Math.cos(a),dy=.21*Math.sin(a);
   ellipse(dx,base+dy,.186,.178,dy+dx*.48<.055?middle:low);
  }
  ellipse(-.07,base-.092,.28,.234,middle);
  ellipse(-.143,base-.22,.19,.148,top);
  ellipse(-.252,base-.157,.115,.082,top);
  ellipse(.063,base-.258,.095,.077,top);
 }else{
  for(let i=0;i<3;i++){
   const width=size*(.35-.068*i),base=y-size*(.2+i*.195);
   for(const side of [-1,1]){
    c.beginPath();c.moveTo(x,base-.538*size);
    for(let j=1;j<=4;j++){
     const u=j/4;
     c.lineTo(x+side*width*u,base-.53*size*(1-u));
     c.lineTo(x+side*width*u*.55,base-.52*size*(1-u)-.013*size);
    }
    c.lineTo(x,base+.045*size);c.closePath();
    c.fillStyle=side>0?low:i===2?top:middle;c.fill();
   }
  }
 }
}
export function sunTrail(c:CanvasRenderingContext2D,x:number,y:number,width:number,depth:number){
 c.save();
 const gold=c.createRadialGradient(x,y,0,x,y,depth);
 gold.addColorStop(0,'#fff4c05c');gold.addColorStop(1,'#ffe4a500');
 c.fillStyle=gold;c.fillRect(x-width,y-depth,2*width,2*depth);
 for(let i=1;i<=56;i++){
  const k=i/56,dy=depth*(2*k-1),a=1-Math.abs(2*k-1);
  c.fillStyle=i%4?'#fff4cc99':'#fffde6e0';
  c.fillRect(x+Math.sin(i*5.7)*width*(.35+k*.55)*a,y+dy,(.03+.22*a)*width,.6+k);
 }
 c.restore();
}
