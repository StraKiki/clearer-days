/* Clearer Days website – creatures */
(function(){
  const N={potty:['Pötty','Pip','Pip'],csipi:['Csipi','Chirpy','Tjilp'],bubi:['Bubi','Bubbles','Bubbel'],cica:['Cica','Kitty','Poes'],kutya:['Kutya','Puppy','Hondje'],nyul:['Nyuszi','Bunny','Konijn'],panda:['Panda','Panda','Panda'],hori:['Hörcsög','Hamster','Hamster'],capy:['Kapibara','Capybara','Capibara'],axo:['Axolotl','Axolotl','Axolotl'],gekko:['Gekkó','Gecko','Gekko'],vizilo:['Víziló','Hippo','Nijlpaard'],balna:['Bálna','Whale','Walvis'],dino:['Dínó','Dino','Dino'],sarkany:['Sárkány','Dragon','Draak']};
  const BG={potty:'#d9f7ec',csipi:'#dcefff',bubi:'#ffe7c9',cica:'#ffe9cf',kutya:'#f6e7d2',nyul:'#e9e2f7',panda:'#dfeedd',hori:'#ffeccc',capy:'#ecdcc6',axo:'#ffe1ec',gekko:'#e6f6cc',vizilo:'#e4dcf7',balna:'#d8e8fb',dino:'#e1f3d3',sarkany:'#e6dcff'};
  const svg=(id,st,m)=>`<svg viewBox="0 0 200 200" aria-hidden="true">${petSvg(id,st,m)}</svg>`;
  const li=()=>{const v=({hu:0,en:1,nl:2})[document.documentElement.lang];return v==null?1:v};
  const grid=document.getElementById('petgrid');
  function paint(){if(!grid)return;grid.innerHTML=Object.keys(N).map((id,i)=>`<button class="pc${i>8?' sp':''}" style="--c:${BG[id]}" data-id="${id}">${svg(id,3,'')}<b>${N[id][li()]}</b></button>`).join('')}
  if(grid){paint();grid.addEventListener('click',e=>{const b=e.target.closest('.pc');if(!b)return;const id=b.dataset.id;b.querySelector('svg').outerHTML=svg(id,3,'happy');b.classList.remove('hop');void b.offsetWidth;b.classList.add('hop');clearTimeout(b._t);b._t=setTimeout(()=>{b.querySelector('svg').outerHTML=svg(id,3,'')},1400)});
    new MutationObserver(paint).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})}
  document.querySelectorAll('[data-hp]').forEach((e,i)=>{e.innerHTML=svg(e.dataset.hp,[3,4,3,3,4][i]||3,i%2?'happy':'')});
  const np=document.getElementById('npPet');if(np)np.innerHTML=svg('capy',3,'calm');
})();
