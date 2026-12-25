const $=s=>document.querySelector(s),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,panel=$('#panel');
$('#sr').textContent=INTRO.title+' '+INTRO.line;
const by=n=>ITEMS.find(i=>i.name===n);
// projects float as tubes, the club as a duck, the editorial work as a boat, skills and education as balls
const OBJECTS=[['SemClear','ring',0xffb800],['DigitSense','ring',0x1e8fff],['SIH-SellKabad','ring',0x13b866],
['Chemistry Club','duck'],['ICIDHAI 2026','boat'],['Skills','ball',[0xff4d3d,0xffffff,0x1e8fff,0xffc400,0xffffff,0x13b866]],['Education','cap']];
function show(it){const links=(it.links||[]).map(([t,u])=>`<a href="${u}" target="_blank" rel="noopener">${t}</a>`).join('');
panel.innerHTML=`<h2>${it.title}</h2><small>${it.meta||''}</small><ul>${(it.points||[]).map(([h,d,u])=>`<li><strong>${h}</strong>${u?`<a href="${u}" target="_blank" rel="noopener">${d}</a>`:`<span>${d}</span>`}</li>`).join('')}</ul>${links}${it.image?`<img src="${it.image}" alt="Certificate of Contribution">`:''}`;
panel.classList.remove('near');panel.hidden=false;panel.scrollTop=0;panel.focus()}
addEventListener('pointerdown',e=>{if(!panel.contains(e.target))panel.hidden=true});
addEventListener('keydown',e=>{if(e.key==='Escape')panel.hidden=true});
let R3;try{R3=new THREE.WebGLRenderer({antialias:true})}catch(e){}

let upright=false,W,H,dist,depth,scene,camera,things=[],deckThing,A,B,GW,GH,hpx,htex,outline,run;
const eye=new THREE.Vector2(),look=new THREE.Vector2(),size2=new THREE.Vector2(),U={T:{value:0},H:{value:null},F:{value:null},V:{value:size2},K:{value:null},M:{value:null},E:{value:eye},O:{value:new THREE.Vector2()},J:{value:1}};
const LIGHT=`uniform float T;uniform sampler2D H,F;uniform vec2 V;uniform sampler2D K,M;uniform vec2 E,O;uniform float J;varying float vL;varying vec3 w;varying vec2 q;
float h(vec2 u){return(texture2D(H,u).r*255.-128.)/32.;}
void main(){vec2 u=vec2(w.x/V.x+.5,.5-w.y/V.y);vec2 n=vec2(h(u+vec2(.006,0.))-h(u-vec2(.006,0.)),h(u+vec2(0.,.009))-h(u-vec2(0.,.009)));
vec2 p=(w.xy+vec2(w.z*.7,w.z*.4))/54.+n*.6;float t=T*.45;float k=pow(1.-abs(sin(p.x+sin(p.y*.9+t))+sin(p.y+sin(p.x*.8-t)))*.5,4.);`;
const poolMat=wall=>new THREE.ShaderMaterial({uniforms:U,side:THREE.DoubleSide,
vertexShader:'attribute float lit;varying float vL;varying vec3 w;varying vec2 q;void main(){vL=lit;q=uv;w=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
fragmentShader:LIGHT+(wall?`float d=q.y;vec3 c=mix(vec3(.4,.83,.95),vec3(.03,.33,.6),d);c+=.1*max(step(.93,fract(d*4.)),step(.93,fract(q.x/28.)));if(d<.13)c=mix(vec3(.02,.2,.48),vec3(.08,.42,.72),step(.5,fract(q.x/18.)));c+=k*vec3(.08,.25,.3)*(1.-d*.5);c*=mix(vec3(.62,.72,.84),vec3(1.1),vL*.5+.5);`
:`vec3 c=vec3(texture2D(F,clamp(u+n*.0138,0.,1.)).r,texture2D(F,clamp(u+n*.011,0.,1.)).g,texture2D(F,clamp(u+n*.0082,0.,1.)).b);c+=k*vec3(.05,.22,.3);
c*=mix(vec3(.64,.73,.84),vec3(1.),texture2D(M,u+vec2(-.06,-.08)*min(V.x,V.y)/V).r);
vec2 su=(E+(w.xy-E)*J-O+n*22.)/V+.5;float m=0.;for(int i=0;i<16;i++){float a=float(i)*2.4,r=sqrt((float(i)+.5)/16.)*9.;m+=texture2D(K,su+vec2(cos(a),sin(a))*r/V).a;}
c*=1.-m/16.*vec3(.56,.37,.24);`)+`
c+=clamp(length(n)*.12,0.,.22)*vec3(.5,.85,1.);gl_FragColor=vec4(c,1.);}`});
function canvasTex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'));return new THREE.CanvasTexture(c)}
// lettering set in small mosaic tiles on the pool floor
function mosaic(f,text,size,cell,y,max){const c=document.createElement('canvas'),g=c.getContext('2d'),font=`700 ${size}px Hind,sans-serif`;g.font=font;
const lines=[''];for(const w of text.split(' ')){const t=(lines[lines.length-1]+' '+w).trim();if(g.measureText(t).width>max&&lines[lines.length-1])lines.push(w);else lines[lines.length-1]=t}
for(const l of lines){g.font=font;c.width=Math.ceil(g.measureText(l).width)+8;c.height=size*1.5;g.font=font;g.textBaseline='middle';g.fillText(l,4,size*.75);
const d=g.getImageData(0,0,c.width,c.height).data,gap=cell<3?0:cell*.12;for(let j=cell/2|0;j<c.height;j+=cell)for(let i=cell/2|0;i<c.width;i+=cell)if(d[(j*c.width+i)*4+3]>110){const x=W/2-c.width/2+i,z=y+j-size*.75;if(cell>3){f.fillStyle='#ffffffb0';f.fillRect(x-1.2,z-1.4,cell,cell)}f.fillStyle=Math.random()<.2?'#08406e':'#02213f';f.fillRect(x,z,cell-gap,cell-gap)}
y+=size*1.2}return y}

