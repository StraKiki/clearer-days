/* ---------- Közös lények (Clearer Days) ---------- */
/* PETS: id -> [név HU, alap szín, has, sötét, sötétebb, csoport]  csoport: 'start' | 'collect' */
const PETS={
 potty:['Pötty','#7fd8c0','#c4f1e3','#5cc4a8','#4fb59a','start'],
 csipi:['Csipi','#7cc4ff','#d8eeff','#58a6e6','#3f8fd1','start'],
 bubi:['Bubi','#ffa24a','#ffe2c2','#f2852a','#de6f18','start'],
 cica:['Cica','#f4b483','#fff0e0','#e39a62','#cf8450','start'],
 kutya:['Kutya','#d9b48c','#fbefe0','#a8794f','#8d6340','start'],
 nyul:['Nyuszi','#ece6f5','#ffffff','#cfc4e3','#b9acd2','start'],
 panda:['Panda','#f7f6f2','#ffffff','#2b2b30','#1d1d22','start'],
 hori:['Hörcsög','#f3b46b','#fff1dc','#e39b4c','#c98236','start'],
 capy:['Kapibara','#c4956a','#e9cfb4','#a77950','#8c6440','start'],
 axo:['Axolotl','#ffb7cf','#ffe3ec','#f08fb2','#e0739b','collect'],
 gekko:['Gekkó','#a6dc6e','#e6f7cf','#7fc04a','#68a836','collect'],
 vizilo:['Víziló','#b3a6d6','#e7e0f5','#9586c2','#7e6fae','collect'],
 balna:['Bálna','#5d95e0','#d6e8fb','#4478c4','#3463ab','collect'],
 dino:['Dínó','#8fd47a','#e0f5d6','#6db85a','#58a047','collect'],
 sarkany:['Sárkány','#b58ae6','#ffe6a3','#9566cf','#7c4fb8','collect']};
