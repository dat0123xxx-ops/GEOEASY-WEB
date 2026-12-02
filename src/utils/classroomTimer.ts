export const CLASSROOM_TIMER_KEY='geoeasy_classroom_timer_v1';
export type ClassroomTimer={minutes:number;remainingMs:number;deadline:number|null;phase:'ready'|'running'|'paused'|'finished'};

export function timerMinutes(value:string):number|null{
  if(!value.trim())return null;
  const n=Number(value);
  return Number.isInteger(n)&&n>=5&&n<=180?n:null;
}

export function newClassroomTimer(minutes=45):ClassroomTimer{
  return {minutes,remainingMs:minutes*60_000,deadline:null,phase:'ready'};
}

export function timerRemaining(state:ClassroomTimer,now:number):number{
  return state.phase==='running'&&state.deadline!==null?Math.max(0,Math.min(state.remainingMs,state.deadline-now)):state.remainingMs;
}

export function runClassroomTimer(state:ClassroomTimer,now:number):ClassroomTimer{
  if(state.phase==='running'||state.remainingMs<=0)return state;
  return {...state,deadline:now+state.remainingMs,phase:'running'};
}

export function pauseClassroomTimer(state:ClassroomTimer,now:number):ClassroomTimer{
  if(state.phase!=='running')return state;
  const remainingMs=timerRemaining(state,now);
  return {...state,remainingMs,deadline:null,phase:remainingMs>0?'paused':'finished'};
}

export function formatClassroomTime(ms:number):string{
  const seconds=Math.ceil(Math.max(0,ms)/1000);
  return [Math.floor(seconds/3600),Math.floor(seconds/60)%60,seconds%60].map(n=>String(n).padStart(2,'0')).join(':');
}

export function restoreClassroomTimer(raw:string|null,now:number):ClassroomTimer{
  try{
    const s=raw?JSON.parse(raw):null;
    if(!s||s.version!==1||typeof s.minutes!=='number'||timerMinutes(String(s.minutes))===null
      ||!Number.isFinite(s.remainingMs)||s.remainingMs<0||s.remainingMs>s.minutes*60_000
      ||!['ready','running','paused','finished'].includes(s.phase))return newClassroomTimer();
    if(s.phase==='running'){
      if(!Number.isFinite(s.deadline)||s.deadline<=0||s.remainingMs<=0)return newClassroomTimer();
      if(timerRemaining(s,now)===0)return {minutes:s.minutes,remainingMs:0,deadline:null,phase:'finished'};
    }else if(s.deadline!==null||(s.phase==='ready'&&s.remainingMs!==s.minutes*60_000)
      ||(s.phase==='paused'&&s.remainingMs===0)||(s.phase==='finished'&&s.remainingMs!==0))return newClassroomTimer();
    return {minutes:s.minutes,remainingMs:s.remainingMs,deadline:s.deadline,phase:s.phase};
  }catch{return newClassroomTimer();}
}
