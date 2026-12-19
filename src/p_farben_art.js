/* Recolorable illustration from the Valencia prototype. */
const valenciaRepeat = (n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
function valenciaLeaf(x,y,angle,s,c){return `<g transform="translate(${x} ${y}) rotate(${angle}) scale(${s})"><path d="M0 0Q24-37 79-6Q36 23 0 0" fill="${c}"/><path d="M0 0L79-6Q36 23 0 0" fill="#103b42" opacity=".25"/><path d="M0 0L55-5" stroke="#fff9cd" opacity=".55" stroke-width="1.8"/></g>`}
function valenciaPalm(x,y,s,c){return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-5 2Q-13-61 0-118Q-4-57 5 2" fill="#804633"/><g transform="translate(0 -114)">${valenciaRepeat(9,i=>`<path transform="rotate(${i*35-58}) scale(${i%2?.83:1})" d="M0 0Q31-39 62-4L47-9L51-4L39-9L42-4L24-7Z" fill="${i%3?c:'#084e44'}"/>`)}</g></g>`}
function valenciaOrange(x,y,s){return `<g transform="translate(${x} ${y}) scale(${s})"><circle r="28" fill="#fc9022"/><path d="M24-14A28 28 0 0 1-25 13Q13 31 24-14" fill="#ec581d"/><path d="M-19-7q3-9 12-12" stroke="#ffce53" fill="none" stroke-width="5" stroke-linecap="round"/><path d="M-10-25l6-2 4-5 1 6 6 1-9 3Z" fill="#174639"/></g>`}

function valenciaArt(picks, cardDate) {
 const [sky, water, green] = picks.map((choice, index) => choice?.hex || VALENCIA_PROMPTS[index].fallback);
 const colors = picks.flatMap((choice, index) => choice ? [VALENCIA_PROMPTS[index].subject + ' in ' + choice.name] : []);
 const description = ['Valencia mit dem Hemisfèric und seiner Spiegelung', ...colors].join('. ');
 const stampDate = cardDate ? cardDate.split('-').reverse().join('.') : '';
 const pet = cardDate ? creP('plansch', 1).replace(/^<svg[^>]*>|<\/svg>$/g, '') : '';
 const dome=`<path d="M75 280Q154 260 219 198Q298 123 403 207Q461 259 535 280Z" fill="#fffdf1"/>
 <path d="M104 279Q181 255 220 213Q302 138 390 216Q449 266 513 279" fill="#a0c6c6"/>
 <path d="M146 279Q230 246 252 195Q318 160 380 221L433 279Z" fill="#22607a"/>
 <circle cx="298" cy="279" r="77" fill="#e0e6d9"/>
 <path d="M221 279A77 77 0 0 1 373 263Q313 165 258 279" fill="#fffdf0"/>
 ${valenciaRepeat(27,i=>{let a=(i-13)/13,x=299+a*126,y=183+64*a*a;return `<path d="M${x} ${y}Q${x+24*a} ${y+28} ${299+a*177} 279" fill="none" stroke="#fffcea" stroke-width="${i%3?2.3:4}"/>`})}
 <path d="M60 282Q146 254 204 205Q300 121 397 206Q467 265 540 281Q455 260 389 215Q300 150 207 216Q135 270 60 282" fill="#fffdf1"/>
 <path d="M95 278H515L537 285H66Z" fill="#fcf5dd"/><path d="M85 284H520L501 289H104Z" fill="#19516a"/>`;
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 440" role="img" aria-label="${esc(description)}">
 <defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="${sky}"/><stop offset="1" stop-color="#ffe2ad"/></linearGradient>
 <linearGradient id="lagoon" x2="0" y2="1"><stop stop-color="${water}"/><stop offset="1" stop-color="#07547a" stop-opacity=".85"/></linearGradient>
 <filter id="grain"><feTurbulence baseFrequency=".6" numOctaves="3" stitchTiles="stitch"/></filter>
 <clipPath id="upper"><rect width="600" height="289"/></clipPath></defs>
 <rect width="600" height="300" fill="url(#sky)"/>
 <circle cx="444" cy="172" r="54" fill="#ffdd62"/>
 <path d="M-10 156H201Q197 150 173 151Q172 136 153 140Q139 112 106 133Q90 126 78 145Q39 135-10 156M421 201H620V169Q578 156 557 181Q525 164 507 193Q472 187 421 201" fill="#fffce9" opacity=".8"/>
 <g fill="#c69376">${valenciaRepeat(27,i=>`<rect x="${i*25}" y="${230+Math.sin(48*i)*17}" width="27" height="62" fill="${['#ef9563','#ffbe7e','#db7554','#f8d48b'][i%4]}"/>`)}</g>
 <path d="M0 267Q103 197 251 263T610 235V292H0Z" fill="${green}"/>
 <g fill="#123d49" opacity=".48">${valenciaRepeat(38,i=>`<circle cx="${i*17}" cy="${273+Math.cos(i*13)*11}" r="19"/>`)}</g>
 ${valenciaPalm(35,284,.84,green)}${valenciaPalm(83,280,.52,green)}${valenciaPalm(129,280,.66,green)}${valenciaPalm(515,277,.52,green)}${valenciaPalm(559,277,.93,green)}
 <path d="M0 278H600V288H0Z" fill="#f3ce9c"/>
 <g clip-path="url(#upper)">${dome}</g>
 <rect y="289" width="600" height="151" fill="${water}"/><rect y="289" width="600" height="151" fill="url(#lagoon)"/>
 <g transform="translate(0 519.5) scale(1 -.8)" opacity=".49" clip-path="url(#upper)">${dome}</g>
 ${valenciaRepeat(60,i=>`<path d="M${(i*179)%640-20} ${294+(i*79)%140}h${9+i*19%62}" stroke="${i%3?'#fffbd9':water}" stroke-width="${i%3?2:5}" opacity="${i%3?.64:1}" stroke-linecap="round"/>`)}
 <g fill="none" stroke="#123b48" stroke-width="3" stroke-linecap="round"><path d="M380 130q11-4 18 4 1-10 12-13M357 114q6-2 10 2 2-6 7-7M413 99q7-3 13 3 2-8 9-10"/></g>
 <g transform="rotate(-7 248 100)"><text x="123" y="106" fill="#123b48" font-family="Caveat" font-size="90" font-weight="700">Valencia</text><path d="M151 119Q245 107 346 118Q249 115 147 125Z" fill="#d94b22"/></g>
 <path d="M-8 15Q57 16 117-6M31 13L69 82M50 49L9 93" stroke="#4d4b28" fill="none" stroke-width="7"/>
 ${valenciaLeaf(45,28,-14,1.08,green)}${valenciaLeaf(62,23,26,.76,'#185743')}${valenciaLeaf(51,48,124,1.25,green)}${valenciaLeaf(37,36,172,.83,'#0b5944')}${valenciaOrange(66,81,1.12)}${valenciaOrange(4,58,.93)}${valenciaLeaf(56,54,10,.88,green)}${valenciaLeaf(4,2,63,.87,'#0b5944')}
 ${valenciaRepeat(12,i=>valenciaLeaf(610-i*12,441+i%3*7,180+i*11,.92+(i%4)*.21,[green,'#0f5046','#053e3c'][i%3]))}
 ${valenciaOrange(545,405,1.32)}${valenciaOrange(588,369,.87)}${valenciaLeaf(546,376,193,1.06,green)}${valenciaLeaf(539,376,294,.86,green)}${valenciaLeaf(599,392,130,.9,'#0a5346')}
 ${valenciaRepeat(7,i=>valenciaLeaf(i*18-12,450,223+i*17,.89+i%3*.31,[green,'#053e3c'][i%2]))}
 <rect width="100%" height="100%" filter="url(#grain)" opacity=".135" style="mix-blend-mode:multiply"/>
 ${cardDate ? `<g class="valencia-stamp"><g transform="translate(494 20) rotate(9 42 46)"><rect width="84" height="94" fill="#fffdf2" stroke="#fffdf2" stroke-dasharray="6 4" stroke-width="7"/><rect x="4" y="4" width="76" height="86" fill="#ffce79"/><svg x="3" y="2" width="78" height="74" viewBox="6 8 90 90">${pet}</svg><text x="42" y="83" font-family="Figtree" font-size="14" font-weight="800" text-anchor="middle" fill="#123b48">Planschi</text></g><g stroke="#123b48" stroke-width="2.4" fill="none" opacity=".77" transform="rotate(-12 478 99)"><circle cx="478" cy="99" r="36"/><circle cx="478" cy="99" r="31"/><path d="M444 90q-13-7-32 0t-32 0m64 10q-13-7-32 0t-32 0m64 10q-13-7-32 0t-32 0"/></g><text x="478" y="104" text-anchor="middle" transform="rotate(-12 478 99)" fill="#123b48" font-size="13" font-family="Figtree" font-weight="800">${esc(stampDate.slice(0,6) + stampDate.slice(-2))}</text></g>`:''}</svg>`;
}
