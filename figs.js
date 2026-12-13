/* Clearer Days – figurines page */
(function(){
  const N={potty:['Pötty','Pip','Pip','Pip','Pip','Pip','Pip'],csipi:['Csipi','Chirpy','Tjilp','Piepsi','Pío','Piou','Ćwirek'],bubi:['Bubi','Bubbles','Bubbel','Blubbi','Burbujas','Bulle','Bąbel'],cica:['Cica','Kitty','Poes','Kätzchen','Gatito','Chaton','Kotek'],kutya:['Kutya','Puppy','Hondje','Hündchen','Perrito','Chiot','Piesek'],nyul:['Nyuszi','Bunny','Konijn','Häschen','Conejito','Lapin','Króliczek'],panda:['Panda','Panda','Panda','Panda','Panda','Panda','Panda'],hori:['Hörcsög','Hamster','Hamster','Hamster','Hámster','Hamster','Chomik'],capy:['Kapibara','Capybara','Capibara','Capybara','Capibara','Capybara','Kapibara'],axo:['Axolotl','Axolotl','Axolotl','Axolotl','Ajolote','Axolotl','Aksolotl'],gekko:['Gekkó','Gecko','Gekko','Gecko','Geco','Gecko','Gekon'],vizilo:['Víziló','Hippo','Nijlpaard','Nilpferd','Hipopótamo','Hippo','Hipcio'],balna:['Bálna','Whale','Walvis','Wal','Ballena','Baleine','Wieloryb'],dino:['Dínó','Dino','Dino','Dino','Dino','Dino','Dino'],sarkany:['Sárkány','Dragon','Draak','Drache','Dragón','Dragon','Smok']};
  const LI={hu:0,en:1,nl:2,de:3,es:4,fr:5,pl:6},SP=['axo','gekko','vizilo','balna','dino','sarkany'];
  const q=new URLSearchParams(location.search),pet=q.get('pet'),code=(q.get('code')||'').replace(/[^A-Za-z0-9-]/g,'').slice(0,20);
  const li=()=>{const v=LI[document.documentElement.lang];return v==null?1:v};
  const grid=document.getElementById('figgrid');
  const KIND={axo:'figTro',gekko:'figPod',vizilo:'figTro',balna:'figPod',dino:'figPod',sarkany:'figCro'},EN={figTro:'Milestone edition · with trophy',figPod:'Milestone edition · on a podium',figCro:'Milestone edition · with crown'};
  const tx=k=>{const d=typeof T!=='undefined'&&T[document.documentElement.lang];return(d&&d[k])||EN[k]};
  let sel=N[pet]?pet:'potty';const evo=document.getElementById('figEvo'),cap=document.getElementById('figEvoCap');
  function paintEvo(){evo.innerHTML=[1,2,3,4,5,6].map(s=>`<span><svg viewBox="0 0 200 200" aria-hidden="true">${petSvg(sel,s,'')}</svg></span>`).join('');cap.textContent=N[sel][li()]+(KIND[sel]?' – '+tx(KIND[sel]):'')}
  function paint(){
    grid.innerHTML=Object.keys(N).map(id=>{const s=SP.includes(id);return `<button class="pc${s?' sp':''}${id===sel?' on':''}" data-id="${id}"><svg viewBox="0 0 200 200" aria-hidden="true">${petSvg(id,s?(KIND[id]==='figCro'?5:4):3,id===sel?'happy':'')}</svg><b>${N[id][li()]}</b>${s?`<small>${tx(KIND[id]).split(' · ')[1]||''}</small>`:''}</button>`}).join('');paintEvo()}
  grid.addEventListener('click',e=>{const b=e.target.closest('.pc');if(!b)return;sel=b.dataset.id;paint()});
  paint();new MutationObserver(paint).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  if(code&&SP.includes(pet)){document.getElementById('figCodeV').textContent=code;document.getElementById('figCode').hidden=false}
  const on=grid.querySelector('.on');if(on)on.scrollIntoView({block:'center'});
})();
