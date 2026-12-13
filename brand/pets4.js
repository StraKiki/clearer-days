/* ---------- Lények rajza (2.1 stílus: vastag körvonal, kétszínű árnyékolás) ---------- */
const PVdraw=(()=>{
let PU=0;
const INK='#2a1d3a';
/* tükrözés: csak abszolút M/L/C/Q/Z parancsokat használó útvonalakra */
const mx=d=>{let i=0;return d.replace(/-?\d*\.?\d+/g,n=>(i++%2===0?String(-parseFloat(n)):n))};
const hx=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));
const mixc=(a,b,t)=>{const A=hx(a),B=hx(b);return'#'+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,'0')).join('')};
const PAL={
 potty:{L:'#a5f5d9',M:'#45d3a7',D:'#23a783',O:'#0e4a40',B:'#eefff8',Bd:'#b5ecd8',ear:'#ff9aa5',leaf:'#a6ea62',leafD:'#56bd3e',leafO:'#1d6630'},
 csipi:{L:'#c4e6ff',M:'#5fb4ff',D:'#3a8be0',O:'#12386b',B:'#f3fbff',Bd:'#c6e4fb',beak:'#ffb640',beakD:'#f08a1c',beakO:'#7d4306'},
 bubi:{L:'#ffdba6',M:'#ffa63d',D:'#ef7d15',O:'#6b2d06',B:'#fff4dc',Bd:'#f8d49b',fin:'#ffe07a',finD:'#ffab2e'},
 cica:{L:'#ffd09a',M:'#ffa048',D:'#e9791d',O:'#63300d',B:'#fff5e4',Bd:'#f3d5ab',ear:'#ff8d9b',stripe:'#c95d10'},
 kutya:{L:'#f7dfbf',M:'#e4b47e',D:'#c58b51',O:'#4d2d13',B:'#fff6e8',Bd:'#efdabc',dark:'#8d5c35',darkD:'#724626',collar:'#ff5a5f',tag:'#ffd75e'},
 nyul:{L:'#ffffff',M:'#ebe4f7',D:'#c9bbe5',O:'#3f3369',B:'#ffffff',Bd:'#e1d8f2',ear:'#ffb3c7'},
 panda:{L:'#ffffff',M:'#f7f5f2',D:'#d5d1dd',O:'#201e29',B:'#ffffff',Bd:'#e6e3ed',K:'#34313f',Kd:'#201e29'},
 hori:{L:'#ffe4b8',M:'#f9b968',D:'#e39337',O:'#69380d',B:'#fffaf0',Bd:'#f5e0c0',ear:'#ffa7b0'},
 capy:{L:'#e2bd94',M:'#c49261',D:'#9d6d40',O:'#3f250e',B:'#ecd2b2',Bd:'#d3ad7f',fruit:'#ffab3d',fruitD:'#f07f17',leafO:'#1d6630',leaf:'#7fd166'},
 axo:{L:'#ffdbe8',M:'#ffabc8',D:'#f081aa',O:'#691e43',B:'#fff1f6',Bd:'#ffd0e1',gill:'#ff5c9c',gillD:'#e03a80'},
 gekko:{L:'#d6f69e',M:'#9bdc4b',D:'#6eb42a',O:'#2a4d0b',B:'#f7ffe1',Bd:'#d5eea4',spot:'#ffd84d'},
 vizilo:{L:'#d7cdf3',M:'#aa9bda',D:'#8473be',O:'#31255d',B:'#ece6fb',Bd:'#cdc2ee',ear:'#ffb3c7'},
 balna:{L:'#add5ff',M:'#4f93e8',D:'#2f6fc9',O:'#0e2a5c',B:'#eef7ff',Bd:'#c3dbf6',water:'#9bdcff'},
 dino:{L:'#c8f1a3',M:'#7fd166',D:'#51aa44',O:'#1d481a',B:'#f5ffe2',Bd:'#cfeaa9',gold:'#ffc35a',goldD:'#f08a1c',goldO:'#774006'},
 roka:{L:'#ffc9a0',M:'#f47a3c',D:'#d2541d',O:'#5a2410',B:'#fff8ef',Bd:'#f3dcc8',ear:'#4a2a1c',stripe:'#f47a3c',sock:'#4a2a1c'},
 fonix:{L:'#ffd49a',M:'#ff8a3d',D:'#e8501f',O:'#6b1c0c',B:'#fff4c4',Bd:'#ffd77a',beak:'#ffd75e',beakD:'#f5a81c',beakO:'#7d4306',fl1:'#ffd75e',fl2:'#ff5a3c'},
 sarkany:{L:'#c9b0ff',M:'#9166f2',D:'#6a40d2',O:'#2c186c',B:'#ffe9ad',Bd:'#f3c463',gold:'#ffdc66',goldD:'#f59b19',goldO:'#77470a',mem:'#ffb5e8',memD:'#e07be0'}};
