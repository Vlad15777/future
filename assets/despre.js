{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion:reduce)').matches,fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
const cl=v=>Math.min(1,Math.max(0,v)),cur=$('#cur');
$$('a[href*=".html"]').forEach(a=>a.onclick=e=>{if(calm||e.metaKey||e.ctrlKey||e.shiftKey||a.hasAttribute('aria-current'))return;e.preventDefault();cur.className='go';setTimeout(()=>location.href=a.href,520)});
addEventListener('pageshow',e=>{if(e.persisted)cur.className=''});
const hd=$('header'),mn=$('#menu'),men=v=>{hd.classList.toggle('on',v);mn.setAttribute('aria-expanded',v)};mn.onclick=()=>men(!hd.classList.contains('on'));addEventListener('keydown',e=>e.key==='Escape'&&men(false));document.addEventListener('pointerdown',e=>{if(!hd.contains(e.target))men(false)});
const lp=$('#love p');lp.innerHTML=lp.textContent.split(' ').map(w=>`<i>${w}</i>`).join(' ');const words=$$('#love i'),li=$$('#how li'),fig=$$('#how figure');
if(fine&&!calm)$$('#vin').forEach(c=>{c.onpointermove=e=>{const r=c.getBoundingClientRect();c.style.setProperty('--ry',((e.clientX-r.left)/r.width-.5)*12+'deg');c.style.setProperty('--rx',(.5-(e.clientY-r.top)/r.height)*9+'deg')};c.onpointerleave=()=>{c.style.removeProperty('--ry');c.style.removeProperty('--rx')}});
let lenis=null;try{if(!calm&&window.Lenis)lenis=new Lenis({lerp:.105})}catch(e){}
let gl=null;const glb=$('#gl'),js=u=>new Promise((r,x)=>{const s=document.createElement('script');s.src='assets/'+u;s.onload=r;s.onerror=x;document.head.append(s)});
(async()=>{try{if(!document.createElement('canvas').getContext('webgl2')||!window.DecompressionStream)throw'fără WebGL';await Promise.all([js('three.min.js'),js('roata.js'),js('cheie.js')]);await js('scena.js');await js('cheia.js');const g=await ATA3D.cheia(glb,{calm});g.draw(0,.0001);gl=g;window.ATA_GL=g;glb.classList.add('on')}catch(e){console.warn(e);glb.innerHTML='<img src="assets/img/frana.webp" alt="">';glb.classList.add('on')}})();
const how=$('#how'),love=$('#love'),end=$('#end'),top=$('#top'),bar=$('#bar');let last=performance.now(),sr=0,nf=0;const p1=$('.st p');
const frame=t=>{const raw=t-last,dt=Math.min(.05,raw/1000);last=t;lenis&&lenis.raf(t);const y=scrollY,V=innerHeight;
 if(y<top.offsetHeight){if(gl&&raw<250&&(gl.intro===undefined||gl.intro>=gl.END)){sr+=raw;if(++nf>=50){if(sr/nf>31)gl.lower?.();sr=nf=0}}}
 if(innerWidth<=820&&y<V)p1.style.opacity=cl((p1.getBoundingClientRect().top/V-.40)/.18);
 if(gl&&y<top.offsetHeight)gl.draw(cl(y/(top.offsetHeight-V*1.15)),dt);
 const r=how.getBoundingClientRect(),l=love.getBoundingClientRect();hd.classList.toggle('dk',!hd.classList.contains('on')&&r.top<38&&l.top>38);hd.classList.toggle('sc',y>30);bar.classList.toggle('on',y>V*.7&&end.getBoundingClientRect().top>V*.6);
 if(!calm){how.style.setProperty('--c',cl(r.top/V).toFixed(3));
  if(r.top<V&&r.bottom>0)li.forEach((e,i)=>{const b=e.getBoundingClientRect(),n=li[i+1];fig[i].style.setProperty('--y',((b.top+b.height/2-V/2)/V*-5).toFixed(2)+'%');if(n){const k=cl((b.bottom-n.getBoundingClientRect().top)/b.height);e.style.transform=`scale(${(1-k*.045).toFixed(4)})`;e.style.filter=k>.01?`brightness(${(1-k*.12).toFixed(3)})`:''}});
  const b=lp.getBoundingClientRect();if(b.top<V&&b.bottom>0){const k=(V*.82-b.top)/(b.height+V*.30)*words.length;words.forEach((w,i)=>w.style.setProperty('--k',cl((k-i)/3).toFixed(2)))}}
 requestAnimationFrame(frame)};requestAnimationFrame(frame);
}
