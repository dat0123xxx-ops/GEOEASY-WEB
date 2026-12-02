import React,{useEffect,useId,useRef,useState} from 'react';
import {useFeedback} from '../../components/ui/InteractionFeedback';
import type {CatPose} from './catMotion';
import {attachMascotPointer} from './mascotPointer';

const greetings=['Chào bạn! Mình là mèo mướp hơi khó tính.','Hừm… con trỏ chạy đâu, mắt mình theo đó.','Cứ học đi. Mình ngồi canh Trái Đất cho.','Chạm nữa à? Được rồi, chào thêm lần nữa.'];

function CatFace({joy=0}:{joy?:0|1|2}){return (<g className="ge-mascot-head">
        <path d="M45 72 45 28c1-5 23 8 30 20 11-4 23-4 34 0 9-13 29-26 31-20l-2 45c11 15 7 33-8 44-17 14-60 14-79 0-15-12-18-29-6-45Z" fill="#a49a8c"/>
        <path d="m51 41 2 23 16-13Z m82 0-2 23-16-13Z" fill="#c79888" stroke="none"/>
        <path d="m75 50 7 15 9-10 9 10 8-15M57 69l-12 5 13 5m69-10 12 5-13 5M49 88l10 4-11 5m86-9-10 4 11 5" fill="none" stroke="#62594e" strokeWidth="4"/>
        <path d="M66 99c6-7 17-6 25-1 8-5 20-6 26 1 4 6 0 15-8 18-10 5-25 5-35 0-9-4-12-12-8-18Z" fill="#e9e3d5" stroke="none"/>
        <ellipse cx="74" cy="88" rx="12" ry="11" fill="#e9e3d5" strokeWidth="1.8"/>
        <ellipse cx="109" cy="88" rx="12" ry="11" fill="#e9e3d5" strokeWidth="1.8"/>
        <g className="ge-mascot-eyes" stroke="none">
          <ellipse cx="74" cy="89" rx="6" ry="8" fill="#aaa96a"/><ellipse cx="109" cy="89" rx="6" ry="8" fill="#aaa96a"/>
          <ellipse cx="74" cy="89" rx="2" ry="7" fill="#302e29"/><ellipse cx="109" cy="89" rx="2" ry="7" fill="#302e29"/>
          <circle cx="72" cy="87" r="1.3" fill="#fff"/><circle cx="107" cy="87" r="1.3" fill="#fff"/>
        </g>
        <path d="M60 74h27v14L60 81Zm36 0h27v7l-27 7Z" fill="#a49a8c" stroke="none"/>
        <path d={joy===2?'m61 80 24 6m13 0 24-6':'m60 78 25 8m12 0 25-8'} fill="none" strokeWidth="3.5"/>
        <path d="m87 99 4 5 5-5Z" fill="#b57e73" strokeWidth="1.8"/>
        <path d="M91 104v5" fill="none" strokeWidth="1.8"/>
        <path d={joy===0?'M80 114q11-10 22 0':joy===1?'M81 112q10-5 21 0':'M81 109q10 6 21 0'} fill="none" strokeWidth="2.2"/>
        <path d="m65 102-26-4m26 10-27 4m78-10 27-4m-27 10 27 4" fill="none" strokeWidth="1.8"/>
        <path d="m67 106 1 1m5-4 1 1m34 2 1 1m5-4 1 1" stroke="#62594e" strokeWidth="2"/>
      </g>);}

