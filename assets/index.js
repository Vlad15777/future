{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),mix=(a,b,t)=>a+(b-a)*t,ease=t=>t*t*(3-2*t);
const TEL='0725 811 871';

/* ---------- program, ora Bucureștiului ---------- */
const H=[null,[9,19],[9,19],[9,19],[9,19],[9,19],null],N=['Duminică','Luni','Marți','Miercuri','Joi','Vineri','Sâmbătă'];
const P=Object.fromEntries(new Intl.DateTimeFormat('en-US',{timeZone:'Europe/Bucharest',year:'numeric',month:'numeric',day:'numeric',hour:'numeric',minute:'numeric',hourCycle:'h23'}).formatToParts(new Date()).map(p=>[p.type,+p.value]));
const today=new Date(P.year,P.month-1,P.day),plus=(d,n)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+n);
const easter=y=>{const a=y%4,b=y%7,c=y%19,d=(19*c+15)%30,e=(2*a+4*b-d+34)%7,m=Math.floor((d+e+114)/31),k=(d+e+114)%31+1;return new Date(y,m-1,k+13)};
const holiday=d=>{const k=(d.getMonth()+1)+'-'+d.getDate(),e=easter(d.getFullYear());return['1-1','1-2','1-6','1-7','1-24','5-1','6-1','8-15','11-30','12-1','12-25','12-26'].includes(k)||[-2,1,50].some(n=>+plus(e,n)===+d)};
const wd=today.getDay(),h=P.hour+P.minute/60,o=$('#open'),fest=(P.month===12&&P.day>=24)||(P.month===1&&P.day<=2);
const next=()=>{for(let i=1;i<15;i++){const d=plus(today,i);if(H[d.getDay()]&&!holiday(d))return(i===1?'mâine':N[d.getDay()].toLowerCase())+' la 9:00'}};
{let t;if(holiday(today))t='Azi e sărbătoare legală. Sună înainte să vii';
 else if(H[wd]&&h>=H[wd][0]&&h<H[wd][1]){o.classList.add('y');t='Deschis acum, până la '+H[wd][1]+':00'}
 else t='Închis acum. Deschidem '+(H[wd]&&h<9?'azi la 9:00':next());
 if(fest&&!holiday(today))t+='. De sărbători, sună înainte';o.textContent=t}
$('#hrs').innerHTML=[1,2,3,4,5,6,0].map(i=>`<div class="${i===wd?'t':''}"><dt>${N[i]}</dt><dd>${H[i]?H[i][0]+':00–'+H[i][1]+':00':'Închis'}</dd></div>`).join('');
if(H[wd]&&!holiday(today)){const a=$('#azi'),f=x=>cl((x-7)/13)*100+'%';a.hidden=false;a.style.setProperty('--a',f(H[wd][0]));a.style.setProperty('--b',f(H[wd][1]));a.style.setProperty('--n',f(h));a.querySelector('span').textContent='Acum e ora '+P.hour+':'+String(P.minute).padStart(2,'0')}