// the smaller line is solid text, so it stays readable on a phone
function caption(f,text,size,y,max){f.font=`700 ${size}px Hind,sans-serif`;f.textAlign='center';f.textBaseline='middle';f.lineJoin='round';
const lines=[''];for(const w of text.split(' ')){const t=(lines[lines.length-1]+' '+w).trim();if(f.measureText(t).width>max&&lines[lines.length-1])lines.push(w);else lines[lines.length-1]=t}
for(const l of lines){f.lineWidth=4;f.strokeStyle='#ffffffd0';f.strokeText(l,W/2,y);f.fillStyle='#02213f';f.fillText(l,W/2,y);y+=size*1.35}}
const WIDE=[[0,.5],[0,.18,.08,0,.2,0],[.34,0,.34,.22,.46,.22],[.54,.22,.6,.22,.68,.22],[.8,.22,.78,.03,.88,.03],[.96,.03,1,.25,1,.48],[1,.74,.93,.98,.8,.98],[.69,.98,.64,.92,.53,.92],[.42,.92,.36,1,.24,1],[.09,1,0,.8,0,.5]];
const inPool=(x,y)=>{let c=false;for(let i=0,j=outline.length-1;i<outline.length;j=i++){const a=outline[i],b=outline[j];if(a.y>y!==b.y>y&&x<(b.x-a.x)*(y-a.y)/(b.y-a.y)+a.x)c=!c}return c};
const fits=(x,y,r)=>[[1,0],[-1,0],[0,1],[0,-1]].every(([a,b])=>inPool(x+a*r,y+b*r));
const btn=(label,cls)=>{const b=document.createElement('button');b.className=cls||'obj';if(label)b.innerHTML=`<span>${label}</span>`;$('#fleet').append(b);return b};
const buttons=OBJECTS.map(([n])=>btn(n)),me=btn('', 'me');me.id='me';me.className='';me.setAttribute('aria-label','Divyansh Mishra');me.innerHTML='<i aria-hidden="true">👋</i>';
function hello(){if(!panel.hidden)return;show(HELLO);panel.classList.add('near');panel.style.setProperty('--top',me.getBoundingClientRect().bottom+10+'px')}
me.onclick=hello;me.onpointerenter=e=>{if(e.pointerType==='mouse')hello()};
buttons.forEach((b,i)=>{let moved=0,held=false,x0,y0;
b.onpointerdown=e=>{held=true;moved=0;x0=e.clientX;y0=e.clientY;b.setPointerCapture(e.pointerId)};
b.onpointermove=e=>{if(!held)return;moved=Math.max(moved,Math.hypot(e.clientX-x0,e.clientY-y0));const o=things[i];if(o&&moved>8)o.drag={x:e.clientX-W/2,y:H/2-e.clientY}};
b.onpointerup=b.onpointercancel=b.onlostpointercapture=()=>{held=false;if(things[i])things[i].drag=null};
b.onclick=()=>{if(moved<=8){const o=things[i];if(o)drop(o.home.x+W/2,H/2-o.home.y,4);show(by(OBJECTS[i][0]))}moved=0}});

