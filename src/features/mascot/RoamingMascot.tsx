import React,{useEffect,useId,useRef,useState} from 'react';
import {useLocation} from 'react-router-dom';
import {useFeedback} from '../../components/ui/InteractionFeedback';
import {MascotArtwork,CatPrey} from './GeoMascot';
import {type PetMode,type PetEmotion,type PetPrey} from './mascotBrain';
import {attachRoamingPet,type PetRuntime} from './mascotRoaming';
import type {CatPose} from './catMotion';
import {useMascotPreference} from './MascotPreference';
import {isPetLessonRoute,petJoy,trackPetStudy,type PetJoy} from './mascotStudy';

export function RoamingMascot(){
  const {reducedMotion}=useFeedback(),{pathname}=useLocation(),{studyTime}=useMascotPreference(),id=useId();
  const [mode,setMode]=useState<PetMode>('roam'),[joy,setJoy]=useState<PetJoy>(()=>petJoy(studyTime.current)),[wave,setWave]=useState(-1),[message,setMessage]=useState(''),[pose,setPose]=useState<CatPose>(()=>isPetLessonRoute(pathname)?'study':'idle');
  const [emotion,setEmotion]=useState<PetEmotion>('grumpy'),[prey,setPrey]=useState<PetPrey['kind']|null>(null);
  const stage=useRef<HTMLDivElement>(null),actor=useRef<HTMLButtonElement>(null),runtime=useRef<PetRuntime|null>(null);
  useEffect(()=>{
    if(!stage.current||!actor.current)return;
    const pet=attachRoamingPet(stage.current,actor.current,reducedMotion,value=>{setMode(value);if(value==='greet')setWave(n=>n+1);},setPose,setEmotion,setPrey);runtime.current=pet;
    return()=>{pet.dispose();if(runtime.current===pet)runtime.current=null;};
  },[reducedMotion]);
  useEffect(()=>{runtime.current?.setLesson(isPetLessonRoute(pathname));},[pathname,reducedMotion]);
  useEffect(()=>{runtime.current?.setJoy(joy);},[joy,reducedMotion]);
  useEffect(()=>trackPetStudy(pathname,studyTime,setJoy),[pathname,studyTime]);
  useEffect(()=>{if(!message)return;const timer=window.setTimeout(()=>setMessage(''),4000);return()=>window.clearTimeout(timer);},[message,wave]);
  const play=()=>{
    const pet=runtime.current;if(!pet||pet.isLifted()||pet.suppressClick())return;
    const result=pet.action('play');setMessage(result.mode==='avoid'?'Mình cần yên tĩnh một lát. Bạn cứ học nhé.':'Lăn bóng nào! Mình chơi một lát rồi cùng học tiếp.');
  };
  return <div ref={stage} className="ge-may-stage" data-mode={mode} data-joy={joy} data-pose={pose} data-emotion={emotion} data-prey={prey??'none'} data-ge-no-feedback>
    <span className="ge-may-ball" aria-hidden="true"><span>✦</span></span>
    {prey&&<span className="ge-may-prey" aria-hidden="true"><CatPrey kind={prey}/></span>}
    <button ref={actor} type="button" className="ge-may-actor" aria-label="Mèo mướp khó tính — giữ và kéo để nhấc" aria-describedby={`${id}-help`} title="Giữ và kéo để nhấc; nhấp đúp hoặc nhấn P để chơi bóng" onDoubleClick={play}
      onClick={event=>{if(event.detail!==0&&runtime.current?.suppressClick())return;const response=runtime.current?.action('greet');if(response?.mode!=='avoid')setWave(n=>n+1);setMessage(response?.mode==='avoid'?'Mình cần yên tĩnh một lát. Bạn cứ học nhé.':joy===2?'Được rồi, mình vui đấy. Nhưng vẫn phải nghỉ mắt khi cần nhé!':joy===1?'Hừm… học chăm đấy. Mình thấy vui hơn một chút rồi.':'Chào bạn. Mình là mèo mướp hơi khó tính. Nhấc nhẹ thôi nhé!');}}
      onKeyDown={event=>{
        const directions:Record<string,[number,number]>={ArrowLeft:[-32,0],ArrowRight:[32,0],ArrowUp:[0,32],ArrowDown:[0,-32]};
        if(event.key.toLowerCase()==='p'&&!event.ctrlKey&&!event.metaKey&&!event.altKey){event.preventDefault();if(!event.repeat)play();}
        else if(directions[event.key]){event.preventDefault();runtime.current?.nudge(...directions[event.key]);}
        else if((event.key==='Enter'||event.key===' '||event.key==='Escape')&&runtime.current?.isLifted()){event.preventDefault();event.stopPropagation();runtime.current.drop();}
      }} onBlur={()=>{if(runtime.current?.isLifted())runtime.current.drop();}}>
      <span className="ge-may-facing"><span className="ge-may-body"><MascotArtwork greeting={wave} joy={joy} pose={pose} emotion={emotion}/></span></span>
    </button>
    {message&&<span className="ge-may-bubble" aria-hidden="true">{message}</span>}
    <span id={`${id}-help`} className="sr-only">Chạm để chào; nhấp đúp để chơi bóng. Khi mèo có tiêu điểm, nhấn P để chơi bóng. Giữ và kéo bằng chuột hoặc ngón tay để nhấc mèo. Thả từ cao để mèo bám, cào rồi trượt xuống và tiếp đất bằng bốn chân. Bàn phím: dùng phím mũi tên để nhấc và di chuyển, Enter hoặc Escape để thả. Ẩn hoặc hiện thú cưng bằng nút hình dấu chân trên đầu trang.</span>
    <span className="sr-only" role="status" aria-live="polite" aria-atomic="true">{message}</span>
  </div>;
}
