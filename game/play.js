const $=q=>document.querySelector(q),C=new T.PerspectiveCamera(67,1,1.3,4100),R=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance'})
document.body.prepend(R.domElement)
R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.shadowMap.autoUpdate=false;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=.98
S.background=new T.Color(0xfff9ee)
let sun=new T.DirectionalLight(0xffdeab,4.15);sun.position.set(45,434,-320);sun.target.position.set(550,0,350);S.add(sun,sun.target);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048)
Object.assign(sun.shadow.camera,{left:-774,right:774,bottom:-533,top:533,near:1,far:2200});sun.shadow.normalBias=.31;sun.shadow.bias=-.00015
S.add(new T.HemisphereLight(0xfffaf3,0xe9d5bd,2.35))
let env=document.createElement('canvas');env.width=512;env.height=256
let c=env.getContext('2d');c.fillStyle='#594d41';c.fillRect(0,0,512,256)
for(let x of [45,62,79,235,252,401]){c.fillStyle='#fff9f0';c.fillRect(x,63,15,114)}
let t=new T.CanvasTexture(env);t.mapping=T.EquirectangularReflectionMapping;t.colorSpace=T.SRGBColorSpace;S.environment=t
let loader=new T.TextureLoader()
function tailor(){
let hood=part(torso,0,50,9,16,11,7,shirt)
hood.rotation.x=-.36
let rim=new T.Mesh(new T.TorusGeometry(11,2.7,12,48),shirt);rim.scale.set(1.34,.77,1);rim.rotation.x=1.1;rim.position.set(0,55,9);torso.add(rim)
for(let m of [pants,shirt,hair]){let t=cloth.map.clone();t.repeat.set(3,5);t.needsUpdate=true;m.map=t;m.bumpMap=t;m.bumpScale=.075}
for(let s of [-1,1]){part(head,s*7.7,10,1,1.87,4.7,6,hair);part(head,s*7.1,7,5.4,1.6,4.3,4,hair)}
for(let j=0;j<70;j++){
let a=j*2.4,r=7.6*sqrt((j+.5)/70),x=sin(a)*r,z=cos(a)*r*1.14
let lock=part(head,x,21-.052*r*r,z,2.7,2.3,3.8,hair);lock.rotation.z=.48*sin(a);lock.rotation.x=-.4}
torso.traverse(o=>{if(!o.isMesh||o.material!==shirt||o.geometry.type!=='LatheGeometry')return
let p=o.geometry.attributes.position
for(let j=0;j<p.count;j++){let v=p.getY(j),x=p.getX(j),z=p.getZ(j),k=.018*sin(v*1.2+x*.23)+.024*cos(.5*v+.4*z);p.setXYZ(j,x*(1+k),v,z*(1+k))}
o.geometry.computeVertexNormals()})
}