/* ---------- lucrări și lupa ---------- */
const S=[[.3097,.65],[.774,.485],[.2676,.531],[.4505,.483],[.1819,.5822],[.4021,.5]],SN=$$('.lc b').map(b=>b.textContent);
const xr=$('#xr'),pan=$('.pan'),lens=$('#lens'),im=$('#lens .im'),ring=$('#ring'),cap=$('#cap'),lc=$$('.lc'),hl=$$('.hl');
let sel=0,tx=S[0][0],ty=S[0][1],lx=-.12,ly=.5,sx=0;
const pick=i=>{if(sel===i&&cap.textContent)return;sel=i;lc.forEach((b,j)=>b.setAttribute('aria-pressed',i===j));hl.forEach((g,j)=>g.classList.toggle('on',i===j));cap.textContent=SN[i]};
let lock=0,cx=-1,cy=-1;const still=e=>performance.now()<lock||(e.clientX===cx&&e.clientY===cy); // ignoră mișcările venite din scroll
addEventListener('pointermove',e=>{if(performance.now()>=lock){cx=e.clientX;cy=e.clientY}},{passive:true});
lc.forEach((b,i)=>{const go=()=>{[tx,ty]=S[i];pick(i)};b.onclick=e=>{go();lock=performance.now()+1900;cx=e.clientX;cy=e.clientY;const r=xr.getBoundingClientRect();if(r.bottom<160||r.top>innerHeight*.7)to(xr,-90)};b.onpointerenter=e=>e.pointerType==='mouse'&&!still(e)&&go()});
const over=e=>{const r=pan.getBoundingClientRect();tx=cl((e.clientX-r.left)/r.width,.04,.96);ty=cl((e.clientY-r.top)/r.height,.12,.88);let m=0,d=9;S.forEach((s,i)=>{const q=Math.hypot(s[0]-tx,(s[1]-ty)*.44);if(q<d){d=q;m=i}});pick(m)};
xr.onpointerdown=e=>{lock=0;over(e)};xr.onpointermove=e=>{if(e.pointerType==='mouse'?!still(e):e.pressure>0)over(e)};
let XW=0,XH=0,VW=0;const xs=()=>{XW=pan.offsetWidth;XH=pan.offsetHeight;VW=xr.offsetWidth;im.style.width=XW+'px';im.style.height=XH+'px'};new ResizeObserver(xs).observe(xr);xs();

/* ---------- martorii din bord ---------- */
const MA=[
 ['Presiunea uleiului a scăzut prea mult. Fără ulei, motorul se poate gripa în câteva minute.','Oprește motorul imediat ce poți în siguranță. Verifică nivelul și sună. Nu mai porni.',2,'Oprește motorul'],
 ['Motorul se supraîncălzește. Cauze obișnuite: lichid de răcire puțin, pompă, termostat sau ventilator.','Oprește și lasă motorul să se răcească. Nu deschide bușonul cât e cald.',2,'Oprește motorul'],
 ['Bateria nu se mai încarcă. De vină poate fi alternatorul, cureaua sau o legătură slăbită.','Mai mergi puțin, cât ține bateria. Închide consumatorii și vino direct la verificare.',5,'Nu amâna'],
 ['Frâna de mână e trasă, lichidul de frână a scăzut sau există o defecțiune.','Dacă frâna de mână e jos și martorul rămâne aprins, nu mai pleca de pe loc.',2,'Oprește mașina'],
 ['Calculatorul a înregistrat o eroare la motor sau la evacuare. Cauza se află cu testerul.','Dacă stă aprins, mergi domol până la service. Dacă clipește, oprește: se poate distruge catalizatorul.',3,'Programează diagnoza'],
 ['ABS-ul nu mai lucrează. Frâna obișnuită merge, dar roțile se pot bloca la o frânare bruscă.','Condu mai încet, mai ales pe ud, și programează o verificare.',3,'Verifică în curând'],
 ['Una dintre anvelope are presiunea prea mică.','Măsoară presiunea la rece, în toate patru. Dacă scade din nou, ai o pană lentă.',0,'Verifică azi'],
 ['Sistemul airbag are o defecțiune. La un accident s-ar putea să nu se deschidă.','Programează o verificare cât mai repede.',3,'Nu amâna']];
const mb=$$('.mart button'),big=$('#big use'),ek=$('.ecran');let mi=0,mar='',boot=calm?9:-1,ga=[-222,-222],gt=[-195.6,-222];
const warn=(i,q)=>{mi=i;mb.forEach((b,j)=>b.setAttribute('aria-pressed',i===j));big.setAttribute('href',mb[i].querySelector('use').getAttribute('href'));$('#mn').textContent=mb[i].getAttribute('aria-label');$('#mu').textContent=MA[i][3];$('#m1').textContent=MA[i][0];$('#m2').textContent=MA[i][1];ek.classList.toggle('g',mb[i].className==='g');if(!q)ga[0]+=9};
mb.forEach((b,i)=>b.onclick=()=>warn(i));warn(0,1);