export function MascotArtwork({greeting=-1,joy=0,pose='idle'}:{greeting?:number;joy?:0|1|2;pose?:CatPose}){
  if(pose!=='idle')return <CatSceneArtwork pose={pose} joy={joy}/>;
  return <svg viewBox="0 0 180 190" aria-hidden="true" focusable="false" className="ge-mascot-art" data-mascot-species="tabby-cat" data-cat-pose="idle">
    <ellipse cx="91" cy="176" rx="48" ry="6" fill="#252824" opacity=".14"/>
    <g stroke="#302e29" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
      <g className="ge-mascot-tail">
        <path d="M120 150c26 12 41-2 35-18-3-8-14-10-15-2-1 4 4 7 3 11-2 5-12 3-21-2Z" fill="#a49a8c"/>
        <path d="M144 125c6-1 10 2 12 7l-12 5c1-5-6-7 0-12Z" fill="#62594e" stroke="none"/>
        <path d="m142 148 4 8m-15-12 1 10" stroke="#62594e" strokeWidth="5"/>
      </g>
      <path d="M60 112c-10 12-17 37-9 51 13 15 60 16 76 1 8-13 2-40-11-52Z" fill="#a49a8c"/>
      <path d="M72 122c-10 8-13 26-7 39 11 9 33 9 45 0 5-12 3-30-7-39Z" fill="#e9e3d5" stroke="none"/>
      <path d="m52 135 13 4-14 4m75-8-12 4 14 4m-76 5 11 4-10 3m73-7-11 4 10 3" fill="#62594e" stroke="none"/>
      <path d="M55 158c-12-1-17 9-12 16h28l1-10m48-6c12-1 18 9 12 16h-27l-2-10" fill="#b9af9f"/>
      <path d="M51 168v6m9-6v6m54-6v6m9-6v6" fill="none" strokeWidth="1.8"/>
      <path d="M56 120c-13-2-21 11-15 19 5 6 14 2 19-4" fill="#a49a8c"/>
      <path d="m43 124 9 5m-12 2 8 5" stroke="#62594e" strokeWidth="3"/>
      <g key={greeting} className={greeting>=0?'ge-mascot-arm ge-mascot-wave':'ge-mascot-arm'}>
        <path d="M122 120c14-4 24 5 19 15-4 9-14 5-21-1" fill="#a49a8c"/>
        <path d="m130 121 1 8m5-6 1 6" stroke="#62594e" strokeWidth="3"/>
        <path d="m133 134 2 3m3-6 2 3" fill="none" strokeWidth="1.5"/>
      </g>
      <path d="M66 120q25 13 49 0" fill="none" stroke="#62594e" strokeWidth="5"/>
      <CatFace joy={joy}/>
      <g fill="none" strokeWidth="1.2"><circle cx="91" cy="137" r="8" fill="#c9b279"/><ellipse cx="91" cy="137" rx="3" ry="8"/><path d="M83 137h16m-14-4h12m-12 8h12"/></g>
    </g>
  </svg>;
}

