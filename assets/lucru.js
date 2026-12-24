/* Despachetează modelele 3D pe un fir separat, ca pagina să rămână fluidă cât se încarcă. Unde nu e permis, aceeași funcție rulează în pagină, pe bucăți. */
(g=>{
const page=typeof document!=='undefined',TAU=Math.PI*2,pause=()=>page?new Promise(r=>setTimeout(r)):0;
async function unpack(M){const s=atob(M.z),n=s.length,b=new Uint8Array(n);for(let i=0;i<n;i++)b[i]=s.charCodeAt(i);M.z=null;return new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer())}
const unz=z=>z&1?-((z+1)>>1):z>>1;
function meshPart(B,e){
 const v=e.v,pos=new Float32Array(v*3),nor=new Float32Array(v*3),ao=new Float32Array(v),q=[0,0,0];
 for(let a=0;a<3;a++){let s=0;const o=e.p+a*v,h=e.p+3*v+a*v;const lo=e.lo[a],k=e.s;for(let i=0;i<v;i++){s=(s+unz(B[o+i]|B[h+i]<<8))&65535;const x=lo+s*k;if(a===0)pos[i*3]=x;else if(a===1)pos[i*3+2]=-x;else pos[i*3+1]=x}}
 if(e.h)for(let a=0;a<3;a++){let s=0;const o=e.q+a*v,h=e.q+3*v+a*v;for(let i=0;i<v;i++){s=(s+unz(B[o+i]|B[h+i]<<8))&65535;const x=s/32767.5-1;if(a===0)nor[i*3]=x;else if(a===1)nor[i*3+2]=-x;else nor[i*3+1]=x}}
 else for(let a=0;a<3;a++){let s=0;const o=e.q+a*v;for(let i=0;i<v;i++){s=(s+B[o+i])&255;const x=(s>127?s-256:s)/127;if(a===0)nor[i*3]=x;else if(a===1)nor[i*3+2]=-x;else nor[i*3+1]=x}}
 {let s=0;for(let i=0;i<v;i++){s=(s+B[e.a+i])&255;ao[i]=s/255}}
 const n=e.i,idx=new Uint32Array(n);let s=0;for(let i=0;i<n;i++){let z=0;for(let k=0;k<e.w;k++)z|=B[e.x+k*n+i]<<(8*k);s+=unz(z);idx[i]=s}
 return{pos,nor,ao,idx,n:e.n};
}
/* suprafețe de rotație, generate din profil */
function lathePart(e,q){
 const L=e.L,k=L.length/2,seg=Math.max(16,Math.round(e.k*q)),c=e.c,R=[],nn=[];
 const sn=[];for(let i=0;i<k;i++){const j=(i+1)%k,dr=L[2*j]-L[2*i],da=L[2*j+1]-L[2*i+1];sn.push([-da*e.sg,dr*e.sg])}
 const pts=[];for(let i=0;i<k;i++){const A=(i>0||c)?sn[(i-1+k)%k]:sn[i],B=(i<k-1||c)?sn[i]:sn[i-1],la=Math.hypot(...A)||1e-9,lb=Math.hypot(...B)||1e-9,d=(A[0]*B[0]+A[1]*B[1])/(la*lb);
  if(d<.72&&la>1e-7&&lb>1e-7)pts.push([i,A[0]/la,A[1]/la,0],[i,B[0]/lb,B[1]/lb,1]);else{const x=A[0]+B[0],y=A[1]+B[1],l=Math.hypot(x,y)||1;pts.push([i,x/l,y/l,2])}}
 const m=pts.length,pos=new Float32Array((seg+1)*m*3),nor=new Float32Array((seg+1)*m*3),ao=new Float32Array((seg+1)*m),idx=[];
 for(let s=0;s<=seg;s++){const t=s/seg*TAU,ct=Math.cos(t),st=Math.sin(t);for(let i=0;i<m;i++){const p=pts[i],o=(s*m+i)*3,r=L[2*p[0]];pos[o]=r*ct;pos[o+1]=r*st;pos[o+2]=L[2*p[0]+1];nor[o]=p[1]*ct;nor[o+1]=p[1]*st;nor[o+2]=p[2];ao[s*m+i]=e.o[p[0]]/255}}
 const lim=c?m:m-1;for(let i=0;i<lim;i++){const j=(i+1)%m;if(pts[i][0]===pts[j][0])continue;for(let s=0;s<seg;s++){const a=s*m+i,b=s*m+j;idx.push(a,b,b+m,a,b+m,a+m)}}
 return{pos,nor,ao,idx:Uint32Array.from(idx),n:1};
}
function merge(list){
 let v=0,n=0;for(const g of list){v+=g.pos.length/3*g.n;n+=g.idx.length*g.n}
 const pos=new Float32Array(v*3),nor=new Float32Array(v*3),ao=new Float32Array(v),idx=v>65535?new Uint32Array(n):new Uint16Array(n);let b=0,x=0;
 for(const g of list){const k=g.pos.length/3;for(let c=0;c<g.n;c++){const t=c*TAU/g.n,ct=Math.cos(t),st=Math.sin(t);
  for(let i=0;i<k;i++){const o=i*3,d=(b+i)*3;pos[d]=g.pos[o]*ct-g.pos[o+1]*st;pos[d+1]=g.pos[o]*st+g.pos[o+1]*ct;pos[d+2]=g.pos[o+2];nor[d]=g.nor[o]*ct-g.nor[o+1]*st;nor[d+1]=g.nor[o]*st+g.nor[o+1]*ct;nor[d+2]=g.nor[o+2];ao[b+i]=g.ao[i]}
  for(let i=0;i<g.idx.length;i++)idx[x++]=g.idx[i]+b;b+=k}}
 const a=[1e9,1e9,1e9],z=[-1e9,-1e9,-1e9];for(let i=0;i<v*3;i++){const q=pos[i],k=i%3;if(q<a[k])a[k]=q;if(q>z[k])z[k]=q}
 const s=[(a[0]+z[0])/2,(a[1]+z[1])/2,(a[2]+z[2])/2,0];for(let i=0;i<v;i++)s[3]=Math.max(s[3],(pos[i*3]-s[0])**2+(pos[i*3+1]-s[1])**2+(pos[i*3+2]-s[2])**2);s[3]=Math.sqrt(s[3]);
 return{pos,nor,ao,idx,s}}
async function model(M,q,byMat){
 const B=await unpack(M),by={},o={parts:{}};let c=0;
 for(const e of M.parts){
  if(e.g==='umbra'){const n=e.w*e.h,d=new Uint8Array(n);let s=0;for(let i=0;i<n;i++){s=(s+B[e.a+i])&255;d[i]=s}o.umbra={d,w:e.w,h:e.h,box:e.box};continue}
  (by[byMat?e.m:e.g+'|'+e.m]??=[]).push(e.L?lathePart(e,q):meshPart(B,e));if(++c%4===0)await pause()}
 for(const k in by){o.parts[k]=merge(by[k]);if(++c%3===0)await pause()}
 return o}
g.ATA_MODEL=model;
if(!page){g.window=g;g.onmessage=e=>e.data.map(async([n,f,v,q,m])=>{try{const s=await(await fetch(f)).text(),i=s.indexOf('=')+1,z=s.lastIndexOf('.z="'),M=JSON.parse(s.slice(i,s.lastIndexOf('}',z)+1));M.z=s.slice(z+4,s.lastIndexOf('"'));const o=await model(M,q,m),t=[];for(const k in o.parts){const p=o.parts[k];t.push(p.pos.buffer,p.nor.buffer,p.ao.buffer,p.idx.buffer)}if(o.umbra)t.push(o.umbra.d.buffer);g.postMessage({n,o},t)}catch(x){g.postMessage({n,x:String(x)})}});g.postMessage({ok:1})}
})(self);
