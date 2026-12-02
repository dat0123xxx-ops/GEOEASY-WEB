import React,{useEffect,useId,useRef,useState} from 'react';
import {useFeedback} from '../../components/ui/InteractionFeedback';
import {attachMascotPointer} from './mascotPointer';

const greetings=['Chào bạn! Mình là Mây, rồng giấy địa cầu.','Mình đang nhìn theo con trỏ của bạn đấy!','Cùng khám phá một điều mới về Trái Đất nhé.','Chạm thêm một lần, mình chào bạn lần nữa!'];

export function MascotArtwork({greeting=-1,joy=0}:{greeting?:number;joy?:0|1|2}){
  return <svg viewBox="0 0 180 190" aria-hidden="true" focusable="false" className="ge-mascot-art">
    <ellipse cx="91" cy="176" rx="47" ry="6" fill="#1c1c1b" opacity=".12"/>
    <g stroke="#252824" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
      <g className="ge-mascot-tail"><path d="M115 151c27 10 43-5 39-26-2-9-9-15-17-13 9 7 7 16 0 18-9 2-13-5-23-4" fill="#8fa99b"/><path d="m138 111 12-5-2 13" fill="#d5bc7b"/></g>
      <path d="m48 113-18-13 2 22 19 8m78-17 19-13-2 22-20 8" fill="#e9e3d0"/>
      <path d="M55 107c-9 14-11 43-2 57 15 15 58 15 73 0 10-15 6-43-4-57Z" fill="#8fa99b"/>
      <path d="M67 119c-7 10-9 30-4 41 12 10 40 10 53 0 3-13 1-30-7-41Z" fill="#eee8d6"/>
      <path d="M54 158c-10 0-15 10-10 16h26l2-10m49-6c11-1 16 10 11 16h-26l-2-10" fill="#8fa99b"/>
      <path d="M53 170v4m9-4v4m54-4v4m8-4v4" fill="none"/>
      <path d="M53 119c-14 0-18 15-9 20 6 3 12-2 15-8" fill="#8fa99b"/>
      <g key={greeting} className={greeting>=0?'ge-mascot-arm ge-mascot-wave':'ge-mascot-arm'}><path d="M123 119c16-5 22 9 14 16-5 5-12 0-16-6" fill="#8fa99b"/><path d="m137 121 3 3m-8-1 3 3" fill="none"/></g>
      <g className="ge-mascot-head">
        <path d="M58 51 47 33l-7 2m81 16 12-18 7 2M48 34l1-10m83 10-1-10" fill="none" stroke="#b39558" strokeWidth="5"/>
        <path d="M58 65 39 48c-6 15 1 25 13 27m72-10 18-17c7 15-1 25-12 27" fill="#8fa99b"/>
        <path d="m49 56 7 12m77-12-7 12" stroke="#eee8d6" strokeWidth="4"/>
        <path d="M49 81c0-29 18-43 42-43s43 15 43 43c0 25-17 38-43 38S49 105 49 81Z" fill="#a6bcb0"/>
        <path d="M61 78c9-9 21-9 30-3 9-6 22-6 30 3 6 10 2 24-7 30-13 10-33 10-46 0-9-7-13-20-7-30Z" fill="#eee8d6" stroke="none"/>
        <path d="m91 47 6 8-6 7-6-7Z" fill="#d5bc7b" strokeWidth="1.8"/>
        <g className="ge-mascot-eyes"><circle cx="74" cy="85" r="4.6" fill="#252824" stroke="none"/><circle cx="108" cy="85" r="4.6" fill="#252824" stroke="none"/><circle cx="72.8" cy="83.7" r="1.35" fill="#fff" stroke="none"/><circle cx="106.8" cy="83.7" r="1.35" fill="#fff" stroke="none"/></g>
        <ellipse cx="63" cy="97" rx="7" ry="4" fill="#cf9682" opacity=".6" stroke="none"/><ellipse cx="120" cy="97" rx="7" ry="4" fill="#cf9682" opacity=".6" stroke="none"/>
        <path d="m87 96 4 2 4-2M54 96l-12-2m14 8-11 3m85-9 12-2m-14 8 11 3" fill="none" strokeWidth="2"/>
        <path d={joy===0?'M82 103q9 9 18 0':joy===1?'M80 102q11 15 22 0q-11 5-22 0Z':'M78 101q13 21 26 0q-13 7-26 0Z'} fill={joy===0?'none':'#cf9682'} strokeWidth="2"/>
      </g>
      <g fill="none" strokeWidth="1.3"><circle cx="90" cy="139" r="13" fill="#d5bc7b"/><ellipse cx="90" cy="139" rx="5" ry="13"/><path d="M77 139h26m-24-6h22m-22 12h22"/></g>
    </g>
  </svg>;
}

export function GeoMascot(){
  const {reducedMotion}=useFeedback(),[greeting,setGreeting]=useState(-1);
  const portrait=useRef<HTMLButtonElement>(null),id=useId();
  useEffect(()=>{if(portrait.current&&!reducedMotion)return attachMascotPointer(portrait.current);},[reducedMotion]);
  return <figure className="ge-mascot" aria-labelledby={`${id}-name`} onKeyDown={event=>{if(event.key==='Escape')setGreeting(-1);}}>
    <button ref={portrait} type="button" className="ge-mascot-button" data-ge-no-feedback aria-label="Chào Mây — linh thú đồng hành" aria-describedby={`${id}-help`} onClick={()=>setGreeting(value=>(value+1)%greetings.length)}><MascotArtwork greeting={greeting}/></button>
    <figcaption id={`${id}-name`} className="ge-mascot-caption"><strong>Mây</strong><span>RỒNG GIẤY ĐỊA CẦU</span></figcaption>
    <div className="ge-mascot-speech"><p id={`${id}-help`} hidden={greeting>=0}>Rê chuột để Mây nhìn theo. Bấm hoặc chạm để chào!</p><p role="status" aria-live="polite" aria-atomic="true">{greeting>=0?greetings[greeting]:''}</p></div>
  </figure>;
}
