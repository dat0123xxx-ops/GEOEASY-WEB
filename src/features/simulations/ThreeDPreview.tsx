import React from 'react';
import type { ThreeDItemId } from '../../content/threeDLibrary';

/** Decorative, self-authored diagrams; no 3D renderer is loaded for a library preview. */
export function ThreeDPreview({ kind }: { kind: ThreeDItemId }) {
  return <svg viewBox="0 0 280 170" aria-hidden="true" focusable="false" className={`ge-3d-preview is-${kind}`}>
    <g fill="none" stroke="currentColor" strokeWidth="1" opacity=".18"><ellipse cx="140" cy="137" rx="101" ry="15"/><path d="M20 145H260M40 153H240"/></g>
    {kind==='feralit'&&<g>
      <circle cx="209" cy="28" r="16" fill="#ffe5af"/>
      <path d="M32 59L77 34H239L202 59Z" fill="#80ab59"/>
      <path d="M32 59H202V149H32Z" fill="#a79985"/>
      <path d="M202 59L239 34V125L202 149Z" fill="#6a6155"/>
      <path d="M32 59H202V120Q167 133 125 124T32 127Z" fill="#f0ad57"/>
      <path d="M202 59L239 34V97L202 120Z" fill="#9c693d"/>
      <path d="M32 59H202V102Q161 114 121 106T32 104Z" fill="#d35d2e"/>
      <path d="M202 59L239 34V77L202 102Z" fill="#8e4223"/>
      <path d="M32 59H202V72Q139 67 106 72T32 70Z" fill="#73432c"/>
      <path d="M202 59L239 34V44L202 72Z" fill="#523821"/>
      <path d="M32 58H202L239 33" fill="none" stroke="#b2d46d" strokeWidth="4"/>
      {[55,117,186].map((x,i)=><g key={x} transform={'translate('+x+' '+(i===1?42:51)+')'}>
        <path d="M0 2V-19" strokeWidth="4" stroke="#65402b"/>
        <path d="M-13-10Q-23-17-12-23Q-14-35-2-35Q8-38 10-26Q24-21 15-10Z" fill="#468560"/>
        <path d="M-12-18Q-19-28-10-30Q-4-43 6-32Q10-28 4-22Z" fill="#91c85c"/>
      </g>)}
      {[66,110,156,190].map(x=><path key={x} d={'M'+x+' 64q-6 10 0 23t0 22t0 26'} fill="none" className="ge-preview-trail" pathLength="100" stroke="#c1f7ff" strokeWidth="2.7" strokeDasharray="7 5.5"/>)}
      {[46,88,130,171].map((x,i)=><g key={x}>
        <path d={'M'+x+' 86l5-6 5 6-5 6Z'} fill="#ffd54a"/>
        <circle cx={x+12} cy={114+5*(i%2)} r="3.8" fill="#8c6348"/>
        <path d={'M'+x+' 129l9 7-3 7 8 6'} stroke="#504543" strokeWidth="2" fill="none"/>
      </g>)}
    </g>}
    {kind==='karst'&&<g>
      <path d="M26 80L45 73L52 34L71 19L87 22L100 63L124 72L142 59L154 27L169 21L192 36L197 61L220 48L248 60L248 137L26 149Z" fill="#528574"/>
      <path d="M50 61L66 25L81 22L68 60L84 62L87 32L100 63L124 72L140 61L153 33L160 65L170 30L180 41L184 66L197 61L220 48L248 60L219 78L26 80Z" fill="#94ad8b"/>
      <path d="M26 80L70 74L97 76L114 84L143 71L211 78V148H26Z" fill="#7e918b"/>
      <path d="M211 78L248 60V128L211 148Z" fill="#40575c"/>
      <path d="M34 101L77 96L125 103L185 95L206 99M217 100L240 88M217 112L240 100M26 138L115 134L211 140" fill="none" stroke="#b4c8b1" strokeWidth="2"/>
      <path d="M43 122Q41 94 75 94T123 95Q155 83 180 97Q199 104 192 129L168 135L68 136Q41 138 43 122Z" fill="#0b2e41"/>
      <path d="M53 131Q78 123 126 129T184 131Q169 138 76 136Z" fill="#41beca"/>
      <path d="M62 94L70 107L74 94M79 93L88 115L96 93M103 95L114 111L114 117L102 132L129 132L119 116V111L129 94M139 92L149 106L157 91M159 91L165 102L170 91M77 132L87 121L96 131M140 132L150 116L160 133Z" fill="#ffe1a6"/>
      <path d="M113 74L118 87L117 97M87 115V122M149 106V116" fill="none" stroke="#8be8ff" className="ge-preview-rain" strokeWidth="2.6" strokeDasharray="5 3"/>
      <path d="M94 24Q96 10 108 17Q122 5 133 17Q149 15 144 26L94 26Z" fill="#f5f8f2"/>
      {[106,115,124,133].map(x=><path key={x} d={'M'+x+' 30l-9 34'} stroke="#8dedff" strokeDasharray="4 4" className="ge-preview-rain" strokeWidth="2.3"/>)}
    </g>}
    {kind==='erosion'&&<g>
      <circle cx="218" cy="38" r="23" fill="#f6c98e" opacity=".15"/>
      <circle cx="218" cy="38" r="15" fill="#ffdf9d"/>
      <path d="M13 96L85 56L266 98L228 136L36 136Z" fill="#2fa9ba"/>
      <path d="M13 96L36 135H228L266 98V109L228 148H36L13 108Z" fill="#1b7395"/>
      <path d="M13 96L61 29L92 51L113 38L143 69L185 85L206 103L178 119L163 136H36Z" fill="#76a46c"/>
      <path d="M13 96L61 29L50 86L91 58L114 38L94 84L137 76L186 106L120 119L36 136Z" fill="#3f7663"/>
      <path d="M36 118L46 58L74 47L104 57L101 76L87 95L99 107L68 121Z" fill="#b96e4d"/>
      <path d="M46 58L74 47L104 57L76 68Z" fill="#fac78d"/>
      <path d="M76 68L104 57L101 76L87 95L68 121Z" fill="#914834"/>
      <path d="M61 53L58 66L65 76L60 89L76 94M65 76L83 68L86 60" stroke="#502d2a" strokeWidth="3" fill="none"/>
      <path d="M30 110Q84 118 132 123T172 133V148H36Z" fill="#996149"/>
      <path d="M34 129L170 140M34 135L168 145" stroke="#f7c880" fill="none" strokeWidth="3"/>
      <path d="M176 98Q211 100 232 124Q197 137 172 132L148 119Z" fill="#f5bf6b"/>
      <path d="M98 85C182 85 87 116 160 112S178 121 212 124" stroke="#60dfef" strokeWidth="10" fill="none"/>
      <path d="M98 85C182 85 87 116 160 112S178 121 212 124" className="ge-preview-trail" pathLength="100" stroke="#fff6bd" strokeDasharray="4 8.5" strokeWidth="3" strokeLinecap="round" fill="none"/>
      <g fill="#ffcc77">{[[85,77],[89,83],[95,82],[189,103],[209,110],[221,119],[208,131]].map(([x,y])=><circle key={x} cx={x} cy={y} r="3" stroke="#985e28"/>)}</g>
    </g>}
    {kind==='water-cycle'&&<g>
      <circle cx="51" cy="37" r="23" fill="#ffd889" opacity=".14"/>
      <circle cx="51" cy="37" r="14" fill="#ffe6a4" className="ge-preview-focus"/>
      <path d="M19 112L105 95L256 103L201 138L60 138Z" fill="#2294ad"/>
      <path d="M19 112L60 138L201 138L256 103V114L201 149H60L19 123Z" fill="#166183"/>
      <path d="M99 113L135 92L155 61L173 79L201 48L243 99L260 109L201 138L147 126Z" fill="#629873"/>
      <path d="M147 126L201 48L221 107L256 110L201 138Z" fill="#366964"/>
      <path d="M179 79L201 48L226 78L204 69L201 77L194 70Z" fill="#ebfaff"/>
      <path d="M188 94Q205 103 169 109T142 121L108 128" stroke="#82eaff" strokeWidth="5" fill="none"/>
      <g fill="#def3ff"><path d="M70 65C57 65 55 46 71 46C84 24 104 42 103 49C122 48 123 65 110 65Z"/><path d="M143 35C131 35 126 20 143 19C153 2 170 8 174 18C195 13 201 35 186 35Z"/></g>
      <g fill="none" strokeWidth="2.5" strokeLinecap="round">
        <path d="M60 113Q44 84 78 70M70 70L78 70L76 78" stroke="#ffe4a8"/>
        <path d="M106 37Q118 20 132 25M127 18L132 25L123 27" stroke="#c5f7ec"/>
        <path className="ge-preview-trail" d="M195 98Q194 111 107 128" stroke="#ddffff" strokeDasharray="10 15" pathLength="100"/>
        {[139,149,159,169,179].map(x=><path key={x} className="ge-preview-rain" d={'M'+x+' 41l-10 38'} stroke="#70dffe" strokeDasharray="4 4"/>)}
        <path d="M30 114L49 114M61 127L82 127M86 104L102 104" stroke="#ace9f3"/>
      </g>
    </g>}
    {kind==='coriolis'&&<g>
      <circle cx="93" cy="82" r="53" fill="#285f77" stroke="#82c9df" strokeWidth="1.5"/>
      <ellipse cx="93" cy="82" rx="25" ry="53" fill="none" stroke="#8cbacb" opacity=".6"/>
      <path d="M40 82H146M48 53Q93 68 138 53M48 111Q93 96 138 111" fill="none" stroke="#a9d6e0" opacity=".75"/>
      <path d="M93 22V142M143 43Q159 50 151 66M147 56L151 66L159 58" fill="none" stroke="#e7e6cc" strokeWidth="2"/>
      <path d="M157 136L247 136L258 40L168 40Z" fill="#173449" stroke="#7199b0"/>
      <path d="M185 121L199 49" stroke="#e1e8ed" strokeDasharray="5 5" strokeWidth="2" fill="none"/>
      <path d="M185 121Q190 75 237 54M225 52L237 54L230 66" stroke="#36d9e9" strokeWidth="4" strokeLinecap="round" fill="none"/>
      <path className="ge-preview-trail" d="M185 121Q190 75 237 54" stroke="#ccfaff" strokeDasharray="9 16" pathLength="100" strokeWidth="2" fill="none"/>
    </g>}
    {kind==='orographic'&&<g>
      <path d="M17 133C73 112 88 64 124 72S162 97 183 96S244 124 266 130V139H17Z" fill="#446368"/>
      <path d="M17 139C74 139 88 66 140 66S206 139 263 139Z" fill="#638b73"/>
      <path d="M140 66C192 66 206 139 263 139H148C155 120 128 107 145 92Q156 81 140 66Z" fill="#aa8258"/>
      <path d="M17 139C96 139 106 77 140 66Q129 111 106 139Z" fill="#35594b"/>
      <path d="M147 76Q161 77 167 102L194 134Q161 119 147 76Z" fill="#d4ab74"/>
      {[0,1,2].map(i=><g key={i} transform={`translate(0 ${i*11})`} fill="none" strokeWidth="2" strokeLinecap="round">
        <path d="M16 91C61 91 78 26 140 26" stroke="#57d3f2"/>
        <path d="M140 26C202 26 219 91 264 91" stroke="#ffb25a"/>
        <path className="ge-preview-trail" d="M16 91C61 91 78 26 140 26S219 91 264 91" pathLength="100" strokeDasharray="7 18" stroke="#fff" style={{animationDelay:(-.3*i)+'s'}}/>
      </g>)}
      <path d="M53 72l11-7-1 12M216 98l12 10-14 1" fill="none" stroke="#f1f9fc" strokeWidth="2.5" strokeLinejoin="round"/>
      <path d="M46 74C27 67 45 54 53 59C55 39 82 41 84 55C106 50 109 75 88 75Z" fill="#e1edf2"/>
      <path className="ge-preview-rain" d="M54 79v32M64 80v32M74 77v26M84 78v19" strokeDasharray="4 4" stroke="#82e3ff" strokeWidth="2"/>
    </g>}
    {kind==='watershed'&&<g><path d="M30 118L75 68L105 100L140 38L175 100L210 68L250 118L140 151Z" fill="#a5b99d" stroke="currentColor"/><path d="M140 38V145" stroke="#20271f" strokeWidth="2" strokeDasharray="5 4"/><path d="M76 83L90 121L115 140M210 83L191 121L166 140" fill="none" stroke="#245d87" strokeWidth="4"/><path className="ge-preview-trail" d="M76 83L90 121L115 140M210 83L191 121L166 140" pathLength="100" stroke="#79e6ff" strokeDasharray="7 18" fill="none" strokeWidth="2.5"/><path className="ge-preview-rain" strokeDasharray="4 4" d="M69 30V52M99 27V49M181 27V49M211 30V52" stroke="#7fdcff" strokeWidth="2"/></g>}
    {kind==='terrain'&&<g><path d="M36 125L102 56L142 83L184 45L246 125L140 151Z" fill="#91a78c" stroke="currentColor"/><path d="M63 124L106 80L143 105L183 72L220 124M83 126L110 103L144 124L184 99L202 125M100 132L145 140L188 126" fill="none" stroke="#354c3a" strokeWidth="2"/><path d="M43 127L137 114L234 126" fill="none" stroke="#f4f0d9" strokeWidth="3"/><path className="ge-preview-trail" d="M43 127L137 114L234 126" fill="none" pathLength="100" strokeDasharray="9 16" stroke="#0d8e9d" strokeWidth="3"/><circle cx="44" cy="127" r="4" fill="currentColor"/><circle cx="234" cy="126" r="4" fill="currentColor"/></g>}
    {kind==='sun-earth'&&<g><ellipse cx="140" cy="86" rx="103" ry="44" fill="none" stroke="currentColor" strokeDasharray="4 5"/><circle cx="140" cy="86" r="24" fill="#d4b86c"/><circle cx="231" cy="65" r="21" fill="#91ada2" stroke="currentColor"/><path d="M222 94L241 35M225 59L237 71" fill="none" stroke="#385f51" strokeWidth="2"/><path className="ge-preview-trail" d="M169 81L204 73M169 91L208 82M165 71L203 62" pathLength="100" strokeDasharray="13 12" stroke="#ffcf72" strokeWidth="2.5"/></g>}
    {kind === 'structure' && <g>
      <circle cx="140" cy="82" r="61" fill="#508f87"/><circle cx="140" cy="82" r="50" fill="#c28554"/>
      <circle cx="140" cy="82" r="34" fill="#b9564c"/><circle className="ge-preview-focus" cx="140" cy="82" r="18" fill="#efcd7c"/>
      <path d="M140 21A61 61 0 0 0 79 82H140Z" fill="#407e78" stroke="#b5e3d6" strokeWidth="2"/>
      <path d="M80 82H140V21M187 59L223 43M166 100L218 114" fill="none" stroke="#d9e5d9" strokeWidth="1.5"/>
      <circle cx="225" cy="42" r="3" fill="#d9e5d9"/><circle cx="220" cy="115" r="3" fill="#d9e5d9"/>
    </g>}
    {kind === 'spheres' && <g>
      <path d="M43 118L99 66L148 114L179 83L237 118V137H43Z" fill="#688d76"/>
      <path d="M99 66L83 84L98 80L112 86Z" fill="#d4dfd4"/>
      <path d="M43 119Q104 107 147 124T237 120V137H43Z" fill="#68a9c4"/>
      <path d="M143 119V81M125 99L143 76L161 99M129 90L143 67L156 90" stroke="#b1d09d" strokeWidth="6" fill="none" strokeLinejoin="round"/>
      <path d="M168 47C168 33 188 29 193 41C205 34 219 43 214 55H173C167 55 164 50 168 47Z" fill="#c2dce5"/>
      <path className="ge-preview-rain" d="M173 60v20M210 61v29M219 66v24" strokeDasharray="4 4" strokeWidth="2" stroke="#6ecfec"/><path d="M193 64V87M184 79L193 88L201 79" fill="none" stroke="#9bd3e0" strokeWidth="2"/>
    </g>}
    {kind === 'plates' && <g>
      <path d="M36 111L104 111L129 76L145 101L156 84L178 111H244V130H36Z" fill="#ad9578"/>
      <path d="M36 130H244V143H36Z" fill="#a56e52"/>
      <path d="M52 91H96M85 82L97 91L85 100M228 91H186M197 82L185 91L197 100" stroke="#d9d1a0" strokeWidth="3" fill="none" strokeLinejoin="round"/>
      <path className="ge-preview-trail" d="M52 91H96M228 91H186" pathLength="100" stroke="#fffdea" strokeDasharray="9 16" strokeWidth="3.5"/>
      <path d="M112 116Q132 107 143 115T176 119M108 126Q133 117 146 125T177 129" stroke="#e3bea0" fill="none" strokeWidth="2"/>
      <path d="M131 77L140 89L145 84" stroke="#e7d3ba" fill="none" strokeWidth="2"/>
    </g>}
    {kind === 'atmosphere' && <g fill="none" strokeLinecap="round">
      <ellipse cx="140" cy="93" rx="72" ry="47" fill="#487d89" stroke="#a5d2d5" strokeWidth="1.5"/>
      <path d="M75 78Q140 104 205 78M75 110Q140 85 205 110M140 47Q106 93 140 140M140 47Q175 93 140 140" stroke="#9ac5cb" opacity=".6"/>
      <path d="M51 58C56 29 117 20 149 34M137 25L150 34L137 39M225 121C212 151 159 153 129 142M141 139L128 142L136 153" stroke="#e0d5a1" strokeWidth="3"/>
      <path className="ge-preview-trail" d="M51 58C56 29 117 20 149 34M225 121C212 151 159 153 129 142" pathLength="100" stroke="#fff" strokeDasharray="9 16" strokeWidth="2.6"/>
      <path d="M96 75Q135 59 179 77M168 66L180 77L166 81" stroke="#b4e4d6" strokeWidth="2"/>
    </g>}
    {kind === 'globe' && <g fill="none" stroke="#b6d9d3" strokeWidth="1.4">
      <circle cx="140" cy="79" r="57" fill="#386774"/><ellipse cx="140" cy="79" rx="26" ry="57"/>
      <ellipse cx="140" cy="79" rx="47" ry="57"/><ellipse cx="140" cy="79" rx="57" ry="19"/>
      <path d="M89 54Q140 35 191 54M89 105Q140 124 191 105M83 79H197M140 22V136"/>
      <path className="ge-preview-trail" d="M83 79H197" pathLength="100" strokeDasharray="10 15" strokeWidth="3" stroke="#52edbf"/>
      <circle cx="163" cy="71" r="5" fill="#e6d590" stroke="none"/><path d="M163 71L220 45" strokeDasharray="3 4"/>
    </g>}
  </svg>;
}
