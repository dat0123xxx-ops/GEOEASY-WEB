import React,{createContext,useContext,useEffect,useRef,useState,type MutableRefObject,type ReactNode} from 'react';

export const MASCOT_ENABLED_KEY='geoeasy_mascot_enabled_v1';
export function readMascotEnabled():boolean {
  try{return typeof window==='undefined'||window.localStorage.getItem(MASCOT_ENABLED_KEY)!=='0';}catch{return true;}
}
interface MascotPreference {enabled:boolean;toggle:()=>void;studyTime:MutableRefObject<number>;}
const fallback: MascotPreference={enabled:true,toggle(){},studyTime:{current:0}};
const Context=createContext<MascotPreference>(fallback);
export function MascotPreferenceProvider({children}:{children:ReactNode}){
  const [enabled,setEnabled]=useState(readMascotEnabled),studyTime=useRef(0);
  useEffect(()=>{
    const sync=(event:StorageEvent)=>{if(event.key===MASCOT_ENABLED_KEY||event.key===null)setEnabled(readMascotEnabled());};
    window.addEventListener('storage',sync);return()=>window.removeEventListener('storage',sync);
  },[]);
  const toggle=()=>{const next=!enabled;try{window.localStorage.setItem(MASCOT_ENABLED_KEY,next?'1':'0');}catch{/* Remain usable when storage is blocked. */}setEnabled(next);};
  return <Context.Provider value={{enabled,toggle,studyTime}}>{children}</Context.Provider>;
}
export const useMascotPreference=()=>useContext(Context);