/* ---------- actele ---------- */
const dr=$$('#dr button'),fo=$$('.foaie');const doc=i=>{dr.forEach((b,j)=>b.setAttribute('aria-pressed',i===j));fo.forEach((f,j)=>f.style.setProperty('--k',(j-i+4)%4))};
dr.forEach((b,i)=>{b.onclick=()=>doc(i);b.onpointerenter=e=>e.pointerType==='mouse'&&doc(i)});

/* ---------- harta; unde e blocată rămâne adresa ---------- */
{const f=document.createElement('iframe');f.title='Harta: Tyre Express, Bulevardul Abatorului 4D';f.loading='lazy';f.allowFullscreen=true;f.referrerPolicy='no-referrer-when-downgrade';
document.addEventListener('securitypolicyviolation',e=>{if(/frame|child/.test(e.effectiveDirective))f.remove()});
f.src='https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2200!2d26.1172276!3d44.4106789!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40b1fefeab758abf%3A0x35ae6965057798f5!2sTyre%20Express!5e0!3m2!1sro!2sro';$('.fb').after(f)}

/* ---------- programare ---------- */
const days=[];for(let i=1;days.length<8;i++){const d=plus(today,i);if(H[d.getDay()]&&!holiday(d))days.push(d.toLocaleDateString('ro-RO',{weekday:'long',day:'numeric',month:'long'}))}
$('#day').innerHTML=days.map(d=>`<option>${d}</option>`).join('');$('#c0').checked=true;
$('#ora').textContent=P.hour+':'+String(P.minute).padStart(2,'0');
let text='';const mt=$('#mt');
const compose=()=>{const c=$$('#chips input:checked').map(x=>x.value.toLowerCase()),m=$('#carm').value.trim();
 text=`Bună ziua! Aș dori o programare ${$('#day').value}${m?' pentru '+m:''}. ${c.length?'Este vorba despre: '+c.join(', ')+'.':mar?'':'Vă spun la telefon despre ce este vorba.'}${mar?` S-a aprins martorul „${mar}”.`:''} Mulțumesc!`.replace(/ {2,}/g,' ');
 $('#msg').textContent=text;$('#sms').href='sms:+40725811871?body='+encodeURIComponent(text)};
$('#form').oninput=compose;$('#form').onsubmit=e=>e.preventDefault();compose();
$('#copy').onclick=async()=>{try{await navigator.clipboard.writeText(text);$('#said').textContent=`Mesaj copiat. Trimite-l la ${TEL}.`}catch(e){getSelection().selectAllChildren($('#msg'));$('#said').textContent=`Mesajul e selectat. Copiază-l și trimite-l la ${TEL}.`}};
$('#mb').onclick=()=>{mar=mb[mi].getAttribute('aria-label').toLowerCase();const k=MA[mi][2];$$('#chips input').forEach((x,i)=>x.checked=i===k);
 mt.hidden=false;mt.textContent='Martor aprins: '+mar+' ';const b=document.createElement('button');b.type='button';b.textContent='Scoate';b.onclick=()=>{mar='';mt.hidden=true;compose()};mt.append(b);compose();to($('#book'),-20)};

