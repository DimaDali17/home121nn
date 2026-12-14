const S=new T.Scene,V=T.Vector3,pi=Math.PI,{sin,cos,abs,min,max,sqrt}=Math,solid=[],roofs=[],objects=[],mats={},PI=pi
let seed=17;function rand(){return (seed=seed*16807%2147483647)/2147483647}
function material(id,color,roughness=.7,metalness=0){let m=new T.MeshStandardMaterial({color,roughness,metalness});m.name=id;mats[id]=m;return m}
const plaster=material('lime',0xf3eee6),white=material('glaze',0xfafaf8,.2),oak=material('oak',0xfffefa,.49),wood=material('wood',0xe8c5a3,.42),green=material('sage',0x87938b,.47),buff=material('peacock',0x456160,.44),dark=material('steel',0x242625,.32,.38),steel=material('nickel',0xbfc4c6,.35,.72),gold=material('brass',0xb08c54,.31,.52),cloth=material('cloth',0xf5f3ed),herb=material('leaf',0x44583e),olive=material('velour',0x7b846d),throwM=material('throw',0x797e70),tile=material('tile',0xfaf9f8,.37),stone=material('stone',0xf4eee8,.4),jade=material('jade',0x77938e,.22),rug=material('rug',0xe5dfcf),tv=material('tv',0x202126,.12,.58),glass=new T.MeshPhysicalMaterial({color:0xc2dcdf,roughness:.08,transparent:true,opacity:.18,depthWrite:false,side:T.DoubleSide}),lit=new T.MeshBasicMaterial({color:0xfff4db})
function mesh(g,m,x,y,z){let a=new T.Mesh(g,m);a.position.set(x,y,z);a.castShadow=!m.transparent&&!m.isMeshBasicMaterial;a.receiveShadow=true;S.add(a);if(a.castShadow)objects.push(a);return a}
function stop(x,z,w,d){solid.push([x-w/2,z-d/2,x+w/2,z+d/2])}
function box(x,z,w,d,y,h,m=plaster,r=0,hit=false){
if(hit)stop(x,z,w,d)
let g=new T.BoxGeometry(w,h,d,...[w,h,d].map(u=>max(r?6:1,Math.ceil(u/(u>170?5:6)))))
if(r){r=min(r,w*.499,h*.499,d*.499);let p=g.attributes.position,q=g.attributes.normal
for(let i=0;i<p.count;i++){
let a=new V().fromBufferAttribute(p,i),b=a.clone()
for(let k of ['x','y','z']){let size=({x:w,y:h,z:d})[k]/2,v=abs(a[k])/size; a[k]=Math.sign(a[k])*(v<.67?v/.67*(size-r):size-r+(v-.67)/.33*r);b[k]=T.MathUtils.clamp(a[k],r-size,size-r)}
let n=a.sub(b).normalize();b.addScaledVector(n,r);p.setXYZ(i,b.x,b.y,b.z);q.setXYZ(i,n.x,n.y,n.z)}}
return mesh(g,m,x,y+h/2,z)}
function cyl(x,z,y,r,h,m,r0=r){return mesh(new T.CylinderGeometry(r,r0,h,r<3?10:36),m,x,y+h/2,z)}
function oval(x,z,y,w,d,h,m){let a=mesh(new T.SphereGeometry(1,18,12),m,x,y,z);a.scale.set(w,h,d);return a}
function pole(a,b,r,m,r0=r){let A=new V(...a),B=new V(...b),v=B.clone().sub(A),o=cyl(0,0,0,r,v.length(),m,r0);o.position.copy(A.lerp(B,.5));o.quaternion.setFromUnitVectors(new V(0,1,0),v.normalize());return o}
function cord(pts,r,m){return mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new V(...p))),24,r,7,false),m,0,0,0)}
function patch(w,h,fn,m){let g=new T.PlaneGeometry(1,1,w,h),p=g.attributes.position
for(let i=0;i<p.count;i++)p.setXYZ(i,...fn(p.getX(i)+.5,p.getY(i)+.5))
g.computeVertexNormals();m.side=T.DoubleSide;return mesh(g,m,0,0,0)}
function cover(x,z,w,d,m){box(x,z,w,d,-5,5,m);let a=box(x,z,w,d,290,5);a.castShadow=false;roofs.push(a)}
cover(435,284,870,568,oak);cover(980,151,220,302,oak);cover(980,435,220,266,tile);cover(220,654,440,172,oak);cover(524,654,168,172,tile);box(524,554,168,28,0,.4,tile)
function wall(x,z,w,d){box(x,z,w,d,0,290,plaster,0,true);box(x,z,w+2,d+2,0,8,wood)}
function H(z,...s){for(let i=0;i<s.length;i+=2)wall((s[i]+s[i+1])/2,z,s[i+1]-s[i],10)}
function Z(x,...s){for(let i=0;i<s.length;i+=2)wall(x,(s[i]+s[i+1])/2,10,s[i+1]-s[i])}
H(-5,-10,239,390,544,760,1100);Z(-5,0,111,359,518,720,745);H(745,-10,618);Z(1095,0,578);H(573,608,1100);Z(613,405,740);H(413,0,439);Z(444,0,316,401,422,511,521);Z(435,518,740);Z(313,108,310);H(113,313,439);H(305,388,439,874,1090);H(401,538,738);Z(542,405,434);Z(733,403,496);Z(873,305,400,470,496);H(493,873,895);Z(895,495,568);H(537,440,504,594,608);wall(467,530,54,24);wall(880,333,24,62);wall(456,57,12,114)
for(let [x,z,w,v] of [[444,358.5,85,1],[444,466.5,89,1],[549,537,90,0],[873,435,70,1]]){
roofs.push(box(x,z,v?10:w,v?w:10,211,79));for(let k of [-1,1])box(x+(v?0:k*w/2),z+(v?k*w/2:0),v?14:6,v?6:14,0,215,wood)
box(x,z,v?14:w+6,v?w+6:14,210,6,wood)}
function door(x,z,w,v){box(x,z,v?4:w,v?w:4,1,208,wood,1,true);box(x+(v?0:26),z+(v?26:0),v?15:13,v?13:15,98,2,dark,1)}
door(398,398,80,0);door(398,425,80,0);door(592,492,82,1);door(836,468,68,0)
box(801,566,100,4,0,213,white);box(758,563,14,4,98,2,dark)
let sheer=new T.MeshStandardMaterial({color:0xfff9eb,opacity:.69,emissive:0xbdb6a8,transparent:true,side:T.DoubleSide,depthWrite:false})
for(let [x,z,w,s,h] of [[239,0,151,0,84],[544,0,216,0,8],[0,111,248,1,84],[0,518,202,1,84]]){
let part=(u,y,a,b,d,t,m)=>box(x+(s?t:u),z+(s?u:t),s?d:a,s?a:d,y,b,m)
part(w/2,0,w,h,10,-5,plaster);part(w/2,268,w,22,10,-5,plaster)
for(let i=0;i<=3;i++)part(i*w/3,h,5,268-h,6,0,white)
for(let y of [h,211,264])part(w/2,y,w,4,6,0,white)
if(h>10)part(w/2,h-3,w,3,22,4,white)
for(let j of [-1,0,1]){
let a=patch(174,24,(u,v)=>{let l=j?u*39+(j===1?w-13:-26):u*w,f=(j?20:9)+(j?5:2.6)*sin(l*.54+v*.78)+1.2*sin(l*1.12+v*2)+1.3*sin(7*v+l*.32);if(x===239&&j===1)l-=40;if(x===239&&j===0)l*=.91;return[x+(s?f:l),2+287*v+sin(l*.38)*.81,z+(s?l:f)]},j?cloth:sheer);a.castShadow=false;roofs.push(a)}}
function plant(x,z,y,s){
cyl(x,z,y,17*s,27*s,white,13*s);cyl(x,z,y+27*s,15*s,1,wood)
for(let i=0;i<19;i++){let a=i*2.39,b=24+rand()*28,h=28+rand()*36
pole([x,y+s*22,z],[x+s*cos(a)*b*.48,y+s*(27+h*.67),z+s*sin(a)*b*.48],.48*s,herb)
patch(6,10,(u,v)=>{let q=(u-.5)*17*Math.pow(max(0,sin(v*pi)),.63),r=b*(.38+.78*v);return[x+s*(cos(a)*r-sin(a)*q),y+s*(27+h*(.62+v*.26)+13*sin(v*pi)-abs(q)*.34),z+s*(sin(a)*r+cos(a)*q)]},herb)}}
function shelves(x,z,w,d,y,h,m,n,v=0,face=1){
box(x,z,w,d,y,h,m,0,true)
for(let i=0;i<n;i++){let t=(i+.5)/n-.5
let a=x+(v?-w/2:t*w),c=z+(v?t*d:face*d/2)
box(a,c,v?3:w/n-.6,v?d/n-.6:3,y+.5,h-1,m,.65)
box(a-(v?2:0),c+(v?0:2*face),v?2:13,v?13:2,y+h*.76,1.1,dark,.4)}}
function cushion(x,z,y,w,d,h,m,angle=0,roll=0){
let g=new T.SphereGeometry(1,44,28),p=g.attributes.position,F=t=>Math.sign(t)*Math.pow(abs(t),.4)
for(let i=0;i<p.count;i++){let u=p.getX(i),v=p.getY(i),l=p.getZ(i),t=.5+.011*sin(v*22+l*14)+.008*cos(l*26+u*5)
p.setXYZ(i,w*F(u)*t,h*F(v)*(.5-.04*cos(3*l)),d*F(l)*(.5-.04*cos(v*3)))}
g.computeVertexNormals();let a=mesh(g,m,x,y,z);a.rotation.set(roll,0,angle);return a}
function blanket(x,z,y,w,d,h,m,rot){
let a=patch(58,62,(u,v)=>{let q=(v-.55)*pi*3,b=min(pi/2,max(0,q)),f=sin(u*37+v*3)*1.1+cos(u*18+v*2)*1.21+sin(64*u-v*8)*.7+cos(u*12)*v*1.1
return[(u-.5)*w+sin(v*5)*3,(8+f)*cos(b)-7-max(0,v-.716)*h*3.48, min(v,.55)*d*1.81+(8+f)*sin(b)]},m);a.position.set(x,y,z);a.rotation.y=rot}
function drum(x,z){
for(let [r,y,h] of [[32,218,19],[22,207,11]]){
for(let i=0;i<58;i++){let a=i*pi/29;roofs.push(cyl(x+r*cos(a),z+r*sin(a),y,.57,h,dark))}
for(let a of [y,y+h])roofs.push(cyl(x,z,a,r+.5,1.5,dark))
roofs.push(cyl(x,z,y-.2,r-2,.35,lit))}
roofs.push(cyl(x,z,237,1,53,dark))}
drum(642,168);drum(184,210);drum(210,580)
box(565,190,164,218,0,1.4,rug)
for(let z of [65,148,231]){
box(659,z,97,82,8,26,cloth,9,true);box(651,z,81,81,31,16,cloth,7)
box(697,z,20,83,21,59,cloth,8)
box(679,z,20,81,43,43,cloth,9).rotation.z=-.16}
box(578,70,65,98,8,39,cloth,10,true);box(618,29,148,21,26,53,cloth,8)
for(let i=0;i<3;i++)cushion(654,77+i*53,61,23,45,43,i===1?olive:cloth,-.34,i*.26-.3)
blanket(657,218,53,66,45,43,throwM,-pi/2)
box(470,195,40,150,14,44,wood,1,true)
for(let i=0;i<52;i++)box(490.3,124+i*2.78,1,1.6,17,37,dark)
for(let z of [132,146])cyl(475,z,58,4,11,dark);for(let z of [127,261])for(let x of [459,484])cyl(x,z,0,1.4,14,dark)
box(453,195,6,136,98,78,dark,1);box(456.2,195,.6,134,99,76,tv)
for(let y of [116,156,196])box(472,66,24,81,y,3,wood)
plant(508,64,16,1.12)
for(let i of [-1,1])for(let j of [-1,1])cyl(508+i*12,64+j*12,0,1,20,dark)
shelves(637,373,120,44,13,81,buff,3,0,-1)
for(let x of [584,690])for(let z of [356,390])cyl(x,z,0,2,14,buff)
box(637,373,124,46,94,4,buff);box(637,394,109,4,98,135,buff);for(let x of [597,637,677]){box(x,348,36,2,67,22,buff,.6);box(x,348,36,2,20,43,buff,.6);for(let y of [51,79])oval(x,346,y,1.6,2,1.6,gold)}
for(let y of [98,141,186,231]){box(637,380,112,30,y,3,buff)
if(y<200)for(let i=0;i<6;i++){let x=594+i*17;cyl(x,380,y+3,4,.65,glass);cyl(x,380,y+3, .52,9,steel);cyl(x,380,y+12,5,9,y==141?white:glass,3)}}
for(let i=0;i<4;i++){let x=583+i*36;box(x,365,3,3,98,137,buff)
if(i<3){box(x+18,365,33,1,98,134,glass)
for(let k of [-1,1])for(let j of [-1,1])pole([x+18,165+21*j,364],[x+18+16*k,165,364],1,buff)}}
for(let x of [583,691])box(x,380,3,31,98,137,buff)
for(let j=0;j<4;j++)box(637,380,112+j*2,32+j,234+j*1.4,1.6,buff)
box(906,29,242,58,8,79,green,0,true)
for(let [x,w] of [[810,50],[875,80],[945,60],[997,44]])for(let y of [10,36,62]){if(x===945){if(y===10){box(x,59,59,3,10,76,dark,1);box(x,61,51,2,21,45,tv,1);box(x,63,48,3,69,2,steel,1);for(let u of [-18,18])cyl(x+u,62,75,3,3,steel).rotation.x=pi/2}}else{box(x,59,w-.6,3,y,25,green,.6);box(x,61,w*.74,2,y+20,1.3,dark)}}
shelves(1060,88,59,175,8,80,green,3,1)
box(938,31,305,62,88,4,stone,1);box(1059,118,62,113,88,4,stone,1);box(938,1,305,1,92,62,stone);box(1089,118,1,113,92,62,stone)
box(945,32,55,47,92,1,tv)
for(let i of [-1,1])for(let j of [-1,1]){let m=mesh(new T.TorusGeometry(8,.17,6,36),steel,945+13*i,93.1,32+j*11);m.rotation.x=pi/2}
box(945,22,59,44,174,4,steel);box(945,14,24,27,178,98,steel)
for(let y of [172,213]){box(840,12,88,24,y,3,wood);for(let i=0;i<4;i++){cyl(815+i*13,12,y+3,5,11+i,white);cyl(815+i*13,12,y+14+i,5,1.5,wood)}}
plant(807,28,92,.37)
box(1060,105,43,53,92,1,dark);cord([[1085,92,106],[1085,121,106],[1074,126,106],[1068,113,106]],1.3,dark)
for(let z of [30,88,146]){box(1073,z,34,57,155,119,wood);box(1055,z,2,47,161,106,wood);for(let i of [-1,1])box(1053,z+i*25,3,3,155,118,wood)}
shelves(1060,205,60,59,0,275,green,1,1);box(1027,205,3,50,119,34,tv,1);box(1024,205,3,44,147,2,steel,1);box(1023,268,1,63,59,3,dark)
box(1060,268,60,66,0,275,green,0,true)
for(let [y,h] of [[1,60],[62,131]])box(1055,268,65,65,y,h,steel,2)
box(1060,268,60,65,194,81,green)
roofs.push(box(936,151,308,302,275,15));box(782,150,4,300,271,5);box(936,301,309,4,271,5)
for(let x of [813,891,969,1047]){roofs.push(cyl(x,96,260,5,15,white),cyl(x,96,259,4,1,lit))}
cyl(756,39,68,20,7,throwM);cyl(756,39,0,2,68,dark);cyl(756,39,0,17,2,dark)
let tx=835,tz=172
cyl(tx,tz,73,50,3.8,wood);stop(tx,tz,87,87)
for(let i of [-1,1])for(let j of [-1,1]){
pole([tx+i*30,0,tz+j*30],[tx-i*26,73,tz-j*26],3,wood,3.7)
let x=tx+i*48,z=tz+j*48,a=Math.atan2(i,j)
stop(x,z,38,38)
box(x,z,47,45,43,8,cloth,4).rotation.y=a
box(x+i*15,z+j*15,49,7,62,23,cloth,3).rotation.y=a
for(let k of [-1,1])for(let t of [-1,1]){let u=cos(a)*k+sin(a)*t,v=cos(a)*t-sin(a)*k;pole([x+u*18,0,z+v*18],[x+u*15,t>0?69:45,z+v*15],2,wood,1.5)}
for(let k of [-1,1])box(x+k*16,z-k*i*j*16,3,45,62,3,wood,1).rotation.y=a}
cyl(tx,tz,77,11,1,wood);cyl(tx,tz,78,6,14,plaster)
function chair(x,z,a){cyl(x,z,8,32,33,cloth);stop(x,z,50,52);for(let i=-6;i<=6;i++){let b=a+i*.26;box(x+30*sin(b),z+30*cos(b),10,10,18,53-abs(i)*3,cloth,5).rotation.y=b}}
chair(59,365,-.46)
box(191,209,210,165,4,29,cloth,10,true);box(191,209,202,160,29,25,cloth,11);box(298,209,15,172,3,99,cloth,7)
for(let z of [169,249])cushion(257,z,62,54,72,23,cloth,.28)
box(160,209,153,172,48,13,cloth,6)
blanket(168,209,68,170,84,54,olive,-pi/2)
shelves(149,22,99,40,0,77,wood,2);box(50,22,99,40,74,3,wood);box(4,22,5,40,0,74,wood)
cyl(50,66,0,19,44,cloth)
shelves(354,142,68,47,0,83,plaster,2)
for(let y of [5,94,188,234])box(413,206,49,172,y,3,wood)
stop(413,206,49,172);pole([411,178,129],[411,178,287],1.7,steel)
shelves(101,449,199,60,0,289,plaster,4)
for(let y of [23]){box(386,632,87,210,y,10,wood,2);box(386,632,83,204,y+10,15,cloth,6);box(386,661,84,145,y+24,6,olive,3);cushion(386,556,y+29,66,39,14,cloth)}
stop(386,632,87,210)
for(let x of [182,297])box(x,718,3,40,0,142,wood)
for(let h of [2,37,72,107,142]){box(240,718,118,40,h,3,wood)}
stop(240,718,118,40);cyl(321,718,0,18,41,cloth)
pole([230,218,429],[330,218,429],1.6,dark)
for(let y of [4,45,86,127,168,209,250])box(576,421,60,29,y,3,wood)
stop(576,421,60,29)
shelves(637,514,36,101,0,290,plaster,2,1);cyl(677,543,0,18,44,throwM)
for(let y of [4,197,245])box(672,431,108,49,y,3,wood)
pole([620,188,435],[724,188,435],1.6,steel)
for(let y of [40,179])box(881,532,21,67,y,4,wood)
for(let z of [509,531,553])pole([893,160,z],[884,162,z],1.8,dark)
function bowl(x,z,w,d,y,h){
let g=new T.BufferGeometry(),pts=[],idx=[],rows=[[1,1,0],[1,1,.97],[.992,.98,1],[.88,.8,1],[.86,.77,.96],[.72,.59,.22],[.64,.52,.18],[.001,.001,.18]]
for(let [j,[a,c,t]] of rows.entries())for(let i=0;i<80;i++){
let u=i*pi/40,F=q=>Math.sign(q)*abs(q)**.25;pts.push(w*.5*a*F(cos(u)),h*t,d*.5*c*F(sin(u)));let A=j*80+i,B=j*80+(i+1)%80;if(j)idx.push(A-80,A,B,B,B-80,A-80)}
g.setAttribute('position',new T.Float32BufferAttribute(pts,3));g.setIndex(idx);g.computeVertexNormals();mesh(g,white,x,y,z);cyl(x+w*.23,z,y+h*.185,2,.6,steel)}
bowl(995,524,181,80,0,55);stop(995,524,181,80)
for(let [x,z,s] of [[1067,436,-1],[465,598,1]]){
shelves(x,z,44,89,43,41,wood,1,1);box(x,z,46,90,84,3,stone);bowl(x,z,32,58,87,7)
cyl(x-17*s,z,86,1.5,24,dark);box(x-s*11,z,14,3,109,3,dark,1)
let r=x>700?37:26;let rim=cyl(x-s*20,z,151,r+1,2,dark);rim.rotation.z=pi/2;if(s>0)rim.scale.x=1.52
oval(x-s*13,z,204,6,6,6,lit)
for(let j of [-1,1])box(x,z+j*18,31,30,1,27,wood,3)}
for(let [x,z,s] of [[1000,339,1],[569,711,-1]]){
let o=cyl(x,z+9*s,0,17,38,white,12);o.scale.z=1.32
box(x,z-14*s,37,19,17,61,white,4)
cyl(x,z+9*s,38,18,4,white).scale.z=1.29}
for(let [x,z,s] of [[1086,528,-1],[445,710,1]]){
cyl(x,z,105,1.3,109,dark);box(x+s*15,z,32,2,212,2,dark);cyl(x+s*30,z,208,11,4,dark)
box(x,z,4,27,104,4,dark,1)
cord([[x,z>600?103:104,z-10],[x+5*s,74,z],[x+5*s,78,z+12],[x+5*s,154,z+12]],.8,dark)}
for(let [x,z,w,v,m,h] of [[989,311,197,0,tile,230],[996,566,186,0,tile,230],[1088,477,178,1,white,230],[443,641,195,1,jade,195],[525,738,162,0,tile,290],[606,641,195,1,tile,290]]){
if(m===tile)box(x,z,v?2:w,v?w:2,0,h,m)
else for(let j=0;j<28;j++){let a=(j-13.5)*w/28;box(x+(v?0:a),z+(v?a:0),v?1.8:w/28-.17,v?w/28-.17:1.8,0,h,m,.46)}}
for(let y of [0,86]){box(926,342,60,62,y,85,white,2,true);for(let j=0;j<3;j++)cyl(926,374+j,y+41,20-2*j,2,[dark,steel,tv][j]).rotation.x=pi/2}
shelves(1065,349,47,77,0,290,wood,1,1)
for(let y=111;y<=176;y+=7)box(998,316,45,2,y,2,dark)
for(let x of [976,1020])cyl(x,316,110,1,70,dark)
pole([900,197,485],[1087,197,485],1,dark)
patch(64,10,(u,v)=>[902+53*u,53+143*v,486+3*sin(u*58)+sin(v*4)],cloth)
box(486,693,88,90,0,4,tile);box(530,693,1,90,4,195,glass);box(486,648,88,1,4,195,glass)
box(530,693,2,90,199,2,dark);box(486,648,88,2,199,2,dark);cyl(530,648,2,1.2,199,dark);stop(486,693,88,90)
for(let [x,z] of [[965,420],[542,601],[801,473],[506,457],[356,245]])roofs.push(cyl(x,z,288,6,2,lit))
for(let i=0;i<5;i++){
let x=635+18*i
pole([x,180,435],[x-8,161,415],1,wood);pole([x,180,435],[x-8,161,454],1,wood)
box(x,435,10,36,91+rand()*12,70,[cloth,throwM,olive][i%3],5)}
for(let i=0;i<6;i++)box(551+i*8,428,7,16,130,18+rand()*11,i%2?plaster:wood)
for(let y of [78,98,118,138,158])box(602,601,2,48,y,2,dark)
for(let z of [577,625])cyl(602,z,78,1,81,dark)
for(let [x,z] of [[968,406],[547,594]])box(x,z,56,60,1,1.1,rug)

