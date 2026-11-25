import {useEffect,useRef,useState} from 'react';
import {EarthModuleId} from '../../types/earthSystems';
import {clearEarthSession,createEarthState,readEarthSession,saveEarthSession} from '../../utils/earthLearningSession';

function sessionStore(){try{return window.sessionStorage;}catch{return undefined;}}
export function useEarthSession(module:EarthModuleId,focus?:string,lessonId?:string){
  const [state,setState]=useState(()=>readEarthSession(sessionStore(),module,lessonId,focus));
  const [remembered,setRemembered]=useState(false);
  const latest=useRef(state),timer=useRef<ReturnType<typeof setTimeout>|null>(null);latest.current=state;
  useEffect(()=>{if(timer.current===null)timer.current=setTimeout(()=>{timer.current=null;setRemembered(saveEarthSession(sessionStore(),latest.current,lessonId));},750);},[state,lessonId]);
  useEffect(()=>{const flush=()=>{if(timer.current!==null){clearTimeout(timer.current);timer.current=null;}saveEarthSession(sessionStore(),latest.current,lessonId);};const hide=()=>{if(document.hidden)flush();};if(typeof document!=='undefined')document.addEventListener('visibilitychange',hide);return()=>{flush();if(typeof document!=='undefined')document.removeEventListener('visibilitychange',hide);};},[lessonId,module]);
  const reset=()=>{clearEarthSession(sessionStore(),module,lessonId);setState(createEarthState(module,focus));};
  return {state,setState,reset,remembered};
}
