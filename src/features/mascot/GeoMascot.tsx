import React,{useEffect,useId,useRef,useState} from 'react';
import {useFeedback} from '../../components/ui/InteractionFeedback';
import type {CatPose} from './catMotion';
import type {PetEmotion} from './mascotBrain';
import {attachMascotPointer} from './mascotPointer';

const greetings=['Chào bạn! Mình là mèo mướp hơi khó tính.','Hừm… con trỏ chạy đâu, mắt mình theo đó.','Cứ học đi. Mình ngồi canh Trái Đất cho.','Chạm nữa à? Được rồi, chào thêm lần nữa.'];

/** Same-origin SVG geometry is shared by every pose; gaze and animated groups stay in this document. */
const Part=({id,play=false}:{id:string;play?:boolean})=><use href={`/assets/geoeasy/cat/tabby-${play?'play':'art'}.svg#${id}`}/>;
function CatFace({joy=0,emotion='grumpy',yawn=false}:{joy?:0|1|2;emotion?:PetEmotion;yawn?:boolean}){
  const closed=emotion==='sleepy'||emotion==='happy'||yawn;
  return <g className="ge-mascot-head">
    <Part id={emotion==='annoyed'?'face-flat':'face-base'}/>
    {!closed&&<><Part play id="eye-white"/><g className="ge-mascot-eyes" stroke="none"><Part play id={emotion==='startled'?'eye-startled':emotion==='alert'||emotion==='playful'?'eye-wide':'eye-narrow'}/></g></>}
    <Part play id={yawn?'face-yawn':`face-${emotion}-${joy}`}/>
  </g>;
}
export function MascotArtwork({greeting=-1,joy=0,pose='idle',emotion='grumpy'}:{greeting?:number;joy?:0|1|2;pose?:CatPose;emotion?:PetEmotion}){
  const nap=pose==='sleep',hunt=pose==='crouch'||pose==='pounce',extra=pose==='stretch'||pose==='roll',groom=pose==='groom',yawn=pose==='yawn',seated=pose==='idle'||groom||yawn,floor=pose==='land'||hunt||nap||extra;
  const face=<CatFace joy={joy} emotion={nap?'sleepy':emotion} yawn={yawn}/>;
  return <svg viewBox="0 0 180 190" aria-hidden="true" focusable="false" className="ge-mascot-art" data-mascot-species="tabby-cat" data-cat-pose={pose} data-cat-emotion={nap?'sleepy':emotion}>
    <ellipse cx="91" cy={seated?176:177} rx={seated?48:64} ry={seated?6:5} fill="#252824" opacity={seated?'.14':'.12'}/>
    <g stroke="#302e29" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
      {seated?<>
        <g className="ge-mascot-tail"><Part id="idle-tail"/></g><Part id="idle-body"/>
        {!groom&&<g key={greeting} className={greeting>=0?'ge-mascot-arm ge-mascot-wave':'ge-mascot-arm'}><Part id="idle-arm"/></g>}{face}<Part id="idle-pendant"/>{groom&&<g className="ge-cat-groom-paw"><Part play id="groom-paw"/></g>}
      </>:floor?<g transform={nap?'translate(0 40) scale(1 .78)':hunt?'translate(180 36) scale(-1 .78)':undefined}>
        <Part play={extra} id={`${pose}-body`}/><g className="ge-mascot-tail"><Part play={extra} id={extra?`${pose}-tail`:nap?'sleep-tail':'land-tail'}/></g><g className={extra?'ge-cat-play-paws':undefined}><Part play={extra} id={`${pose}-feet`}/></g>
        <g transform={pose==='stretch'?'translate(-8 86) scale(.64)':pose==='roll'?'translate(-4 96) scale(.62) rotate(-12 91 93)':nap?'translate(-2 77) scale(.66)':pose==='crouch'?'translate(-7 64) scale(.72)':'translate(-7 51) scale(.72)'}><g transform={hunt?'translate(182 0) scale(-1 1)':undefined}>{face}</g></g>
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