async function load(){
let [floorTex,walnut,wool,porcelain,street,data]=await Promise.all([...['finish0','finish1','finish2','finish3','garden'].map(a=>loader.loadAsync('../cinema/'+a+'.webp')),fetch('sun.bin?v=10').then(r=>r.arrayBuffer())])
for(let m of [floorTex,walnut,wool,porcelain,street]){m.colorSpace=T.SRGBColorSpace;m.wrapS=m.wrapT=T.MirroredRepeatWrapping;m.anisotropy=4}
for(let [m,map,len,str] of [[oak,floorTex,230,.12],[wood,walnut,113,.055],[cloth,wool,16,.21],[olive,wool,14,.18],[throwM,wool,12,.27],[rug,wool,18,.2],[tile,porcelain,130,.025],[stone,porcelain,110,.05]]){
Object.assign(m,{map,bumpMap:map,bumpScale:str,unit:len})}
oak.color.set(0xdacdc0);wood.color.set(0xfde5cb)
let buf=new Uint8Array(data),cursor=0
let groups=new Map()
for(let o of objects){
let m=o.material,g=o.geometry,p=g.attributes.position,q=g.attributes.normal,uv=g.attributes.uv,colors=new Float32Array(p.count*3)
for(let j=0;j<p.count;j++){
let value=(buf[cursor++]/124)**2
if(m.side===T.DoubleSide)value=max(.39,value)
colors.set([value,value*.983,value*.948],3*j)
if(m.map&&uv){
if(g.type==='BoxGeometry'){
let a=abs(q.getX(j)),d=abs(q.getY(j)),u=a>.68?p.getZ(j)+o.position.z:p.getX(j)+o.position.x,v=d>.68?p.getZ(j)+o.position.z:p.getY(j)+o.position.y
uv.setXY(j,u/m.unit,v/m.unit)}
else uv.setXY(j,uv.getX(j)*5,uv.getY(j)*4)}}
g.setAttribute('color',new T.BufferAttribute(colors,3));m.vertexColors=true
if(!uv||!g.index||p.count>14000)continue
let key=m.uuid+'-'+Math.floor(o.position.x/280)+'-'+Math.floor(o.position.z/226)+'-'+o.castShadow
if(!groups.has(key))groups.set(key,[])
groups.get(key).push(o)}
if(cursor!==buf.length)throw Error('Несовпадение геометрии '+cursor)
for(let a of groups.values()){
if(a.length<2)continue
let n=0,l=0,g=new T.BufferGeometry()
for(let o of a){o.updateMatrix();o.geometry.applyMatrix4(o.matrix);n+=o.geometry.attributes.position.count;l+=o.geometry.index.count}
let ix=new Uint32Array(l),k=0,base=0
for(let o of a){for(let j of o.geometry.index.array)ix[k++]=base+j;base+=o.geometry.attributes.position.count}
g.setIndex(new T.BufferAttribute(ix,1))
for(let name of ['position','normal','uv','color']){
let w=name==='uv'?2:3,v=new Float32Array(n*w),offset=0
for(let o of a){let src=o.geometry.attributes[name].array;v.set(src,offset);offset+=src.length}
g.setAttribute(name,new T.BufferAttribute(v,w))}
let batch=new T.Mesh(g,a[0].material);batch.castShadow=a[0].castShadow;batch.receiveShadow=true;S.add(batch)
for(let o of a){S.remove(o);o.geometry.dispose()}}
objects.length=0;roofs.length=0
for(let [x,z,r] of [[555,-235,0],[-260,385,pi/2]]){let o=new T.Mesh(new T.PlaneGeometry(2300,1200),new T.MeshBasicMaterial({map:street,color:new T.Color(2.6,2.3,2.1)}));o.position.set(x,0,z);o.rotation.y=r;S.add(o)}
tailor();R.shadowMap.needsUpdate=true
}
const mirrors=[]
for(const [x,y,z,w,h,adult] of screenFaces){
let a=document.createElement('canvas');a.width=960;a.height=540
let g=a.getContext('2d')
function rect(x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h)}
function label(s,x,y,size,color='#eef5fd'){g.fillStyle=color;g.font='600 '+size+'px Arial';g.fillText(s,x,y)}
if(adult){
rect(0,0,960,540,'#101f2d');label('EF   /   EASYFORM',42,61,29);label('ОБЗОР ПРОДАЖ',681,59,20,'#91afbd')
for(let i=0;i<3;i++){rect(40+i*300,100,278,112,'#21364a');label(['Заказы','Выкупы','Прибыль'][i],58+i*300,137,19);for(let j=0;j<14;j++)rect(59+i*300+j*17,192,11,-12-30*(.5+.45*sin(j+i)+j*.03),['#f5cb88','#98bdd8','#71d5ac'][i])}
for(let i=0;i<5;i++)rect(42,266+52*i,876,1,'#36516b')
for(let k=0;k<2;k++){g.strokeStyle=k?'#ecbc72':'#69dfbf';g.lineWidth=6;g.beginPath();for(let i=0;i<=30;i++)g.lineTo(42+i*29,420+30*k-4*i+28*sin(i*.9+k)+13*cos(i*2));g.stroke()}}
else{
rect(0,0,960,540,'#8bd5ed');g.fillStyle='#ffed9c';g.beginPath();g.arc(720,113,71,0,7);g.fill()
for(let i=0;i<4;i++){g.fillStyle=['#86adc5','#567694','#539181','#317360'][i];g.beginPath();g.moveTo(0,540);for(let j=0;j<15;j++)g.lineTo(j*75,231+68*i+72*Math.sin(i+j*.79));g.lineTo(960,540);g.fill()}
for(let i=0;i<5;i++)rect(370+i*48,485,36,35,['#fff','#ff945e','#f2d588','#65cedd','#fff'][i])}
let map=new T.CanvasTexture(a);map.colorSpace=T.SRGBColorSpace
let panel=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,toneMapped:false}));panel.position.set(x,y,z);panel.rotation.y=adult?-pi/2:pi;S.add(panel)}
for(let [x,z,s] of [[1085,436,-1],[447,598,1]]){
let rt=new T.WebGLRenderTarget(384,384),cam=new T.PerspectiveCamera(),disc=new T.Mesh(new T.CircleGeometry(s>0?25:36,64),new T.MeshBasicMaterial({map:rt.texture,color:0xe9e9e9}))
disc.rotation.y=s*pi/2;disc.position.set(x,152,z);if(s>0)disc.scale.y=1.5;S.add(disc);mirrors.push({x,z,s,cam,rt,disc})}
function reflect(){
let p=C.position
for(let {x,z,s,cam,rt,disc} of mirrors){
let d=(p.x-x)*s;if(d<2||d>206||abs(p.z-z)>140)continue
let a=(z-p.z)*s,h=152-p.y,r=s>0?25:36,b=r*disc.scale.y
cam.position.set(x-s*d,p.y,p.z);cam.rotation.y=-s*pi/2;cam.projectionMatrix.makePerspective(a-r,a+r,h+b,h-b,d,1400);cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert()
disc.visible=false;R.setRenderTarget(rt);R.render(S,cam);R.setRenderTarget(null);disc.visible=true}}
const player=new T.Group(),root=new T.Group();S.add(player);player.add(root)
let shirt=new T.MeshStandardMaterial({color:0x56655e}),pants=new T.MeshStandardMaterial({color:0x303640}),skin=new T.MeshStandardMaterial({color:0xc38d6e}),hair=new T.MeshStandardMaterial({color:0x2d211b}),sole=new T.MeshStandardMaterial({color:0xe7ded2})
function joint(parent,x,y,z){let a=new T.Group;parent.add(a);a.position.set(x,y,z);return a}
function profile(parent,m,levels){
let g=new T.LatheGeometry(levels.map(([y,w])=>new T.Vector2(w,y)),36),p=g.attributes.position
for(let i=0;i<p.count;i++){let [y,w,d,z=0]=levels[i%levels.length];p.setXYZ(i,p.getX(i),y,p.getZ(i)*d/(w||1)+z)}
g.computeVertexNormals();let a=new T.Mesh(g,m);parent.add(a);return a}
function part(parent,x,y,z,w,h,d,m){let a=new T.Mesh(new T.SphereGeometry(1,24,16),m);a.position.set(x,y,z);a.scale.set(w,h,d);parent.add(a);return a}
const torso=joint(root,0,0,0),head=joint(torso,0,64,-2)
profile(torso,pants,[[-8,2,2],[-5,15,10],[3,17,13],[12,16,11],[15,9,7]])
profile(torso,shirt,[[4,14,9],[5,18,13],[8,18,13],[9,17,12],[12,18,13],[14,17,13],[17,18,12],[23,16,12],[32,17,12],[44,20,13,-1],[50,22,12,-1],[54,21,10],[57,14,8],[60,8,7],[61,7,6]])
part(torso,0,61,0,6.6,10,6.4,skin)
profile(head,skin,[[-3,1,1,-6],[-2,5,5,-5],[2,8,9,-2],[9,9,10],[16,8,9],[20,4,5]])
profile(head,hair,[[2,6,4,5],[5,8,7,3],[10,9.3,9.3,1],[14,9.8,11],[19,9,10],[22,6,8],[23,.1,.1]])
part(head,0,6,-11,1.5,2.5,1.7,skin)
let limbs=[]
for(let s of [-1,1]){
part(head,s*8.6,6,0,1.4,3,2,skin);part(head,s*3.5,8,-9.6,1.1,.56,.47,hair)
let arm=joint(torso,s*20,50,0),elbow=joint(arm,0,-29,0),hip=joint(root,s*9,0,0),knee=joint(hip,0,-43,0),foot=joint(knee,0,-41,0)
arm.rotation.z=s*.103
profile(arm,shirt,[[-31,5,5],[-25,6,6],[-17,7,7],[-13,6.8,7],[-4,7,7],[2,6,6],[5,3,4],[6,.1,.1]])
profile(elbow,shirt,[[-25,4,4],[-22,4,4],[-21,5,5],[-13,5.6,5.5],[-4,6,6],[2,5,5]])
part(elbow,0,-31,-1,3.3,8.5,4.6,skin);part(elbow,-s*2,-30,-5,1.8,4,2,skin)
profile(hip,pants,[[-46,6,6],[-39,6.7,7],[-26,8,8],[-14,9,10],[0,9,11],[6,7,8]])
profile(knee,pants,[[-41,5,6],[-36,5.6,6],[-32,5,6],[-18,6.4,7],[-5,6.2,6.5],[3,6,6]])
part(foot,0,-3,-5,5.6,5,13,sole);part(foot,0,-6,-5,5.7,2.4,13.4,pants)
limbs.push({s,arm,elbow,hip,knee,foot})}
let shadowCanvas=document.createElement('canvas');shadowCanvas.width=shadowCanvas.height=128
let ctx=shadowCanvas.getContext('2d'),grad=ctx.createRadialGradient(64,64,1,64,64,63);grad.addColorStop(0,'#1c130bc4');grad.addColorStop(1,'#291c0b00');ctx.fillStyle=grad;ctx.fillRect(0,0,128,128)
let shadow=new T.Mesh(new T.PlaneGeometry(95,85),new T.MeshBasicMaterial({map:new T.CanvasTexture(shadowCanvas),transparent:true,depthWrite:false}));shadow.rotation.x=-pi/2;shadow.position.y=2.8;player.add(shadow)
function pose(t,weight){
let swing=sin(t)*weight;root.position.y=92+2.7*weight*(abs(cos(t))-.7);torso.rotation.y=.11*swing;head.rotation.y=-.09*swing
for(let {s,arm,elbow,hip,knee,foot} of limbs){
let flex=max(0,s*cos(t))*weight
hip.rotation.x=s*swing*.46+flex*.32;knee.rotation.x=-.06-.8*flex;foot.rotation.x=-hip.rotation.x-knee.rotation.x-.26*flex
arm.rotation.x=-s*swing*.36-.12;elbow.rotation.x=.24+.2*flex}}
const spots=[['Гостиная',489,329,884,95],['Кухня',981,276,527,159],['Обеденная зона',770,331,941,77],['Спальня',134,364,263,168],["Детская",239,472,217,682],['Гардеробная',354,372,355,142],['Прихожая',778,521,801,171],['Ванная',929,424,1085,476],['Душевая',552,567,456,688],["Рабочее место",222,76,416,54],["Компьютер в детской",173,530,91,703],["Кофеварка",744,162,864,44]]
let pad=$('#pad'),where=$('#where'),screen=R.domElement,third=false,fast=false,keys={},yaw=0,pitch=-.12,phase=0,dx=0,dz=0,look=null,joy=null,dirty=true,last=0,weight=0
function resize(){C.aspect=innerWidth/innerHeight;C.fov=C.aspect<1?86:65;C.updateProjectionMatrix();R.setPixelRatio(min(devicePixelRatio,1.55));R.setSize(innerWidth,innerHeight);dirty=true}
onresize=resize;resize()
function free(x,z,r=16){return x>r&&x<1090-r&&z>r&&z<(x>608-r?568-r:740-r)&&!solid.some(([a,b,c,d])=>x>a-r&&x<c+r&&z>b-r&&z<d+r)}
function spawn(i){let [,x,z,u,v]=spots[i];player.position.set(x,0,z);yaw=Math.atan2(x-u,z-v);pitch=i===4?-.55:i>6?-.32:-.13;dirty=true}
spots.forEach(([n],i)=>where.add(new Option(n,i)))
where.onchange=()=>{spawn(+where.value);where.blur()}
function switchCamera(){third=!third;$('#dot').hidden=third;$('#view').textContent=third?'От первого лица':'За плечом';dirty=true}
$('#view').onclick=switchCamera
$('#run').onclick=()=>{fast=!fast;$('#run').textContent=fast?'Обычный шаг':'Быстрый шаг'}
onkeydown=e=>{if(e.target===where)return;keys[e.code]=1;if(!e.repeat&&e.code==='KeyV')switchCamera()}
onkeyup=e=>keys[e.code]=0
screen.onpointerdown=e=>{screen.setPointerCapture(e.pointerId);look=e}
screen.onpointermove=e=>{if(look?.pointerId===e.pointerId){yaw-=(e.clientX-look.clientX)*.0046;pitch=T.MathUtils.clamp(pitch-(e.clientY-look.clientY)*.0046,-1.34,1.25);look=e;dirty=true}}
screen.onlostpointercapture=()=>look=null
pad.onpointerdown=e=>{joy=e.pointerId;pad.setPointerCapture(joy);pad.onpointermove(e)}
pad.onpointermove=e=>{if(e.pointerId!==joy)return;let r=pad.getBoundingClientRect(),x=e.clientX-r.left-51,z=e.clientY-r.top-51,f=max(32,Math.hypot(x,z));dx=x/f;dz=z/f;$('i').style.transform='translate('+dx*29+'px,'+dz*29+'px)'}
pad.onlostpointercapture=()=>{joy=null;dx=dz=0;$('i').style.transform=''}
onblur=()=>{keys={};pad.onlostpointercapture();look=null}
if(matchMedia('(pointer:coarse)').matches)$('#status').textContent='Левый джойстик — шаг · свайп справа — взгляд'
function frame(t){
let dt=min((t-last)/1000,.065);last=t
let a=dx+(keys.KeyD||keys.ArrowRight||0)-(keys.KeyA||keys.ArrowLeft||0),b=dz+(keys.KeyS||keys.ArrowDown||0)-(keys.KeyW||keys.ArrowUp||0),speed=(fast||keys.ShiftLeft?182:113)*dt/max(1,Math.hypot(a,b)),p=player.position
let x=p.x,z=p.z,cs=cos(yaw),sn=sin(yaw)
if(a||b){
let u=x+(a*cs+b*sn)*speed,v=z+(b*cs-a*sn)*speed
if(free(u,z))p.x=u;if(free(p.x,v))p.z=v
$('#status').hidden=true
let id=spots.reduce((k,r,j)=>Math.hypot(r[1]-p.x,r[2]-p.z)<Math.hypot(spots[k][1]-p.x,spots[k][2]-p.z)?j:k,0)
if(document.activeElement!==where)where.value=id>=9?id:p.x<440?(p.z>416?4:p.x>313&&p.z<306&&p.z>110?5:3):p.x>873&&p.z>302?7:p.z>536&&p.x<608?8:p.z>399&&p.x>612?6:id===1||id===2?id:0}
let step=Math.hypot(p.x-x,p.z-z)
if(step||weight>.01){phase+=(b>0?-1:1)*step*.049;weight+=(Number(step>.02)-weight)*min(1,dt*13);dirty=true}
if(dirty){
pose(phase,weight);player.rotation.y=yaw
let dist=0
if(third)for(let k=4;k<=178;k+=4){if(!free(p.x+sn*k+cs*k*.31,p.z+cs*k-sn*k*.31,6))break;dist=k}
player.visible=dist>=62
if(!player.visible)dist=0
C.position.set(p.x+(sn+cs*.31)*dist,158+dist*.275+sin(2*phase)*weight*.7,p.z+(cs-sn*.31)*dist)
C.rotation.set((dist?Math.max(-.57,Math.min(.48,pitch)):pitch)-dist*.00123,yaw,0,'YXZ')
reflect();R.render(S,C);dirty=false}
requestAnimationFrame(frame)}
let startAt=({desk:9,kids:4,coffee:11,pc:10})[location.hash.slice(1)]||0;where.value=startAt;spawn(startAt);load().then(()=>{frame(performance.now());$('#loading').hidden=true;setTimeout(()=>$('#status').hidden=true,6000)}).catch(e=>{console.error(e);$('#state').textContent=e.message})
