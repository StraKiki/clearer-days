/*S-JS*/
(function(){
  const lang=()=>document.documentElement.lang||'en';
  const url=()=>{const l=lang();return location.origin+location.pathname.replace(/index\.html$/,'')+(l!=='en'?'?lang='+l:'')};
  const tx=k=>{const e=document.querySelector('[data-t="'+k+'"]');return e?e.textContent.trim():''};
  const title=()=>document.title;
  function hrefs(){const u=encodeURIComponent(url()),t=encodeURIComponent(tx('shTxt')),m=encodeURIComponent(tx('shTxt')+' '+url());
    const H={wa:'https://wa.me/?text='+m,fb:'https://www.facebook.com/sharer/sharer.php?u='+u,x:'https://twitter.com/intent/tweet?text='+t+'&url='+u,mail:'mailto:?subject='+encodeURIComponent(title())+'&body='+m};
    document.querySelectorAll('a[data-sh]').forEach(a=>{const h=H[a.dataset.sh];if(h)a.href=h})}
  async function copy(){const u=url();try{await navigator.clipboard.writeText(u)}catch(e){const i=document.createElement('textarea');i.value=u;document.body.appendChild(i);i.select();try{document.execCommand('copy')}catch(_){}i.remove()}
    const o=document.getElementById('shrOk');if(o){o.textContent=tx('shDone');clearTimeout(o._t);o._t=setTimeout(()=>o.textContent='',2600)}}
  async function share(){if(navigator.share){try{await navigator.share({title:title(),text:tx('shTxt'),url:url()});return}catch(e){if(e&&e.name==='AbortError')return}}
    const s=document.getElementById('share');if(s){s.scrollIntoView({behavior:'smooth',block:'center'})}copy()}
  document.addEventListener('click',e=>{const b=e.target.closest('[data-sh],#shrTop');if(!b)return;
    if(b.id==='shrTop'||b.dataset.sh==='native'){e.preventDefault();share()}else if(b.dataset.sh==='copy'){copy()}else hrefs()});
  hrefs();const ls=document.getElementById('langsel');if(ls)ls.addEventListener('change',()=>setTimeout(hrefs,50));
})();
/*/S-JS*/
