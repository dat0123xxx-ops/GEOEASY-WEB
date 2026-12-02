export interface PetFall {height:number;velocity:number;bounces:number;landed:boolean;}
const finite=(value:number,fallback=0)=>Number.isFinite(value)?value:fallback;
export function clampPetLift(height:number,maxHeight:number){return Math.max(0,Math.min(Math.max(0,finite(maxHeight)),finite(height)));}
export function releasePet(height:number,reduced=false):PetFall {
  const h=Math.max(0,finite(height));return {height:reduced?0:h,velocity:0,bounces:0,landed:reduced||h===0};
}
/** Decorative px physics, capped and substepped: never advances a hidden-tab time jump. */
export function fallPet(previous:PetFall,elapsedMs:number):PetFall {
  if(previous.landed)return previous;
  let s={...previous},remaining=Math.max(0,Math.min(100,finite(elapsedMs)))/1000;
  while(remaining>0&&!s.landed){
    const dt=Math.min(remaining,1/120);remaining-=dt;
    s.height=Math.max(0,finite(s.height));s.velocity=Math.max(-1300,Math.min(1300,finite(s.velocity)));
    const height=s.height-s.velocity*dt-900*dt*dt;
    s.velocity=Math.min(1300,s.velocity+1800*dt);
    if(height<=0){s.height=0;s.bounces++;
      if(s.bounces>=2||Math.abs(s.velocity)<170){s.velocity=0;s.landed=true;}
      else s.velocity=-s.velocity*.24;
    }else s.height=height;
  }
  return s;
}
