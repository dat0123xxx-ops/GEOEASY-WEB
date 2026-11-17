import { useId } from 'react';
import type { ReactElement } from 'react';
import type { PosterArtworkTopic } from './gradePosterThemes';

const INK = '#1c1c1b';
const PAPER = '#e9e0c6';
const PALETTES: Record<PosterArtworkTopic, string> = {
  earth: '#d6b77b', continents: '#8da7b5', 'vietnam-nature': '#c9826e',
  'vietnam-economy': '#8caa91', 'geography-systems': '#d7a77c',
  'world-connections': '#9a9fc1', 'vietnam-regions': '#d3c59a', review: '#c6c6bf', atlas: '#8da7b5',
};

function EarthScene() {
  return <g>
    <g fill="none" stroke={INK} strokeWidth="1.3"><circle cx="244" cy="226" r="13"/><path d="M244 202v-7m0 62v-7m-24-24h-7m62 0h-7m-42-18-5-5m46 46-5-5m0-36 5-5m-46 46 5-5"/></g>
    <g transform="translate(136 307)" stroke={INK} strokeWidth="1.3">
      <circle r="98" fill={PAPER}/><g fill="none"><circle r="98"/><ellipse rx="39" ry="98"/><ellipse rx="76" ry="98"/><ellipse rx="98" ry="35"/><ellipse rx="98" ry="71"/><path d="M-98 0H98M0-98V98"/></g>
    </g>
    <g transform="translate(251 382)" stroke={INK} strokeWidth="1.2"><path d="M0-27 9 0 0 27-9 0Z" fill={PAPER}/><path d="M-22 0 0-7 22 0 0 7Z" fill={PAPER}/><path d="M0-27 9 0H0Z" fill={INK}/><circle r="3" fill={INK}/></g>
    <g fill="none" stroke={INK} strokeWidth="1.2"><path d="M26 421q18-9 36 0t36 0m18 0h85M26 431q18-9 36 0t36 0m18 0h85"/><path d="M28 204h38m-38 8h22"/></g>
  </g>;
}

function ContinentsScene() {
  // Paper-cut continents on a folded sheet; no political boundaries or projection claim.
  return <g stroke={INK} strokeWidth="1.2" strokeLinejoin="round">
    <path d="m25 230 83-17 84 17 83-17v168l-83 17-84-17-83 17Z" fill={PAPER}/>
    <path d="m108 213 84 17v168l-84-17Z" fill={INK} fillOpacity=".07" stroke="none"/>
    <g fill="none" strokeOpacity=".28"><path d="m25 271 83-17 84 17 83-17M25 313l83-17 84 17 83-17M25 355l83-17 84 17 83-17M66 222v167m42-176v168m42-160v168m42-159v168m42-177v168"/></g>
    <g fill={INK} stroke="none">
      <path d="m39 264 12-16 23-7 17 7 13-6 6 12-14 14-7 18-13-2-8-12-14 5Zm38 24 13 2 8 14 11 5 5 15-9 8-7 28-11 16-8-15 6-19-7-20 4-17Z"/>
      <path d="m107 237 10-8 13 5-2 13-13 4Z"/>
      <path d="m136 264 10-14 18-5 8-14 29 6 14-5 24 9 21 23-8 16-18-5-13 13-12-7-5 18-13 10-11-18-10-5-8-15-14 8-7-9-12 6-8-7Z"/>
      <path d="m146 282 16 1 15 14-2 17-11 9-5 26-12 8-10-19-3-20-11-16 8-15Z"/>
      <path d="m220 339 18-12 13 6 9 18-8 12-19-1-15-12Zm-30-8 4-7 4 15-4 9Zm17-18 10 3 6-1 9 4 10 1-3 5-15-3-9-1Zm48 56 5-6 4 8-4 9Z"/>
      <path d="m46 377 26-7 28 4 25-3 37 13 34-2 29-9 28-1 3 8-31 1-29 10-34 2-38-12-23 1-28-5-27 7Z"/>
    </g>
    <g fill="none"><path d="M31 418h70m-70 6h70m-70-12v18m35-18v18m35-18v18"/><path d="m236 410 8-12 8 12-8 12Z" fill={PAPER}/><path d="m244 398 8 12h-8Z" fill={INK}/></g>
  </g>;
}

