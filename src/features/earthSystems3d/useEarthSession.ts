import {useEffect,useState} from 'react';
import {EarthModuleId} from '../../types/earthSystems';
import {clearEarthSession,createEarthState,readEarthSession,saveEarthSession} from '../../utils/earthLearningSession';

function sessionStore(){try{return window.sessionStorage;}catch{return undefined;}}
export function useEarthSession(module:EarthModuleId,focus?:string,lessonId?:string){
  const [state,setState]=useState(()=>readEarthSession(sessionStore(),module,lessonId,focus));
  const [remembered,setRemembered]=useState(false);
  useEffect(()=>{setRemembered(saveEarthSession(sessionStore(),state,lessonId));},[state,lessonId]);
  const reset=()=>{clearEarthSession(sessionStore(),module,lessonId);setState(createEarthState(module,focus));};
  return {state,setState,reset,remembered};
}
