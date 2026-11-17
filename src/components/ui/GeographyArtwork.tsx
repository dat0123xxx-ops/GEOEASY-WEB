import { useId } from 'react';

/** Decorative motifs; learning maps and models keep their own data. */
export function GeographyArtwork({ variant = 0 }: { variant?: number }) {
  const id = useId();
  const palettes = ['#d6b77b', '#8da7b5', '#c9826e', '#8caa91', '#d7a77c', '#9a9fc1', '#d3c59a', '#c6c6bf'];
  const pattern = variant % 4;
  return <svg viewBox="0 0 300 450" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
    <defs><pattern id={`${id}-grid`} width="30" height="30" patternUnits="userSpaceOnUse"><path d="M30 0H0V30" fill="none" stroke="#1c1c1b" strokeOpacity=".12" strokeWidth=".6"/></pattern><clipPath id={`${id}-clip`}><rect width="300" height="450"/></clipPath></defs>
    <g clipPath={`url(#${id}-clip)`}>
      <rect width="300" height="450" fill={palettes[variant % palettes.length]}/><rect width="300" height="450" fill={`url(#${id}-grid)`}/>
      {pattern === 0 && <g transform="translate(150 295)"><circle r="113" fill="#e9e0c6"/><g fill="none" stroke="#1c1c1b" strokeWidth="1.2"><circle r="113"/><ellipse rx="49" ry="113"/><ellipse rx="88" ry="113"/><ellipse rx="113" ry="38"/><ellipse rx="113" ry="80"/><path d="M-113 0H113M0-113V113"/></g><ellipse rx="155" ry="32" transform="rotate(-30)" fill="none" stroke="#1c1c1b" strokeWidth="1.5"/><circle cx="132" cy="-78" r="8" fill="#1c1c1b"/></g>}
      {pattern === 1 && <g fill="none" stroke="#1c1c1b" strokeWidth="1.5"><path d="M-50 420Q85 80 170 260T350 180M-55 445Q85 105 170 285T350 205M-60 470Q85 130 170 310T350 230M-65 495Q85 155 170 335T350 255M-70 520Q85 180 170 360T350 280M-75 545Q85 205 170 385T350 305"/><circle cx="167" cy="270" r="82" fill="#dedfd5" fillOpacity=".7"/><path d="M167 164V376M61 270H273" strokeDasharray="3 5"/><circle cx="167" cy="270" r="5" fill="#1c1c1b"/></g>}
      {pattern === 2 && <g transform="translate(22 205)"><path d="M-30 248L85 30l47 84L196-15l100 263Z" fill="#1c1c1b"/><path d="M85 30l-27 52 27-12 25 9ZM196-15l-24 52 24-15 24 10Z" fill="#e8e4d9"/><path d="M-20 283Q66 183 132 251T300 226M-20 308Q66 208 132 276T300 251" fill="none" stroke="#e8e4d9" strokeWidth="1.5"/><circle cx="225" cy="35" r="29" fill="#e8e4d9"/></g>}
      {pattern === 3 && <g transform="translate(30 173)"><g fill="#1c1c1b"><rect x="0" y="155" width="38" height="90"/><rect x="56" y="105" width="38" height="140"/><rect x="112" y="55" width="38" height="190"/><rect x="168" y="5" width="38" height="240"/></g><path d="M-5 260H245M-5 125L70 60l55 15 100-100" fill="none" stroke="#e9e4d8" strokeWidth="3"/><circle cx="225" cy="-25" r="8" fill="#e9e4d8"/></g>}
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
