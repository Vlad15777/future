/* Hala, mașina și roata în timp real (three.js r147). Modelele vin din masina.js și roata.js. */
(function(){
const T=THREE; T.ColorManagement.legacyMode=false;
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),mix=(a,b,t)=>a+(b-a)*t,ease=t=>t*t*(3-2*t),TAU=Math.PI*2;

/* AgX: tonuri ca la aparatul foto, fără alburi arse */
T.ShaderChunk.tonemapping_pars_fragment=T.ShaderChunk.tonemapping_pars_fragment.replace('vec3 CustomToneMapping( vec3 color ) { return color; }',`
const mat3 S2R=mat3(vec3(.6274,.0691,.0164),vec3(.3293,.9195,.0880),vec3(.0433,.0113,.8956));
const mat3 R2S=mat3(vec3(1.6605,-.1246,-.0182),vec3(-.5876,1.1329,-.1006),vec3(-.0728,-.0083,1.1187));
const mat3 AI=mat3(vec3(.856627153315983,.137318972929847,.11189821299995),vec3(.0951212405381588,.761241990602591,.0767994186031903),vec3(.0482516061458583,.101439036467562,.811302368396859));
const mat3 AO_=mat3(vec3(1.1271005818144368,-.1413297634984383,-.14132976349843826),vec3(-.11060664309660323,1.157823702216272,-.11060664309660294),vec3(-.016493938717834573,-.016493938717834257,1.2519364065950405));
vec3 CustomToneMapping(vec3 c){
 c*=toneMappingExposure; c=AI*(S2R*c); c=clamp((log2(max(c,1e-10))+12.47393)/16.500009,0.,1.);
 vec3 x=c,x2=x*x,x4=x2*x2; c=15.5*x4*x2-40.14*x4*x+31.96*x4-6.868*x2*x+.4298*x2+.1191*x-.00232;
 float l=dot(c,vec3(.2126,.7152,.0722)); c=pow(max(vec3(0.),c),vec3(1.16)); c=mix(vec3(dot(c,vec3(.2126,.7152,.0722))),c,1.18);
 c=AO_*c; return clamp(R2S*pow(max(vec3(0.),c),vec3(2.2)),0.,1.);}`);

/* ---------- modele ---------- */
async function unpack(M){
 const b=Uint8Array.from(atob(M.z),c=>c.charCodeAt(0)); M.z=null;
 return new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer());
}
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
 const G=new T.BufferGeometry();G.setAttribute('position',new T.BufferAttribute(pos,3));G.setAttribute('normal',new T.BufferAttribute(nor,3));G.setAttribute('ao',new T.BufferAttribute(ao,1));G.setIndex(new T.BufferAttribute(idx,1));return G;
}