function CatSceneArtwork({pose,joy}:{pose:Exclude<CatPose,'idle'>;joy:0|1|2}){
  return <svg viewBox="0 0 180 190" aria-hidden="true" focusable="false" className="ge-mascot-art" data-mascot-species="tabby-cat" data-cat-pose={pose}>
    <ellipse cx="91" cy="177" rx="64" ry="5" fill="#252824" opacity=".12"/>
    <g stroke="#302e29" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
      {pose==='land'?<>
        <g className="ge-cat-back-paws" fill="#8e8477"><path d="M82 140v29l-6 5h18v-34M130 138v31l-6 5h18v-35"/></g>
        <path d="M66 122c16-18 49-21 72-11 19 9 16 35-4 39H74c-13-3-17-17-8-28Z" fill="#a49a8c"/>
        <path d="m91 115 5 14 7-16m16-2 2 14 8-11" fill="none" stroke="#62594e" strokeWidth="4"/>
        <g className="ge-mascot-tail"><path d="M142 123c18-5 24-19 15-25-5-3-9 2-5 6 3 3-2 8-13 9" fill="#a49a8c"/><path d="m152 98 7 4m-7 9 6 5" stroke="#62594e" strokeWidth="4"/></g>
        <g fill="#b9af9f" className="ge-cat-front-paws"><path d="m59 138 1 30-7 7h21v-36M111 139v30l-7 6h22v-36"/><path d="M61 170v5m7-5v5m44-5v5m7-5v5" fill="none" strokeWidth="1.5"/></g>
        <g transform="translate(-7 51) scale(.72)"><CatFace joy={joy}/></g>
      </>:pose==='scratch'?<>
        <path d="M63 110c-10 17-13 39-8 56 17 14 53 14 69-1 4-18-1-42-13-55Z" fill="#a49a8c"/>
        <path d="M73 127c-7 12-7 25-3 35 11 8 26 8 37 0 4-12 2-25-5-35Z" fill="#e9e3d5" stroke="none"/>
        <path d="m57 137 9 5-10 5m66-10-9 5 11 5" fill="none" stroke="#62594e" strokeWidth="4"/>
        <path d="m58 161-7 12h23l1-11m37 0-1 11h22l-7-13" fill="#b9af9f"/>
        <g className="ge-cat-claw-lines" fill="none" stroke="#8e8477" strokeWidth="1.6"><path d="m24 65-6 37m13-34-5 35m122-38 5 37m3-34 5 35"/></g>
        <g className="ge-cat-scratch-left"><path d="M65 125c-19-7-27-24-26-45-7-3-9-13-3-18 8-7 17 0 15 7-1 19 5 30 18 37" fill="#a49a8c"/><path d="m35 61-3-7m9 6v-8m6 10 3-7" fill="none" strokeWidth="1.6"/></g>
        <g className="ge-cat-scratch-right"><path d="M117 125c19-7 27-24 26-45 7-3 9-13 3-18-8-7-17 0-15 7 1 19-5 30-18 37" fill="#a49a8c"/><path d="m147 61 3-7m-9 6v-8m-6 10-3-7" fill="none" strokeWidth="1.6"/></g>
        <CatFace joy={joy}/>
      </>:<>
        <rect x="51" y="88" width="81" height="81" rx="8" fill="#8f887c"/>
        <path d="M64 112c-10 15-12 32-7 47h65c4-16 1-34-10-47" fill="#a49a8c"/>
        <CatFace joy={joy}/>
        <path d="M29 144h124l-8 10H35Z" fill="#c9b279"/><path d="M40 154v22h8v-22m84 0v22h8v-22" fill="#a49a8c"/>
        <path d="M48 135q21-12 43-4 22-8 44 4l-8 10q-18-7-36 0-19-7-37 0Z" fill="#ece8dc"/>
        <g className="ge-cat-book-page" fill="none" stroke="#62594e" strokeWidth="1.2"><path d="M91 131v14m-33-8 23-2m-22 6 21-2m22-4 22 2m-23 2 20 3"/></g>
        <path d="M64 124c-12-3-17 7-9 13 5 3 12 1 18-2m43-11c13-3 18 7 10 13-5 3-12 1-18-2" fill="#b9af9f"/>
        <g className="ge-cat-pencil"><path d="m118 121-12 17" stroke="#b39558" strokeWidth="4"/><path d="m106 138-3 5 5-3Z" fill="#302e29" strokeWidth="1"/></g>
      </>}
    </g>
  </svg>;
}

export function GeoMascot(){
  const {reducedMotion}=useFeedback(),[greeting,setGreeting]=useState(-1);
  const portrait=useRef<HTMLButtonElement>(null),id=useId();
  useEffect(()=>{if(portrait.current&&!reducedMotion)return attachMascotPointer(portrait.current);},[reducedMotion]);
  return <figure className="ge-mascot" aria-labelledby={`${id}-name`} onKeyDown={event=>{if(event.key==='Escape')setGreeting(-1);}}>
    <button ref={portrait} type="button" className="ge-mascot-button" data-ge-no-feedback aria-label="Chào mèo — thú cưng đồng hành" aria-describedby={`${id}-help`} onClick={()=>setGreeting(value=>(value+1)%greetings.length)}><MascotArtwork greeting={greeting}/></button>
    <figcaption id={`${id}-name`} className="ge-mascot-caption"><span>MÈO MƯỚP KHÓ TÍNH</span></figcaption>
    <div className="ge-mascot-speech"><p id={`${id}-help`} hidden={greeting>=0}>Rê chuột để mèo nhìn theo. Bấm hoặc chạm để chào!</p><p role="status" aria-live="polite" aria-atomic="true">{greeting>=0?greetings[greeting]:''}</p></div>
  </figure>;
}
