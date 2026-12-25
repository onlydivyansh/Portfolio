// Every object in the scene is real geometry, lit by the same sun.
const mat=(color,o={})=>new THREE.MeshStandardMaterial({color,roughness:.42,...o});
function add(g,geo,m,x=0,y=0,z=0,rx=0,ry=0,rz=0){const o=new THREE.Mesh(geo,typeof m==='object'&&m.isMaterial?m:mat(m));o.position.set(x,y,z);o.rotation.set(rx,ry,rz);o.castShadow=o.receiveShadow=true;g.add(o);return o}
const box=(w,h,d)=>new THREE.BoxGeometry(w,h,d),cyl=(a,b,h,n=24)=>new THREE.CylinderGeometry(a,b,h,n),orb=r=>new THREE.SphereGeometry(r,32,20),V=(a)=>new THREE.Vector3(...a);
const oval=(g,r,c,x,y,z,sx,sy,sz)=>{const o=add(g,orb(r),c,x,y,z);o.scale.set(sx,sy,sz);return o};
// rounded bar between two points
function limb(g,a,b,r,c){const A=V(a),B=V(b),d=B.clone().sub(A),m=mat(c,{roughness:.6}),o=add(g,cyl(r,r,d.length(),14),m);o.position.copy(A).addScaledVector(d,.5);o.quaternion.setFromUnitVectors(V([0,1,0]),d.normalize());add(g,orb(r),m,...a);add(g,orb(r),m,...b)}
function paint(geo,pick){const n=geo.index?geo.toNonIndexed():geo,p=n.attributes.position,col=[];for(let i=0;i<p.count;i+=3){const c=new THREE.Color(pick((p.getX(i)+p.getX(i+1)+p.getX(i+2))/3,(p.getY(i)+p.getY(i+1)+p.getY(i+2))/3,(p.getZ(i)+p.getZ(i+1)+p.getZ(i+2))/3));for(let j=0;j<3;j++)col.push(c.r,c.g,c.b)}n.setAttribute('color',new THREE.Float32BufferAttribute(col,3));return n}
const gloss=()=>mat(0xffffff,{vertexColors:true,roughness:.25,metalness:.05});

// models are one unit wide; z is up
const MODELS={
ring(g,color){add(g,paint(new THREE.TorusGeometry(.36,.15,24,64),(x,y)=>((Math.atan2(y,x)+3.1416)/.7854|0)%2?0xffffff:color),gloss(),0,0,.08)},
duck(g){const y=0xffd21f;oval(g,.3,y,-.04,0,.14,1.3,1,.75);oval(g,.2,y,.22,0,.46,1,1,1);oval(g,.09,0xff7a1a,.43,0,.43,1.3,1,.5);
for(const s of [-1,1]){add(g,orb(.035),0x161616,.34,s*.13,.53);oval(g,.17,0xffbe0a,-.07,s*.27,.18,1.3,.35,.65)}
add(g,new THREE.ConeGeometry(.13,.28,20),y,-.43,0,.25,0,0,1.15);
add(g,new THREE.ConeGeometry(.1,.17,24),mat(0x25c9b5,{roughness:.15}),-.1,0,.45,1.5708);add(g,cyl(.028,.028,.1),0xd9fff8,-.1,0,.57,1.5708)},
boat(g){const s=new THREE.Shape();s.moveTo(.56,0);s.quadraticCurveTo(.25,.3,-.42,.24);s.lineTo(-.42,-.24);s.quadraticCurveTo(.25,-.3,.56,0);
const hull=new THREE.ExtrudeGeometry(s,{depth:.16,bevelEnabled:true,bevelSize:.04,bevelThickness:.04});add(g,hull,0xe8503a);add(g,hull,0xfff6e4,0,0,.17).scale.set(.86,.8,.35);
add(g,cyl(.028,.028,.68,6),0xffc02e,0,0,.58,1.5708);add(g,cyl(0,.028,.09,6),0xe9c79a,0,0,.96,1.5708);
const page=new THREE.Shape([[0,0],[.4,0],[0,.55]].map(p=>new THREE.Vector2(...p)));add(g,new THREE.ShapeGeometry(page),mat(0xfffdf4,{side:THREE.DoubleSide}),.03,0,.34,1.5708);
for(let i=0;i<4;i++)add(g,box(.27-i*.06,.012,.018),0x5b6b9a,.17-i*.03,-.008,.42+i*.09)},
ball(g,colors){add(g,paint(new THREE.SphereGeometry(.38,36,24),(x,y,z)=>Math.abs(y)>.34?0xffffff:colors[((Math.atan2(z,x)+3.1416)/1.0472|0)%colors.length]),gloss(),0,0,.3,1.5708)},
cap(g){MODELS.ball(g,[0x8a4dff,0xffffff,0xff4f97]);add(g,cyl(.18,.2,.14),0x1d2448,0,0,.7,1.5708);add(g,box(.54,.54,.05),0x262f5c,0,0,.79,0,0,.55);add(g,box(.3,.02,.02),0xffc94a,.14,0,.83);add(g,cyl(.02,.04,.2),0xffc94a,.29,0,.74,1.5708)}
};