const skin=(P,c)=>Object.assign({},P,{M:c[0],L:mixc(c[0],'#ffffff',.5),D:c[3],O:mixc(c[3],'#0b0b14',.62),B:mixc(c[1],'#ffffff',.55),Bd:c[1]});
const SCL=[1,.86,.94,1.02,1.1,1.18,1.26];
const S=(P,w,col)=>`stroke="${col||P.O}" stroke-width="${w||3}" stroke-linejoin="round" stroke-linecap="round"`;
const el=(cx,cy,rx,ry,rot,fill,st)=>`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"${rot?` transform="rotate(${rot} ${cx} ${cy})"`:''} fill="${fill}" ${st||''}/>`;
const ci=(cx,cy,r,fill,st)=>`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" ${st||''}/>`;
const pa=(d,fill,st)=>`<path d="${d}" fill="${fill}" ${st||''}/>`;
const ln=(d,col,w,op)=>`<path d="${d}" stroke="${col}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"${op?` opacity="${op}"`:''}/>`;
const tailS=(d,P,w,fill)=>ln(d,P.O,w+6)+ln(d,fill||P.M,w);
const grad=(id,a,b,x2,y2)=>`<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
const BODY='M-45 -10 C-47 -36 -27 -54 0 -54 C27 -54 47 -36 45 -10 C44.5 0 41 7 41.5 14 C45 32 30 46 0 46 C-30 46 -45 32 -41.5 14 C-41 7 -44.5 0 -45 -10Z';
const BODYW='M-50 -6 C-53 -34 -29 -54 0 -54 C29 -54 53 -34 50 -6 C49 4 42 8 41.5 14 C45 32 30 46 0 46 C-30 46 -45 32 -41.5 14 C-42 8 -49 4 -50 -6Z';
function patG(P,pat){if(!pat)return'';
 if(pat===1)return [[-31,-37,4.2],[30,-34,4.8],[38,-7,3.6],[-39,1,3.4],[-33,31,3.6],[35,29,4],[9,-48,3]].map(([x,y,r])=>ci(x,y,r,P.D)).join('');
 if(pat===2)return ln('M-52 -41 Q0 -52 52 -41',P.D,5.5)+ln('M-52 17 Q0 8 52 17',P.D,5.5)+ln('M-52 40 Q0 32 52 40',P.D,5.5);
 return [[-32,-35],[32,-31],[38,3],[-38,9],[-29,36],[31,34]].map(([x,y])=>`<text x="${x}" y="${y}" font-size="10" text-anchor="middle" dominant-baseline="central" fill="#fff">✦</text>`).join('')}
function bodyG(u,P,d,inner,pat){return `<path d="${d}" fill="${P.D}"/><clipPath id="bc${u}"><path d="${d}"/></clipPath><g clip-path="url(#bc${u})"><ellipse cx="-9" cy="-12" rx="${d===BODYW?51:46.5}" ry="52" fill="${P.M}"/>${patG(P,pat)}${inner}<ellipse cx="-22" cy="-37" rx="12" ry="5.6" fill="${P.L}" transform="rotate(-28 -22 -37)"/><circle cx="-36" cy="-24" r="2.6" fill="${P.L}"/></g><path d="${d}" fill="none" ${S(P)}/>`}
const belly=(P,cy,rx,ry)=>el(0,cy,rx,ry,0,P.Bd)+el(-2.5,cy-1.8,rx-3,ry-2.4,0,P.B);
const arms=(P,fl,fr)=>[-1,1].map(k=>el(42*k,20,7.5,11,24*k,k<0?(fl||P.M):(fr||P.D),S(P))).join('');
const feet=(P,fill,claws)=>[-1,1].map(k=>el(19*k,45,14,8.5,0,fill||P.D,S(P))+(claws?`<path d="M${10*k} 50.5 l${2.5*k} -5 l${2.5*k} 5 M${16.5*k} 52 l${2.5*k} -5 l${2.5*k} 5 M${23*k} 51 l${2.5*k} -5 l${2.5*k} 5" fill="${P.B}" stroke="${P.O}" stroke-width="1.4" stroke-linejoin="round"/>`:ln(`M${15*k} 50.5 v-4.5 M${21.5*k} 51.5 v-5`,P.O,1.8))).join('');
function face(u,P,mood,c){const ex=c.ex||15,ey=c.ey==null?-15:c.ey,my=c.my==null?-1:c.my,es=c.es||1,w=c.w||1,EC=c.ring?'#fff':INK;let s='';
 const eye=x=>`<g transform="translate(${x} ${ey}) scale(${es})">${c.ring?'<ellipse rx="7.8" ry="10.2" fill="#fff"/>':''}<ellipse rx="5.8" ry="8.2" fill="${INK}"/><circle cx="-1.9" cy="-3.3" r="2.1" fill="#fff"/><circle cx="2.1" cy="3.6" r=".9" fill="#fff" opacity=".7"/></g>`;
 const L=(sw,col)=>`stroke="${col||INK}" stroke-width="${sw||3.4}" stroke-linecap="round" stroke-linejoin="round" fill="none"`,Bw=`stroke="${P.O}" stroke-width="2.8" stroke-linecap="round" fill="none"`,br=!c.noBrow;
 if(mood==='happy')s+=`<path d="M${-ex-7} ${ey+3} Q${-ex} ${ey-8} ${-ex+7} ${ey+3}" ${L(3.8,EC)}/><path d="M${ex-7} ${ey+3} Q${ex} ${ey-8} ${ex+7} ${ey+3}" ${L(3.8,EC)}/>`;
 else if(mood==='sleep')s+=`<path d="M${-ex-7} ${ey} Q${-ex} ${ey+6.5} ${-ex+7} ${ey}" ${L(3.4,EC)}/><path d="M${ex-7} ${ey} Q${ex} ${ey+6.5} ${ex+7} ${ey}" ${L(3.4,EC)}/>`;
 else if(mood==='calm')s+=`<g class="eyes">${eye(-ex)}${eye(ex)}</g>`+(br?`<path d="M${-ex-6} ${ey-14.5} q6 -2.6 12 0 M${ex-6} ${ey-14.5} q6 -2.6 12 0" ${Bw}/>`:'');
 else if(mood==='sad')s+=`<g class="eyes">${eye(-ex)}${eye(ex)}</g>`+(br?`<path d="M${-ex-7} ${ey-12} L${-ex+5} ${ey-16.5} M${ex+7} ${ey-12} L${ex-5} ${ey-16.5}" ${Bw}/>`:'');
 else s+=`<g class="eyes">${eye(-ex)}${eye(ex)}</g>`+(br?`<path d="M${-ex-6} ${ey-13.5} q6 -3 12 -.5" ${Bw}/><path d="M${ex-6} ${ey-16} q6.5 -4 12 0" ${Bw}/>`:'');
 if(c.nose==='pink')s+=`<path d="M-3.6 ${my-5} Q0 ${my-6.2} 3.6 ${my-5} Q2.4 ${my-1.2} 0 ${my-.6} Q-2.4 ${my-1.2} -3.6 ${my-5}Z" fill="#ff7f93" stroke="${INK}" stroke-width="1.2" stroke-linejoin="round"/>`;
 if(c.nose==='dark')s+=`<path d="M-4.8 ${my-6} Q0 ${my-7.8} 4.8 ${my-6} Q3.4 ${my-1.4} 0 ${my-.6} Q-3.4 ${my-1.4} -4.8 ${my-6}Z" fill="${INK}"/><ellipse cx="-1.4" cy="${my-5}" rx="1.6" ry=".9" fill="#fff" opacity=".6"/>`;
 if(c.nostril)s+=el(-c.nostril,c.ny,1.4,2,0,P.O)+el(c.nostril,c.ny,1.4,2,0,P.O);
 const grin=`<path d="M-10 ${my-1} Q0 ${my+2} 10 ${my-1} Q8.5 ${my+11.5} 0 ${my+12} Q-8.5 ${my+11.5} -10 ${my-1}Z" fill="#7a2338" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/><path d="M-8.3 ${my+.3} Q0 ${my+3} 8.3 ${my+.3} L7.4 ${my+3.6} Q0 ${my+5.8} -7.4 ${my+3.6}Z" fill="#fff"/><ellipse cx="0" cy="${my+9.3}" rx="4" ry="2.1" fill="#ff7d92"/>`;
 const tooth=(x,y)=>`<path d="M${x} ${y} l1.8 4.4 l2 -5z" fill="#fff" stroke="${INK}" stroke-width="1" stroke-linejoin="round"/>`;
 const kind=c.mouth||'smile',T=c.teeth;
 if(kind==='beak'){s+=`<g transform="translate(0 ${my}) scale(${c.bk||1}) translate(0 ${-my})">`;
  if(mood==='happy')s+=`<path d="M-6 ${my+1} Q0 ${my+14} 6 ${my+1}Z" fill="#7a2338" stroke="${P.beakO}" stroke-width="2" stroke-linejoin="round"/><path d="M-4.2 ${my+7} Q0 ${my+12.5} 4.2 ${my+7} Q0 ${my+9} -4.2 ${my+7}Z" fill="${P.beakD}" stroke="${P.beakO}" stroke-width="1.6" stroke-linejoin="round"/><path d="M-7.5 ${my-2} Q0 ${my-6.5} 7.5 ${my-2} Q4 ${my+3.2} 0 ${my+3.8} Q-4 ${my+3.2} -7.5 ${my-2}Z" fill="${P.beak}" stroke="${P.beakO}" stroke-width="2.2" stroke-linejoin="round"/>`;
  else s+=`<path d="M-7 ${my-2} Q0 ${my-6} 7 ${my-2} Q4 ${my+6.5} 0 ${my+7.5} Q-4 ${my+6.5} -7 ${my-2}Z" fill="${P.beak}" stroke="${P.beakO}" stroke-width="2.2" stroke-linejoin="round"/><path d="M-6.2 ${my} Q0 ${my+(mood==='sad'?1:3.4)} 6.2 ${my}" stroke="${P.beakO}" stroke-width="1.6" fill="none" stroke-linecap="round"/>`;s+='</g>'}
 else if(kind==='w'){
  if(mood==='happy'){if(c.tongue)s+=`<path d="M-3.6 ${my+9} Q-4.2 ${my+16.6} 0 ${my+17} Q4.2 ${my+16.6} 3.6 ${my+9}Z" fill="#ff7d92" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/><path d="M0 ${my+12.4} v2.6" stroke="#d9506a" stroke-width="1.2" stroke-linecap="round"/>`;s+=`<g transform="translate(0 ${my+2.6}) scale(.86) translate(0 ${-my})">${grin}</g>`}
  else if(mood==='sad')s+=`<path d="M-6 ${my+6} Q-3 ${my+2.5} 0 ${my+4} Q3 ${my+2.5} 6 ${my+6}" ${L(2.4)}/>`;
  else if(mood==='sleep'||mood==='calm'||c.sym)s+=`<path d="M-6.5 ${my+2.5} Q-3.2 ${my+6.5} 0 ${my+1.5} Q3.2 ${my+6.5} 6.5 ${my+2.5}" ${L(2.4)}/>`;
  else s+=`<path d="M-7 ${my+2.5} Q-3.5 ${my+7} 0 ${my+1.5} Q4 ${my+7.5} 9 ${my+1}" ${L(2.5)}/>`;
  if(T==='fang'&&mood!=='happy'&&mood!=='sleep'&&mood!=='sad')s+=tooth(4.4,my+5.3);
  if(T==='buck'&&mood!=='happy'&&mood!=='sleep')s+=`<path d="M-3.2 ${my+3.4} h6.4 v4.4 q0 1.4 -1.4 1.4 h-3.6 q-1.4 0 -1.4 -1.4z" fill="#fff" stroke="${INK}" stroke-width="1.2" stroke-linejoin="round"/><path d="M0 ${my+3.6} v5.4" stroke="${INK}" stroke-width="1"/>`}
 else{let m='';
  if(mood==='happy')m=grin;
  else if(mood==='sad')m=`<path d="M-6 ${my+7} Q0 ${my+2} 6 ${my+7}" ${L(2.8)}/>`;
  else if(mood==='sleep')m=`<ellipse cx="0" cy="${my+5}" rx="2.8" ry="3.4" fill="#7a2338" stroke="${INK}" stroke-width="1.8"/>`;
  else if(mood==='calm'||c.sym)m=`<path d="M-6.5 ${my+3} Q0 ${my+9} 6.5 ${my+3}" ${L(2.8)}/>`;
  else m=`<path d="M-6.5 ${my+3} Q1 ${my+9.5} 8.5 ${my+.5}" ${L(2.8)}/><path d="M8.5 ${my+.5} q2.2 -.3 2.6 -2.6" ${L(2.2)}/>`;
  const open=mood!=='happy'&&mood!=='sleep';
  if(T==='hippo'&&open)s+=[-1,1].map(k=>`<rect x="${k*6.6-2.2}" y="${my+(mood==='sad'?-1:.4)}" width="4.4" height="5.4" rx="1.4" fill="#fff" stroke="${INK}" stroke-width="1.2"/>`).join('');
  s+=w===1?m:`<g transform="translate(0 ${my}) scale(${w} 1) translate(0 ${-my})">${m}</g>`;
  if(T==='fang'&&open)s+=tooth(3.2,my+(mood==='sad'?4.2:6.1));
  if(T==='two'&&open&&mood!=='sad')s+=tooth(-5.7,my+4.9)+tooth(1.9,my+4.9);
}
 return s}
const SP={
potty(u,P,o){const st=S(P),ls=S(P,2.6,P.leafO),lf=`url(#ga${u})`;
 let top=ln('M0 -50 C-1.5 -58 0 -64 3 -69',P.leafO,4);
 if(o.st>=2)top+=pa('M3 -69 C-1 -80 -13 -84 -21 -79 C-18 -69 -7 -64 3 -69Z',lf,ls)+ln('M3 -69 C-5 -74 -12 -77 -18 -78.5',P.leafO,1.4,.7);
 top+=pa('M3 -69 C9 -83 25 -86 34 -79 C29 -66 14 -61 3 -69Z',lf,ls)+ln('M3 -69 C13 -74 23 -77 31 -78.5',P.leafO,1.4,.7);
 if(o.st>=4)top+=ci(3,-69,4.6,'#ffd75e',S(P,2,'#a86a0c'));
 return{defs:grad('ga'+u,P.leaf,P.leafD,1,1),top,
  back:ci(44,31,9.5,P.D,st)+[-1,1].map(k=>ci(31*k,-43,14.5,k<0?P.M:P.D,st)+ci(31*k-1,-42.5,7.6,P.ear)).join(''),
  inner:belly(P,27,23,16)+ci(29,-35,5,P.D)+ci(38,-22,3.2,P.D)+ci(19,-45,2.8,P.D)+ci(-38,6,3,P.D),face:{}}},
