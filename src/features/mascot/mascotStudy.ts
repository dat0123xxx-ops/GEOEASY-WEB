export type PetJoy=0|1|2;
export const MAX_PET_JOY_TIME=8*60*1000;
export const petJoy=(milliseconds:number):PetJoy=>milliseconds>=MAX_PET_JOY_TIME?2:milliseconds>=2*60*1000?1:0;
export function isPetLessonRoute(path:string){return /^\/(?:lop\/(?:6|7|8|9|10|11|12)\/[^/]+|bai-hoc\/[^/]+)\/?$/.test(path);}
export function isPetStudyRoute(path:string){return /^\/(lop\/(6|7|8|9|10|11|12)(\/|$)|bai-hoc\/|on-tap(?:\/|$)|atlat(?:\/|$)|trai-dat-3d(?:\/|$)|mo-hinh-3d\/|thuc-hanh\/)/.test(path);}
/** Counts foreground time only, with no assessment, stored profile or penalty for breaks. */
export function trackPetStudy(path:string,memory:{current:number},onJoy:(joy:PetJoy)=>void):()=>void {
  let disposed=false,last=performance.now(),active=isPetStudyRoute(path)&&!document.hidden&&document.hasFocus(),reported=petJoy(memory.current);
  onJoy(reported);
  const collect=(notify:boolean)=>{
    if(disposed)return;
    const time=performance.now(),delta=Math.max(0,Math.min(30000,time-last));last=time;
    if(active)memory.current=Math.min(MAX_PET_JOY_TIME,Math.max(0,memory.current)+delta);
    active=isPetStudyRoute(path)&&!document.hidden&&document.hasFocus();
    const joy=petJoy(memory.current);if(joy!==reported){reported=joy;if(notify)onJoy(joy);}
  };
  const flush=()=>collect(true);
  const timer=window.setInterval(flush,15000);
  document.addEventListener('visibilitychange',flush);window.addEventListener('blur',flush);window.addEventListener('focus',flush);
  return()=>{if(disposed)return;collect(false);disposed=true;window.clearInterval(timer);document.removeEventListener('visibilitychange',flush);window.removeEventListener('blur',flush);window.removeEventListener('focus',flush);};
}
