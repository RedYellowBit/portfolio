// Separate ink layers keep the rim, steam and hand together during a sip.
export function Portrait() {
  return <svg className="portrait" role="img" aria-label="Tired Skully wearing headphones and sipping coffee under a crescent moon" viewBox="0 0 440 290" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <pattern id="hatch" width="4" height="4" patternTransform="rotate(34)" patternUnits="userSpaceOnUse"><path stroke="currentColor" strokeWidth="1.5" d="M0 0V4"/></pattern>
      <pattern id="dots" width="4" height="4" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".85" fill="currentColor"/><circle cx="3" cy="3" r=".85" fill="currentColor"/></pattern>
      <pattern id="twill" width="5" height="5" patternTransform="rotate(-32)" patternUnits="userSpaceOnUse"><path stroke="var(--paper)" strokeWidth=".9" d="M0 0V5"/></pattern>
      <path id="spark" d="M0-9Q1 0 6 0Q1 0 0 9Q-1 0-6 0Q-1 0 0-9Z"/>
      <path id="bone" d="M1 0Q-2-6 3-6Q7-4 6-2L24-2Q28-9 30-3Q33-2 30 2Q30 6 25 4L23 2H7Q4 7 1 5Q-2 4 1 0Z"/>
    </defs>
    <path fill="currentColor" d="M0 0H440V290H0Z"/>
    <g fill="var(--paper)">
      <path d="M376 19A32 32 0 1 0 408 66Q369 78 376 19Z"/>
      {Array.from({length:105},(_,i)=><circle key={i} cx={(i*83+7)%438} cy={(i*i*29+17*i+14)%213} r={i%5===0?1.05:.55}/>)}
      {[[56,70],[96,33],[323,37],[405,119],[49,143],[110,111],[301,88]].map(([x,y],i)=><use href="#spark" key={x} transform={`translate(${x} ${y}) scale(${i%2?.7:1.2})`}/>)}
    </g>
    <g stroke="var(--paper)" fill="none" opacity=".55" strokeWidth=".7">
      {Array.from({length:48},(_,i)=><path key={i} d={`M-4 ${153+i*2.9}q58 ${-18+i*.6} 132 9t180 -3t160 -15`}/>)}
    </g>
    <g fill="currentColor">
      <path d="M0 177L17 163L30 174V146L38 103L46 146V169L62 153L84 168V151H90V174L130 196H440V290H0Z"/>
      <path d="M440 172L425 158L416 167V142L407 124L398 142V160L386 152L363 175L338 167L315 198H440Z"/>
    </g>
    <path fill="var(--paper)" d="M36 147h3v8h-3zM55 176h4v4h-4zM67 171h4v6h-4zM405 144h3v6h-3zM389 165h3v5h-3zM12 175h3v6h-3z"/>
    <g stroke="var(--paper)" strokeWidth="2.6" strokeLinejoin="round">
      <path fill="currentColor" d="M39 300Q48 235 108 222L165 207H215L267 223Q315 234 331 300Z"/>
      <path fill="url(#twill)" d="M48 293Q61 232 126 222L94 253L84 300M270 233Q307 249 316 299H283Z"/>
      <path fill="none" d="M67 287L92 254L73 290M112 238L103 264M261 248L276 277M178 207V231M202 203V231"/>
    </g>
    <g fill="var(--paper)" stroke="currentColor" strokeWidth="2.5">
      {[0,1,2].map(i=><path key={i} transform={`translate(0 ${i*10})`} d="M174 201Q188 196 205 201L210 209L204 212H174L169 207Z"/>)}
      <path d="M179 237L189 232L201 237L196 258L202 272L196 296H184L178 272L184 254Z"/>
      {[-1,1].map(sign=><g key={sign} transform={`translate(190 0) scale(${sign} 1)`}>
        <path d="M5 236Q24 232 49 217Q71 211 73 222Q71 232 54 228L15 246Q2 250 5 236Z"/>
        {[0,1,2].map(i=><path key={i} transform={`translate(0 ${i*20})`} d="M9 254Q25 240 62 239Q75 240 75 263Q68 249 60 250Q34 251 11 265Z"/>)}
      </g>)}
    </g>
    <g className="head" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="var(--paper)">
      <path stroke="var(--paper)" strokeWidth="15" fill="none" d="M95 115Q91 10 187 11Q277 9 283 110"/>
      <path strokeWidth="9" fill="none" d="M95 115Q91 10 187 11Q277 9 283 110"/>
      <path d="M247 102Q275 85 286 102Q300 127 282 155Q272 164 250 149Z"/>
      <path fill="url(#hatch)" d="M264 97Q292 98 283 140L270 154L260 150Z"/>
      <path d="M148 130Q128 145 153 180L166 202Q176 215 217 206L242 182L239 135Z"/>
      <path fill="url(#hatch)" d="M149 147L181 189L201 209H176L155 185Z"/>
      <path d="M129 138Q110 131 111 99Q105 47 153 31Q204 12 238 42Q265 61 262 98L256 118Q266 139 241 149L235 172Q224 182 186 175L173 154Q143 160 129 138Z"/>
      <path fill="url(#dots)" stroke="none" d="M158 31Q115 71 156 114L177 150Q123 152 113 108Q107 52 158 31M245 51Q266 77 253 114L249 86Z"/>
      <path fill="url(#hatch)" stroke="none" d="M144 144Q168 136 184 144L196 170L180 167L173 154Z"/>
      <g strokeWidth="1.35" fill="none"><path d="M157 47Q184 32 208 37M173 42L193 39M177 72Q187 66 197 73M219 53L214 61L222 66L220 72M144 134Q160 144 169 141M160 158L168 167L160 179M199 198Q224 200 230 189"/></g>
      {[[181,106,24],[239,103,18]].map(([x,y,r])=><g key={x} transform={`translate(${x} ${y}) scale(${r/24} 1)`}>
        <path fill="currentColor" d="M-23-2Q-20-21-3-20Q21-20 23-2Q25 17 4 20Q-20 20-23-2Z"/>
        <g className="blink" fill="var(--paper)" stroke="none">
          <path d="M-16-2L16 1Q10 11-6 8Q-14 6-16-2Z"/>
          <circle cx="5" cy="2" r="5" fill="currentColor"/>
        </g>
        <path fill="none" strokeWidth="1.7" d="M-21 16Q-10 29 9 24M-15 25L-6 28M-21-20Q-11-27 2-26"/>
      </g>)}
      <path fill="currentColor" d="M214 120Q209 120 205 140Q206 146 214 139Q222 146 224 140Z"/>
      <path fill="currentColor" d="M171 150Q181 156 187 166L183 183L169 171Z"/>
      {Array.from({length:8},(_,i)=><rect key={i} x={182+7*i} y={157+Math.sin(i*.46)*3} width="7.4" height="22" rx="3.5" strokeWidth="1.7"/>)}
      <path d="M179 169Q209 177 240 168" fill="none" strokeWidth="2"/>
      <path d="M115 61Q94 64 89 101L91 129Q92 157 126 158L142 147L139 95L124 85Z"/>
      <rect x="104" y="86" width="45" height="74" rx="20" fill="currentColor" stroke="var(--paper)"/>
      <ellipse cx="119" cy="122" rx="17" ry="31" fill="url(#twill)" stroke="var(--paper)" strokeWidth="1.6"/>
      <ellipse cx="119" cy="122" rx="12" ry="23" fill="currentColor" stroke="var(--paper)" strokeWidth="1.3"/>
      <path d="M117 153C111 184 82 191 99 223S124 269 95 295" fill="none" stroke="var(--paper)" strokeWidth="2"/>
    </g>
    <g className="sip" stroke="currentColor" fill="var(--paper)" strokeWidth="3" strokeLinejoin="round">
      <g stroke="var(--paper)" className="steam" strokeWidth="2" fill="none" strokeLinecap="round">
        <path d="M302 164C285 144 322 137 305 115Q296 105 306 97"/>
        <path d="M321 162C341 144 307 132 328 114"/>
        <path d="M341 164Q350 151 338 143"/>
      </g>
      <path d="M351 179Q392 174 385 202Q382 224 351 223V213Q378 210 374 193Q372 187 351 190Z"/>
      <path d="M277 176Q276 220 288 235Q314 247 344 235Q355 223 356 176Z"/>
      <path fill="url(#dots)" stroke="none" d="M318 182Q345 199 315 239L346 232L355 178Z"/>
      <ellipse cx="316" cy="176" rx="40" ry="8"/>
      <ellipse cx="316" cy="178" rx="35" ry="4" fill="currentColor" stroke="none"/>
      <path fill="currentColor" d="M306 194L309 205L318 208L309 211L306 222L302 211L294 208L302 205Z" stroke="none"/>
      <g strokeWidth="2">
        {[0,1,2,3].map(i=><g key={i} transform={`translate(${345-i*1.5} ${199+i*10}) rotate(${i*7-15})`}>
          <use href="#bone"/><use href="#bone" transform="translate(31 1) rotate(43) scale(.72 .92)"/>
        </g>)}
        <path d="M382 212L398 224L386 252L372 258L353 242L367 239Z"/>
        <use href="#bone" transform="translate(367 248) rotate(66) scale(3 1.6)"/>
        <use href="#bone" transform="translate(380 244) rotate(61) scale(3 1.4)"/>
      </g>
    </g>
  </svg>;
}