// lounger with him on it, umbrella and a drink; lengths in its own units (about 240 long)
function lounger(){const g=new THREE.Group(),skin=0xc4825a;
for(const x of [-92,92])for(const y of [-28,28])add(g,cyl(5,5,50),0x8a5327,x,y,1,1.5708);
add(g,box(214,74,9),0xb9773a,0,0,28);add(g,box(154,62,10),0xfffaf0,24,0,36);
for(let x=-6;x<96;x+=26)add(g,box(12,64,2),0x17b3c9,x,0,42);
add(g,box(62,62,10),0xfffaf0,-78,0,47,0,.42,0);add(g,box(30,46,11),0xffd766,-82,0,56,0,.42,0);
const z=52;limb(g,[6,9,z],[82,12,z-3],6.5,skin);limb(g,[6,-9,z],[48,-13,z+13],7,skin);limb(g,[48,-13,z+13],[76,-9,z-2],6,skin);
limb(g,[6,9,z],[34,11,z],9,0x24446e);limb(g,[6,-9,z],[32,-12,z+8],9,0x24446e);
const chest=new THREE.Group();g.add(chest);limb(chest,[-38,0,z+9],[0,0,z+1],17,0xff5a3c);
limb(g,[-38,19,z+9],[-18,29,z],5.5,skin);limb(g,[-18,29,z],[8,26,z+1],5,skin);
add(g,orb(17),skin,-62,0,z+22);oval(g,17,0x1d130f,-70,0,z+27,.8,1.08,.9);for(const [x,y] of [[-66,-11],[-66,11],[-74,-5],[-74,7]])add(g,orb(8),0x1d130f,x,y,z+31);
for(const y of [-7,7])oval(g,5.5,0x0b0f16,-55,y,z+35,.8,1,.6);add(g,box(2,7,2),0x0b0f16,-55,0,z+36);add(g,new THREE.TorusGeometry(6,1.3,8,16,2.2),0xffffff,-55,0,z+31,0,0,-1.1);
// upper arm and forearm pivot at the shoulder so he can wave
const arm=new THREE.Group();arm.position.set(-36,-19,z+9);g.add(arm);limb(arm,[0,0,0],[14,-12,4],5.5,skin);limb(arm,[14,-12,4],[34,-6,2],5,skin);
add(g,cyl(3,3,108),0xdfe4e8,-150,4,54,1.5708);
const top=add(g,paint(new THREE.ConeGeometry(54,26,10,1,true),(x,y,z)=>((Math.atan2(z,x)+3.1416)/.6283|0)%2?0xfffaf2:0xee4d38),mat(0xffffff,{vertexColors:true,side:THREE.DoubleSide}),-150,4,112,1.5708);
add(g,orb(5),0xc98a3c,-150,4,127);
add(g,cyl(4,4,22),0x8a5327,142,6,11,1.5708);add(g,cyl(19,19,5),0xc4843a,142,6,24,1.5708);add(g,cyl(8,6,18),mat(0xff9a2f,{transparent:true,opacity:.85}),142,6,36,1.5708);add(g,cyl(1.3,1.3,30),0xe8453c,148,3,50,1.2,0,-.3);
g.userData.tick=t=>{chest.position.z=Math.sin(t*1.8)*1.2;const c=t%6,up=c<2.4?Math.sin(Math.min(1,c/.5,(2.4-c)/.5)*1.5708):0;
arm.rotation.set(0,-up*1.35,up*Math.sin(t*11)*.25);top.rotation.z=Math.sin(t*.9)*.04};
return g}