/* ---------- navigare ---------- */
let lenis=null;try{if(!calm&&window.Lenis)lenis=new Lenis({lerp:.105,anchors:false})}catch(e){}
function to(el,off=0){const y=typeof el==='number'?el:el.getBoundingClientRect().top+scrollY+off;lenis?lenis.scrollTo(y,{duration:1.4}):scrollTo(0,y)}
$$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const id=a.getAttribute('href');const t=$(id);if(!t)return;e.preventDefault();to(id==='#show'?0:t,id==='#work'?0:-10)}));
const hdr=$('header'),mn=$('#menu'),men=v=>{hdr.classList.toggle('on',v);mn.setAttribute('aria-expanded',v)};mn.onclick=()=>men(!hdr.classList.contains('on'));$$('header nav a,header .logo').forEach(a=>a.addEventListener('click',()=>men(false)));addEventListener('keydown',e=>e.key==='Escape'&&men(false));document.addEventListener('pointerdown',e=>{if(!hdr.contains(e.target))men(false)});
const cur=$('#cur');$$('a[href$="despre.html"]').forEach(a=>a.onclick=e=>{if(calm||e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();cur.classList.add('go');setTimeout(()=>location.href=a.href,520)});
addEventListener('pageshow',e=>e.persisted&&cur.classList.remove('go'));
const st=$$('.st'),rail=$$('#rail button');rail.forEach(b=>b.onclick=()=>{const s=st[+b.dataset.s];to(s.getBoundingClientRect().top+scrollY+s.offsetHeight/2-innerHeight/2)});

/* ---------- înclinare 3D la mouse ---------- */
if(fine&&!calm)for(const[q,a,b]of[['.lc',7,5],['#vin',12,9],['.teanc .foaie',0,0],['.tfn',12,8]])$$(q).forEach(c=>{if(!a)return;const base=q==='.tfn'?-9:0;c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();c.style.setProperty('--ry',base*.3+((e.clientX-r.left)/r.width-.5)*a+'deg');c.style.setProperty('--rx',(.5-(e.clientY-r.top)/r.height)*b+'deg')});c.addEventListener('pointerleave',()=>{c.style.removeProperty('--ry');c.style.removeProperty('--rx')})});

/* ---------- titlul: litere care se lățesc lângă cursor ---------- */
const ttl=$('#ttl'),sp=$$('#ttl span');sp.forEach(s=>s.innerHTML=[...s.textContent].map(c=>`<i>${c}</i>`).join(''));
const L=$$('#ttl i').map(e=>({e,w:112}));let mx=-1e4,my=-1e4;addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){mx=e.clientX;my=e.clientY}},{passive:true});
const show=$('#show'),row=on=>{ // la început titlul stă pe un singur rând, în spatele mașinii
 if(!on||innerWidth<=820){sp.forEach(s=>s.style.transform='');return}
 const w=sp.map(s=>s.offsetWidth),g=w[0]*.13,W=w.reduce((a,b)=>a+b)+(w.length-1)*g,k=Math.min(1.12,innerWidth*.93/W);let x=(innerWidth-W*k)/2;const y=innerHeight*.262;
 sp.forEach((s,i)=>{const r=s.getBoundingClientRect(),m=new DOMMatrix(getComputedStyle(s).transform);s.style.transformOrigin='0 50%';s.style.transform=`translate(${x-(r.left-m.e)}px,${y-(r.top-m.f+r.height/(m.a||1)/2)}px) scale(${k})`;x+=(w[i]+g)*k})};

