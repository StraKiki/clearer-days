/* Clearer Days website – fejléc, görgetésjelző, vissza a tetejére, mobilmenü, aktív menüpont */
(function(){
  const $=id=>document.getElementById(id),top=document.querySelector('.top'),bar=$('sprog'),tt=$('totop'),ring=$('totopR'),C=2*Math.PI*20;
  if(ring)ring.style.strokeDasharray=C;
  let tk=false;
  function onS(){tk=false;const y=scrollY,hh=document.documentElement.scrollHeight-innerHeight,p=hh>0?Math.min(1,y/hh):0;
    if(bar)bar.style.transform=`scaleX(${p})`;if(top)top.classList.toggle('sc',y>24);
    if(tt){tt.classList.toggle('on',y>innerHeight*.9);if(ring)ring.style.strokeDashoffset=C*(1-p)}}
  addEventListener('scroll',()=>{if(!tk){tk=true;requestAnimationFrame(onS)}},{passive:true});addEventListener('resize',onS);onS();
  if(tt)tt.onclick=()=>{scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});const b=document.querySelector('.top .brand');if(b)b.focus({preventScroll:true})};
  const bg=$('burger'),nav=$('mainnav');
  const setOpen=o=>{top.classList.toggle('open',o);if(bg)bg.setAttribute('aria-expanded',String(o))};
  if(bg)bg.onclick=()=>setOpen(!top.classList.contains('open'));
  if(nav)nav.addEventListener('click',e=>{if(e.target.closest('a'))setOpen(false)});
  addEventListener('keydown',e=>{if(e.key==='Escape')setOpen(false)});
  document.addEventListener('click',e=>{if(top&&top.classList.contains('open')&&!e.target.closest('.top'))setOpen(false)});
  if(nav&&'IntersectionObserver' in window){const links=[...nav.querySelectorAll('a[href^="#"]')];
    const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id))}),{rootMargin:'-40% 0px -55% 0px'});
    links.forEach(a=>{const s=document.querySelector(a.getAttribute('href'));if(s)io.observe(s)})}
  const d=document.querySelector('[data-t="desc"]'),m=document.querySelector('meta[name="description"]');
  const upd=()=>{if(d&&m)m.setAttribute('content',d.textContent.trim())};upd();
  new MutationObserver(upd).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
})();