function VietnamNatureScene() {
  return <g stroke={INK} strokeWidth="1.3" strokeLinejoin="round">
    <g fill={PAPER}><circle cx="250" cy="231" r="19" stroke="none"/><path d="M178 225c-4-13 8-24 20-18 7-16 30-12 32 5 15-2 24 18 10 24h-55c-8 0-12-6-7-11Z"/></g>
    <path d="m188 246-5 10m20-10-5 10m20-10-5 10" fill="none"/>
    <path d="M-12 338c23-8 26-70 51-70 23 0 15 43 37 43 22 0 8-80 39-80 30 0 17 69 44 69 23 0 20-29 42-29s25 56 57 67Z" fill={INK} fillOpacity=".2" stroke="none"/>
    <path d="M-8 368v-38c18 0 21-34 39-34 18 0 15 38 35 38 19 0 17-71 42-71 25 0 20 61 44 61s21-31 44-31c25 0 28 45 55 56 18 8 37 1 57-6v107H-8Z" fill={INK}/>
    <path d="M170 313c-61 35 77 38 35 65-20 13-95 10-91 31 1 12 45 19 61 41h64c-12-35-86-29-82-43 5-18 74-7 78-37 4-30-81-30-65-57Z" fill={PAPER} stroke="none"/>
    <g fill={PAPER} stroke="none"><path d="M41 350c-25-3-28-26-9-35-8-23 25-35 34-13 24-3 32 25 12 35-2 20-27 24-37 13Z"/><path d="M87 374c-15-1-20-17-8-26-3-16 17-23 24-9 17-3 25 18 10 24-2 12-16 18-26 11Z"/></g>
    <g fill="none" stroke={INK}><path d="M54 326v67m0-35-13-15m13 0 14-15M94 352v49m0-29 11-13m-11 19-9-8"/></g>
    <g fill="none" stroke={PAPER}><path d="M-5 412q24-13 49 0t49 0M-5 423q24-13 49 0t49 0M250 399h48m-40 10h40m-31 10h31"/></g>
  </g>;
}

function VietnamEconomyScene() {
  return <g stroke={INK} strokeWidth="1.3" strokeLinejoin="round">
    <path d="m23 269 83-32 55 28-83 34Z" fill={PAPER}/>
    <g fill="none"><path d="m38 278 82-32m-65 41 83-32m-62 40 83-32M50 258l55 29m-27-40 55 29"/><path d="M99 226v17m-5-13 5 7 6-10"/></g>
    <path d="M169 266v-30l31 18v-18l30 18v-32h18v64h-79Z" fill={INK}/>
    <path d="M175 272h13m9 0h13m9 0h13m-2-57v-12h18v12" stroke={PAPER} fill="none"/>
    <path d="M238 206v-12" fill="none" strokeDasharray="2 5"/>
    <path d="M20 317h103c30 0 32-20 61-20h94M20 393h95c37 0 37-49 76-49h87" fill="none" stroke={PAPER} strokeWidth="14"/>
    <path d="M20 317h103c30 0 32-20 61-20h94M20 393h95c37 0 37-49 76-49h87" fill="none" strokeDasharray="6 5"/>
    <g fill={INK}><path d="m29 360 22-20 22 20v27H29Zm56-21 19-17 19 17v29H85Z"/><path d="M165 362h27v-48h27v48h13v-34h32v66h-99Z"/></g>
    <g stroke={PAPER} fill="none"><path d="M42 368h9v19m47-39h10v9m78-34h6m-6 10h6m12-10h6m-6 10h6m-6 10h6m32-6h6m-6 10h6m-6 10h6m-6 10h6"/></g>
    <g transform="translate(132 399)"><path d="M0 0h30v13H0Zm30 4h11l9 9H30Z" fill={PAPER}/><circle cx="9" cy="15" r="5" fill={INK}/><circle cx="39" cy="15" r="5" fill={INK}/></g>
    <path d="M27 431h216m-204-5v12m26-12v12m26-12v12m26-12v12m26-12v12m26-12v12m26-12v12m26-12v12" fill="none"/>
    <circle cx="130" cy="317" r="4" fill={INK}/><circle cx="202" cy="297" r="4" fill={INK}/>
  </g>;
}