csipi(u,P,o){const st=S(P),bs=S(P,2.2,P.beakO);
 const wing='M-41 4 C-56 10 -59 30 -48 40 C-41 35 -36 24 -37 11 Z';
 return{top:el(-5,-57,4.6,11,-24,P.D,st)+el(13,-56,4.4,10.5,30,P.D,st)+el(4,-60,4.8,12.5,6,P.M,st),
  back:[44,18].map((a,i)=>`<rect x="34" y="29" width="27" height="11" rx="5.5" transform="rotate(${a} 36 34.5)" fill="${i?P.M:P.D}" ${st}/>`).join(''),
  feet:[-1,1].map(k=>el(15*k,47.5,10,5.4,0,P.beak,bs)+ln(`M${12*k} 51.5 v-3.6 M${17.5*k} 52 v-4`,P.beakO,1.5)).join(''),
  inner:belly(P,27,23,16),
  arms:pa(wing,P.M,st)+ln('M-52 24 L-45 20 M-50 32 L-43 27',P.O,1.8,.7)+pa(mx(wing),P.D,st)+ln(mx('M-52 24 L-45 20 M-50 32 L-43 27'),P.O,1.8,.7),
  face:{mouth:'beak',my:0,bk:1.25}}},
bubi(u,P,o){const st=S(P),fn=`url(#ga${u})`;
 const fin='M-40 8 C-55 10 -60 24 -53 34 C-46 30 -40 24 -38 16 Z';
 return{defs:grad('ga'+u,P.fin,P.finD,.3,1),feet:'none',arms:pa(fin,fn,st)+pa(mx(fin),fn,st),
  top:pa('M-17 -50 C-12 -66 8 -73 23 -63 C17 -59 15 -54 15 -48 Z',fn,st)+ln('M-6 -52 L-1 -64 M5 -52 L11 -64',P.O,1.6,.5),
  back:pa('M34 10 C50 4 66 -8 80 -12 C77 0 72 10 70 16 C72 22 77 32 80 42 C66 42 50 32 34 24 Z',fn,st)+ln('M44 17 L72 -4 M46 18 L64 17 M44 19 L72 36',P.O,1.6,.5)+ci(-29,-66,4,'none',S(P,2,'#7cc8f5'))+ci(-37,-77,2.6,'none',S(P,2,'#7cc8f5')),
  inner:belly(P,27,23,16)+ln('M22 -38 q4 4 8 0 M31 -27 q4 4 8 0 M21 -19 q4 4 8 0 M-40 -2 q3.5 3.5 7 0',P.D,2.4),face:{}}},
