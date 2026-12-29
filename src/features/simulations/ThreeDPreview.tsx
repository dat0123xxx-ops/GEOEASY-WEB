import React from 'react';
import type { ThreeDItemId } from '../../content/threeDLibrary';

/** Decorative, self-authored diagrams; no 3D renderer is loaded for a library preview. */
export function ThreeDPreview({ kind }: { kind: ThreeDItemId }) {
  const uid=React.useId().replace(/[^a-zA-Z0-9]/g,'');
  const ref=(key:string)=>'url(#'+uid+key+')';
  const planet=(x:number,y:number,r:number)=><g transform={'translate('+x+' '+y+') scale('+r/60+')'} stroke="none">
    <circle r="73" fill={ref('halo')}/>
    <circle r="60" fill="#27658c"/>
    <image href="/assets/geoeasy/3d/earth-surface.webp" x="-135" y="-60" width="240" height="120" clipPath={ref('clip')} preserveAspectRatio="none"/>
    <circle r="60" fill={ref('light')} stroke="#92e4ff" strokeWidth="1.3"/>
  </g>;
  const grove=(x:number,y:number,size:number)=><g transform={'translate('+x+' '+y+') scale('+size+')'}>
    <path d="M0 0V-20" stroke="#754130" strokeWidth="3.5"/>
    <path d="M-12-10Q-18-19-11-23Q-14-35-1-35Q8-37 11-26Q20-20 12-10Q0-5-12-10" fill="#205c42"/>
    <path d="M-13-16Q-20-25-10-29Q-5-39 4-34L9-22Q3-25 0-20Z" fill="#69a640"/>
    <path d="M-13-23Q-13-32 0-35L-5-26Z" fill="#c3dc67"/>
  </g>;
  return <svg viewBox="0 0 280 170" aria-hidden="true" focusable="false" className={`ge-3d-preview is-${kind}`}>
    <defs>
      <clipPath id={uid+'clip'}><circle r="60"/></clipPath>
      <radialGradient id={uid+'light'} cx="31%" cy="25%" r="76%">
        <stop stopColor="#dbf9ff" stopOpacity=".35"/><stop offset=".55" stopColor="#27669c" stopOpacity="0"/><stop offset=".9" stopColor="#011333" stopOpacity=".62"/><stop offset="1" stopColor="#061a2d" stopOpacity=".86"/>
      </radialGradient>
      <radialGradient id={uid+'halo'}><stop offset=".74" stopColor="#4dc9ff"/><stop offset="1" stopColor="#72d6ff" stopOpacity="0"/></radialGradient>
      <radialGradient id={uid+'sun'}><stop stopColor="#fffcc8"/><stop offset=".42" stopColor="#ffad44"/><stop offset=".44" stopColor="#ff9b35" stopOpacity=".6"/><stop offset="1" stopColor="#f07441" stopOpacity="0"/></radialGradient>
      <linearGradient id={uid+'soil'} x2="0%" y2="100%"><stop stopColor="#e1a161"/><stop offset="1" stopColor="#743b31"/></linearGradient>
      <linearGradient id={uid+'hill'} x2="24%" y2="100%"><stop stopColor="#e5c680"/><stop offset=".66" stopColor="#85ae54"/><stop offset="1" stopColor="#4b8f47"/></linearGradient>
    </defs>
    {kind==='zonality'&&<g>
      {planet(114,80,58)}
      <g fill="none" strokeWidth="2">
        <path d="M71 42 Q113 56 157 42 M71 118Q113 132 157 118" stroke="#96edfc"/>
        <path d="M60 60Q113 77 168 60 M60 100Q113 117 168 100" stroke="#ffb884"/>
        <path d="M56 80Q115 95 172 80" stroke="#ffe378" strokeWidth="4"/>
      </g>
      <path d="M129 120L179 53L195 69L208 46L260 120Z" fill="#82929a"/>
      <path d="M208 46L260 120L218 96L203 68Z" fill="#555f72"/>
      <path d="M128 120L161 76L177 87L194 71L218 85L232 80L260 120Z" fill="#80a949"/>
      <path d="M128 120L143 100Q186 115 243 96L260 120Z" fill="#2d7347"/>
      <path d="M193 70L208 46L224 69L209 63L204 72L199 65L190 77L176 67L165 73L179 53Z" fill="#f1fcff"/>
      {grove(168,120,.7)}{grove(189,121,.54)}{grove(227,120,.76)}
      <path className="ge-preview-trail" d="M152 119Q224 98 208 48" fill="none" pathLength="100" stroke="#ffe995" strokeDasharray="9 8" strokeWidth="3"/>
    </g>}
    {kind==='lakes'&&<g>
      <path d="M21 112L78 39H257L224 124L224 140L21 128Z" fill={ref('soil')}/>
      <path d="M224 124L257 39V56L224 140Z" fill="#67453d"/>
      <path d="M21 112L78 39H257L224 124Z" fill={ref('hill')}/>
      <path d="M34 95Q64 80 117 99T235 96M120 82C70 65 151 43 186 60Q221 77 151 85" fill="none" stroke="#ebe5a4" strokeWidth="19"/>
      <path d="M34 95Q64 80 117 99T235 96M120 82C70 65 151 43 186 60Q221 77 151 85" fill="none" stroke="#128fb3" strokeWidth="13"/>
      <path className="ge-preview-trail" d="M34 95Q64 80 117 99T235 96" stroke="#bbffff" fill="none" strokeWidth="2.6" strokeDasharray="12 8"/>
      {grove(81,62,1)}{grove(63,73,.7)}{grove(102,54,.51)}{grove(231,65,.92)}{grove(211,77,.7)}
    </g>}
    {kind==='dryland'&&<g>
      <path d="M18 98L63 48H260L222 119V140L18 120Z" fill={ref('soil')}/>
      <path d="M222 119L260 48V68L222 140Z" fill="#614336"/>
      <path d="M18 98L63 48H160L120 108Z" fill="#ecb16b"/>
      <path d="M120 108L160 48H260L222 119Z" fill={ref('hill')}/>
      <path d="M36 79L68 84L84 75L96 81L133 74M68 84L72 98M84 75L76 61L105 55M97 82L112 99" stroke="#ad6341" fill="none" strokeWidth="2.5"/>
      <path className="ge-preview-trail" d="M17 45Q71 59 124 39M30 55Q88 71 141 50" fill="none" stroke="#fff3b0" strokeWidth="3" strokeDasharray="16 6"/>
      {grove(183,69,.94)}{grove(225,72,1.12)}{grove(204,79,.7)}{grove(155,98,.8)}{grove(186,105,.6)}{grove(220,100,.51)}
      <path d="M70 68V35L57 29M69 48L83 34M69 56L56 46" stroke="#6e4425" strokeWidth="4" fill="none" strokeLinecap="round"/>
    </g>}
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
      {planet(93,82,53)}
      <ellipse cx="93" cy="82" rx="25" ry="53" fill="none" stroke="#8cbacb" opacity=".6"/>
      <path d="M40 82H146M48 53Q93 68 138 53M48 111Q93 96 138 111" fill="none" stroke="#a9d6e0" opacity=".75"/>
      <path d="M93 22V142M143 43Q159 50 151 66M147 56L151 66L159 58" fill="none" stroke="#e7e6cc" strokeWidth="2"/>
      <path d="M157 136L247 136L258 40L168 40Z" fill="#173449" stroke="#7199b0"/>
      <path d="M185 121L199 49" stroke="#e1e8ed" strokeDasharray="5 5" strokeWidth="2" fill="none"/>
      <path d="M185 121Q190 75 237 54M225 52L237 54L230 66" stroke="#36d9e9" strokeWidth="4" strokeLinecap="round" fill="none"/>
      <path className="ge-preview-trail" d="M185 121Q190 75 237 54" stroke="#ccfaff" strokeDasharray="9 16" pathLength="100" strokeWidth="2" fill="none"/>
    </g>}
    {kind==='orographic'&&<g>
      <path d="M17 135H263V148H17Z" fill={ref('soil')}/>
      <path d="M17 144Q57 139 95 144T184 144T263 143" stroke="#e5b576" strokeWidth="2" fill="none"/>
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
    {(kind==='watershed'||kind==='terrain')&&<g>
      <path d="M29 96L177 122L250 87V110L177 149L29 120Z" fill={ref('soil')}/>
      <path d="M29 102L177 129L250 94M29 112L177 139L250 102" fill="none" stroke="#f4c485" strokeWidth="3"/>
      <path d="M177 122L250 87V110L177 149Z" fill="#2c191b" opacity=".4"/>
      {kind==='watershed'?<g>
        <path d="M29 96L80 44L111 67L155 23L186 73L217 50L250 87L177 122Z" fill={ref('hill')}/>
        <path d="M29 96L80 44L75 78L111 67L68 103ZM72 103L155 23L124 76L108 110ZM108 110L186 73L143 116ZM174 121L217 50L250 87Z" fill="#23614a" opacity=".8"/>
        <path d="M102 63Q109 83 86 85T68 103M186 69C194 89 151 94 147 116" stroke="#189ecf" fill="none" strokeWidth="7"/>
        <path d="M102 63Q109 83 86 85T68 103M186 69C194 89 151 94 147 116" stroke="#dcffff" className="ge-preview-trail" strokeDasharray="7 10" fill="none" strokeWidth="2.8"/>
        <path d="M155 23L124 76L108 110" stroke="#fff0a5" strokeDasharray="4 2" strokeWidth="2" fill="none"/>
        {grove(56,87,.54)}{grove(201,94,.72)}{grove(212,89,.5)}
      </g>:<g>
        <path d="M29 96L101 64L132 27L165 34L204 72L250 87L177 122Z" fill={ref('hill')}/>
        <path d="M132 27L141 66L120 99L177 122L250 87L204 72L165 34Z" fill="#174d42" opacity=".53"/>
        {[0,1,2,3,4].map(i=><ellipse key={i} cx="141" cy={38+i*14} rx={17+16*i} ry={5+i*2.2} fill="none" stroke="#293f2f" strokeWidth="1.35"/>)}
        <path d="M46 93L132 27L225 93" fill="none" stroke="#f7eaca" strokeWidth="2.5"/>
        <path d="M46 93L132 27L225 93" fill="none" stroke="#ff8c41" className="ge-preview-trail" strokeWidth="3.5" strokeDasharray="9 13"/>
        {[46,225].map(x=><circle key={x} cx={x} cy="93" r="5" fill="#112b35" stroke="#fbe9c3" strokeWidth="2"/>)}
      </g>}
    </g>}
    {kind==='sun-earth'&&<g>
      <ellipse cx="140" cy="85" rx="109" ry="48" fill="none" stroke="#aadbf5" strokeDasharray="4 5" opacity=".7"/>
      <circle cx="140" cy="85" r="72" fill={ref('sun')}/>
      <g transform="rotate(-20 45 107)">
        {planet(45,107,32)}
        <path d="M45 64V150M13 107H77" stroke="#b9faff" strokeWidth="1.4" fill="none"/>
      </g>
      <path className="ge-preview-trail" d="M111 85L71 94M114 97L75 106M119 108L80 117" stroke="#ffe892" strokeWidth="2.6" strokeDasharray="10 5" fill="none"/>
    </g>}
    {kind==='structure'&&<g>
      {planet(138,82,66)}
      <path d="M138 16A56 66 0 0 0 138 148A28 66 0 0 0 138 16Z" fill="#f5b562" stroke="#ffe1a4"/>
      <path d="M138 20A52 62 0 0 0 138 144A25 62 0 0 0 138 20Z" fill="#ce6638"/>
      <path d="M138 20A25 62 0 0 1 138 144Z" fill="#f29d47"/>
      <path d="M138 46A31 36 0 0 0 138 118A17 36 0 0 0 138 46Z" fill="#a53021" stroke="#ffb556"/>
      <path d="M138 46A17 36 0 0 1 138 118Z" fill="#e95231"/>
      <circle className="ge-preview-focus" cx="136" cy="82" r="13" fill="#ffe497" stroke="#fff2ce" strokeWidth="2"/>
      <path d="M136 82L91 59H55M115 112L96 128H55M176 52L210 31H240" fill="none" stroke="#fff3c4"/>
      {[[136,82],[115,112],[176,52]].map(([x,y])=><circle key={x} cx={x} cy={y} r="3" fill="#fff9e3"/>)}
    </g>}
    {kind==='spheres'&&<g>
      <path d="M34 92L101 63L247 83L183 117Z" fill="#46b6bc"/>
      <path d="M34 92L183 117L247 83V119L183 150L34 126Z" fill={ref('soil')}/>
      <path d="M34 108L183 134L247 100M34 116L183 142L247 110" stroke="#e9bd84" strokeWidth="3" fill="none"/>
      <path d="M34 92L101 63L170 72L111 105Z" fill="#89b954"/>
      <path d="M111 105L183 117L247 83V101L183 133L111 122Z" fill="#168aaf"/>
      <path d="M183 117L247 83V119L183 150Z" fill="#1e253a" opacity=".35"/>
      <path d="M111 105L183 117L247 83M147 96L167 99M174 88L202 92M181 106L193 102" stroke="#b6faff" strokeWidth="2" fill="none"/>
      {grove(110,77,1.4)}{grove(67,89,1.13)}{grove(100,93,.81)}{grove(136,78,.68)}
      <path d="M141 43Q130 30 145 25Q154 2 176 20Q196 12 200 29Q220 27 216 43Z" fill="#edf7fc"/>
      {[146,158,170,182,194].map(x=><path key={x} className="ge-preview-rain" d={'M'+x+' 46l-8 30'} strokeDasharray="5 4" strokeWidth="2" stroke="#b5f3ff"/>)}
    </g>}
    {kind==='plates'&&<g>
      <path d="M24 97L71 81L93 83L112 60L124 66L146 26L184 73L215 82L256 87L230 104L158 92L117 101Z" fill="#70a856"/>
      <path d="M123 63L146 26L140 72L173 94L202 86L182 71L146 26L162 66L124 92Z" fill="#4a6851"/>
      <path d="M24 97L83 97L113 61L129 78L148 54L187 98L230 103V140H24Z" fill="#bb744e"/>
      <path d="M24 105H83L113 75L129 89L148 67L187 108L230 111M24 119H83L113 94L129 105L148 90L187 121L230 123M24 132H83L113 115L129 126L148 112L187 134L230 135" fill="none" stroke="#ffd18b" strokeWidth="6"/>
      <path d="M230 103L256 87V124L230 140Z" fill="#744c3f"/>
      <path d="M25 62H79M69 53L80 62L69 71M254 62H201M212 53L201 62L212 71" stroke="#153449" strokeWidth="5" fill="none" strokeLinejoin="round"/>
      <path className="ge-preview-trail" d="M25 62H79M254 62H201" stroke="#fffdea" strokeDasharray="9 16" strokeWidth="2" fill="none"/>
    </g>}
    {kind==='atmosphere'&&<g fill="none" strokeLinecap="round">
      {planet(140,84,60)}
      {['M56 54C89 14 199 30 223 61','M235 120C195 150 84 142 49 108','M63 99Q120 63 212 80'].map((path,i)=><g key={i}>
        <path d={path} stroke={i===1?'#69d8fa':'#ffbb5e'} strokeWidth="3.5"/>
        <path className="ge-preview-trail" d={path} pathLength="100" stroke="#fff" strokeWidth="2" strokeDasharray="10 15"/>
      </g>)}
      <path d="M211 59L224 62L222 50M61 106L48 108L51 120M201 72L213 80L202 87" stroke="#fdf4d3" strokeWidth="3"/>
    </g>}
    {kind === 'globe' && <g fill="none" stroke="#b6d9d3" strokeWidth="1.4">
      {planet(140,79,57)}<ellipse cx="140" cy="79" rx="26" ry="57"/>
      <ellipse cx="140" cy="79" rx="47" ry="57"/><ellipse cx="140" cy="79" rx="57" ry="19"/>
      <path d="M89 54Q140 35 191 54M89 105Q140 124 191 105M83 79H197M140 22V136"/>
      <path className="ge-preview-trail" d="M83 79H197" pathLength="100" strokeDasharray="10 15" strokeWidth="3" stroke="#52edbf"/>
      <circle cx="163" cy="71" r="5" fill="#e6d590" stroke="none"/><path d="M163 71L220 45" strokeDasharray="3 4"/>
    </g>}
  </svg>;
}