function GeographySystemsScene() {
  // An exploded atlas: nature, water/land use, settlements; conceptual layers, not a scale model.
  return <g stroke={INK} strokeWidth="1.3" strokeLinejoin="round">
    <path d="m28 376 118-45 126 45-119 49Z" fill={INK}/>
    <g fill={PAPER}><path d="m160 367 19-8 17 6v29l-17 8-19-6Zm38 8 20-8 17 7v29l-19 8-18-7Z"/><path d="m121 387 18-7 15 6v19l-17 7-16-6Z"/></g>
    <path d="m52 387 43-17 17 6-43 17Zm127-28v43m37-35v44M28 299l118-45 126 45-119 49Z" fill={PAPER}/>
    <path d="m28 299 125 49v9L28 308Zm125 49 119-49v9l-119 49Z" fill={INK}/>
    <path d="M112 269c39 21-6 23 24 41 16 10 57 10 67 19l-25 10c-13-12-54-14-68-23-28-17 7-29-21-37Z" fill={INK} stroke="none"/>
    <g fill="none"><path d="m171 274 53 19-31 13m-31-22 53 20m-65-9 51 18M68 290l29 12m-40-7 29 12m-40-8 29 12"/></g>
    <path d="m28 228 118-31 126 31-119 48Z" fill={PAPER}/>
    <path d="m28 228 125 48v9L28 237Zm125 48 119-48v9l-119 48Z" fill={INK}/>
    <path d="m77 230 26-31 21 25 18-21 31 41-25 10Z" fill={INK}/>
    <g fill="none"><path d="M207 218c-19-3-30 12-15 16h44m-50 7h37M39 251v31m219-31v31M39 327v30m219-30v30" strokeDasharray="3 5"/></g>
    <g fill={INK} stroke="none"><circle cx="60" cy="228" r="7"/><path d="M59 227h2v14h-2Z"/><circle cx="203" cy="251" r="6"/></g>
    <path d="M203 250v10m-24 115v17m37-10v17M30 424h61m-61 7h38" fill="none" stroke={PAPER}/>
  </g>;
}

function WorldConnectionsScene() {
  return <g stroke={INK} strokeWidth="1.3" strokeLinejoin="round">
    <path d="M35 295c17-84 148-128 225-39M35 295c89-61 156-45 225-39M89 233c15 70 80 111 152 62" fill="none"/>
    <path d="M35 295c75 51 157 55 225-39M89 233c57-10 112 8 152 62" fill="none" strokeDasharray="3 5"/>
    <g fill={PAPER} stroke="none"><path d="m26 261 19-18 19 3 14 19-12 15-10-5-5 18-14-7-4-15Zm52 25 12 10 6 18-13 23-8-17 4-10-11-15Z"/><path d="m160 234 20-13 21 9 28-4 18 15-7 17-18 1-7 14-13-10-17 8-9-15-16-6Zm9 38 20 3 10 18-13 23-12-11-9-19Zm69 40 17-7 14 11-8 13-18-2Z"/></g>
    <g fill={INK}><circle cx="35" cy="295" r="5"/><circle cx="89" cy="233" r="5"/><circle cx="260" cy="256" r="5"/><circle cx="241" cy="295" r="5"/></g>
    <g fill="none"><path d="M27 380v-55h63v18M27 325l63 18H39m51 0v24M39 343v37M23 380h23"/></g>
    <path d="M60 384h154l38-13-24 36H80Z" fill={INK}/>
    <g fill={PAPER}><path d="M92 365h34v19H92Zm35 0h34v19h-34Zm35 0h34v19h-34Zm-52-20h34v20h-34Zm35 0h34v20h-34Zm54 14h24v24l-24 1Z"/></g>
    <path d="M204 359v-14h14v14m-104-10v12m7-12v12m7-12v12m7-12v12m16-12v12m7-12v12m7-12v12m7-12v12M84 396h119" fill="none"/>
    <path d="M21 417q18-9 36 0t36 0 36 0 36 0 36 0 36 0 36 0M37 429q18-9 36 0t36 0 36 0 36 0 36 0 36 0" fill="none"/>
  </g>;
}