/* ---------- materiale ---------- */
const HEX=`
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
vec4 hexc(vec2 p){const vec2 s=vec2(1.,1.7320508);vec4 h=floor(vec4(p,p-vec2(.5,.8660254))/s.xyxy)+.5;vec4 q=vec4(p-h.xy*s,p-vec2(.5,.8660254)-h.zw*s);return dot(q.xy,q.xy)<dot(q.zw,q.zw)?vec4(q.xy,h.xy):vec4(q.zw,h.zw+7.3);}
float hexd(vec2 p){p=abs(p);return max(dot(p,vec2(.5,.8660254)),p.x);}
`;
const DEF={ // culoare, metal, rugozitate, lac, emisie
 vopsea_sus:['#0b586c',.66,.25,1],vopsea_jos:['#0b586c',.66,.25,1],geam:['#06090a',.2,.03,1],negru_lucios:['#070809',0,.14,.6],negru_mat:['#0d0f10',0,.62],crom:['#eceef0',1,.07],satin:['#b9bfc4',1,.24],cupru:['#c9743f',1,.24],rost:['#020303',0,.9],
 led:['#ffffff',0,.3,0,'#f1f7ff',7],led_mic:['#ffffff',0,.3,0,'#eaf3ff',4],stop:['#5a0508',0,.12,1,'#ff1a10',1.2],clar:['#ffffff',0,0,0],plastic:['#17191b',0,.45],piele:['#7a4526',0,.55],bord:['#121516',0,.6],placuta:['#f2f3f1',0,.4],placuta_text:['#0a0c0d',0,.5],
 cauciuc:['#1a1b1d',0,.74],cauciuc_litere:['#2b2d30',0,.5],polisat:['#e9ecee',1,.2],grafit:['#3a4146',.9,.36],otel:['#c3c8cc',1,.24],fonta:['#4b5054',.75,.52],disc:['#b9bfc4',1,.27],etrier:['#c46a34',.72,.26,1],placute:['#3b3532',0,.85],spate_placuta:['#1b1d1f',.5,.45],burduf:['#17191b',0,.48],arc:['#c9743f',.55,.3,1],alb:['#f1f3f3',0,.45],zinc:['#9aa3a6',1,.38],
 alu_turnat:['#8f999d',.9,.42],alu_fin:['#c2c8cb',1,.26],plastic_n:['#15191b',0,.42],furtun_n:['#181b1d',0,.5],inox:['#b9b4ac',1,.24],inox_cald:['#a58f7c',1,.28],cablu_rosu:['#b3261e',0,.4],baterie:['#1a2428',0,.35],vas:['#d9e2e2',0,.35],gri:['#59636a',.2,.5],auriu:['#c9a35a',1,.3],tabla:['#1c4552',.55,.42],tabla2:['#123340',.4,.5]};
