import React,{useState} from 'react';
import {kinds} from './model';

function Detail({kind}:{kind:number}){
  return <svg viewBox="0 0 300 158" role="img" aria-label={kinds[kind].title} className="er-detail">
    <rect width="300" height="158" fill="#c6e6e6"/>
    <path d="M0 80L54 26L126 98L188 27L300 84V123H0" fill="#95bdbc"/>
    <path d="M0 86L59 57L122 72L197 39L300 57V137H0" fill="#759177"/>
    <path d="M0 83L53 57L107 62L155 47L216 65L277 48L300 58V158H0Z" fill="#78473b"/>
    <path d="M0 110L109 96L168 101L300 79V158H0Z" fill="#a86343"/>
    <path d="M0 123L92 130L195 112L300 120V134L218 125L105 146L0 136Z" fill="#c98a59"/>
    <path d="M0 92L53 57L107 62L155 47L216 65L277 48L300 58V79L175 94L68 89Z" fill="#d08b55"/>
    <path d="M0 85L52 52L106 58L155 43L216 61L277 44L300 54V63L274 55L214 74L155 55L109 70L54 65Z" fill="#ffcc83"/>
    <g stroke="#58372e" strokeWidth="3" fill="none">
      <path d="M58 58L81 89L47 108L63 130L38 158M80 90L92 87L98 97M245 56L229 92L245 110L241 129L263 158"/>
    </g>
    {kind===0?<g>
      <path d="M139 50L161 44L167 86L143 105L158 154L125 103L143 79Z" fill="#2b3f58"/>
      <path d="M143 48L157 45L161 82L137 105L148 132L131 104L148 80Z" fill="#73cfef" stroke="#ddfaff" strokeWidth="3"/>
      <path d="M119 22H182M150 4V38M134 7L165 37M134 37L165 7" stroke="#fff" strokeWidth="4" strokeLinecap="round"/>
      <path d="M102 75H131M111 67L101 75L111 83M177 75H206M197 66L207 75L197 84" stroke="#fff9d7" strokeWidth="4" fill="none"/>
    </g>:kind===1?<g>
      <path d="M140 50Q157 72 129 84C79 96 106 148 155 143C219 139 214 103 186 90Q161 81 168 50" fill="#353442" stroke="#f4c48a" strokeWidth="4"/>
      <path d="M118 127Q140 121 182 125L198 122Q175 150 127 136Z" fill="#54bfcb"/>
      <path d="M153 15Q136 40 153 41Q170 40 153 15M153 82Q139 107 153 106Q166 105 153 82" fill="#2fa9c9" stroke="#cef7fc" strokeWidth="2"/>
      <path d="M150 47Q163 66 144 79" fill="none" stroke="#92dfec" strokeWidth="3"/>
    </g>:<g>
      <path d="M133 52L160 44L151 86L173 106L148 158L157 109L131 91Z" fill="#412e27"/>
      <path d="M143 21L147 60L141 86L166 109L151 145M145 74L116 85L104 117M166 109L191 119L216 142M143 52L187 69L197 95" fill="none" stroke="#e0aa64" strokeWidth="7" strokeLinejoin="round"/>
      <path d="M142 52L147 27M145 35L118 19M145 40L165 21" stroke="#73513b" strokeWidth="7" fill="none"/>
      <path d="M119 31Q86 3 131 7Q148 7 145 25Q158 -1 183 8Q186 32 149 33Z" fill="#32744e"/>
      <path d="M104 8Q120 0 139 15L128 20M160 18Q169 7 185 7L174 17" fill="#7aa641"/>
    </g>}
  </svg>;
}

export function Weathering(){
  const [kind,setKind]=useState(0),current=kinds[kind];
  return <section className="er-kinds" aria-labelledby="er-types">
    <Detail kind={kind}/>
    <div>
      <div className="er-kinds-head"><h2 id="er-types">Ba dạng phong hóa</h2>
        <div className="wc-pair" role="group" aria-label="Dạng phong hóa">
          {kinds.map((item,i)=><button key={i} aria-pressed={i===kind} onClick={()=>setKind(i)}>{item.name}</button>)}
        </div>
      </div>
      <div aria-live="polite"><h3>{current.title}</h3><p>{current.body}</p></div>
    </div>
  </section>;
}