function VietnamRegionsScene() {
  // Landscape vignettes linked by a route; deliberately not a national boundary map.
  return <g stroke={INK} strokeWidth="1.3" strokeLinejoin="round">
    <path d="m24 274 44-60 23 29 22-16 48 56-58 30Z" fill={INK}/>
    <path d="m24 274 79 39 58-30v12l-58 30-79-39Z" fill={PAPER}/>
    <path d="m42 277 23-9 16 9 18-9 24 12m-73 6 16-7 15 8 20-8 17 8" fill="none" stroke={PAPER}/>
    <path d="m140 305 71-35 70 34-72 37Z" fill={PAPER}/>
    <path d="m140 305 69 36 72-37v12l-72 37-69-36Z" fill={INK}/>
    <path d="m157 300 69 33m-51-42 70 33m-51-42 70 32m-106-1 71-34m-53 43 71-35" fill="none"/>
    <path d="m23 377 80-37 79 36-79 42Z" fill={INK}/>
    <g fill={PAPER}><path d="m57 363 17-8 16 7v32l-17 8-16-7Zm35-4 18-8 16 7v41l-18 9-16-8Zm38 17 16-7 15 7v21l-16 8-15-7Z"/></g>
    <path d="M74 355v47m36-51v57m35-39v36" fill="none"/>
    <path d="M142 238c-38 29-22 50 26 64 59 17 7 50-20 58-44 14-12 47 57 54" fill="none" stroke={INK} strokeWidth="11"/>
    <path d="M142 238c-38 29-22 50 26 64 59 17 7 50-20 58-44 14-12 47 57 54" fill="none" stroke={PAPER} strokeWidth="7"/>
    <g fill={INK} stroke={PAPER} strokeWidth="2"><circle cx="132" cy="253" r="5"/><circle cx="182" cy="312" r="5"/><circle cx="144" cy="365" r="5"/><circle cx="205" cy="414" r="5"/></g>
    <g fill="none"><path d="M198 225h65m-53 8h53m-43 8h43M218 378q14-8 28 0t28 0m-56 11q14-8 28 0t28 0m-56 11q14-8 28 0t28 0M20 430h88"/><path d="m231 360 13-16 13 16Zm13-16v25" fill={PAPER}/></g>
  </g>;
}

function ReviewScene() {
  return <g stroke={INK} strokeWidth="1.3" strokeLinejoin="round">
    <path d="M27 283q51-16 107 12 55-28 110-12v125q-55-17-110 10-56-27-107-10Z" fill={INK}/>
    <path d="M34 269q49-15 100 12 51-27 103-12v128q-52-17-103 10-51-27-100-10Z" fill={PAPER}/>
    <path d="M134 281v126M47 288q37-7 71 10M47 299q37-7 71 10M47 310q37-7 71 10M47 321q37-7 71 10M47 367q37-7 71 10M47 378q37-7 71 10" fill="none"/>
    <path d="m52 350 12-14 13 13 15-8 20 20H52Z" fill={INK} stroke="none"/>
    <g transform="rotate(8 199 281)">
      <path d="M154 215h75l19 19v113h-94Z" fill={PAPER}/>
      <path d="M229 215v19h19" fill="none"/>
      <g fill="none"><path d="M168 245h13v13h-13Zm0 31h13v13h-13Zm0 31h13v13h-13Z"/><path d="m170 250 5 5 11-14m-16 40 5 5 11-14" strokeWidth="2"/><path d="M194 249h37m-37 7h25m-25 24h37m-37 7h25m-25 24h37m-37 7h25"/></g>
    </g>
    <path d="m228 389 32-88 12 5-32 88-12 12Z" fill={INK}/>
    <path d="m228 389 12 5-12 12Zm32-88 4-10 12 5-4 10Z" fill={PAPER}/>
    <path d="m233 385 29-78M28 430h171m-171 6h111" fill="none" stroke={INK}/>
    <circle cx="65" cy="233" r="18" fill={INK}/><path d="m56 233 6 6 13-14" fill="none" stroke={PAPER} strokeWidth="2"/>
  </g>;
}

