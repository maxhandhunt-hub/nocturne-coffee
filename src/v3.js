
(()=>{'use strict';
const $=id=>document.getElementById(id),reduced=matchMedia('(prefers-reduced-motion: reduce)');
$('heroFilmLink').onclick=()=>{$('filmLab').open=true;$('filmLab').scrollIntoView({behavior:reduced.matches?'instant':'smooth',block:'start'})};
const rail=$('catalog'),prev=$('menuPrev'),next=$('menuNext');
function updateRail(){const max=Math.max(0,rail.scrollWidth-rail.clientWidth);prev.disabled=rail.scrollLeft<=2;next.disabled=rail.scrollLeft>=max-2;$('menuCount').textContent=rail.querySelectorAll('.drink').length+' из 10'}
function step(dir){const card=rail.querySelector('.drink');rail.scrollBy({left:dir*(card?card.getBoundingClientRect().width+12:rail.clientWidth*.8),behavior:reduced.matches?'instant':'smooth'})}
prev.onclick=()=>step(-1);next.onclick=()=>step(1);rail.addEventListener('scroll',updateRail,{passive:true});new ResizeObserver(updateRail).observe(rail);new MutationObserver(()=>{rail.scrollLeft=0;requestAnimationFrame(updateRail)}).observe(rail,{childList:true});updateRail();
const tabs=[...document.querySelectorAll('[data-discovery]')];
function discovery(id,focus=false){for(const t of tabs){const on=t.dataset.discovery===id;t.setAttribute('aria-selected',String(on));t.tabIndex=on?0:-1;$('dis-'+t.dataset.discovery).hidden=!on;if(on&&focus)t.focus()}}
tabs.forEach((t,i)=>{t.onclick=()=>discovery(t.dataset.discovery);t.onkeydown=e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();const n=(i+(e.key==='ArrowRight'?1:-1)+tabs.length)%tabs.length;discovery(tabs[n].dataset.discovery,true)}}});discovery('season');
const headerLinks=[...document.querySelectorAll('.header nav a')];const targets=headerLinks.map(a=>document.querySelector(a.getAttribute('href'))).filter(Boolean);
const ob=new IntersectionObserver(es=>{for(const e of es){if(e.isIntersecting){headerLinks.forEach(a=>{const on=a.getAttribute('href')==='#'+e.target.id;if(on)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})}}},{rootMargin:'-18% 0px -65% 0px',threshold:0});targets.forEach(t=>ob.observe(t));
document.addEventListener('toggle',e=>{if(e.target.tagName==='DETAILS'&&!e.target.open){e.target.querySelectorAll('video').forEach(v=>v.pause())}},true);
})();