const G={fog:{value:new T.Vector2(.34,1.6)},fogc:{value:new T.Color('#051d25')},mir:{value:0},flip:{value:1},edge:{value:new T.Color('#f39a5c')}};
function material(name,o={}){
 const d=DEF[name]||['#888',0,.5],P={color:d[0],metalness:d[1],roughness:d[2],side:o.side??T.DoubleSide};let m;
 if(d[3]){m=new T.MeshPhysicalMaterial({...P,clearcoat:d[3],clearcoatRoughness:name.startsWith('vopsea')?.15:.05})}else m=new T.MeshStandardMaterial(P);
 if(d[4]){m.emissive.set(d[4]);m.emissiveIntensity=d[5]}
 if(name==='geam'){m.transparent=true;m.opacity=.93;m.envMapIntensity=.5}
 if(name==='clar'){m.transparent=true;m.opacity=.10;m.color.set('#cfe3e6');m.metalness=.5;m.roughness=.02}
 const u=o.u||{v:{value:1},cut:{value:-99}},off=o.off||new T.Vector3(),car=!!o.car,brush=name==='disc',grain=!o.int&&(name==='fonta'||name==='cauciuc');m.userData.u=u;
 m.customProgramCacheKey=()=>[car,brush,grain,!!o.int].join();
 m.onBeforeCompile=s=>{
  s.uniforms.uV=u.v;s.uniforms.uCut=u.cut;s.uniforms.uMir=G.mir;s.uniforms.uFlip=G.flip;s.uniforms.uEdge=G.edge;s.uniforms.uOff={value:off};
  s.vertexShader='attribute float ao;varying float vAo;varying vec3 vO;varying vec3 vNo;varying float vWy;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nvAo=ao;vO=position;vNo=normal;vWy=(modelMatrix*vec4(transformed,1.)).y;');
  let f=s.fragmentShader;
  f='varying float vAo;varying vec3 vO;varying vec3 vNo;varying float vWy;uniform float uV,uCut,uMir,uFlip;uniform vec3 uEdge,uOff;\n'+HEX+f;
  f=f.replace('void main() {',`void main() {
   vec3 glow_=vec3(0.);
   ${car?`if(uCut>.001){if(dot(vNormal,vViewPosition)<0.)discard;vec3 o_=vO+uOff,q_=o_;vec3 a_=abs(vNo);const float S_=13.;vec4 h_;if(a_.y>max(a_.x,a_.z)){h_=hexc(o_.xz*S_);q_.xz-=h_.xy/S_;}else if(a_.z>a_.x){h_=hexc(o_.xy*S_);q_.xy-=h_.xy/S_;}else{h_=hexc(o_.zy*S_);q_.zy-=h_.xy/S_;}float d_=length((q_-vec3(0.,.365,.812))*vec3(1.,1.15,.7))-uCut-(h21(h_.zw)-.5)*.34*min(1.,uCut);if(d_<0.)discard;float e_=hexd(h_.xy);glow_=uEdge*(smoothstep(.42,0.,d_)*smoothstep(.38,.5,e_)*2.6+smoothstep(.10,0.,d_)*1.0);}`
   :o.int?`if(vO.z>.0&&vO.x>9.)discard;`:`if(uV<.999){if(uV<.001)discard;vec2 p_=abs(vNo.z)>.6?vO.xy:vec2(vO.z,atan(vO.y,vO.x)*.3);const float S_=52.;vec4 h_=hexc(p_*S_);float d_=uV*1.25-h21(h_.zw)-.12*0.;if(d_<0.)discard;float e_=hexd(h_.xy);glow_=uEdge*(smoothstep(.30,0.,d_)*smoothstep(.34,.5,e_)*1.8+smoothstep(.09,0.,d_)*1.3);}`}`);
  // reflexii corecte și pentru imaginea din podea
  f=f.replace('#include <envmap_physical_pars_fragment>',T.ShaderChunk.envmap_physical_pars_fragment.replace('vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );','vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );worldNormal.y*=uFlip;').replace('reflectVec = inverseTransformDirection( reflectVec, viewMatrix );','reflectVec = inverseTransformDirection( reflectVec, viewMatrix );reflectVec.y*=uFlip;'));
  f=f.replace('#include <normal_fragment_begin>',T.ShaderChunk.normal_fragment_begin.replace('float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;','float faceDirection = dot(vNormal,vViewPosition)<0. ? -1. : 1.;'));
  if(brush)f=f.replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
   {float r_=length(vO.xy);if(abs(vNo.z)>.8&&r_>.11){float n_=fract(sin(floor(r_*2600.)*12.9898)*43758.5453)-.5+.6*sin(r_*2100.);vec3 rd=normalize(vec3(vO.xy,0.));normal=normalize(normal+normalMatrix_(rd)*n_*.10);}}`).replace('void main() {','uniform mat3 uNm;vec3 normalMatrix_(vec3 v){return uNm*v;}\nvoid main() {');
  if(brush){s.uniforms.uNm={value:new T.Matrix3()};m.userData.nm=s.uniforms.uNm}
  if(grain)f=f.replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
   {vec3 g_=fract(sin(vec3(dot(floor(vO*900.),vec3(12.9,78.2,37.7)),dot(floor(vO*900.),vec3(39.3,11.1,83.1)),dot(floor(vO*900.),vec3(73.1,52.2,9.7))))*43758.5)-.5;normal=normalize(normal+g_*.07);}`);
  f=f.replace('#include <aomap_fragment>',`{float o_=vAo;reflectedLight.indirectDiffuse*=o_;float nv_=saturate(dot(geometry.normal,geometry.viewDir));float so_=computeSpecularOcclusion(nv_,o_,material.roughness);reflectedLight.indirectSpecular*=so_;reflectedLight.directDiffuse*=mix(1.,o_,.55);reflectedLight.directSpecular*=mix(1.,o_,.5);
   #ifdef USE_CLEARCOAT
    clearcoatSpecular*=mix(1.,o_,.8);
   #endif
  }`);
  if(o.int)f=f.replace('#include <tonemapping_fragment>',`{float q_=length(vViewPosition);float k_=exp(-max(0.,q_-uFog.y)*uFog.x);gl_FragColor.rgb=mix(uFogC,gl_FragColor.rgb,k_);}\n#include <tonemapping_fragment>`).replace('void main() {','uniform vec2 uFog;uniform vec3 uFogC;\nvoid main() {');
  if(o.int){s.uniforms.uFog=G.fog;s.uniforms.uFogC=G.fogc}
  f=f.replace('#include <tonemapping_fragment>','gl_FragColor.rgb+=glow_;gl_FragColor.rgb*=mix(1.,exp(vWy*2.6)*.9,uMir);\n#include <tonemapping_fragment>');
  s.fragmentShader=f;
 };
 return m;
}