function AtlasScene() {
  return <g fill="none" stroke={INK} strokeWidth="1.5"><path d="M-50 420Q85 80 170 260T350 180M-55 445Q85 105 170 285T350 205M-60 470Q85 130 170 310T350 230M-65 495Q85 155 170 335T350 255M-70 520Q85 180 170 360T350 280M-75 545Q85 205 170 385T350 305"/><circle cx="167" cy="270" r="82" fill="#dedfd5" fillOpacity=".7"/><path d="M167 164V376M61 270H273" strokeDasharray="3 5"/><circle cx="167" cy="270" r="5" fill={INK}/></g>;
}

const SCENES: Record<PosterArtworkTopic, () => ReactElement> = {
  earth: EarthScene, continents: ContinentsScene, 'vietnam-nature': VietnamNatureScene,
  'vietnam-economy': VietnamEconomyScene, 'geography-systems': GeographySystemsScene,
  'world-connections': WorldConnectionsScene, 'vietnam-regions': VietnamRegionsScene,
  review: ReviewScene, atlas: AtlasScene,
};

/** Decorative curriculum cues; live HTML supplies the title, lessons supply maps and data. */
export function GeographyArtwork({ topic }: { topic: PosterArtworkTopic }) {
  const id = useId();
  const Scene = SCENES[topic];
  return <svg viewBox="0 0 300 450" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
    <defs><pattern id={`${id}-grid`} width="30" height="30" patternUnits="userSpaceOnUse"><path d="M30 0H0V30" fill="none" stroke="#1c1c1b" strokeOpacity=".12" strokeWidth=".6"/></pattern><clipPath id={`${id}-clip`}><rect width="300" height="450"/></clipPath></defs>
    <g clipPath={`url(#${id}-clip)`}>
      <rect width="300" height="450" fill={PALETTES[topic]}/><rect width="300" height="450" fill={`url(#${id}-grid)`}/>
      <g data-poster-scene={topic}><Scene/></g>
    </g>
  </svg>;
}

export function MonoGlobeArtwork() {
  const id = useId();
  return <svg viewBox="0 0 300 450" aria-hidden="true" focusable="false">
    <defs><radialGradient id={`${id}-shade`} cx="32%" cy="26%" r="85%"><stop stopColor="#fafaf7"/><stop offset=".55" stopColor="#bdbdb7"/><stop offset="1" stopColor="#41413e"/></radialGradient><clipPath id={`${id}-sphere`}><circle cx="150" cy="221" r="138"/></clipPath></defs>
    <ellipse cx="150" cy="390" rx="108" ry="9" fill="#1c1c1b" opacity=".12"/><circle cx="150" cy="221" r="138" fill={`url(#${id}-shade)`}/>
    <g clipPath={`url(#${id}-sphere)`} fill="none" stroke="#363632" strokeWidth=".9" opacity=".6" transform="rotate(-18 150 221)"><ellipse cx="150" cy="221" rx="50" ry="138"/><ellipse cx="150" cy="221" rx="103" ry="138"/><path d="M150 83V359M12 221H288"/><ellipse cx="150" cy="180" rx="132" ry="36"/><ellipse cx="150" cy="263" rx="132" ry="36"/><ellipse cx="150" cy="126" rx="96" ry="19"/><ellipse cx="150" cy="316" rx="96" ry="19"/></g>
    <ellipse cx="150" cy="221" rx="158" ry="39" fill="none" stroke="#1c1c1b" strokeWidth="1" transform="rotate(-32 150 221)"/><circle cx="17" cy="304" r="5" fill="#1c1c1b"/>
  </svg>;
}
