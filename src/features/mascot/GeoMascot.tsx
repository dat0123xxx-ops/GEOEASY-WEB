import React,{useEffect,useId,useRef,useState} from 'react';
import {useFeedback} from '../../components/ui/InteractionFeedback';
import type {CatPose} from './catMotion';
import type {PetEmotion} from './mascotBrain';
import {attachMascotPointer} from './mascotPointer';

const greetings=['Chào bạn! Mình là mèo mướp hơi khó tính.','Hừm… con trỏ chạy đâu, mắt mình theo đó.','Cứ học đi. Mình ngồi canh Trái Đất cho.','Chạm nữa à? Được rồi, chào thêm lần nữa.'];

/** Same-origin SVG geometry is shared by every pose; gaze and animated groups stay in this document. */
const Part=({id}:{id:string})=><use href={`/assets/geoeasy/cat/tabby-art.svg#${id}`}/>;
function CatFace({joy=0,emotion='grumpy'}:{joy?:0|1|2;emotion?:PetEmotion}){
  const flat=emotion==='annoyed',closed=emotion==='sleepy'||emotion==='happy',wide=emotion==='alert'||emotion==='startled'||emotion==='playful';
  const brow=flat?'m60 78 25 10m12 0 25-10':emotion==='curious'?'m61 76 24 5m13-5 24-9':wide?'m61 71 24 2m13 0 24-2':joy===2?'m61 80 24 6m13 0 24-6':'m60 78 25 8m12 0 25-8';
  return <g className="ge-mascot-head">
    <Part id={flat?'face-flat':'face-base'}/>
    {closed?<path className="ge-cat-closed-eyes" d={emotion==='happy'?'M63 89q11-13 22 0m13 0q11-13 22 0':'M63 86q11 10 22 0m13 0q11 10 22 0'} fill="none" strokeWidth="3"/>:<>
      <ellipse cx="74" cy="88" rx="12" ry="11" fill="#e9e3d5" strokeWidth="1.8"/><ellipse cx="109" cy="88" rx="12" ry="11" fill="#e9e3d5" strokeWidth="1.8"/>
      <g className="ge-mascot-eyes" stroke="none">
        <ellipse cx="74" cy="89" rx="7" ry="9" fill="#aaa96a"/><ellipse cx="109" cy="89" rx="7" ry="9" fill="#aaa96a"/>
        <ellipse cx="74" cy="89" rx={emotion==='startled'?5:wide?3:2} ry="8" fill="#302e29"/><ellipse cx="109" cy="89" rx={emotion==='startled'?5:wide?3:2} ry="8" fill="#302e29"/>
        <circle cx="72" cy="86" r="1.5" fill="#fff"/><circle cx="107" cy="86" r="1.5" fill="#fff"/>
      </g>
      {!wide&&<path d="M60 74h27v14L60 81Zm36 0h27v7l-27 7Z" fill="#a49a8c" stroke="none"/>}
    </>}
    {!closed&&<path d={brow} fill="none" strokeWidth="3.5"/>}
    {emotion==='startled'?<ellipse cx="91" cy="113" rx="4" ry="5" fill="#62594e" strokeWidth="1.5"/>:<path d={flat?'M79 115q12-12 24 0':emotion==='sleepy'?'M85 111q6 3 12 0':emotion==='happy'||emotion==='playful'?'M80 109q11 11 22 0':joy===0?'M80 114q11-10 22 0':joy===1?'M81 112q10-5 21 0':'M81 109q10 6 21 0'} fill="none" strokeWidth="2.2"/>}
  </g>;
}
export function MascotArtwork({greeting=-1,joy=0,pose='idle',emotion='grumpy'}:{greeting?:number;joy?:0|1|2;pose?:CatPose;emotion?:PetEmotion}){
  const nap=pose==='sleep',hunt=pose==='crouch'||pose==='pounce',floor=pose==='land'||hunt||nap;
  const face=<CatFace joy={joy} emotion={nap?'sleepy':emotion}/>;
  return <svg viewBox="0 0 180 190" aria-hidden="true" focusable="false" className="ge-mascot-art" data-mascot-species="tabby-cat" data-cat-pose={pose} data-cat-emotion={nap?'sleepy':emotion}>
    <ellipse cx="91" cy={pose==='idle'?176:177} rx={pose==='idle'?48:64} ry={pose==='idle'?6:5} fill="#252824" opacity={pose==='idle'?'.14':'.12'}/>
    <g stroke="#302e29" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
      {pose==='idle'?<>
        <g className="ge-mascot-tail"><Part id="idle-tail"/></g><Part id="idle-body"/>
        <g key={greeting} className={greeting>=0?'ge-mascot-arm ge-mascot-wave':'ge-mascot-arm'}><Part id="idle-arm"/></g>{face}<Part id="idle-pendant"/>
      </>:floor?<g transform={nap?'translate(0 40) scale(1 .78)':hunt?'translate(180 36) scale(-1 .78)':undefined}>
        <Part id={`${pose}-body`}/><g className="ge-mascot-tail"><Part id={nap?'sleep-tail':'land-tail'}/></g><Part id={`${pose}-feet`}/>
        <g transform={nap?'translate(-2 77) scale(.66)':pose==='crouch'?'translate(-7 64) scale(.72)':'translate(-7 51) scale(.72)'}><g transform={hunt?'translate(182 0) scale(-1 1)':undefined}>{face}</g></g>
        {nap&&<g className="ge-cat-sleep-mark"><Part id="sleep-mark"/></g>}
      </g>:pose==='scratch'?<>
        <Part id="scratch-body"/>
        <g className="ge-cat-claw-lines"><Part id="scratch-claws"/></g>
        <g className="ge-cat-scratch-left"><Part id="scratch-left"/></g><g className="ge-cat-scratch-right"><Part id="scratch-right"/></g>{face}
      </>:<>
        <Part id="study-body"/>{face}<Part id="study-desk"/>
        <g className="ge-cat-book-page"><Part id="study-page"/></g><Part id="study-paws"/><g className="ge-cat-pencil"><Part id="study-pencil"/></g>
      </>}
    </g>
  </svg>;
}
export function CatPrey({kind}:{kind:'butterfly'|'bird'}){
  return <svg viewBox="0 0 48 40" className="ge-cat-prey-art" aria-hidden="true" focusable="false">
    <Part id={`${kind}-base`}/><g className={kind==='butterfly'?'ge-cat-prey-wing':'ge-cat-bird-wing'}><Part id={`${kind}-wing`}/></g>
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