cica(u,P,o){const st=S(P);
 const tail='M36 34 C68 46 86 20 72 -10',tip='M77.4 4 C77 -1 75 -6 72 -10',fl='M-43 -14 Q-52 -13 -58 -8 Q-52 -7 -50 -4 Q-55 -1 -58 5 Q-48 6 -40 4 Z';
 return{back:tailS(tail,P,13.5)+ln(tip,P.B,13.5)+ln('M61.4 29.7 L66 38.5 M70 20 L79.2 23.8 M50.5 32.5 L49.5 41.5',P.stripe,3.8)
   +pa('M-45 -24 Q-50 -54 -39 -72 Q-22 -64 -6 -47 Z',P.M,st)+pa('M-39.5 -33 Q-42 -52 -37 -63 Q-27 -57 -17 -46 Z',P.ear)
   +pa('M45 -24 Q49.5 -40 46.5 -51 L40.5 -48.5 L44 -60 Q42 -67 39 -72 Q22 -64 6 -47 Z',P.D,st)+pa('M39 -34 Q41.5 -50 37 -63 Q27 -57 17 -46 Z',P.ear)
   +pa(fl,P.M,st)+pa(mx(fl),P.D,st),
  feet:'none',arms:'none',
  inner:belly(P,30,21,15)+el(0,3,15,9.5,0,P.B)+ln('M0 -55 V-42 M-11 -53 L-8.5 -42.5 M11 -53 L8.5 -42.5',P.stripe,4.4)+ln('M-48 -16 L-36 -13 M-48 -5 L-38 -3.5 M48 -16 L36 -13 M48 -5 L38 -3.5',P.stripe,4),
  front:[-1,1].map(k=>el(13.5*k,43.5,11.5,7.8,0,P.B,st)+ln(`M${10.5*k} 48.5 v-4 M${16*k} 49 v-4.5`,P.O,1.7)).join('')+ln('M-20 2 L-34 -1 M-20 6 L-33 9 M20 2 L34 -1 M20 6 L33 9',P.O,1.5,.55),
  face:{mouth:'w',nose:'pink',teeth:'fang',my:2,ey:-16},sit:1}},
