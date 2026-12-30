(()=>{
const hero=document.querySelector('#oh4 .intro');
const art=hero.querySelector('aside'),motion=matchMedia('(prefers-reduced-motion: reduce)');
function shift(x,y){art.style.setProperty('--x',x+'px');art.style.setProperty('--y',y+'px')}
hero.addEventListener('pointermove',e=>{if(motion.matches||e.pointerType!=='mouse')return;let r=hero.getBoundingClientRect();shift(((e.clientX-r.left)/r.width-.5)*16,((e.clientY-r.top)/r.height-.5)*12)});
hero.addEventListener('pointerleave',()=>shift(0,0));
})();