// waterline height and outline (x and y radius) of each model, in its own units
const WATER={ring:[.08,.52,.52],ball:[.21,.37,.37],cap:[.21,.37,.37],duck:[.14,.44,.3],boat:[.1,.58,.32]};
function wetten(group,u){group.traverse(o=>{if(!o.material)return;o.material.onBeforeCompile=sh=>{Object.assign(sh.uniforms,{wP:u.P,wN:u.N,wT:U.T});
sh.vertexShader='varying vec3 vW;\n'+sh.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nvW=(modelMatrix*vec4(transformed,1.)).xyz;');
sh.fragmentShader='uniform vec3 wP,wN;uniform float wT;varying vec3 vW;\n'+sh.fragmentShader.replace('#include <dithering_fragment>',`#include <dithering_fragment>
float wd=dot(vW-wP,wN)+sin(vW.x*.13+wT*2.2)*1.2+sin(vW.y*.19-wT*1.7)*.8;
if(wd<0.)gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(.07,.6,.83),.68+.24*clamp(-wd/18.,0.,1.));
gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(.92,1.,1.),(1.-smoothstep(.6,2.6,abs(wd)))*.9);`)}})}
let rt,flat;const ink=R3&&new THREE.MeshBasicMaterial({color:0,side:THREE.DoubleSide});
function build(){W=innerWidth;H=innerHeight;const tall=W<H*.9;dist=H*1.6;depth=tall?W*.2:Math.min(W,H)*.19;size2.set(W,H);upright=tall;
const top=Math.round(H*.185);
const P=tall?{x:13,y:top,w:W-26,h:H-top-13}:{x:54,y:20,w:W-78,h:H-42};
const at=(u,v)=>new THREE.Vector2(P.x+u*P.w-W/2,H/2-P.y-v*P.h),shape=new THREE.Shape();
if(tall){const rx=46/P.w,ry=46/P.h,go=(u,v)=>at(u,v).toArray();shape.moveTo(...go(rx,0));
for(const [a,c,b] of [[[1-rx,0],[1,0],[1,ry]],[[1,1-ry],[1,1],[1-rx,1]],[[rx,1],[0,1],[0,1-ry]],[[0,ry],[0,0],[rx,0]]]){shape.lineTo(...go(...a));shape.quadraticCurveTo(...go(...c),...go(...b))}}
else{shape.moveTo(...at(...WIDE[0]).toArray());for(const c of WIDE.slice(1))shape.bezierCurveTo(...[at(c[0],c[1]),at(c[2],c[3]),at(c[4],c[5])].flatMap(v=>v.toArray()))}
outline=shape.getSpacedPoints(260);
scene=new THREE.Scene();camera=new THREE.PerspectiveCamera(2*Math.atan(H/2/dist)*180/Math.PI,W/H,10,dist*3);eye.set(0,-H*(tall?.3:.55));look.copy(eye);
scene.add(new THREE.HemisphereLight(0xe4ecff,0xcaa878,.74));
const sun=new THREE.DirectionalLight(0xfff0d2,.56);sun.position.set(-500,650,900);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.001;sun.shadow.normalBias=1;sun.shadow.radius=5;
Object.assign(sun.shadow.camera,{left:-W*.8,right:W*.8,top:H*.8,bottom:-H*.8,near:10,far:3000});scene.add(sun);
// sandstone deck with the pool cut out
const deck=new THREE.Shape([[-W,-H],[W,-H],[W,H],[-W,H]].map(p=>new THREE.Vector2(...p)));deck.holes.push(new THREE.Path(outline));
const stone=canvasTex(192,128,g=>{g.fillStyle='#d8bd8e';g.fillRect(0,0,192,128);for(let j=0;j<2;j++)for(let i=-1;i<2;i++){g.fillStyle=`hsl(40,52%,${80+Math.random()*5}%)`;g.fillRect(i*96+j*48+1,j*64+1,94,62);g.fillRect(i*96+j*48+193,j*64+1,94,62)}});
stone.wrapS=stone.wrapT=THREE.RepeatWrapping;stone.repeat.set(1/192,1/128);
add(scene,new THREE.ShapeGeometry(deck),mat(0xffffff,{map:stone,roughness:.9}));
const pos=[],uv=[],lit=[];run=0;outline.forEach((a,i)=>{const b=outline[(i+1)%outline.length],r2=run+a.distanceTo(b);
let nx=a.y-b.y,ny=b.x-a.x;const l=Math.hypot(nx,ny)||1;nx/=l;ny/=l;if(!inPool((a.x+b.x)/2+nx*4,(a.y+b.y)/2+ny*4)){nx=-nx;ny=-ny}
for(const [p,s,d] of [[a,run,0],[a,run,1],[b,r2,0],[b,r2,0],[a,run,1],[b,r2,1]]){pos.push(p.x,p.y,-d*depth);uv.push(s,d);lit.push(ny*.8-nx*.6)}run=r2});
const walls=new THREE.BufferGeometry();walls.setAttribute('lit',new THREE.Float32BufferAttribute(lit,1));walls.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));walls.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));scene.add(new THREE.Mesh(walls,poolMat(true)));
const k=(dist+depth)/dist,R=Math.min(devicePixelRatio||1,2);U.J.value=1/k;
U.M.value=canvasTex(W,H,f=>{f.fillStyle='#000';f.fillRect(0,0,W,H);f.shadowColor='#fff';f.shadowBlur=22;f.shadowOffsetX=W*2;f.beginPath();outline.forEach(p=>f.lineTo(p.x+W/2-W*2,H/2-p.y));f.closePath();f.fill()});U.M.value.flipY=false;U.M.value.generateMipmaps=false;U.M.value.minFilter=THREE.LinearFilter;
U.F.value=canvasTex(W*R,H*R,f=>{f.scale(R,R);f.fillStyle='#9be4f4';f.fillRect(0,0,W,H);const T=tall?34:46;for(let x=0;x<W;x+=T)for(let y=0;y<H;y+=T){f.fillStyle=`hsl(${190+Math.random()*7},80%,${49+Math.random()*8}%)`;f.fillRect(x+1.5,y+1.5,T-3,T-3)}
f.setTransform(k*R,0,0,k*R,W/2*(1-k)*R,(H/2-eye.y+(eye.y-H/2)*k)*R);
const s=Math.round(Math.max(38,Math.min(P.w*(tall?.14:.085),H*.11,104)));
const y=mosaic(f,INTRO.title,s,tall?Math.max(3,Math.round(s/18)):Math.max(3,Math.round(s/17)),P.y+P.h*(tall?.255:.4),P.w*.8);caption(f,INTRO.line,Math.max(18,Math.round(s*.38)),y,P.w*.8)});
U.F.value.flipY=false;U.F.value.generateMipmaps=false;U.F.value.minFilter=THREE.LinearFilter;
const floor=new THREE.ShapeGeometry(new THREE.Shape(outline));floor.translate(0,0,-depth);scene.add(new THREE.Mesh(floor,poolMat(false)));
// raised stone edge
const path=new THREE.CatmullRomCurve3(outline.map(p=>new THREE.Vector3(p.x,p.y,4)),true);
const joints=canvasTex(64,8,g=>{g.fillStyle='#d9924c';g.fillRect(0,0,64,8);g.fillStyle='#7d4a1c';g.fillRect(0,0,3,8)});joints.wrapS=THREE.RepeatWrapping;joints.repeat.set(Math.round(run/44),1);
add(scene,new THREE.TubeGeometry(path,520,tall?10:17,16,true),mat(0xffffff,{map:joints}));
const glow=canvasTex(64,64,g=>{const r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'#fff');r.addColorStop(.25,'#8ff4ff88');r.addColorStop(1,'#0000');g.fillStyle=r;g.fillRect(0,0,64,64)});
for(let i=8;i<260;i+=29){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:glow,blending:THREE.AdditiveBlending,depthWrite:false}));s.position.set(outline[i].x*.985,outline[i].y*.985,-depth*.4);s.scale.set(64,30,1);scene.add(s)}
// steel ladder over the edge and down the wall
let lx=-W/2;const ly=H/2-P.y-P.h*(tall?.715:.5);for(const p of outline)if(p.x<0&&Math.abs(p.y-ly)<14)lx=p.x;
const steel=mat(0xe8f0f5,{metalness:.25,roughness:.25,emissive:0x222a30}),g=Math.min(30,W*.045),ladderStart=scene.children.length;
for(const dy of [-g,g]){const rail=new THREE.CatmullRomCurve3([[-30,0,8],[-20,0,48],[12,0,50],[28,0,8],[40,0,-depth*.9]].map(([x,y,z])=>new THREE.Vector3(lx+x,ly+dy+y,z)));add(scene,new THREE.TubeGeometry(rail,48,5,10),steel)}
for(let i=1;i<4;i++)add(scene,box(16,g*2,5),mat(new THREE.Color(0xeef4f8).lerp(new THREE.Color(0x2a86ac),i*.26)),lx+24+i*4,ly,-depth*i*.26);
if(tall)scene.children.slice(ladderStart).forEach(o=>scene.remove(o));
// poolside: the lounger in the dip
const dip=P.y+P.h*.22,ls=tall?Math.min(.76,W/460,top/172):Math.max(.34,Math.min(140,dip-28,P.w*.23)/140)*.8;
deckThing=lounger();deckThing.scale.setScalar(ls);deckThing.position.set(tall?W*.02:P.x+P.w*.58-W/2,H/2-(tall?top*.71:dip*.68),2);deckThing.rotation.x=-.3;scene.add(deckThing);
Object.assign(me.style,{width:220*ls+'px',height:90*ls+'px'});me.ls=ls;
// floating objects
const base=tall?Math.min(W*.235,H*.125):Math.min(W*.095,H*.165);
const spots=tall?[[.18,.655],[.5,.675],[.82,.655],[.3,.855],[.72,.855],[.22,.125],[.78,.125]]:[[.3,.73],[.5,.8],[.7,.73],[.13,.66],[.87,.66],[.14,.34],[.86,.34]];
if(rt)rt.dispose();rt=new THREE.WebGLRenderTarget(W>>1,H>>1);U.K.value=rt.texture;U.O.value.set(base*.36,-base*.3);
flat=new THREE.OrthographicCamera(-W/2,W/2,H/2,-H/2,1,4000);flat.position.z=2000;flat.layers.set(1);
things=OBJECTS.map(([n,kind,arg],i)=>{const g=new THREE.Group(),m=new THREE.Group();MODELS[kind](m,arg);g.add(m);g.traverse(o=>o.layers.enable(1));const s=base*(kind==='ball'||kind==='cap'?.88:1),p=at(...spots[i]);g.scale.setScalar(s);scene.add(g);
const wet={P:{value:new THREE.Vector3()},N:{value:new THREE.Vector3()}};wetten(m,wet);
const wake=new THREE.Mesh(new THREE.RingGeometry(1,1.07,64),new THREE.MeshBasicMaterial({color:0xeaffff,transparent:true,depthWrite:false}));scene.add(wake);
Object.assign(buttons[i].style,{width:s+'px',height:s*.85+'px'});return{g,m,wake,wet,s,kind,home:p,pos:p.clone(),v:new THREE.Vector2(),kick:new THREE.Vector2(),r:s*SIZE[kind],sc:s,hit:0,phase:0,drag:null}});
splashes=[0,1,2,3,4,5].map(()=>{const m=new THREE.Mesh(new THREE.RingGeometry(.82,1,40),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0,depthWrite:false}));m.age=1;scene.add(m);return m});
GW=Math.ceil(W/7);GH=Math.ceil(H/7);A=new Float32Array(GW*GH);B=new Float32Array(GW*GH);hpx=new Uint8Array(GW*GH*4);
htex=new THREE.DataTexture(hpx,GW,GH,THREE.RGBAFormat);htex.magFilter=htex.minFilter=THREE.LinearFilter;U.H.value=htex;fxBuild()}
function drop(x,y,s){const cx=x/W*GW|0,cy=y/H*GH|0;for(let j=-3;j<=3;j++)for(let i=-3;i<=3;i++){const X=cx+i,Y=cy+j,d=Math.hypot(i,j)/3;if(d<1&&X>0&&Y>0&&X<GW-1&&Y<GH-1)A[Y*GW+X]-=s*(1+Math.cos(d*Math.PI))/2}}
const v=new THREE.Vector3();
function place(el,x,y,z){v.set(x,y,z).project(camera);el.style.transform=`translate(${(v.x+1)*W/2-el.offsetWidth/2}px,${(1-v.y)*H/2-el.offsetHeight/2}px)`}
// ---- physics: the floats are solid discs that bounce off each other and the pool wall ----
const SIZE={ring:.52,ball:.41,cap:.43,duck:.5,boat:.57};
const cell=(x,y)=>Math.max(1,Math.min(GH-2,(H/2-y)/H*GH|0))*GW+Math.max(1,Math.min(GW-2,(x+W/2)/W*GW|0));
let splashes=[],next=0,before=0;
function bump(o,speed,nx,ny){if(speed<.35)return;o.hit=Math.min(1,o.hit+speed/4);o.kick.set(nx,ny);o.phase=0}
function splash(x,y,speed){if(speed<.9)return;burst(x,y,Math.min(28,speed*6|0),Math.min(3.6,1+speed*.35));const m=splashes[next++%splashes.length];m.position.set(x,y,9);m.age=0;m.power=Math.min(1,speed/5);drop(x+W/2,H/2-y,Math.min(2,speed*.45))}
function physics(dt,t){things.forEach((o,i)=>{if(o.drag){o.v.set(o.drag.x-o.pos.x,o.drag.y-o.pos.y).multiplyScalar(.45).clampLength(0,16)}
else if(!calm){const c=cell(o.pos.x,o.pos.y);o.v.x+=((o.home.x-o.pos.x)*.0008-(A[c+1]-A[c-1])*.1+Math.cos(t*.4+i*2)*.006)*dt;o.v.y+=((o.home.y-o.pos.y)*.0008+(A[c+GW]-A[c-GW])*.1+Math.sin(t*.33+i)*.006)*dt;o.v.multiplyScalar(Math.pow(.978,dt))}
else o.v.multiplyScalar(Math.pow(.9,dt));o.pos.addScaledVector(o.v,dt)});
for(let pass=0;pass<4;pass++){
for(let i=0;i<things.length;i++)for(let j=i+1;j<things.length;j++){const a=things[i],b=things[j],dx=b.pos.x-a.pos.x,dy=(b.pos.y-a.pos.y)*.82,d=Math.hypot(dx,dy)||.01,min=a.r+b.r;if(d>=min)continue;
const nx=dx/d,ny=dy/d,ia=a.drag?0:1/(a.r*a.r),ib=b.drag?0:1/(b.r*b.r);if(!(ia+ib))continue;const push=(min-d)/(ia+ib);
a.pos.x-=nx*push*ia;a.pos.y-=ny*push*ia/.82;b.pos.x+=nx*push*ib;b.pos.y+=ny*push*ib/.82;
const rel=(b.v.x-a.v.x)*nx+(b.v.y-a.v.y)*ny;if(rel<0){const J=-1.8*rel/(ia+ib);a.v.x-=nx*J*ia;a.v.y-=ny*J*ia;b.v.x+=nx*J*ib;b.v.y+=ny*J*ib;bump(a,-rel,-nx,-ny);bump(b,-rel,nx,ny);splash(a.pos.x+nx*a.r,a.pos.y+ny*a.r,-rel)}}
for(const o of things){let best=1e12,q;for(const p of outline){const d=(p.x-o.pos.x)**2+(p.y-o.pos.y)**2;if(d<best){best=d;q=p}}
const d=Math.sqrt(best)||.01,inside=inPool(o.pos.x,o.pos.y),min=o.r*.9;if(inside&&d>=min)continue;
let nx=(o.pos.x-q.x)/d,ny=(o.pos.y-q.y)/d;if(!inside){nx=-nx;ny=-ny}o.pos.set(q.x+nx*min,q.y+ny*min);
const vn=o.v.x*nx+o.v.y*ny;if(vn<0){o.v.x-=1.7*vn*nx;o.v.y-=1.7*vn*ny;bump(o,-vn,nx,ny);splash(q.x,q.y,-vn)}}}
for(const m of splashes){m.age=Math.min(1,m.age+.035*dt);const k=12+m.age*46;m.scale.set(k,k*.75,1);m.material.opacity=(1-m.age)*(m.power||0)}}
function frame(ms){const dt=Math.min(3,(ms-before)/16.67||1);before=ms;const t=calm?0:ms/1000;$('#boot')?.remove();U.T.value=t;
for(let y=1;y<GH-1;y++)for(let x=1,i=y*GW+1;x<GW-1;x++,i++)B[i]=((A[i-1]+A[i+1]+A[i-GW]+A[i+GW])/2-B[i])*.982;[A,B]=[B,A];
for(let i=0;i<A.length;i++){hpx[i*4]=Math.max(0,Math.min(255,Math.round(128+A[i]*32)))}htex.needsUpdate=true;
if(!calm)eye.lerp(look,.05);camera.position.set(eye.x,eye.y,dist);camera.updateMatrixWorld();const e=camera.projectionMatrix.elements;e[8]=-2*eye.x/W;e[9]=-2*eye.y/H;
physics(dt,t);fxUpdate(dt,t);
things.forEach((o,i)=>{const x=o.pos.x,y=o.pos.y,c=cell(x,y);
const bob=calm?0:Math.sin(t*1.3+i*1.7),hot=buttons[i].matches(':hover,:focus-visible'),round=o.kind==='ball'||o.kind==='cap';
o.g.position.set(x,y,8+bob*3+A[c]*4);o.hit*=Math.pow(.94,dt);o.phase+=.42*dt;const wob=Math.sin(o.phase)*o.hit;
o.g.rotation.set((o.kind==='ring'?-.5:-.9)+o.v.y*.04+bob*.03+o.kick.y*wob*.6,o.v.x*.04+bob*.02-o.kick.x*wob*.6,0);
o.m.rotation.z=o.kind==='duck'?-.35+Math.sin(t*.35)*.35:o.kind==='boat'?.12+Math.sin(t*.3)*.2:o.kind==='ring'?t*.12+i:Math.sin(t*.25+i)*.4;
o.sc+=(o.s*(hot?1.12:1)-o.sc)*.12;o.g.scale.set(o.sc*(1+wob*.17),o.sc*(1-wob*.17),o.sc*(1+wob*.08));
// the water stays level while the object bobs through it; a ripple spreads from the waterline
const [level,rx,ry]=WATER[o.kind],up=o.wet.N.value.set(0,0,1).applyQuaternion(o.g.quaternion),at=o.wet.P.value.set(x,y,8+A[c]*4).addScaledVector(up,level*o.sc),spread=calm?.3:(t*.35+i*.37)%1;
o.wake.position.copy(at);o.wake.quaternion.copy(o.g.quaternion).multiply(o.m.quaternion);o.wake.scale.set(o.s*rx*(1+spread*.35),o.s*ry*(1+spread*.35),1);o.wake.material.opacity=(upright?.35:.6)*(1-spread);
place(buttons[i],x,y,o.g.position.z+o.s*.1)});
deckThing.userData.tick(t);place(me,deckThing.position.x,deckThing.position.y+28*me.ls,45*me.ls);
scene.overrideMaterial=ink;R3.setRenderTarget(rt);R3.setClearColor(0,0);R3.clear();R3.render(scene,flat);R3.setRenderTarget(null);R3.setClearColor(0,1);scene.overrideMaterial=null;
R3.render(scene,camera);requestAnimationFrame(frame)}
function start(){R3.setPixelRatio(Math.min(devicePixelRatio||1,innerWidth<innerHeight*.9?2.5:1.5));R3.setSize(innerWidth,innerHeight);build()}
if(R3){R3.shadowMap.enabled=true;R3.shadowMap.type=THREE.PCFShadowMap;document.body.prepend(R3.domElement);start();document.fonts.load('700 40px Hind').then(start,()=>{});requestAnimationFrame(frame);addEventListener('resize',start)}
else{$('#boot').remove();document.body.className='noweb';$('#sr').style.cssText='position:static;width:auto;height:auto;clip-path:none'}
let moved=0,tilted=null,gyro=false;
addEventListener('pointermove',e=>{if(!R3)return;const t=performance.now();if(t-moved>30){drop(e.clientX,e.clientY,.35);moved=t}
if(e.pointerType==='mouse')look.set((e.clientX-W/2)*.4,-H*(upright?.3:.55)-(e.clientY-H/2)*.25)});
addEventListener('pointerdown',e=>{if(R3&&!panel.contains(e.target)){drop(e.clientX,e.clientY,4);const x=e.clientX-W/2,y=H/2-e.clientY;if(inPool(x,y))burst(x,y,34,3.1)}});
addEventListener('deviceorientation',e=>{if(calm||e.gamma==null)return;const a=((screen.orientation?.angle??window.orientation??0)+360)%360;
const [x,y]=a===90?[e.beta,-e.gamma]:a===270?[-e.beta,e.gamma]:a===180?[-e.gamma,-e.beta]:[e.gamma,e.beta];
if(!tilted||tilted.a!==a)tilted={a,x,y};const lean=n=>Math.max(-1,Math.min(1,n/22));gyro=true;look.set(-lean(x-tilted.x)*W*(upright?.22:.6),-H*(upright?.3:.55)+lean(y-tilted.y)*H*(upright?.1:.4))});
if(window.DeviceOrientationEvent?.requestPermission)addEventListener('click',()=>DeviceOrientationEvent.requestPermission().catch(()=>{}),{once:true,capture:true});