roka(u,P,o){const st=S(P),Q=SP.cica(u,P,o);
 const tail='M34 36 C62 52 92 30 80 -12',fl='M-43 -14 Q-54 -12 -62 -5 Q-54 -5 -51 -1 Q-57 3 -60 10 Q-48 9 -39 5 Z';
 Q.back=ln(tail,P.O,27)+ln(tail,P.M,21)+ln('M84.5 6 C85 0 83 -7 80 -12',P.B,21)+ln('M84.5 6 C85 0 83 -7 80 -12',P.O,3,.0)
   +pa('M-46 -22 Q-54 -58 -40 -80 Q-20 -68 -4 -47 Z',P.M,st)+pa('M-41 -36 Q-45 -58 -38.500 -70 Q-27 -60 -17 -47 Z',P.ear)
   +pa('M46 -22 Q54 -58 40 -80 Q20 -68 4 -47 Z',P.D,st)+pa('M41 -36 Q45 -58 38.500 -70 Q27 -60 17 -47 Z',P.ear)
   +pa(fl,P.B,st)+pa(mx(fl),P.B,st);
 Q.inner=belly(P,30,21,15)+el(0,5,19,12,0,P.B);
 Q.front=[-1,1].map(k=>el(13.500*k,43.500,11.500,7.800,0,P.sock,st)).join('')+ln('M-20 2 L-34 -1 M-20 6 L-33 9 M20 2 L34 -1 M20 6 L33 9',P.O,1.500,.55);
 return Q},
fonix(u,P,o){const st=S(P),Q=SP.csipi(u,P,o),f1=`url(#gf${u})`;
 Q.defs=(Q.defs||'')+grad('gf'+u,P.fl1,P.fl2,.5,1);
 Q.top=pa('M-14 -48 C-22 -64 -12 -76 -6 -84 C-4 -74 2 -72 4 -92 C12 -82 14 -72 12 -64 C18 -68 22 -74 22 -80 C28 -68 24 -56 16 -48 Z',f1,st);
 Q.back=pa('M32 22 C56 14 78 -6 86 -30 C90 -12 84 4 74 14 C86 12 94 6 98 -2 C98 16 86 32 68 38 C80 40 88 38 94 34 C84 48 62 50 32 40 Z',f1,st)+ln('M42 28 C58 22 72 10 80 -6 M44 33 C60 32 76 26 86 16',P.O,1.600,.45);
 return Q},
kutya(u,P,o){const st=S(P);
 const ear='M-33 -47 C-50 -48 -60 -30 -57 -8 C-56 2 -46 4 -42 -4 C-39 -12 -38 -28 -33 -47 Z';
 return{back:tailS('M38 36 C56 37 66 24 63 5',P,9.5,P.D),
  inner:belly(P,30,21,15)+el(15,-15,12.5,14,0,P.D)+el(0,3,15,9.5,0,P.B)+pa('M-46 9 Q0 20 46 9 L46 15.5 Q0 26.5 -46 15.5Z',P.collar)+ci(0,22.5,3.8,P.tag,S(P,1.6)),
  front:pa(ear,P.dark,st)+pa(mx(ear),P.darkD,st),
  face:{mouth:'w',nose:'dark',tongue:1,my:2,ey:-16}}},
nyul(u,P,o){const st=S(P);
 return{back:ci(44,31,9.5,P.B,st)
   +pa('M-26 -46 C-32 -68 -30 -87 -19 -93 C-9 -87 -6 -68 -8 -48 Z',P.M,st)+pa('M-21.5 -52 C-25.5 -68 -24 -80 -19 -85 C-13.5 -79 -12 -68 -12.5 -54 Z',P.ear)
   +pa('M8 -48 C5 -62 7 -74 13 -80 L27 -76 C27 -64 25 -54 24 -46 Z',P.D,st)+pa('M12.5 -52 C10.5 -62 11.5 -70 14.5 -74 L22.5 -71.5 C22.5 -64 21.5 -58 20 -52 Z',P.ear)
   +pa('M13 -80 C22 -89 39 -87 45 -73 C47 -66 42 -62 38 -66 C34 -72 30 -76 27 -76 Z',P.M,st),
  feet:[-1,1].map(k=>el(20*k,45,15.5,8.5,0,P.D,S(P))+ln(`M${16*k} 50.5 v-4.5 M${23*k} 51.5 v-5`,P.O,1.8)).join(''),
  inner:belly(P,27,23,16),face:{mouth:'w',nose:'pink',teeth:'buck',my:1,ey:-16}}},
panda(u,P,o){const st=S(P);
 return{back:[-1,1].map(k=>ci(31*k,-44,13.5,k<0?P.K:P.Kd,st)).join(''),
  feet:feet(P,P.Kd),arms:arms(P,P.K,P.Kd),
  inner:pa('M-50 6 Q0 17 50 6 L50 24 Q0 30 -50 24Z',P.K)+el(-15.5,-13,12.5,15.5,20,P.K)+el(15.5,-13,12.5,15.5,-20,P.K),
  face:{ring:1,noBrow:1,nose:'dark',my:4,ey:-13.5,es:.8}}},
hori(u,P,o){const st=S(P);
 return{body:BODYW,back:ci(41,35,5.5,P.D,st)+[-1,1].map(k=>ci(31*k,-46,11.5,k<0?P.M:P.D,st)+ci(31*k-.6,-45.5,5.8,P.ear)).join(''),
  inner:belly(P,29,22,15)+el(-33,0,17,13,0,P.B)+el(33,0,17,13,0,P.B)+el(0,2,13,8.5,0,P.B)+pa('M-11 -56 Q-9 -42 0 -40 Q9 -42 11 -56Z',P.D),
  face:{mouth:'w',nose:'pink',teeth:'buck',my:1,ey:-17,ex:14}}},
