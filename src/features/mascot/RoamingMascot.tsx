import React,{useEffect,useId,useRef,useState} from 'react';
import {useLocation} from 'react-router-dom';
import {useFeedback} from '../../components/ui/InteractionFeedback';
import {MascotArtwork} from './GeoMascot';
import {parsePetCommand,petContext,petLabels,petReply,type PetAction,type PetMode} from './mascotBrain';
import {attachRoamingPet,type PetRuntime} from './mascotRoaming';

export function RoamingMascot(){
  const {reducedMotion}=useFeedback(),{pathname}=useLocation(),id=useId();
  const [open,setOpen]=useState(false),[mode,setMode]=useState<PetMode>('roam'),[message,setMessage]=useState(''),[command,setCommand]=useState(''),[wave,setWave]=useState(-1);
  const stage=useRef<HTMLDivElement>(null),actor=useRef<HTMLButtonElement>(null),runtime=useRef<PetRuntime|null>(null),panel=useRef<HTMLElement>(null),openRef=useRef(open);
  openRef.current=open;
  useEffect(()=>{
    if(!stage.current||!actor.current)return;
    const pet=attachRoamingPet(stage.current,actor.current,reducedMotion,setMode);runtime.current=pet;pet.engage(openRef.current);
    return()=>{pet.dispose();if(runtime.current===pet)runtime.current=null;};
  },[reducedMotion]);
  useEffect(()=>{runtime.current?.engage(open||document.activeElement===actor.current);},[open]);
  useEffect(()=>{setOpen(false);setCommand('');setMessage('');},[pathname]);
  const act=(action:PetAction)=>{
    const next=runtime.current?.action(action);if(next)setMessage(petReply(action,next));
    if(action!=='greet')runtime.current?.engage(false);
    if(action==='greet')setWave(value=>value+1);
  };
  const close=()=>{setOpen(false);actor.current?.focus({preventScroll:true});};
  const toggle=()=>{if(open){close();return;}act('greet');setOpen(true);};
  return <div ref={stage} className="ge-may-stage" data-mode={mode} data-ge-no-feedback onKeyDown={event=>{if(event.key==='Escape'&&open){event.stopPropagation();close();}}}>
    <span className="ge-may-ball" aria-hidden="true"><span>✦</span></span>
    <button ref={actor} type="button" className="ge-may-actor" aria-label="Mây — mở tương tác với thú cưng" aria-expanded={open} aria-controls={`${id}-panel`}
      onClick={toggle} onPointerEnter={()=>runtime.current?.engage(true)} onPointerLeave={()=>{if(!open&&!actor.current?.matches(':focus'))runtime.current?.engage(false);}}
      onFocus={()=>runtime.current?.engage(true)} onBlur={event=>{if(!open&&!stage.current?.contains(event.relatedTarget))runtime.current?.engage(false);}}>
      <span className="ge-may-facing"><span className="ge-may-body"><MascotArtwork greeting={wave}/></span></span>
      <span className="ge-may-name" aria-hidden="true">Mây <span>· {petLabels[mode]}</span></span>
    </button>
    {open&&<section ref={panel} id={`${id}-panel`} className="ge-may-panel" aria-labelledby={`${id}-title`}>
      <div className="ge-may-panel-heading"><h2 id={`${id}-title`}>Một chút cùng Mây</h2><button type="button" onClick={close} aria-label="Đóng bảng tương tác với Mây">×</button></div>
      <p className="ge-may-context">{petContext(pathname)}</p>
      <p className="ge-may-reply" role="status" aria-live="polite" aria-atomic="true">{message}</p>
      <div className="ge-may-actions">
        <button type="button" onClick={()=>act('come')}>Lại đây</button>
        <button type="button" onClick={()=>act('play')}>Chơi bóng</button>
        <button type="button" onClick={()=>act('rest')}>Nghỉ chút</button>
        <button type="button" onClick={()=>act('greet')}>Vuốt ve</button>
      </div>
      <form onSubmit={event=>{event.preventDefault();const action=parsePetCommand(command);if(action)act(action);else setMessage('Mình hiểu vài lệnh ngắn: “lại đây”, “chơi bóng”, “nghỉ chút”, “chào Mây”. Bạn thử một lệnh nhé!');setCommand('');}}>
        <label htmlFor={`${id}-command`}>Nói với Mây</label>
        <div className="ge-may-command"><input id={`${id}-command`} value={command} maxLength={160} autoComplete="off" placeholder="Ví dụ: chào Mây" onChange={event=>setCommand(event.target.value)}/><button type="submit" disabled={!command.trim()}>Gửi</button></div>
      </form>
      <p className="ge-may-note">Hành vi tự động, hiểu lệnh ngắn. Ghi nhớ trong phiên, không phải AI hội thoại.</p>
    </section>}
  </div>;
}
