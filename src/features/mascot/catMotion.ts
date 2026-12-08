export type CatPose='idle'|'scratch'|'land'|'study'|'sleep'|'crouch'|'pounce'|'stretch'|'groom'|'roll'|'yawn';
export type CatPhase='ground'|'held'|'scratch'|'slide'|'fall'|'land';
export interface CatMotion {phase:CatPhase;height:number;velocity:number;ageMs:number;landed:boolean;}
const clean=(n:number)=>Number.isFinite(n)?Math.max(0,n):0;
export function releaseCat(height:number,reduced=false):CatMotion {
  const h=clean(height),ground=reduced||h===0;
  return {phase:ground?'ground':h>=96?'scratch':'fall',height:ground?0:h,velocity:0,ageMs:0,landed:ground};
}
/** Decorative wall friction, then a feet-first fall and one soft landing, with no rebound. */
export function stepCatMotion(previous:CatMotion,elapsedMs:number):CatMotion {
  if(previous.phase==='ground'||previous.phase==='held')return previous;
  let s={...previous},remaining=Math.min(100,clean(elapsedMs));
  while(remaining>0&&s.phase!=='ground'){
    const ms=Math.min(remaining,1000/120),dt=ms/1000;remaining-=ms;s.ageMs+=ms;
    if(s.phase==='land'){
      if(s.ageMs>=500)s={...releaseCat(0)};
      continue;
    }
    if(s.phase==='scratch'){
      s.height=Math.max(0,s.height-4*dt);s.velocity=4;
      if(s.ageMs>=1050)s={...s,phase:'slide',ageMs:0};
    }else if(s.phase==='slide'){
      s.velocity=Math.min(55,s.velocity+32*dt);s.height=Math.max(0,s.height-s.velocity*dt);
      if(s.ageMs>=1300||s.height<72)s={...s,phase:'fall',ageMs:0};
    }else{
      s.height=Math.max(0,s.height-s.velocity*dt-700*dt*dt);s.velocity=Math.min(1100,s.velocity+1400*dt);
    }
    if(s.height===0)s={...s,phase:'land',velocity:0,ageMs:0};
  }
  return s;
}
export function catPose(motion:CatMotion,lesson:boolean):CatPose {
  if(motion.phase==='scratch'||motion.phase==='slide')return 'scratch';
  if(motion.phase==='fall'||motion.phase==='land')return 'land';
  return motion.phase==='ground'&&lesson?'study':'idle';
}