capy(u,P,o){const st=S(P);
 return{defs:grad('ga'+u,P.fruit,P.fruitD,.4,1),
  top:ci(2,-62,10,`url(#ga${u})`,S(P,2.6))+pa('M2 -72 C6 -80 15 -80 18 -75 C13 -70 7 -69 2 -72Z',P.leaf,S(P,2,P.leafO))+ci(-1.5,-65,2.4,'#fff'),
  back:[-1,1].map(k=>el(27*k,-51,8.5,6.5,0,P.D,st)).join(''),
  inner:belly(P,30,21,15)+`<rect x="-19.5" y="-13" width="39" height="29" rx="12.5" fill="${P.Bd}"/><rect x="-18" y="-13" width="34" height="26" rx="11.5" fill="${P.B}"/><rect x="-8" y="-11.5" width="16" height="6.4" rx="3.2" fill="${P.D}"/>`,
  face:{my:2,ey:-20,ex:19,sym:1}}},
axo(u,P,o){const st=S(P);
 const gill=k=>[[-53,-35,30],[-58,-19,0],[-54,-3,-30]].map(([x,y,a])=>el(x*k,y,13,4.8,a*k,k<0?P.gill:P.gillD,st)+ln(`M${(x-7)*k} ${y+(a?a/30*-3.4:0)} L${(x+5)*k} ${y+(a?a/30*2.4:0)}`,'#fff',1.4,.55)).join('');
 return{back:pa('M34 22 C54 14 76 20 84 36 C68 46 50 42 34 34 Z',P.D,st)+ln('M42 24 C56 19 70 23 79 33',P.gill,3)+gill(-1)+gill(1),
  inner:belly(P,27,23,16)+ci(-9,-41,1.6,P.D)+ci(0,-44,1.6,P.D)+ci(9,-41,1.6,P.D)+ci(-30,-2,1.6,P.D)+ci(-35,3,1.6,P.D)+ci(30,-2,1.6,P.D)+ci(35,3,1.6,P.D),
  face:{ex:18,w:1.25,my:-2,ey:-14}}},
gekko(u,P,o){const st=S(P);
 return{back:tailS('M36 34 C62 46 82 28 72 8 C66 -3 51 1 55 12 C57 17 63 16 63 12',P,9.5,P.D),
  inner:belly(P,27,23,16)+ci(28,-36,4.6,P.spot)+ci(37,-20,3,P.spot)+ci(-33,-36,3.6,P.spot)+ci(-39,4,3,P.spot)+ci(15,-46,2.6,P.spot),
  face:{ex:17,es:1.14,ey:-15,my:1}}},
vizilo(u,P,o){const st=S(P);
 return{body:BODYW,back:ci(42,33,5,P.D,st)+[-1,1].map(k=>ci(29*k,-49,9,k<0?P.M:P.D,st)+ci(29*k-.5,-48.5,4.4,P.ear)).join(''),
  inner:belly(P,31,21,14)+el(0,4,29,16,0,P.Bd)+el(-1.5,2.6,27,14,0,P.B),
  face:{nostril:9,ny:-5,my:2,ey:-21,ex:16,w:1.5,sym:1}}},
balna(u,P,o){const st=S(P);
 const fl='M-40 12 C-56 15 -61 30 -53 40 C-46 36 -40 30 -38 21 Z';
 return{feet:'none',arms:pa(fl,P.M,st)+pa(mx(fl),P.D,st),
  top:ln('M0 -55 V-66 C-3 -76 -12 -79 -17 -72 M0 -66 C3 -76 12 -79 17 -72',P.O,8.5)+ln('M0 -55 V-66 C-3 -76 -12 -79 -17 -72 M0 -66 C3 -76 12 -79 17 -72',P.water,3.6),
  back:pa('M34 20 C48 26 58 22 63 10 L75 15 C69 32 52 40 34 34 Z',P.D,st)+pa('M69 14 C58 7 54 -5 58 -16 C66 -12 70 -6 72 0 C78 -6 85 -8 92 -6 C90 4 82 14 69 14 Z',P.D,st),
  inner:el(0,27,28,19,0,P.Bd)+el(-2.5,25.2,25,16.6,0,P.B)+ln('M-14 14 V42 M-5 12 V44 M5 12 V44 M14 14 V42',P.Bd,2.4),
  face:{ex:17,ey:-13,my:0}}},
dino(u,P,o){const st=S(P),gs=S(P,2.4,P.goldO),gd=`url(#ga${u})`;
 const plate=(x,y,a)=>`<path d="M-7.5 2 L0 -13 L7.5 2 Z" transform="translate(${x} ${y}) rotate(${a})" fill="${gd}" ${gs}/>`;
 return{defs:grad('ga'+u,P.gold,P.goldD,.6,1),top:plate(0,-54,0),
  back:pa('M30 24 C50 46 84 42 88 16 C79 25 62 26 44 13 Z',P.D,st)+plate(-21,-49,-24)+plate(21,-49,24)+plate(39,-34,52)+plate(62,22,-8)+plate(76,19,14),
  feet:feet(P,P.D,1),
  inner:belly(P,28,23,17)+ci(-30,-38,4,P.D)+ci(-38,-24,2.8,P.D)+ci(-36,4,3,P.D)+ci(34,-8,3,P.D),
  face:{nostril:3.4,ny:-6,my:-2,ey:-17,teeth:'two',sym:1}}},
