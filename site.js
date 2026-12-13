/* Clearer Days website – screenshots, creatures, reveal */
(function(){
  const N={potty:['Pötty','Pip','Pip','Pip','Pip','Pip','Pip'],csipi:['Csipi','Chirpy','Tjilp','Piepsi','Pío','Piou','Ćwirek'],bubi:['Bubi','Bubbles','Bubbel','Blubbi','Burbujas','Bulle','Bąbel'],cica:['Cica','Kitty','Poes','Kätzchen','Gatito','Chaton','Kotek'],kutya:['Kutya','Puppy','Hondje','Hündchen','Perrito','Chiot','Piesek'],nyul:['Nyuszi','Bunny','Konijn','Häschen','Conejito','Lapin','Króliczek'],panda:['Panda','Panda','Panda','Panda','Panda','Panda','Panda'],hori:['Hörcsög','Hamster','Hamster','Hamster','Hámster','Hamster','Chomik'],capy:['Kapibara','Capybara','Capibara','Capybara','Capibara','Capybara','Kapibara'],axo:['Axolotl','Axolotl','Axolotl','Axolotl','Ajolote','Axolotl','Aksolotl'],gekko:['Gekkó','Gecko','Gekko','Gecko','Geco','Gecko','Gekon'],vizilo:['Víziló','Hippo','Nijlpaard','Nilpferd','Hipopótamo','Hippo','Hipcio'],balna:['Bálna','Whale','Walvis','Wal','Ballena','Baleine','Wieloryb'],dino:['Dínó','Dino','Dino','Dino','Dino','Dino','Dino'],sarkany:['Sárkány','Dragon','Draak','Drache','Dragón','Dragon','Smok']};
  const EVO=['a tojástól a végső formáig','from egg to final form','van ei tot eindvorm','vom Ei bis zur Endform','del huevo a la forma final','de l’œuf à la forme finale','od jajka do ostatecznej formy'];const LI={hu:0,en:1,nl:2,de:3,es:4,fr:5,pl:6};
  const svg=(id,st,m)=>`<svg viewBox="0 0 200 200" aria-hidden="true">${petSvg(id,st,m)}</svg>`;
  const lang=()=>{const l=document.documentElement.lang;return l==='hu'||l==='nl'?l:'en'};
  const li=()=>{const v=LI[document.documentElement.lang];return v==null?1:v};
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