/* ---------- scena 3D ---------- */
let gl=null,skip=calm||scrollY>80;{const n=performance.getEntriesByType?.('navigation')[0]?.type;if(n==='back_forward'||(document.referrer&&new URL(document.referrer).origin===location.origin&&n!=='reload'))skip=true}
const load=$('#load'),glb=$('#gl'),stage=$('#stage');let late=false,done=false;
const finish=()=>{if(done)return;done=true;show.classList.remove('wait');row(false)};
if(!skip){show.classList.add('wait');stage.style.setProperty('--lit',.16);sp.forEach(s=>s.style.transition='none');(document.fonts?.ready||Promise.resolve()).then(()=>{if(!done){row(true);requestAnimationFrame(()=>requestAnimationFrame(()=>sp.forEach(s=>s.style.transition='')))}})}else done=true;
const poster=()=>{glb.innerHTML='<img src="assets/img/afis.webp" alt="">';glb.classList.add('on');stage.style.removeProperty('--lit');finish()};
const js=u=>new Promise((r,x)=>{const s=document.createElement('script');s.src='assets/'+u;s.async=false;s.onload=r;s.onerror=x;document.head.append(s)});
/* modelele se despachetează pe alt fir; dacă browserul nu permite, o face pagina */
const models=()=>new Promise((ok,no)=>{
 const q=Math.min(innerWidth,innerHeight)<700||(navigator.hardwareConcurrency||8)<=4?.62:1,J=[['roata','roata.js','ATA_ROATA',q,0],['masina','masina.js','ATA_MASINA',q,0],['interior','interior.js','ATA_INTERIOR',q,1]],o={};let w=null,own=false;
 const self_=async()=>{if(own)return;own=true;w?.terminate();try{await js('lucru.js');for(const[n,f,v,a,m]of J)if(!o[n]){await js(f);o[n]=await ATA_MODEL(window[v],a,m)}ok(o)}catch(e){no(e)}};
 try{w=new Worker('assets/lucru.js');const g=setTimeout(self_,5000);w.onerror=e=>{e.preventDefault?.();clearTimeout(g);self_()};
  w.onmessage=({data:d})=>{if(own)return;if(d.ok){clearTimeout(g);w.postMessage(J);return}if(d.x)return self_();o[d.n]=d.o;if(J.every(j=>o[j[0]])){w.terminate();ok(o)}}}catch(e){self_()}});
/* hexagonul se umple pe placa video; la final grăbește până la capăt */
const filled=()=>new Promise(r=>{const a=load.getAnimations?.({subtree:true})||[];if(!a.length||late)return r();for(const x of a){const t=x.effect.getComputedTiming().duration-(x.currentTime||0);if(t>0)x.updatePlaybackRate(Math.max(1,t/200))}r()});
(async()=>{
 const t=setTimeout(()=>{late=true;stage.style.removeProperty('--lit');finish()},7000);
 try{
  const c=document.createElement('canvas');if(!(c.getContext('webgl2'))||!window.DecompressionStream)throw'fără WebGL';
  const data=models();data.catch(()=>{});await Promise.all(['three.min.js','scena.js','erou.js'].map(js));
  const g=await ATA3D.hero(glb,{calm,skip:skip||late,data});await g.warm();if(late)g.seek(g.END);filled();window.ATA_GL=g;clearTimeout(t);if(!done)row(true);g.draw(pos(),0,.0001);setTimeout(()=>load.classList.add('off'),late||calm?0:170);setTimeout(()=>load.remove(),800);stage.style.removeProperty('--lit');glb.classList.add('on');gl=g;if(skip||late)finish();
 }catch(e){console.warn(e);clearTimeout(t);load.remove();poster()}
})();
/* unde pun etichetele pieselor: abatere față de ancoră, la 720 px înălțime */
const OFF=[[],[[-150,-56],[-120,-110],[40,150],[116,30]],[[-60,-118],[24,150],[70,-96],[-150,-70]],[[-30,150],[-6,128],[96,-120],[60,96]],[[-170,-6],[-180,8],[-190,0],[-170,20]],[]];
const OFM=[[],[[10,-58],[-24,-50],[30,96],null],[[-30,-74],[-10,84],[10,-88],null],[[-44,-70],[-40,84],[16,-92],null],[[-110,-16],[-120,6],[-120,6],[-30,56]],[]];
const tagBox=$('#tags'),lines=$('#lines');let tagStep=-1,TG=[];
const setTags=s=>{if(s===tagStep)return;tagStep=s;tagBox.textContent='';lines.textContent='';TG=[];const l=gl.TAGS[s]||[],F=(innerWidth<=820?OFM:OFF)[s];l.forEach(([n],i)=>{if(!F||!F[i])return;const e=document.createElement('span');e.textContent=n;tagBox.append(e);const g=document.createElementNS('http://www.w3.org/2000/svg','g');g.innerHTML='<path/><circle r="4"/>';lines.append(g);TG.push({i,e,g,p:g.firstChild,c:g.lastChild,w:e.offsetWidth,h:e.offsetHeight,x:0,y:0,f:0})})};
const tags=(p,dt)=>{const M=innerWidth<=820,s=M?Math.floor(p+.3):Math.round(p),d=p-s;const on=s>0&&s<5&&d>-.22&&d<(M?.42:.22)?1:0;if(on)setTags(s);if(!TG.length)return;const A=gl.tags(tagStep),W=stage.clientWidth,HH=stage.clientHeight,m=innerWidth<=820,k=m?HH/760:HH/720,F=(m?OFM:OFF)[tagStep];
 for(const t of TG){t.f=mix(t.f,on&&tagStep===s?1:0,1-Math.exp(-dt*(on?6:14)));const a=A[t.i];let x=a[1]+F[t.i][0]*k,y=a[2]+F[t.i][1]*k;x=cl(x,10+t.w/2,W-10-t.w/2);y=cl(y,106,HH-30);const f=ease(cl(t.f)),X=mix(a[1],x,.4+.6*f),Y=mix(a[2],y,.4+.6*f);
  t.e.style.transform=`translate(${(X-t.w/2).toFixed(1)}px,${(Y-t.h/2).toFixed(1)}px)`;t.e.style.opacity=f;t.g.style.opacity=f;const vx=a[1]-X,vy=a[2]-Y,q=Math.max(Math.abs(vx)/(t.w/2),Math.abs(vy)/(t.h/2),1e-3),ex=X+vx/q,ey=Y+vy/q;t.p.setAttribute('d',q>1?`M${ex.toFixed(1)} ${ey.toFixed(1)}L${a[1].toFixed(1)} ${a[2].toFixed(1)}`:'M0 0');t.c.setAttribute('cx',a[1].toFixed(1));t.c.setAttribute('cy',a[2].toFixed(1))}
 if(!on&&TG.every(t=>t.f<.02)){tagBox.textContent='';lines.textContent='';TG=[];tagStep=-1}};
