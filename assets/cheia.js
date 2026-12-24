/* Pagina „Despre”: cheia strânge un prezon, apoi camera se retrage și se vede toată roata. */
ATA3D.cheia=async function(el,{calm=false}={}){
 const{T,cl,mix,ease,unpack,meshPart,lathePart,merge,material,envScene,softTex,glowMat}=ATA3D;
 const small=Math.min(innerWidth,innerHeight)<700||(navigator.hardwareConcurrency||8)<=4;
 const R=new T.WebGLRenderer({antialias:true,alpha:true,powerPreference:'high-performance'});R.outputEncoding=T.sRGBEncoding;R.toneMapping=T.CustomToneMapping;R.toneMappingExposure=1.2;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
 const[BW,BK]=await Promise.all([unpack(ATA_ROATA),unpack(ATA_CHEIE)]);
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(26,1,.02,30);const pm=new T.PMREMGenerator(R);scene.environment=pm.fromScene(envScene(),.012,.1,80).texture;pm.dispose();
 const sun=new T.DirectionalLight('#fff4ea',2);sun.castShadow=true;sun.shadow.mapSize.set(small?1024:2048,small?1024:2048);sun.shadow.bias=-.0002;sun.shadow.normalBias=.0012;scene.add(sun,sun.target);
 const add=(p,G,m)=>{const o=new T.Mesh(G,material(m));o.castShadow=o.receiveShadow=true;p.add(o);return o};
 const wh=new T.Group();scene.add(wh);const nut=new T.Group(),NA=Math.PI*.7,NX=.056*Math.cos(NA),NY=.056*Math.sin(NA);
 const by={};for(const e of ATA_ROATA.parts){if(!['anvelopa','janta','disc','etrier','placute','butuc','prezoane'].includes(e.g))continue;const g=e.L?lathePart(e,small?.62:1):meshPart(BW,e);
  if(e.g==='prezoane'){// primul prezon separat, celelalte patru împreună
   add(nut,merge([{...g,n:1}]),e.m);const G=[];for(let k=1;k<5;k++){const c=Math.cos(k*Math.PI*.4),s=Math.sin(k*Math.PI*.4),P=new Float32Array(g.pos.length),N=new Float32Array(g.nor.length);for(let i=0;i<P.length;i+=3){P[i]=g.pos[i]*c-g.pos[i+1]*s;P[i+1]=g.pos[i]*s+g.pos[i+1]*c;P[i+2]=g.pos[i+2];N[i]=g.nor[i]*c-g.nor[i+1]*s;N[i+1]=g.nor[i]*s+g.nor[i+1]*c;N[i+2]=g.nor[i+2]}G.push({pos:P,nor:N,ao:g.ao,idx:g.idx,n:1})}add(wh,merge(G),e.m);continue}
  (by[e.m]??=[]).push(g)}
 for(const m in by)add(wh,merge(by[m]),m);
 const np=new T.Group();np.position.set(NX,NY,0);nut.position.set(-NX,-NY,0);np.add(nut);wh.add(np);
 const key=new T.Group();for(const e of ATA_CHEIE.parts)add(key,merge([e.L?lathePart(e,1):meshPart(BK,e)]),e.m==='crom'?'satin':e.m);wh.add(key);key.traverse(o=>{if(o.material&&o.material.roughness<.3){o.material.roughness=.17;o.material.color.set('#e6eaec')}});
 const bar=softTex('bar');for(const[x,y,z,w,h,c,k]of[[-1.5,.2,-2.4,.34,2.2,'#7fd0dc',.30],[.9,.3,-3,.4,2.6,'#7fd0dc',.22],[2.1,.1,-2.6,.3,2,'#f0a56f',.20]]){const o=new T.Mesh(new T.PlaneGeometry(w,h),glowMat(bar,c,k));o.position.set(x,y,z);scene.add(o)}
 const rings=[];for(const[r,z,k]of[[.62,-1.1,.5],[.98,-1.7,.3],[1.5,-2.4,.18]]){const o=new T.Mesh(new T.RingGeometry(r*.988,r,6,1),new T.MeshBasicMaterial({color:'#2f8296',transparent:true,opacity:k,depthWrite:false,toneMapped:false}));o.position.z=z;scene.add(o);rings.push([o,k])}
 const nm=[];scene.traverse(o=>{if(o.material?.userData?.nm||o.material?.customProgramCacheKey?.()==='false,true,false')nm.push(o)});
 let W=0,H=0,mob=false,ini=0;const size=()=>{W=el.clientWidth;H=el.clientHeight;if(!W)return;mob=W<=820;if(!ini)R.setPixelRatio(Math.max(1,Math.min(devicePixelRatio||1,mob?1.75:2,Math.sqrt(3.4e6/(W*H)))));ini=1;R.setSize(W,H,false);cam.aspect=W/H};new ResizeObserver(size).observe(el);size();el.append(R.domElement);
 let px=0,py=0,mx=0,my=0,I=calm?9:0,time=0;addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5}},{passive:true});
 const D=Math.PI/180,tg=new T.Vector3();
 function draw(p,dt=.016){if(!W)return;I+=dt;time+=dt;if(!calm){px+=(mx-px)*.05;py+=(my-py)*.05}
  const q=1-(1-cl(I/1.7))**4,n=cl(p/.60)*3,i=Math.min(2,Math.floor(n)),f=cl(n-i),pull=ease(cl(f/.60)),back=ease(cl((f-.64)/.36)),out=ease(cl((p-.60)/.16)),z=ease(cl((p-.62)/.38));
  // trei strângeri de câte 60 de grade; inelul prinde piulița din 30 în 30
  const last=i===2&&f>=.62,a=last?-30:30-60*pull+60*back,lift=last?0:Math.sin(back*Math.PI)*.026;
  np.rotation.z=-(i+pull)*60*D+.0;key.position.set(NX+out*.20,NY-out*.05,.0525+lift+(1-q)*.22+out*.34);key.rotation.set(0,out*.5,(a+(1-q)*40)*D+NA-Math.PI*.7+0);key.visible=out<.995;
  const az=mix(-24,-31,z)+px*-14,e_=mix(17,7,z)+py*8,s=mix(mob?.118:.128,mob?.44:.47,z),asp=cam.aspect,hs=mob?s*.92/Math.min(asp,.60):s*Math.max(1,1.42/asp),d=hs/Math.tan(13*D);
  tg.set(mix(.045,0,z),mix(.012,0,z),mix(.055,0,z));cam.position.set(tg.x-Math.sin(az*D)*Math.cos(e_*D)*d,tg.y+Math.sin(e_*D)*d,tg.z+Math.cos(az*D)*Math.cos(e_*D)*d);cam.lookAt(tg);cam.near=d*.2;cam.far=d+12;cam.setViewOffset(W,H,mob?0:-W*.19,mob?H*mix(.02,.10,z):0,W,H);cam.updateMatrixWorld();
  sun.position.set(tg.x-.5,tg.y+1.15,tg.z+1.0);sun.target.position.copy(tg);const c=sun.shadow.camera,r=hs*1.9;c.left=c.bottom=-r;c.right=c.top=r;c.near=.2;c.far=3.4;c.updateProjectionMatrix();
  for(const[o,k]of rings){o.rotation.z=time*.03*(k>.4?1:-1)}for(const o of nm)o.material.userData.nm&&o.material.userData.nm.value.copy(o.normalMatrix);
  R.render(scene,cam)}
 let lvl=0;const lower=()=>{if(++lvl===1)R.setPixelRatio(Math.max(.75,R.getPixelRatio()*.72));else if(lvl===2){R.shadowMap.enabled=false;sun.castShadow=false;scene.traverse(o=>{if(o.material)o.material.needsUpdate=true})}};
 return{draw,R,lower};
};