sarkany(u,P,o){const st=S(P),gs=S(P,2.6,P.goldO),gd=`url(#ga${u})`;let back='';
 const wing='M-34 2 C-44 -26 -60 -38 -80 -34 C-73 -25 -73 -16 -77 -5 C-68 -8 -62 -3 -60 8 C-53 3 -47 8 -45 19 Z',arm='M-34 2 C-44 -26 -60 -38 -80 -34';
 for(const f of[x=>x,mx])back+=pa(f(wing),`url(#gb${u})`,st)+ln(f('M-34 2 L-77 -5'),P.O,2,.6)+ln(f('M-34 2 L-60 8'),P.O,2,.6)+ln(f(arm),P.O,7.5)+ln(f(arm),P.D,3.5);
 back+=pa('M30 28 C52 46 82 40 80 12 L71 13 C72 30 56 32 40 20 Z',P.D,st)+pa('M75.5 14 L62 3 L77 -10 L90 6 Z',gd,gs);
 const horn='M-25 -45 C-35 -58 -35 -71 -27 -80 C-22 -68 -16 -59 -9 -51 Z';
 for(const f of[x=>x,mx])back+=pa(f(horn),gd,gs)+ln(f('M-30 -59 L-22 -62'),P.goldO,1.6,.7)+ln(f('M-30.5 -68 L-25 -70'),P.goldO,1.6,.7);
 return{defs:grad('ga'+u,P.gold,P.goldD,.6,1)+grad('gb'+u,P.mem,P.memD,0,1),back,top:pa('M-7 -50 L0 -66 L7 -50 Z',gd,gs),
  feet:feet(P,P.D,1),
  inner:belly(P,28,23,17)+ln('M-18 21 Q0 26.5 18 21 M-21 30 Q0 36 21 30 M-17 39 Q0 44 17 39',P.Bd,2.6)+ln('M24 -40 q4 4 8 0 M32 -29 q4 4 8 0 M-40 -4 q3.5 3.5 7 0',P.L,2.4),
  face:{nostril:3.4,ny:-6,my:-2,ey:-17,teeth:'fang'}}}};