/* ---------- lumina de studio pentru reflexii ---------- */
function envScene(){
 const s=new T.Scene();const B=(c,k)=>new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(k),side:T.DoubleSide});
 const room=new T.Mesh(new T.SphereGeometry(30,32,20),new T.ShaderMaterial({side:T.BackSide,vertexShader:'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 p;void main(){vec3 c=mix(vec3(.006,.016,.020),vec3(.030,.075,.090),smoothstep(-.25,.35,p.y));c=mix(c,vec3(.012,.03,.037),smoothstep(.35,1.,p.y));gl_FragColor=vec4(c*1.5,1.);}'}));s.add(room);
 const P=(w,h,x,y,z,c,k,tx=0,ty=.5,tz=0)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.ShaderMaterial({side:T.DoubleSide,transparent:true,uniforms:{c:{value:new T.Color(c).multiplyScalar(k)}},vertexShader:'varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform vec3 c;varying vec2 u;void main(){vec2 a=abs(u);float e=smoothstep(1.,.62,a.x)*smoothstep(1.,.62,a.y);gl_FragColor=vec4(c,e);}'}));m.position.set(x,y,z);m.lookAt(tx,ty,tz);s.add(m);return m};
 // tavan hexagonal
 const hx=new T.RingGeometry(.86,1,6,1);const g=new T.InstancedMesh(hx,B('#eaf7ff',6),60),o=new T.Object3D();let n=0;
 for(let j=-3;j<=3;j++)for(let i=-4;i<=3;i++){if(n>=60)break;o.position.set(i*1.78+(j&1?.89:0),4.4,j*1.54+.6);o.rotation.set(Math.PI/2,0,Math.PI/6);o.scale.setScalar(.98);o.updateMatrix();g.setMatrixAt(n++,o.matrix)}g.count=n;s.add(g);
 P(13,1.15,0,3.3,7.2,'#ffffff',8.5);P(1.5,6.5,-8.5,2.2,2.6,'#eaf6ff',9);P(1.1,6,9,2,3.6,'#ffe6d2',6.5);P(9,.9,0,2.9,-7.5,'#bfe8f2',9);P(5,.35,-1,.55,8.4,'#ffd9bd',1.6);P(3.4,2.4,3,6.5,5,'#ffffff',4);
 P(9,5.5,-6.5,2.6,8.5,'#e9f5f8',1.15);P(7,5,6,2.2,9,'#dff0f4',.75);P(12,1.4,0,-.2,9.5,'#8fc3cd',.30);
 const fl=new T.Mesh(new T.CircleGeometry(26,40),B('#0b2a33',.55));fl.rotation.x=-Math.PI/2;fl.position.y=-1.4;s.add(fl);
 return s;
}
/* ---------- hala: tavan, lumini, praf, podea ---------- */
function softTex(kind){const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');
 if(kind==='bar'){const g=x.createLinearGradient(0,0,128,0);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.5,'rgba(255,255,255,1)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,128,128);x.globalCompositeOperation='destination-in';const v=x.createLinearGradient(0,0,0,128);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(.2,'#000');v.addColorStop(.8,'#000');v.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=v;x.fillRect(0,0,128,128)}
 else{const g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.18,'rgba(255,255,255,.55)');g.addColorStop(.45,'rgba(255,255,255,.14)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,128,128)}
 return new T.CanvasTexture(c)}
const glowMat=(tex,c,o)=>{const m=new T.MeshBasicMaterial({map:tex,color:c,opacity:o,transparent:true,depthWrite:false,side:T.DoubleSide,toneMapped:false});m.blending=T.CustomBlending;m.blendSrc=T.SrcAlphaFactor;m.blendDst=T.OneFactor;m.blendSrcAlpha=T.ZeroFactor;m.blendDstAlpha=T.OneFactor;return m};

window.ATA3D={T,cl,mix,ease,TAU,unpack,meshPart,lathePart,merge,material,envScene,softTex,glowMat,G,HEX,DEF};
})();