let pts=[];const measure=()=>{pts=st.map(s=>s.offsetTop+s.offsetHeight/2)};new ResizeObserver(measure).observe(show);measure();
const pos=()=>{const mid=scrollY+innerHeight*.5-show.offsetTop;let p=0;for(let i=0;i<pts.length-1;i++)if(mid>=pts[i])p=i+cl((mid-pts[i])/(pts[i+1]-pts[i]));return Math.min(p,pts.length-1.0001)};
addEventListener('resize',()=>{if(!done)row(true)});

/* ---------- bucla unică ---------- */
const work=$('#work'),dash=$('#dash'),bord=$('.bord'),acte=$('#acte'),teanc=$('.teanc'),map=$('#map'),hd=$('header'),bar=$('#bar'),book=$('#book'),con=$('#contact'),ac=$$('.ac'),mart=$('.mart'),hum=$('#hum');
let hold=0,held=0,sdt=1/60,last=performance.now(),ls=scrollY,vel=0,sr=0,nf=0;
const frame=now=>{
 const raw=now-last,dt=Math.min(.05,raw/1000);last=now;lenis&&lenis.raf(now);
 const y=scrollY,V=innerHeight;vel+=((y-ls)-vel)*.18;ls=y;
 const vis=y<show.offsetTop+show.offsetHeight;
 if(vis){const p=pos();
  if(gl&&raw<250&&(gl.intro===undefined||gl.intro>=gl.END)){sr+=raw;if(++nf>=50){if(sr/nf>31)gl.lower?.();sr=nf=0}}
  if(gl){sdt+=(dt-sdt)*.2;if(hold<4&&held<700&&!done){held+=raw;hold=raw<40?hold+1:0;sdt=1/60;gl.draw(p,vel,0)}else gl.draw(p,vel,done?dt:sdt);if(!done&&gl.intro>2.95)finish();tags(p,dt)}
  ttl.style.visibility=y<V*1.2?'':'hidden';if(y<V*1.2){ttl.style.transform=`translate3d(0,${(-y*.86).toFixed(1)}px,0)`;ttl.style.opacity=cl(1.5-y/V*1.9);if(!calm&&done&&y<V*.8&&fine)for(const l of L){const r=l.e.getBoundingClientRect(),d=Math.hypot(r.left+r.width/2-mx,r.top+r.height/2-my),g=mix(125,112,cl(d/300))-(mx<0?0:cl((d-300)/600)*5);if(Math.abs(g-l.w)>.05){l.w+=(g-l.w)*.09;l.e.style.setProperty('--w',l.w.toFixed(1))}}}
  const k=Math.round(p);rail.forEach(b=>k===+b.dataset.s?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current'));$('#rail').classList.toggle('on',p>.55&&p<4.6);
  if(p>2.4&&p<3.6&&!calm)hum.style.transform=`scaleY(${(.86+.14*Math.sin(now/90)).toFixed(3)})`}
 const wr=work.getBoundingClientRect();
 if(wr.top<V&&wr.bottom>0){work.style.setProperty('--c',calm?0:cl(wr.top/V).toFixed(3));const q=calm?1:1-Math.exp(-dt*6.5);const xb=xr.getBoundingClientRect();if(xb.top<V*.86){lx=mix(lx,tx,q);ly=mix(ly,ty,q)}
  const X=lx*XW,Y=ly*XH;lens.style.transform=ring.style.transform=`translate3d(${X.toFixed(1)}px,${Y.toFixed(1)}px,0)`;im.style.transform=`translate3d(${(-X).toFixed(1)}px,${(-Y).toFixed(1)}px,0)`;
  if(XW>VW+4){sx=mix(sx,cl(X-VW/2,0,XW-VW),q);pan.style.transform=`translate3d(${(-sx).toFixed(1)}px,0,0)`}else pan.style.transform=''}
 const db=bord.getBoundingClientRect();
 if(db.top<V&&db.bottom>0){if(boot<0&&db.top<V*.62){boot=0;mart.classList.add('boot')}if(boot>=0&&boot<9){boot+=dt;if(boot<1)gt=[42,42];else gt=[-195.6,-222];if(boot>1.9){boot=9;mart.classList.remove('boot')}}else if(boot===9)gt[0]=-195.6+(calm?0:.9*Math.sin(now/170)+.5*Math.sin(now/61));
  for(let i=0;i<2;i++){ga[i]=calm?gt[i]:mix(ga[i],gt[i],1-Math.exp(-dt*(boot<1.9?4.2:3)));ac[i].style.setProperty('--a',ga[i].toFixed(2)+'deg')}}
 const tb=teanc.getBoundingClientRect();if(!calm&&fine&&tb.top<V&&tb.bottom>0){teanc.style.setProperty('--ry',(mx<0?-8:cl((mx-tb.left-tb.width/2)/innerWidth,-.5,.5)*18-5).toFixed(1)+'deg');teanc.style.setProperty('--rx',(cl((tb.top+tb.height/2-V/2)/V,-.6,.6)*12).toFixed(1)+'deg')}
 if(!calm){const b=map.getBoundingClientRect();if(b.top<V&&b.bottom>0)map.style.setProperty('--m',cl((b.top/V-.45)/.55).toFixed(3))}
 const at=e=>{const r=e.getBoundingClientRect();return r.top<38&&r.bottom>38};hd.classList.toggle('dk',!hd.classList.contains('on')&&((at(work)&&!at(dash))||(at(acte)&&!at(book))));hd.classList.toggle('sc',y>30);
 const bk=book.getBoundingClientRect();bar.classList.toggle('on',y>V*.8&&!(bk.top<V*.7&&bk.bottom>V*.3)&&con.getBoundingClientRect().bottom>V+260);
 requestAnimationFrame(frame)};
pick(0);cap.textContent=SN[0];requestAnimationFrame(frame);
if(location.hash&&$(location.hash))addEventListener('load',()=>setTimeout(()=>to($(location.hash),-10),60));
}