const PET_ORDER=Object.keys(PETS);
function petParts(sp,st,r,cy){
  const X=100,M='#7fd8c0',B='#c4f1e3',D='#5cc4a8',DD='#4fb59a';let back='',front='',top='',noMouth=false,feet=true;
  const feetSvg=`<ellipse cx="${X-r*.35}" cy="${cy+r*.82}" rx="13" ry="7" fill="${DD}" transform="rotate(-25 ${X-r*.35} ${cy+r*.82})"/><ellipse cx="${X+r*.3}" cy="${cy+r*.84}" rx="13" ry="7" fill="${DD}" transform="rotate(25 ${X+r*.3} ${cy+r*.84})"/>`;
  const ear=(x,y,rx,ry,rot,f)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" transform="rotate(${rot} ${x} ${y})"/>`;
  switch(sp){
  case 'potty':
    back+=ear(X-r*.55,cy-r*.68,r*.26,r*.34,-20,D)+ear(X+r*.55,cy-r*.68,r*.26,r*.34,20,D);
    if(st>=2)top+=`<path d="M${X} ${cy-r*.86} q-2 -${r*.3} ${r*.12} -${r*.42} q${r*.02} ${r*.26} -${r*.12} ${r*.42}z" fill="${DD}"/>`;break;
  case 'csipi':
    noMouth=true;feet=false;
    back+=`<path d="M${X-r*.95} ${cy+r*.1} q-${r*.55} -${r*.1} -${r*.7} ${r*.35} q${r*.4} ${r*.08} ${r*.75} -${r*.05}z" fill="${D}"/>`;
    back+=`<ellipse cx="${X-r*.1}" cy="${cy-r*.92}" rx="${r*.09}" ry="${r*.24}" fill="${D}" transform="rotate(-25 ${X-r*.1} ${cy-r*.92})"/><ellipse cx="${X+r*.08}" cy="${cy-r*.96}" rx="${r*.09}" ry="${r*.26}" fill="${D}"/><ellipse cx="${X+r*.25}" cy="${cy-r*.9}" rx="${r*.09}" ry="${r*.22}" fill="${D}" transform="rotate(25 ${X+r*.25} ${cy-r*.9})"/>`;
    front+=ear(X+r*.82,cy+r*.1,r*.24,r*.42,-15,D);
    top+=`<path d="M${X-9} ${cy-r*.02} l9 11 l9 -11 z" fill="#ff9a3c"/>`;
    top+=`<path d="M${X-r*.32} ${cy+r*.84} v10 m-7 0 h14 M${X+r*.28} ${cy+r*.84} v10 m-7 0 h14" stroke="#e98a2a" stroke-width="3.5" stroke-linecap="round"/>`;break;
  case 'bubi':
    feet=false;
    back+=`<path d="M${X+r*.8} ${cy} Q${X+r*1.25} ${cy-r*.2} ${X+r*1.5} ${cy-r*.62} Q${X+r*1.35} ${cy} ${X+r*1.5} ${cy+r*.62} Q${X+r*1.25} ${cy+r*.2} ${X+r*.8} ${cy} Z" fill="${D}"/>`;
    back+=`<path d="M${X-r*.45} ${cy-r*.7} Q${X-r*.1} ${cy-r*(1.25+st*.04)} ${X+r*.5} ${cy-r*.95} Q${X+r*.4} ${cy-r*.75} ${X+r*.3} ${cy-r*.7} Z" fill="${D}"/>`;
    front+=ear(X-r*.68,cy+r*.3,r*.34,r*.15,30,B);
    if(st>=1)top+=`<circle cx="${X-r*.15}" cy="${cy-r*1.2}" r="5" fill="none" stroke="#9ad8ff" stroke-width="2"/><circle cx="${X-r*.35}" cy="${cy-r*1.45}" r="3.5" fill="none" stroke="#9ad8ff" stroke-width="2"/>`;break;
  case 'cica':
    back+=`<path d="M${X-r*.78} ${cy-r*.35} L${X-r*.62} ${cy-r*1.12} L${X-r*.18} ${cy-r*.72}z" fill="${M}"/><path d="M${X+r*.78} ${cy-r*.35} L${X+r*.62} ${cy-r*1.12} L${X+r*.18} ${cy-r*.72}z" fill="${M}"/>`;
    back+=`<path d="M${X-r*.64} ${cy-r*.55} L${X-r*.58} ${cy-r*.95} L${X-r*.32} ${cy-r*.72}z" fill="#ffb0a0"/><path d="M${X+r*.64} ${cy-r*.55} L${X+r*.58} ${cy-r*.95} L${X+r*.32} ${cy-r*.72}z" fill="#ffb0a0"/>`;
    back+=`<path d="M${X+r*.85} ${cy+r*.45} q${r*.6} ${r*.05} ${r*.55} -${r*.6} q-${r*.02} -${r*.25} ${r*.18} -${r*.3}" stroke="${D}" stroke-width="${r*.2}" stroke-linecap="round" fill="none"/>`;
    front+=`<path d="M${X-r*.75} ${cy-r*.55} l${r*.28} ${r*.06} M${X-r*.82} ${cy-r*.38} l${r*.3} ${r*.02}" stroke="${D}" stroke-width="4" stroke-linecap="round"/>`;
    top+=`<path d="M${X-r*.62} ${cy+r*.02} h-${r*.32} M${X-r*.62} ${cy+r*.12} l-${r*.3} ${r*.08} M${X+r*.62} ${cy+r*.02} h${r*.32} M${X+r*.62} ${cy+r*.12} l${r*.3} ${r*.08}" stroke="#13201f" stroke-width="1.6" opacity=".45" stroke-linecap="round"/>`;break;
  case 'kutya':
    back+=`<path d="M${X+r*.85} ${cy+r*.2} q${r*.35} -${r*.15} ${r*.4} -${r*.55}" stroke="${D}" stroke-width="${r*.18}" stroke-linecap="round" fill="none"/>`;
    front+=ear(X-r*.86,cy-r*.25,r*.24,r*.5,22,D)+ear(X+r*.86,cy-r*.25,r*.24,r*.5,-22,D);
    front+=`<ellipse cx="${X+r*.42}" cy="${cy-r*.45}" rx="${r*.28}" ry="${r*.22}" fill="${B}" opacity=".9"/>`;
    top+=`<ellipse cx="${X}" cy="${cy+r*.02}" rx="7" ry="5" fill="#3a2a20"/>`;break;
  case 'nyul':
    back+=ear(X-r*.32,cy-r*1.2,r*.2,r*.62,-10,M)+ear(X+r*.32,cy-r*1.2,r*.2,r*.62,10,M);
    back+=ear(X-r*.32,cy-r*1.18,r*.1,r*.46,-10,'#ffc0cf')+ear(X+r*.32,cy-r*1.18,r*.1,r*.46,10,'#ffc0cf');
    back+=`<circle cx="${X+r*.95}" cy="${cy+r*.45}" r="${r*.22}" fill="#fff"/>`;
    top+=`<ellipse cx="${X}" cy="${cy+r*.03}" rx="5" ry="4" fill="#ff8fa8"/>`;break;
  case 'panda':
    back+=`<circle cx="${X-r*.62}" cy="${cy-r*.7}" r="${r*.26}" fill="${D}"/><circle cx="${X+r*.62}" cy="${cy-r*.7}" r="${r*.26}" fill="${D}"/>`;
    front+=ear(X-r*.36,cy-r*.12,r*.2,r*.26,25,D)+ear(X+r*.36,cy-r*.12,r*.2,r*.26,-25,D);
    front+=ear(X-r*.88,cy+r*.35,r*.2,r*.32,25,D)+ear(X+r*.88,cy+r*.35,r*.2,r*.32,-25,D);break;
  case 'hori':
    back+=`<circle cx="${X-r*.55}" cy="${cy-r*.72}" r="${r*.2}" fill="${D}"/><circle cx="${X+r*.55}" cy="${cy-r*.72}" r="${r*.2}" fill="${D}"/><circle cx="${X-r*.55}" cy="${cy-r*.72}" r="${r*.1}" fill="#ffb0a0"/><circle cx="${X+r*.55}" cy="${cy-r*.72}" r="${r*.1}" fill="#ffb0a0"/>`;
    front+=`<ellipse cx="${X-r*.6}" cy="${cy+r*.12}" rx="${r*.32}" ry="${r*.26}" fill="${B}"/><ellipse cx="${X+r*.6}" cy="${cy+r*.12}" rx="${r*.32}" ry="${r*.26}" fill="${B}"/>`;
    front+=`<path d="M${X} ${cy-r*.86} q-${r*.06} ${r*.3} 0 ${r*.5}" stroke="${D}" stroke-width="5" stroke-linecap="round" fill="none" opacity=".6"/>`;break;
  case 'capy':
    back+=`<ellipse cx="${X-r*.55}" cy="${cy-r*.75}" rx="${r*.14}" ry="${r*.11}" fill="${DD}"/><ellipse cx="${X+r*.55}" cy="${cy-r*.75}" rx="${r*.14}" ry="${r*.11}" fill="${DD}"/>`;
    front+=`<rect x="${X-r*.42}" y="${cy-r*.12}" width="${r*.84}" height="${r*.48}" rx="${r*.22}" fill="${D}"/><ellipse cx="${X-r*.14}" cy="${cy}" rx="3" ry="2" fill="#3a2a20"/><ellipse cx="${X+r*.14}" cy="${cy}" rx="3" ry="2" fill="#3a2a20"/>`;
    if(st>=2)top+=`<circle cx="${X+r*.08}" cy="${cy-r*.95}" r="${r*.2}" fill="#ffa53a"/><path d="M${X+r*.08} ${cy-r*1.14} q${r*.1} -${r*.1} ${r*.2} -${r*.04}" stroke="#5ca84a" stroke-width="4" fill="none" stroke-linecap="round"/>`;break;
  case 'axo':
    feet=st>0;
    for(const s of[-1,1])for(let i=0;i<3;i++){const a=(-35+i*30)*s,x=X+s*r*.88,y=cy-r*.42+i*r*.22;back+=`<ellipse cx="${x+s*r*.2}" cy="${y}" rx="${r*.26}" ry="${r*.08}" fill="#e85a92" transform="rotate(${a} ${x} ${y})"/>`}
    back+=`<path d="M${X+r*.8} ${cy+r*.35} q${r*.7} ${r*.1} ${r*.75} -${r*.35} q-${r*.3} ${r*.45} -${r*.75} ${r*.6}z" fill="${D}"/>`;break;
  case 'gekko':
    back+=`<path d="M${X+r*.85} ${cy+r*.35} q${r*.6} ${r*.2} ${r*.55} -${r*.25} q-${r*.05} -${r*.3} -${r*.28} -${r*.18}" stroke="${D}" stroke-width="${r*.2}" stroke-linecap="round" fill="none"/>`;
    front+=`<circle cx="${X+r*.5}" cy="${cy-r*.5}" r="${r*.08}" fill="${DD}"/><circle cx="${X+r*.7}" cy="${cy-r*.15}" r="${r*.06}" fill="${DD}"/><circle cx="${X-r*.62}" cy="${cy-r*.45}" r="${r*.07}" fill="${DD}"/><circle cx="${X+r*.22}" cy="${cy-r*.72}" r="${r*.06}" fill="${DD}"/>`;break;
  case 'vizilo':
    back+=`<ellipse cx="${X-r*.5}" cy="${cy-r*.78}" rx="${r*.15}" ry="${r*.12}" fill="${D}"/><ellipse cx="${X+r*.5}" cy="${cy-r*.78}" rx="${r*.15}" ry="${r*.12}" fill="${D}"/>`;
    front+=`<ellipse cx="${X}" cy="${cy+r*.25}" rx="${r*.62}" ry="${r*.4}" fill="${B}"/><ellipse cx="${X-r*.2}" cy="${cy+r*.12}" rx="4" ry="5" fill="${DD}"/><ellipse cx="${X+r*.2}" cy="${cy+r*.12}" rx="4" ry="5" fill="${DD}"/>`;break;
  case 'balna':
    feet=false;
    back+=`<path d="M${X+r*.85} ${cy+r*.1} q${r*.45} -${r*.1} ${r*.55} -${r*.6} q-${r*.1} ${r*.3} ${r*.4} ${r*.25} q-${r*.45} -${r*.05} -${r*.55} ${r*.45}z" fill="${D}"/>`;
    front+=`<path d="M${X-r*.5} ${cy+r*.55} h${r} M${X-r*.45} ${cy+r*.68} h${r*.9}" stroke="${D}" stroke-width="2.5" opacity=".35" stroke-linecap="round"/>`;
    if(st>=1)top+=`<path d="M${X} ${cy-r*.9} q-${r*.05} -${r*.3} -${r*.28} -${r*.38} M${X} ${cy-r*.9} q${r*.05} -${r*.3} ${r*.28} -${r*.38} M${X} ${cy-r*.9} v-${r*.42}" stroke="#9ad8ff" stroke-width="4" stroke-linecap="round" fill="none"/>`;break;
  case 'dino':
    for(let i=0;i<4;i++){const a=-150+i*28,rr=r*.86,x=X+Math.cos(a*Math.PI/180)*rr*1.05,y=cy+Math.sin(a*Math.PI/180)*rr;back+=`<path d="M${x-9} ${y+6} L${x} ${y-r*.3} L${x+9} ${y+6}z" fill="${D}" transform="rotate(${a+90} ${x} ${y})"/>`}
    back+=`<path d="M${X-r*.85} ${cy+r*.3} q-${r*.6} ${r*.05} -${r*.75} -${r*.3} q${r*.3} ${r*.45} ${r*.85} ${r*.55}z" fill="${D}"/>`;break;
  case 'sarkany':
    back+=`<path d="M${X-r*.88} ${cy-r*.1} q-${r*.6} -${r*.6} -${r*.75} -${r*.05} q${r*.2} -${r*.05} ${r*.3} ${r*.2} q${r*.1} -${r*.2} ${r*.45} -${r*.15}z" fill="${D}"/><path d="M${X+r*.88} ${cy-r*.1} q${r*.6} -${r*.6} ${r*.75} -${r*.05} q-${r*.2} -${r*.05} -${r*.3} ${r*.2} q-${r*.1} -${r*.2} -${r*.45} -${r*.15}z" fill="${D}"/>`;
    back+=`<path d="M${X-r*.42} ${cy-r*.7} q-${r*.1} -${r*.4} -${r*.3} -${r*.48} q${r*.22} ${r*.12} ${r*.45} ${r*.32}z" fill="#ffd36e"/><path d="M${X+r*.42} ${cy-r*.7} q${r*.1} -${r*.4} ${r*.3} -${r*.48} q-${r*.22} ${r*.12} -${r*.45} ${r*.32}z" fill="#ffd36e"/>`;
    back+=`<path d="M${X+r*.8} ${cy+r*.45} q${r*.55} ${r*.15} ${r*.6} -${r*.25} l${r*.12} -${r*.12} l-${r*.02} ${r*.2}" stroke="${D}" stroke-width="${r*.16}" stroke-linecap="round" fill="none"/>`;break;
  }
  return{back,front,top,noMouth,feet:feet?feetSvg:''};
}
/* Egy lény rajza. st: szint 0..6, mood: happy|calm|sad|sleep|''; sp: lény id */
function petSvg(sp,st,mood,opt){
  opt=opt||{};const P=PETS[sp]||PETS.potty,r=44+st*6,cy=126,ex=r*.36,ey=cy-r*.12,X=100;
  let s=`<ellipse cx="100" cy="188" rx="${st?r*.85:42}" ry="8" fill="rgba(0,0,0,.22)"/>`;
  if(st===0)return s+`<g class="bob"><ellipse cx="100" cy="126" rx="48" ry="62" fill="#f3efe6"/><ellipse cx="84" cy="100" rx="13" ry="20" fill="#fff" opacity=".8"/><circle cx="120" cy="134" r="8" fill="${P[1]}"/><circle cx="90" cy="154" r="6" fill="${P[3]}"/><circle cx="114" cy="98" r="5" fill="#ffc94a"/><path d="M78 120 l8 6 l6 -8 l8 7" stroke="#c9bfa8" stroke-width="2" fill="none"/></g>`;
  if(st>=6)s=`<circle class="aura" cx="100" cy="${cy}" r="${r+24}" fill="none" stroke="#ffc94a" stroke-width="4"/>`+s;
  const Q=petParts(sp,st,r,cy);let g=Q.back+Q.feet;
  g+=`<ellipse cx="100" cy="${cy}" rx="${r*1.05}" ry="${r*.86}" fill="#7fd8c0"/><ellipse cx="100" cy="${cy+r*.32}" rx="${r*.6}" ry="${r*.4}" fill="#c4f1e3"/><ellipse cx="${X-r*.42}" cy="${cy-r*.48}" rx="${r*.22}" ry="${r*.12}" fill="#fff" opacity=".65"/>`;
  if(opt.pattern)g+=opt.pattern(st,r,cy);
  g+=Q.front;
  const L=`stroke="#13201f" stroke-width="4" stroke-linecap="round" fill="none"`,mouth=!Q.noMouth;
  if(mood==='happy')g+=`<path d="M${X-ex-8} ${ey} q8 -11 16 0" ${L}/><path d="M${X+ex-8} ${ey} q8 -11 16 0" ${L}/>`+(mouth?`<path d="M90 ${ey+15} q10 11 20 0" ${L}/>`:'');
  else if(mood==='calm')g+=`<path d="M${X-ex-7} ${ey} h14" ${L}/><path d="M${X+ex-7} ${ey} h14" ${L}/>`+(mouth?`<path d="M94 ${ey+17} h12" ${L}/>`:'');
  else if(mood==='sad')g+=`<circle cx="${X-ex}" cy="${ey+1}" r="6" fill="#13201f"/><circle cx="${X+ex}" cy="${ey+1}" r="6" fill="#13201f"/><path d="M${X-ex-9} ${ey-8} l12 -5" ${L}/><path d="M${X+ex+9} ${ey-8} l-12 -5" ${L}/>`+(mouth?`<path d="M91 ${ey+21} q9 -8 18 0" ${L}/>`:'');
  else if(mood==='sleep')g+=`<path d="M${X-ex-8} ${ey-2} q8 7 16 0" ${L}/><path d="M${X+ex-8} ${ey-2} q8 7 16 0" ${L}/>`+(mouth?`<ellipse cx="100" cy="${ey+18}" rx="4" ry="3" fill="#13201f"/>`:'');
  else g+=`<g class="eyes"><circle cx="${X-ex}" cy="${ey}" r="7" fill="#13201f"/><circle cx="${X+ex}" cy="${ey}" r="7" fill="#13201f"/><circle cx="${X-ex+2}" cy="${ey-2}" r="2.5" fill="#fff"/><circle cx="${X+ex+2}" cy="${ey-2}" r="2.5" fill="#fff"/></g>`+(mouth?`<circle cx="100" cy="${ey+17}" r="4" fill="#13201f"/>`:'');
  g+=`<circle cx="${X-ex-12}" cy="${ey+12}" r="7" fill="#ff9b85" opacity=".6"/><circle cx="${X+ex+12}" cy="${ey+12}" r="7" fill="#ff9b85" opacity=".6"/>`;
  g+=Q.top;
  if(st>=5)g+=`<path d="M82 ${cy-r*.84} l5 -22 l13 12 l13 -12 l5 22 z" fill="#ffc94a" stroke="#e0a520" stroke-width="2"/>`;
  const C=opt.colors||[P[1],P[2],P[3],P[4]];
  g=g.replace(/#7fd8c0/g,'\u0001').replace(/#c4f1e3/g,'\u0002').replace(/#5cc4a8/g,'\u0003').replace(/#4fb59a/g,'\u0004').replace(/\u0001/g,C[0]).replace(/\u0002/g,C[1]).replace(/\u0003/g,C[2]).replace(/\u0004/g,C[3]);
  if(opt.extra)g+=opt.extra(st,r,cy,ey);
  let z='';if(mood==='sleep')z=`<text class="zz" x="${X+r*.7}" y="${cy-r*.7}">z</text><text class="zz" x="${X+r*.85}" y="${cy-r*.95}" style="animation-delay:1.2s;font-size:14px">z</text>`;
  return s+`<g class="bob">${g}</g>`+z}