const AS=`stroke="${INK}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"`;
const star5=(cx,cy,R,r)=>{let d='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r:R;d+=(i?'L':'M')+(cx+Math.cos(a)*q).toFixed(1)+' '+(cy+Math.sin(a)*q).toFixed(1)}return d+'Z'};
function accG(acc,F,hw){const ex=F.ex||15,ey=F.ey==null?-15:F.ey,es=F.es||1,X=31,Y=-46;
 switch(acc[0]){
 case '🎩':return pa('M-13.5 -50 L-12 -76 Q0 -80 12 -76 L13.5 -50 Q0 -46.5 -13.5 -50Z','#3a3746',AS)+pa('M-13.2 -55 Q0 -51.5 13.2 -55 L12.9 -60.5 Q0 -57 -12.9 -60.5Z','#ff5a5f')+ln('M-8 -73 L-8.5 -64','#fff',2.4,.35)+el(0,-49,21.5,5.2,0,'#3a3746',AS);
 case '🧢':return pa('M-19.5 -47 C-20.5 -62 -10 -70.5 0 -70.5 C10 -70.5 20.5 -62 19.5 -47 Q0 -43 -19.5 -47Z','#3d7df0',AS)+ln('M0 -70 V-45.5',INK,1.4,.35)+pa('M3 -49.5 C16 -53.5 34 -50.5 38 -43 C27 -40.5 13 -41.5 3 -45Z','#2a5fd0',AS)+ci(0,-70.5,2.6,'#fff',`stroke="${INK}" stroke-width="1.6"`);
 case '🕶️':return ln(`M${-ex-8.5*es} ${ey-2.5} L${-hw+2} ${ey-6} M${ex+8.5*es} ${ey-2.5} L${hw-2} ${ey-6}`,INK,2.6)+ln(`M${-ex+8.5*es} ${ey-2} Q0 ${ey-5.5} ${ex-8.5*es} ${ey-2}`,INK,2.8)+[-1,1].map(k=>el(k*ex,ey,9.6*es,7.6*es,0,'#34313f',AS)+ln(`M${k*ex-5*es} ${ey-1.5} l${4.5*es} ${-3*es}`,'#fff',1.8,.6)).join('');
 case '🎀':return pa(`M${X} ${Y} L${X-13} ${Y-8.5} Q${X-16} ${Y} ${X-13} ${Y+8.5} Z`,'#ff5a7a',AS)+pa(`M${X} ${Y} L${X+13} ${Y-8.5} Q${X+16} ${Y} ${X+13} ${Y+8.5} Z`,'#e83a62',AS)+ci(X,Y,3.8,'#ff8fa6',AS);
 case '🌸':return [0,1,2,3,4].map(i=>{const a=-Math.PI/2+i*Math.PI*2/5;return ci((X+Math.cos(a)*6.6).toFixed(1),(Y+Math.sin(a)*6.6).toFixed(1),5.4,'#ff9ac1',AS)}).join('')+ci(X,Y,4.2,'#ffd75e',AS);
 case '⭐':return pa(star5(X,Y,11.5,5.2),'#ffd75e',`stroke="#8a5a0a" stroke-width="2.6" stroke-linejoin="round"`);
 case '🌷':return pa(`M${X} ${Y+7} C${X-5} ${Y+11} ${X-10} ${Y+10} ${X-12} ${Y+7} C${X-8} ${Y+4} ${X-4} ${Y+4} ${X} ${Y+7}Z`,'#7fd166',AS)+pa(`M${X-7.5} ${Y+2} C${X-8.5} ${Y-8} ${X-5} ${Y-11} ${X-4.5} ${Y-11} L${X} ${Y-5.5} L${X+4.5} ${Y-11} C${X+5} ${Y-11} ${X+8.5} ${Y-8} ${X+7.5} ${Y+2} C${X+6} ${Y+8} ${X-6} ${Y+8} ${X-7.5} ${Y+2}Z`,'#ff5a5f',AS);
 case '🎃':return pa(`M${X-1.6} ${Y-7} L${X-1} ${Y-12} L${X+2.6} ${Y-12} L${X+2} ${Y-7}Z`,'#56bd3e',AS)+el(X,Y,10.5,8.6,0,'#ff9a2e',AS)+ln(`M${X-4} ${Y-7.4} Q${X-7} ${Y} ${X-4} ${Y+7.4} M${X+4} ${Y-7.4} Q${X+7} ${Y} ${X+4} ${Y+7.4}`,'#c96a10',1.8);
 case '🧣':return pa('M12 17 L24.5 14.5 L28 35 L16 38 Z','#e8323c',AS)+ln('M18 33 L26.5 31',  '#fff',2,.8)+pa('M-44.5 5.5 Q0 19 44.5 5.5 L44 15 Q0 28.5 -44 15Z','#ff5a5f',AS)+ln('M-27 13.5 L-28 22 M-9 16.5 L-9.5 25.5 M30 12.5 L31 21',  '#fff',2.4,.8);
 case '🎧':return ln(`M${-hw} -16 C${-hw-1} -51 -24 -65 0 -65 C24 -65 ${hw+1} -51 ${hw} -16`,INK,8)+ln(`M${-hw} -16 C${-hw-1} -51 -24 -65 0 -65 C24 -65 ${hw+1} -51 ${hw} -16`,'#8f8aa6',3.4)+[-1,1].map(k=>`<rect x="${k*hw-6.5}" y="-25" width="13" height="21" rx="5.5" fill="${k<0?'#ff5a5f':'#e03a44'}" ${AS}/>`).join('');
 case '🎅':return pa('M-18 -52 C-14 -72 4 -86 22 -77 C30 -72 33.5 -63 32.5 -56 C28 -61 22 -62 18 -52 Z','#e8323c',AS)+ci(32.5,-53.5,5.8,'#fff',AS)+`<rect x="-22" y="-56.5" width="44" height="9.5" rx="4.7" fill="#fff" ${AS}/>`;
 case '👒':return el(0,-49,31,7.4,0,'#eccb6e',AS)+pa('M-15 -50 C-15 -64 -8 -68.5 0 -68.5 C8 -68.5 15 -64 15 -50 Q0 -46 -15 -50Z','#f8e08f',AS)+pa('M-15 -54.5 Q0 -50.5 15 -54.5 L14.8 -59.5 Q0 -55.5 -14.8 -59.5Z','#ff7d92');
 }
 const pos={top:[0,-60,.9],eyes:[0,ey,.8],neck:[0,13,.8],side:[32,-46,.85]}[acc[2]]||[0,-60,.9];return `<text x="${pos[0]}" y="${pos[1]}" font-size="${Math.round(acc[3]*pos[2])}" text-anchor="middle" dominant-baseline="central">${acc[0]}</text>`}
function egg(u,P){const d='M-34 8 C-34 -26 -18 -50 0 -50 C18 -50 34 -26 34 8 C34 30 20 44 0 44 C-20 44 -34 30 -34 8Z',O=mixc(P.O,'#3a2a1a',.5);
 return `<ellipse cx="100" cy="188" rx="40" ry="6" fill="${P.O}" opacity=".22"/><g class="bob"><g transform="translate(100 134) scale(1.22)"><path d="${d}" fill="#e9dcc3"/><clipPath id="bc${u}"><path d="${d}"/></clipPath><g clip-path="url(#bc${u})"><ellipse cx="-7" cy="-7" rx="35" ry="47" fill="#fff8ea"/>${ci(15,14,7,P.K||P.M)}${ci(-17,24,5,P.K||P.D)}${ci(-10,-22,4.4,P.K||P.M)}${ci(20,-14,3.4,P.K||P.D)}${ci(2,34,3.4,P.K||P.M)}<ellipse cx="-14" cy="-28" rx="8" ry="4" fill="#fff" transform="rotate(-32 -14 -28)"/></g><path d="${d}" fill="none" stroke="${O}" stroke-width="3" stroke-linejoin="round"/><path d="M-20 -2 l8 6 l6 -8 l8 7 l6 -6" stroke="${O}" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g></g>`}
const draw=function(sp,st,mood,opt){opt=opt||{};const u=++PU;let P=PAL[sp]||PAL.potty;if(!SP[sp])sp='potty';if(opt.colors)P=skin(P,opt.colors);
 st=Math.max(0,Math.min(6,st|0));if(st===0)return egg(u,P);
 const sc=SCL[st],acc=opt.acc||null,hatAcc=!!(acc&&acc[2]==='top'),hat=hatAcc||st>=5,Q=SP[sp](u,P,{st,hat}),F=Q.face||{},noFeet=Q.feet==='none'&&!Q.sit;
 const oy=186-(noFeet?47.5:54)*sc;
 let g=(Q.back||'')+(Q.feet==='none'?'':(Q.feet||feet(P)))+(hat?'':(Q.top||''))+bodyG(u,P,Q.body||BODY,Q.inner||'',opt.pat|0)+(Q.arms==='none'?'':(Q.arms||arms(P)))+(Q.front||'')+face(u,P,mood,F);
 if(st>=5&&!hatAcc)g+=`<g transform="translate(0 -52)"><path d="M-13 0 L-15.5 -15 L-7 -8 L0 -19 L7 -8 L15.5 -15 L13 0 Z" fill="#ffd75e" stroke="#8a5a0a" stroke-width="2.6" stroke-linejoin="round"/><circle cx="0" cy="-5.5" r="2.4" fill="#ff5a7a"/><circle cx="-8" cy="-4" r="1.6" fill="#6fd0ff"/><circle cx="8" cy="-4" r="1.6" fill="#6fd0ff"/></g>`;
 if(acc)g+=accG(acc,F,Q.body===BODYW?50:45);
 let pre=`<defs>${Q.defs||''}</defs>`;if(st>=6)pre+=`<circle class="aura" cx="100" cy="${oy-4*sc}" r="${66*sc}" fill="none" stroke="#ffc94a" stroke-width="4"/>`;
 pre+=`<ellipse cx="101" cy="188" rx="${43*sc}" ry="${6*sc}" fill="${P.O}" opacity=".22"/>`;
 const z=mood==='sleep'?`<text class="zz" x="${100+52*sc}" y="${oy-58*sc}" style="fill:#fff;stroke:${P.O};stroke-width:3.5px;paint-order:stroke">z</text><text class="zz" x="${100+64*sc}" y="${oy-75*sc}" style="fill:#fff;stroke:${P.O};stroke-width:3px;paint-order:stroke;animation-delay:1.2s;font-size:14px">z</text>`:'';
 return pre+`<g class="bob"><g transform="translate(100 ${oy}) scale(${sc})">${g}</g></g>`+z};
draw.color=sp=>(PAL[sp]||PAL.potty).M;return draw})();
function petSvg(sp,st,mood,opt){return PVdraw(sp,st,mood,opt)}
function petColor(sp){return PVdraw.color(sp)}
