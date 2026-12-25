// GPU particles (splash droplets, rising bubbles, sun sparkles) and a glinting water-surface shader.
let drops,bubbles,sparks,nextDrop=0;
const DROPS=420;
const VERT='attribute float size,alpha,seed;uniform float uR;varying float vA,vS;void main(){vA=alpha;vS=seed;gl_PointSize=size*uR;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}';
const HEAD='uniform float T;varying float vA,vS;void main(){vec2 p=gl_PointCoord*2.-1.;float r=length(p);';
const SHADE={
drop:`if(r>1.)discard;float hi=smoothstep(.5,0.,length(p-vec2(-.34,-.36)));vec3 c=mix(mix(vec3(.55,.9,1.),vec3(.03,.36,.66),smoothstep(.55,.95,r)),vec3(1.),hi);gl_FragColor=vec4(c,vA*smoothstep(1.,.75,r));}`,
bubble:`if(r>1.)discard;float rim=smoothstep(.55,.85,r)*smoothstep(1.,.88,r),hi=smoothstep(.35,0.,length(p-vec2(-.32,-.34)));gl_FragColor=vec4(vec3(.92,1.,1.),vA*(rim*.8+hi+.07));}`,
spark:`float s=exp(-abs(p.x)*16.-abs(p.y)*3.5)+exp(-abs(p.y)*16.-abs(p.x)*3.5)+exp(-r*r*20.);float tw=pow(max(0.,sin(T*1.3+vS*44.)),16.);gl_FragColor=vec4(vec3(1.,1.,.93),s*tw*vA);}`};
function cloud(n,kind,blend){const geo=new THREE.BufferGeometry(),data={};
for(const [name,width] of [['position',3],['size',1],['alpha',1],['seed',1]]){data[name]=new Float32Array(n*width);geo.setAttribute(name,new THREE.BufferAttribute(data[name],width))}
for(let i=0;i<n;i++)data.seed[i]=Math.random();
const points=new THREE.Points(geo,new THREE.ShaderMaterial({uniforms:{uR:{value:R3.getPixelRatio()},T:U.T},vertexShader:VERT,fragmentShader:HEAD+SHADE[kind],transparent:true,depthWrite:false,blending:blend||THREE.NormalBlending}));
points.frustumCulled=false;scene.add(points);return{n,geo,data,p:[]}}
const dirty=c=>['position','size','alpha'].forEach(k=>c.geo.attributes[k].needsUpdate=true);
function somewhere(){for(let k=0;k<60;k++){const x=(Math.random()-.5)*W,y=(Math.random()-.5)*H;if(inPool(x,y))return[x,y]}return[0,0]}

function fxBuild(){if(calm)return;
drops=cloud(DROPS,'drop');for(let i=0;i<DROPS;i++)drops.p.push({life:0});
bubbles=cloud(W<600?34:70,'bubble');for(let i=0;i<bubbles.n;i++){const [x,y]=somewhere();bubbles.p.push({x,y,z:-Math.random()*depth,v:.18+Math.random()*.4});bubbles.data.size[i]=4+Math.random()*9}
sparks=cloud(W<600?22:46,'spark',THREE.AdditiveBlending);for(let i=0;i<sparks.n;i++){const [x,y]=somewhere();sparks.data.position.set([x,y,3],i*3);sparks.data.size[i]=14+Math.random()*16;sparks.data.alpha[i]=.9}
// the water surface: sun glitter on ripple slopes and a slow sheen
const surface=new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape(outline)),new THREE.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,
vertexShader:'varying vec3 w;void main(){w=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
fragmentShader:`uniform float T;uniform sampler2D H;uniform vec2 V;varying vec3 w;void main(){vec2 n=(texture2D(H,vec2(w.x/V.x+.5,.5-w.y/V.y)).rg-.50196)*5.3125;
vec3 N=normalize(vec3(-n*.9,1.));float spec=pow(max(dot(N,normalize(vec3(-.35,.45,.82))),0.),60.);
float sheen=pow(max(0.,sin((w.x+w.y)/190.-T*.6)),24.)*.08;gl_FragColor=vec4(1.,1.,.96,min(.65,spec*1.3)+sheen);}`}));
surface.position.z=1;scene.add(surface)}

// a splash: droplets fly up and out, then fall back into the water
function burst(x,y,count,power){if(!drops)return;for(let i=0;i<count;i++){const k=nextDrop++%DROPS,a=Math.random()*6.283,s=(.35+Math.random()*.65)*power;
drops.p[k]={x,y,z:3,vx:Math.cos(a)*s,vy:Math.sin(a)*s*.55,vz:1.4+Math.random()*power,life:1};drops.data.size[k]=6+Math.random()*9}}
function fxUpdate(dt,t){if(!drops)return;
for(const o of things)if(o.drag&&o.v.length()>3)burst(o.pos.x,o.pos.y-o.r*.5,1,1.6);
drops.p.forEach((d,i)=>{if(d.life<=0){drops.data.alpha[i]=0;return}d.vz-=.2*dt;d.x+=d.vx*dt;d.y+=d.vy*dt;d.z+=d.vz*dt;d.life-=.012*dt;
if(d.z<=0&&d.vz<0){d.life=0;if(Math.random()<.12)drop(d.x+W/2,H/2-d.y,.35)}
drops.data.position.set([d.x,d.y+d.z*.7,Math.max(2,d.z)],i*3);drops.data.alpha[i]=Math.min(1,d.life*2)});dirty(drops);
bubbles.p.forEach((b,i)=>{b.z+=b.v*dt;if(b.z>0){[b.x,b.y]=somewhere();b.z=-depth}const rise=1+b.z/depth;
bubbles.data.position.set([b.x+Math.sin(t*2+i)*3,b.y,b.z],i*3);bubbles.data.alpha[i]=.75*Math.min(1,rise*3)*Math.min(1,-b.z/8)});dirty(bubbles)}
