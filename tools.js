/* Clearer Days website – visszatekintő-demó, test-idővonal, megtakarítás-kalkulátor */
(function(){
  const LI={hu:0,en:1,nl:2,de:3,es:4,fr:5,pl:6},LOC={hu:'hu-HU',en:'en-GB',nl:'nl-NL',de:'de-DE',es:'es-ES',fr:'fr-FR',pl:'pl-PL'};
  const lang=()=>{const l=document.documentElement.lang;return l in LI?l:'en'},li=()=>LI[lang()];
  const $=id=>document.getElementById(id);
  const tx=k=>{const e=document.querySelector(`[data-tk="${k}"]`);return e?e.textContent:''};

  /* --- visszatekintő-demó a telefonban --- */
  const st=$('story');
  if(st){const pet=$('stPet');if(pet&&typeof petSvg==='function')pet.innerHTML=`<svg viewBox="0 0 200 200" aria-hidden="true">${petSvg('potty',4,'happy')}</svg>`;
    const sl=[...st.querySelectorAll('.st-s')],bars=$('stBars');bars.innerHTML=sl.map(()=>'<i><b></b></i>').join('');let i=-1,h=null;
    const red=matchMedia('(prefers-reduced-motion:reduce)').matches;
    function show(n){i=(n+sl.length)%sl.length;sl.forEach((s,j)=>s.classList.toggle('on',j===i));[...bars.children].forEach((b,j)=>b.className=j<i?'f':j===i?'a':'');clearTimeout(h);if(!red)h=setTimeout(()=>show(i+1),3200)}
    st.addEventListener('click',e=>{const r=st.getBoundingClientRect();show(i+(e.clientX-r.left>r.width*.33?1:-1))});
    if('IntersectionObserver' in window){let started=false;new IntersectionObserver(es=>{if(es[0].isIntersecting&&!started){started=true;show(0)}}).observe(st)}else show(0)}

  /* --- test-idővonal --- */
  const STEPS=[1/3,1,8,12,24,48,72,96,144,168,336,504,672,1440,2160,4380,6570,8760,17520,43800,87600];
  let app=document.body.dataset.app||'weed';if(document.body.dataset.app)document.querySelectorAll('.tools .chips').forEach(c=>c.hidden=true);
  function fmtH(h){const l=LOC[lang()];const f=(n,u)=>new Intl.NumberFormat(l,{style:'unit',unit:u,unitDisplay:'long'}).format(n);
    if(h<1)return f(Math.round(h*60),'minute');if(h<24)return f(Math.round(h),'hour');if(h<168)return f(Math.round(h/24),'day');
    if(h<720)return f(Math.round(h/168),'week');if(h<8760)return f(Math.round(h/730),'month');return f(Math.round(h/8760),'year')}
  function paintBody(){const box=$('btList');if(!box||typeof BODY==='undefined')return;const D=BODY[app],k=li(),sl=$('btSlider');
    const max=Math.max(...D.body.map(m=>m.h));const steps=STEPS.filter(s=>s<=max*1.5);sl.max=steps.length-1;if(+sl.value>sl.max)sl.value=sl.max;
    const h=steps[+sl.value];$('btVal').textContent=fmtH(h);
    let nx=D.body.findIndex(m=>h<m.h);
    box.innerHTML=D.body.map((m,i)=>{const ok=h>=m.h,isN=i===nx;return `<li class="${ok?'ok':isN?'nx':''}"><span class="bi">${ok?'✓':isN?'◔':''}</span><div><b>${m.l[k]}</b><p>${m.t[k]}</p></div></li>`}).join('');
    $('btWarn').hidden=!D.warn;if(D.warn)$('btWarn').textContent=D.warn[k];
    $('btSrc').textContent=D.src[k];$('btDisc').textContent=BODY.disc[k];
    document.querySelectorAll('[data-bapp]').forEach(b=>b.classList.toggle('on',b.dataset.bapp===app));
    const n=D.body.filter(m=>h>=m.h).length;$('btCount').textContent=`${n} / ${D.body.length}`}
  document.querySelectorAll('[data-bapp]').forEach(b=>b.onclick=()=>{app=b.dataset.bapp;paintBody();paintCalc()});
  const bs=$('btSlider');if(bs){bs.value=6;bs.oninput=paintBody}

  /* --- megtakarítás-kalkulátor --- */
  const DEF={weed:[10,5],smoke:[70,0.4],alc:[12,4]};
  function paintCalc(){const n=$('cN'),p=$('cP'),r=$('cR');if(!n)return;
    if(n.dataset.app!==app){n.dataset.app=app;n.value=DEF[app][0];p.value=DEF[app][1]}
    document.querySelectorAll('[data-unit]').forEach(e=>e.hidden=e.dataset.unit!==app);
    const pct=+r.value/100,wk=Math.max(0,+n.value||0)*Math.max(0,+p.value||0)*pct;
    const cur=v=>new Intl.NumberFormat(LOC[lang()],{style:'currency',currency:'EUR',currencyDisplay:'narrowSymbol',maximumFractionDigits:0}).format(v);
    $('cRv').textContent=r.value==='100'?tx('quit'):`${r.value}%`;$('cM').textContent=cur(wk*52/12);$('cY').textContent=cur(wk*52);$('c5').textContent=cur(wk*52*5)}
  ['cN','cP','cR'].forEach(id=>{const e=$(id);if(e)e.oninput=paintCalc});

  function all(){paintBody();paintCalc()}
  all();new MutationObserver(all).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
})();
