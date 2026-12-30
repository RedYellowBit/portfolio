// Eight spot illustrations, drawn in the same three printing inks.
const ink = "#292420", paper = "#fffaf0", red = "#e44527";
const stamps = [
  <g key="proof" transform="rotate(-10 160 90)">
    <path d="M111 36h83l22 23v89H111z" fill={ink}/><path d="M104 28h83l22 23v89H104z"/>
    <path d="M187 28v23h22M122 56h38M122 73h66M122 89h42M122 105h25"/>
    <circle cx="199" cy="118" r="32" fill={red}/><path d="m183 118 10 10 20-23" stroke={paper} strokeWidth="6" fill="none"/>
  </g>,
  <g key="bill" transform="rotate(9 160 90)"><path d="M103 23l12 8 12-8 12 8 12-8 12 8 12-8 12 8 12-8v128l-12-8-12 8-12-8-12 8-12-8-12 8-12-8-12 8z"/>
    <path d="M119 52h45M119 69h24m26 0h12M119 86h20m30 0h12M119 104h60" strokeDasharray="4 4"/><circle cx="202" cy="114" r="31" fill={red}/><path stroke={paper} d="M190 99h24m-24 8h24m-22-8q24 13 0 18l16 14" fill="none"/></g>,
  <g key="bowl"><path d="m169 86 74-64m-64 64 79-51M120 65q-13-9-1-20t0-20m25 40q-13-9-1-20t0-20" fill="none"/>
    <path d="M126 133h68v15h-68zM79 80q12 60 81 60t81-60z"/><path d="M85 97h150l-8 12H93z" fill={red}/></g>,
  <g key="world" transform="rotate(-21 160 86)"><circle cx="160" cy="86" r="66"/><ellipse cx="160" cy="86" rx="35" ry="66"/><path d="M94 86h132M160 20v132M105 51q55 22 110 0M105 121q55-22 110 0" fill="none"/><ellipse cx="160" cy="86" rx="109" ry="24" fill="none" stroke={red}/><circle cx="265" cy="81" r="9" fill={red}/></g>,
  <g key="risk"><path d="M73 127a87 87 0 0 1 174 0z"/><path d="M97 116a64 64 0 0 1 126 0" fill="none" strokeWidth="12" strokeDasharray="2 9"/><path fill={red} d="m151 122 57-55-41 64z"/><circle cx="160" cy="125" r="12"/></g>,
  <g key="mail" transform="rotate(-9 160 90)"><rect x="83" y="44" width="154" height="95" rx="5"/><path d="m84 136 75-61 77 61M84 46l76 60 76-60"/><circle cx="230" cy="45" r="23" fill={red}/><path d="M230 32v14m0 9v1" stroke={paper} strokeWidth="5"/></g>,
  <g key="wallet" transform="rotate(7 160 90)"><path d="m87 55 124-30v55H87z" fill={red}/><rect x="85" y="55" width="150" height="87" rx="10"/><rect x="181" y="81" width="61" height="34" rx="12" fill={red}/><circle cx="198" cy="98" r="6"/></g>,
  <g key="mask"><path d="M61 57q58-35 99 0 41-35 99 0-8 117-99 51-91 66-99-51z"/><path d="M85 69q35-6 53 18-38 19-53-18z" fill={ink}/><path d="M235 69q-35-6-53 18 38 19 53-18z" fill={red}/></g>,
];

export default function Print({ index }: { index: number }) {
  return <svg className="print" aria-hidden viewBox="0 0 320 176">
    <defs><pattern id="dots" width="5" height="5" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill={ink}/></pattern></defs>
    <circle cx="160" cy="88" r="77" fill="#ffbe27"/>
    <circle cx="169" cy="90" r="76" fill="url(#dots)" opacity=".4"/>
    <g fill={red}>{[[58,54,1],[262,130,.8],[75,139,.55],[247,40,.45]].map(([x,y,s])=><path key={x} transform={`translate(${x} ${y}) scale(${s})`} d="M0-17Q2-2 14 0Q2 2 0 17Q-2 2-14 0Q-2-2 0-17"/>)}</g>
    <g stroke={ink} strokeWidth="3.5" fill={paper} strokeLinejoin="round" strokeLinecap="round">{stamps[index]}</g>
  </svg>;
}
