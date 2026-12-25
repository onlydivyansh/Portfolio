// The pointer is a little spoon: it grows over things you can open, and scoops up a splash on click.
(()=>{const still=matchMedia('(prefers-reduced-motion:reduce)').matches,spoon=document.createElement('div');spoon.id='spoon';spoon.setAttribute('aria-hidden','true');
spoon.innerHTML=`<div><svg viewBox="0 0 64 64"><defs><linearGradient id="steel" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".45" stop-color="#b9c7d2"/><stop offset=".7" stop-color="#eef4f8"/><stop offset="1" stop-color="#6d7f8e"/></linearGradient></defs>
<g fill="url(#steel)" stroke="#33475a" stroke-width="1.8" stroke-linejoin="round"><path d="M22 27 27 22 56 48q5 6 1 9t-9-2Z"/><ellipse cx="17" cy="17" rx="15" ry="11" transform="rotate(45 17 17)"/></g><ellipse cx="14" cy="13" rx="7" ry="3.5" transform="rotate(45 14 13)" fill="#fff" opacity=".85"/></svg></div>`;
document.body.append(spoon);const body=spoon.firstChild,root=document.documentElement;
const move=e=>{spoon.style.transform=`translate(${e.clientX}px,${e.clientY}px)`;spoon.classList.toggle('over',!!e.target.closest?.('button,a,#me'))};
addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){root.classList.add('spooning');spoon.classList.add('on')}move(e)});
addEventListener('pointerdown',e=>{move(e);spoon.classList.add('on');if(still)return;
body.animate([{rotate:'0deg',scale:1},{rotate:'-55deg',scale:.75},{rotate:'22deg',scale:1.3},{rotate:'0deg',scale:1}],{duration:480,easing:'ease-out'});
try{if(inPool(e.clientX-innerWidth/2,innerHeight/2-e.clientY))return}catch(_){}
for(let i=0;i<9;i++){const d=document.createElement('i');d.className='droplet';document.body.append(d);const a=i*.7+Math.random(),r=24+Math.random()*34,x=e.clientX,y=e.clientY;
d.animate([{transform:`translate(${x}px,${y}px) scale(1)`,opacity:1},{transform:`translate(${x+Math.cos(a)*r}px,${y+Math.sin(a)*r-22}px) scale(.9)`,opacity:.9,offset:.55},{transform:`translate(${x+Math.cos(a)*r*1.3}px,${y+Math.sin(a)*r+8}px) scale(.2)`,opacity:0}],{duration:620,easing:'ease-out'}).onfinish=()=>d.remove()}});
addEventListener('pointerup',e=>{if(e.pointerType!=='mouse')spoon.classList.remove('on')});
addEventListener('pointercancel',()=>spoon.classList.remove('on'));
document.addEventListener('mouseleave',()=>spoon.classList.remove('on'))})();
