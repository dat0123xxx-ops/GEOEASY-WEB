import React from 'react';
import type { ThreeDItemId } from '../../content/threeDLibrary';

/** Decorative, self-authored diagrams; no 3D renderer is loaded for a library preview. */
export function ThreeDPreview({ kind }: { kind: ThreeDItemId }) {
  return <svg viewBox="0 0 280 170" aria-hidden="true" focusable="false" className={`ge-3d-preview is-${kind}`}>
    <g fill="none" stroke="currentColor" strokeWidth="1" opacity=".18"><ellipse cx="140" cy="137" rx="101" ry="15"/><path d="M20 145H260M40 153H240"/></g>
    {kind==='coriolis'&&<g>
      <circle cx="93" cy="82" r="53" fill="#285f77" stroke="#82c9df" strokeWidth="1.5"/>
      <ellipse cx="93" cy="82" rx="25" ry="53" fill="none" stroke="#8cbacb" opacity=".6"/>
      <path d="M40 82H146M48 53Q93 68 138 53M48 111Q93 96 138 111" fill="none" stroke="#a9d6e0" opacity=".75"/>
      <path d="M93 22V142M143 43Q159 50 151 66M147 56L151 66L159 58" fill="none" stroke="#e7e6cc" strokeWidth="2"/>
      <path d="M157 136L247 136L258 40L168 40Z" fill="#173449" stroke="#7199b0"/>
      <path d="M185 121L199 49" stroke="#e1e8ed" strokeDasharray="5 5" strokeWidth="2" fill="none"/>
      <path d="M185 121Q190 75 237 54M225 52L237 54L230 66" stroke="#36d9e9" strokeWidth="4" strokeLinecap="round" fill="none"/>
    </g>}
    {kind==='orographic'&&<g><path d="M35 135L140 42L245 135Z" fill="#a5b99d" stroke="currentColor"/><path d="M25 103Q66 96 99 62T150 32Q193 52 251 105M238 92L252 105L236 109" stroke="#245d87" strokeWidth="3" fill="none"/><ellipse cx="112" cy="51" rx="28" ry="13" fill="#f1ecdd" stroke="currentColor"/><path d="M95 66v18M110 66v18M125 66v18" stroke="#245d87" strokeWidth="2"/></g>}
    {kind==='watershed'&&<g><path d="M30 118L75 68L105 100L140 38L175 100L210 68L250 118L140 151Z" fill="#a5b99d" stroke="currentColor"/><path d="M140 38V145" stroke="#20271f" strokeWidth="2" strokeDasharray="5 4"/><path d="M76 83L90 121L115 140M210 83L191 121L166 140" fill="none" stroke="#245d87" strokeWidth="4"/><path d="M69 30V52M99 27V49M181 27V49M211 30V52" stroke="#245d87" strokeWidth="2"/></g>}
    {kind==='terrain'&&<g><path d="M36 125L102 56L142 83L184 45L246 125L140 151Z" fill="#91a78c" stroke="currentColor"/><path d="M63 124L106 80L143 105L183 72L220 124M83 126L110 103L144 124L184 99L202 125M100 132L145 140L188 126" fill="none" stroke="#354c3a" strokeWidth="2"/><path d="M43 127L137 114L234 126" fill="none" stroke="#f4f0d9" strokeWidth="3"/><circle cx="44" cy="127" r="4" fill="currentColor"/><circle cx="234" cy="126" r="4" fill="currentColor"/></g>}
    {kind==='sun-earth'&&<g><ellipse cx="140" cy="86" rx="103" ry="44" fill="none" stroke="currentColor" strokeDasharray="4 5"/><circle cx="140" cy="86" r="24" fill="#d4b86c"/><circle cx="231" cy="65" r="21" fill="#91ada2" stroke="currentColor"/><path d="M222 94L241 35M225 59L237 71" fill="none" stroke="#385f51" strokeWidth="2"/><path d="M175 80L202 70" stroke="#a48b45" strokeWidth="2"/></g>}
    {kind === 'structure' && <g>
      <circle cx="140" cy="82" r="61" fill="#508f87"/><circle cx="140" cy="82" r="50" fill="#c28554"/>
      <circle cx="140" cy="82" r="34" fill="#b9564c"/><circle cx="140" cy="82" r="18" fill="#efcd7c"/>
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
      <path d="M193 64V87M184 79L193 88L201 79" fill="none" stroke="#9bd3e0" strokeWidth="2"/>
    </g>}
    {kind === 'plates' && <g>
      <path d="M36 111L104 111L129 76L145 101L156 84L178 111H244V130H36Z" fill="#ad9578"/>
      <path d="M36 130H244V143H36Z" fill="#a56e52"/>
      <path d="M52 91H96M85 82L97 91L85 100M228 91H186M197 82L185 91L197 100" stroke="#d9d1a0" strokeWidth="3" fill="none" strokeLinejoin="round"/>
      <path d="M112 116Q132 107 143 115T176 119M108 126Q133 117 146 125T177 129" stroke="#e3bea0" fill="none" strokeWidth="2"/>
      <path d="M131 77L140 89L145 84" stroke="#e7d3ba" fill="none" strokeWidth="2"/>
    </g>}
    {kind === 'atmosphere' && <g fill="none" strokeLinecap="round">
      <ellipse cx="140" cy="93" rx="72" ry="47" fill="#487d89" stroke="#a5d2d5" strokeWidth="1.5"/>
      <path d="M75 78Q140 104 205 78M75 110Q140 85 205 110M140 47Q106 93 140 140M140 47Q175 93 140 140" stroke="#9ac5cb" opacity=".6"/>
      <path d="M51 58C56 29 117 20 149 34M137 25L150 34L137 39M225 121C212 151 159 153 129 142M141 139L128 142L136 153" stroke="#e0d5a1" strokeWidth="3"/>
      <path d="M96 75Q135 59 179 77M168 66L180 77L166 81" stroke="#b4e4d6" strokeWidth="2"/>
    </g>}
    {kind === 'globe' && <g fill="none" stroke="#b6d9d3" strokeWidth="1.4">
      <circle cx="140" cy="79" r="57" fill="#386774"/><ellipse cx="140" cy="79" rx="26" ry="57"/>
      <ellipse cx="140" cy="79" rx="47" ry="57"/><ellipse cx="140" cy="79" rx="57" ry="19"/>
      <path d="M89 54Q140 35 191 54M89 105Q140 124 191 105M83 79H197M140 22V136"/>
      <circle cx="163" cy="71" r="5" fill="#e6d590" stroke="none"/><path d="M163 71L220 45" strokeDasharray="3 4"/>
    </g>}
  </svg>;
}