// Objects in centimetres
const ochre=material('ochre',0xd99538),blue=material('indigo',0x375273),brick=material('clay',0xb4523e),mint=material('mint',0x75aa96),paper=material('paper',0xefe3cb),coffee=material('coffee',0x432113),fur=material('fur',0xbf8752),pink=material('petal',0xf3b5ae)
const screenFaces=[]
function library(x,z,y,n,axis=0){
let pos=0
for(let j=0;j<n;j++){
let w=2.1+rand()*2.2,h=17+rand()*10,d=13+rand()*5,m=[blue,brick,paper,buff,ochre,green,dark,mint][(j+Math.floor(y))%8]
function piece(a,b,u,v,t,l,k){return axis?box(x+b,z+a,v,u,y+t,l,k):box(x+a,z+b,u,v,y+t,l,k)}
let a=pos+w/2
piece(a,0,w,d,0,h,m);piece(a,0,w-.48,d-.8,h,.13,paper)
for(let u of [2,h-4,h-5])piece(a,d/2,w*.79,.22,u,.26,m===paper?dark:paper)
pos+=w+.15}}
function bloom(x,z,y,s=1,m=brick){
cyl(x,z,y,9*s,14*s,m,6*s);cyl(x,z,y+12*s,9.5*s,2.4*s,m);cyl(x,z,y+14.4*s,8.5*s,.3*s,coffee)
for(let i=0;i<8;i++){let a=i*2.4,h=s*(26+rand()*15),u=x+10*s*cos(a),v=z+10*s*sin(a)
pole([x,y+12*s,z],[u,y+h,v],.24*s,herb)
let l=oval(u,v,y+h*.68,2.7*s,1*s,7*s,i%2?herb:green);l.rotation.set(.85,a,.63)
if(i%2==0)continue
for(let j=0;j<6;j++){let t=pi*j/3;oval(u+2*s*cos(t),v+2*s*sin(t),y+h,1.9*s,1.8*s,1.6*s,i==3?pink:paper)}
oval(u,v,y+h+.95*s,1.4*s,1.4*s,1.2*s,ochre)}}
function mug(x,z,y,m,sign=1){
cyl(x,z,y,7.4,.74,white,6);cyl(x,z,y+.74,4.7,8,m,3.55)
cyl(x,z,y+8.76,4.08,.04,coffee);cyl(x,z,y+8.82,3.7,.04,fur);oval(x,z,y+8.88,1.4,2,.07,paper)
cord([[x+sign*4,y+7.7,z],[x+sign*7.7,y+7.5,z],[x+sign*7.4,y+4,z],[x+sign*3.7,y+2,z]],.62,m)}
function desk(adult){
let x=adult?409:92,z=adult?58:706
// u runs along the desktop, v faces the seat
function pt(u,v){return adult?[x-v,z+u]:[x-u,z-v]}
function slab(u,v,w,d,y,h,m,r=0,hit=false){let [a,b]=pt(u,v);return box(a,b,adult?d:w,adult?w:d,y,h,m,r,hit)}
function tube(u,v,y,r,h,m){return cyl(...pt(u,v),y,r,h,m)}
let width=adult?98:142
slab(0,0,width,60,73,3.8,wood,1,true)
for(let k of [-1,1])slab(k*(width/2-4),0,4,55,0,73,adult?dark:plaster,.6)
if(!adult){
slab(-48,0,32,49,3,68,white,1)
for(let y of [6,27,48]){slab(-48,25,31,2,y,20,green,.6);slab(-48,26,9,2,y+13,1,dark)}
slab(48,0,19,43,0,46,dark,1);slab(48,22,17,1,2,41,tv);for(let y of [13,31]){let ring=mesh(new T.TorusGeometry(6,.44,6,30),mint,...[x-48,y,z-23]);ring.rotation.y=pi}}
slab(0,-12,24,17,77,1.4,steel,.6);slab(0,-15,5,4,78,27,steel,.7)
let w=adult?70:57,h=w*.5625
slab(0,-12,w+2,4,88,h+2,dark,1)
let [a,b]=pt(0,-9.88)
screenFaces.push([a,89+h/2,b,w,h,adult])
slab(1,14,65,27,76.8,.33,adult?throwM:mint)
slab(-5,13,39,14,77.13,1.2,dark,.5)
for(let i=0;i<5;i++)for(let j=0;j<14;j++){
if(i===4&&j>=3&&j<10)continue
slab(-22.5+j*2.7,i*2.48+8.3,2.35,2.16,78.32,.56,adult?steel:paper)}
slab(-6.3,18.3,18.3,2.2,78.32,.6,paper)
oval(...pt(24,14),78.7,adult?5:3,adult?3:5,1.9,white)
tube(41,-7,77,6,.9,dark);tube(41,-7,77,1,37,dark)
slab(38,-7,8,1.6,113,2,dark)
tube(36,-7,108,5,6,adult?gold:ochre);tube(36,-7,107.8,4.8,.3,lit)
if(!adult)bloom(...pt(-51,-9),77,.73,white)
else mug(...pt(-39,13),77,buff,-1)
let [px,pz]=pt(0,55)
stop(px,pz,42,42)
tube(0,55,6,3,39,steel)
for(let i=0;i<5;i++){let p=pi*i*.4,u=px+24*cos(p),v=pz+24*sin(p);pole([px,11,pz],[u,5,v],1.6,dark);oval(u,v,3,3,3,3,dark)}
let seat=adult?throwM:green
slab(0,56,48,44,42,8,seat,4)
slab(0,77,43,7,49,adult?53:37,seat,3.5)
for(let k of [-1,1]){slab(k*22,58,3,3,44,20,dark);slab(k*22,58,5,27,64,3,seat,1.5)}
}
desk(true);desk(false)
for(let y of [164,203]){box(428,59,20,95,y,3,wood);library(427,35,y+3,12,1)}
bloom(424,84,167,.62,white);bloom(158,22,77,.89)
library(111,19,77,8)
box(386,530,89,6,0,91,wood,2);box(386,535,85,5,30,58,olive,2)
box(386,730,89,6,0,36,wood,1)
for(let z of [544,719])for(let x of [349,422])cyl(x,z,0,3,24,wood)
for(let y of [2,37,72,107])library(188,715,y+3,19)
bloom(268,716,145,.9,white);library(190,714,145,8)
library(472,34,159,11,1);library(472,46,199,7,1);bloom(474,84,119,.6,white)
// A rug, wooden train, blocks, ball and plush bear
box(208,588,173,110,0,1.1,rug,.5)
for(let s of [-1,1])for(let j of [0,4])box(208,588+s*(50-j),161,1.1,1.11,.1,blue)
for(let i=0;i<3;i++){let x=168+i*25,z=604
box(x,z,24,12,5,4,wood,1)
box(x,z,20,11,9,7,[brick,blue,ochre][i],1.3)
if(!i){box(x+6,z,10,12,14,8,brick,1);box(x+6,z,13,14,22,2,blue);cyl(x-7,z,15,2,6,dark)}
for(let k of [-1,1])for(let s of [-1,1]){cyl(x+6*k,z+s*6,2.5,4,5,dark).rotation.x=pi/2;oval(x+6*k,z+s*8.6,5,1.6,.6,1.6,ochre)}}
for(let j=0;j<7;j++){let x=236+j%3*9,z=568;let k=Math.floor(j/3)
box(j===5?273:x,j===5?581:z,8,8,j===5?1.1:1.1+k*8,8,[ochre,mint,blue,brick][j%4],.65)}
oval(262,609,12,11,11,11,brick)
for(let a of [0,1.57])mesh(new T.TorusGeometry(11,.57,8,36),paper,262,12,609).rotation.y=a
function bear(x,z,y){
oval(x,z,y+13,10,8,12,fur);oval(x,z-5,y+12,7,4,8,paper)
oval(x,z,y+27,11,9,10,fur)
for(let k of [-1,1]){
oval(x+k*8,z,y+34,4,3,4,fur);oval(x+k*8,z-2,y+34,2.6,1.5,2.6,pink)
oval(x+k*4.5,z-8,y+28,1,1,1,dark);oval(x+k*10,z,y+14,4,5,8,fur).rotation.z=k*.43
oval(x+k*7,z-6,y+5,5,7,5,fur)}
oval(x,z-8,y+24,5,3,4,paper);oval(x,z-11,y+25,1.7,1,1.3,coffee);cyl(x,z,y+18,8,3,brick)}
bear(301,599,0);bear(391,581,53)
// Kitchen
for(let i of [-1,1])mug(tx+24*i,tz-9*i,76.8,i===1?buff:white,i)
bloom(882,31,92,.68,green)
let cx=847
box(cx,32,30,35,92,4,dark,1.5);box(cx,23,30,19,96,31,steel,2)
box(cx,33,30,33,116,14,steel,2);box(cx,50,27,2,117,11,dark,.9)
for(let x of [cx-9,cx+9])cyl(x,52,120,2.3,3,steel).rotation.x=pi/2
for(let x of [cx-2,cx+2])oval(x,51.25,123,1,.5,1,lit)
cyl(cx,42,113,5,3,dark);cyl(cx,42,111,3,2,steel);box(cx-10,46,19,3,113,2.6,dark,1).rotation.y=.4
for(let i=0;i<9;i++)box(cx,32+2*i,27,.85,96,.55,steel)
mug(cx,41,96.6,white)
cord([[859,118,46],[862,111,48],[864,103,50]],.8,steel)
cyl(870,45,92,5,11,steel,6)
