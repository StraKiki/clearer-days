/* Clearer Days website – screenshots, creatures, reveal */
(function(){
  const N={potty:['Pötty','Pip','Pip'],csipi:['Csipi','Chirpy','Tjilp'],bubi:['Bubi','Bubbles','Bubbel'],cica:['Cica','Kitty','Poes'],kutya:['Kutya','Puppy','Hondje'],nyul:['Nyuszi','Bunny','Konijn'],panda:['Panda','Panda','Panda'],hori:['Hörcsög','Hamster','Hamster'],capy:['Kapibara','Capybara','Capibara'],axo:['Axolotl','Axolotl','Axolotl'],gekko:['Gekkó','Gecko','Gekko'],vizilo:['Víziló','Hippo','Nijlpaard'],balna:['Bálna','Whale','Walvis'],dino:['Dínó','Dino','Dino'],sarkany:['Sárkány','Dragon','Draak']};
  const EVO=['a tojástól a végső formáig','from egg to final form','van ei tot eindvorm'];
  const svg=(id,st,m)=>`<svg viewBox="0 0 200 200" aria-hidden="true">${petSvg(id,st,m)}</svg>`;
  const lang=()=>{const l=document.documentElement.lang;return l==='hu'||l==='nl'?l:'en'};
  const li=()=>({hu:0,en:1,nl:2})[lang()];
  const grid=document.getElementById('petgrid'),evo=document.getElementById('evo'),cap=document.getElementById('evoCap');
  let sel='potty';
  function paintEvo(){if(!evo)return;evo.innerHTML=[0,1,2,3,4,5,6].map(s=>`<span>${svg(sel,s,s===6?'happy':'')}</span>`).join('');cap.textContent=N[sel][li()]+' – '+EVO[li()]}
  function paint0(){document.querySelectorAll('[data-shot]').forEach(i=>{const s='img/shots/'+i.dataset.shot+'_'+lang()+'.webp';if(i.getAttribute('src')!==s)i.src=s})}
  function paint(){paint0();
    if(grid)grid.innerHTML=Object.keys(N).map((id,i)=>`<button class="pc${i>8?' sp':''}${id===sel?' on':''}" data-id="${id}" aria-label="${N[id][li()]}">${svg(id,3,'')}<b>${N[id][li()]}</b></button>`).join('');
    paintEvo()}
  paint();
  document.querySelectorAll('.tabb').forEach(b=>b.onclick=()=>{document.querySelectorAll('.tabb').forEach(x=>x.classList.toggle('on',x===b));const i=document.getElementById('inShot');i.dataset.shot='in_'+b.dataset.in;paint0()});
  if(grid)grid.addEventListener('click',e=>{const b=e.target.closest('.pc');if(!b)return;sel=b.dataset.id;grid.querySelectorAll('.pc').forEach(x=>x.classList.toggle('on',x===b));paintEvo()});
  new MutationObserver(paint).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  if('IntersectionObserver' in window){document.documentElement.classList.add('js');
    const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
    document.querySelectorAll('.rv').forEach(e=>io.observe(e))}
})();
