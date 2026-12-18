const THEMES={
 village:{name:'Làng nghề',unit:'LOCAL COMMUNITY',symbol:'🏮',sky:['#72bbd7','#ffdb9d'],ink:'#3f2442',paper:'#fff4e2',accent:'#a03253',pop:'#ffbd54',gate:'#ffbf57',air:'petal',ground:'#3d7762',
  far(c,w,h){disc(c,w*.72,h*.28,44,'#fff0b3');cloud(c,70,69,1.1,'#fff0d1');cloud(c,w-167,82,.8,'#fff0d1');ridge(c,w,h,.68,.15,'#8db6a1');ridge(c,w,h,.82,.11,'#629887');},
  mid(c,w,h){for(let i=0;i<Math.ceil(w/150);i++){const x=i*150+25,y=h-54-(i%2)*17;roof(c,x,y,i%2?'#a55a5a':'#91425c','#f0bc82');}band(c,w,h,44,'#5d9f76');},
  near(c,w,h){for(let x=21;x<w;x+=190){bamboo(c,x,h-8,108);line(c,x+45,h-105,x+105,h-97,'#453d51',2);lantern(c,x+59,h-88,9);lantern(c,x+89,h-81,8);}band(c,w,h,14,'#386858');},
  hoop(c){oval(c,0,0,22,34,'#6e3549',10);oval(c,0,0,22,34,'#ffd57b',4);for(let i=0;i<6;i++){const a=i*Math.PI/3;lantern(c,22*Math.cos(a),34*Math.sin(a),5);}},
  gear(c){shape(c,[-20,-8,-4,-20,18,-8,-2,-4],'#e49a45','#533854');line(c,-19,-5,-4,-18,'#ffdb88',2);}
 },
 city:{name:'Phố đêm',unit:'CITY LIFE',symbol:'🌃',sky:['#14183e','#4c467e'],ink:'#252144',paper:'#efedff',accent:'#6540ac',pop:'#87f4ea',gate:'#7af8ef',air:'bokeh',ground:'#1f264d',
  far(c,w,h){disc(c,w*.74,h*.24,35,'#c4c3f6');disc(c,w*.74+12,h*.24-8,30,'#232650');for(let i=0;i<31;i++)disc(c,(i*137.1)%w,18+(i*37)%(h*.52),i%3?1:2,'#b4b7eb');buildings(c,w,h,45,60,'#2f3768','#6373a2');},
  mid(c,w,h){buildings(c,w,h,61,52,'#303260','#e39bd6');band(c,w,h,40,'#222a54');line(c,0,h-32,w,h-32,'#7da3d7',3);for(let x=30;x<w;x+=280){round(c,x,h-65,124,24,11,'#60c7d7');round(c,x+10,h-60,96,12,5,'#243767');for(let i=1;i<4;i++)line(c,x+10+i*24,h-59,x+10+i*24,h-49,'#81c6db',2);}},
  near(c,w,h){band(c,w,h,16,'#171d42');for(let x=48;x<w;x+=178){line(c,x,h-18,x,h-50,'#535479',3);line(c,x,h-50,x+16,h-50,'#535479',3);disc(c,x+15,h-48,4,'#ffc778');}},
  hoop(c){oval(c,0,0,23,35,'#30225e',12);oval(c,0,0,23,35,'#b783fa',7);oval(c,0,0,21,33,'#8bf9f0',3);for(let i=0;i<6;i++){const a=i*Math.PI/3;disc(c,23*Math.cos(a),35*Math.sin(a),2.7,'#fff1ba');}},
  gear(c){round(c,-17,-7,34,9,4,'#44306c');line(c,-12,-2,-3,-2,'#8cf7eb',2);line(c,5,-2,13,-2,'#f7a4f2',2);}
 },
 ocean:{name:'Đại dương',unit:'OCEAN',symbol:'🫧',sky:['#64cee5','#174885'],ink:'#18385c',paper:'#e5f9ff',accent:'#21698d',pop:'#98f8e1',gate:'#adfff0',air:'bubble',ground:'#1d5073',
  far(c,w,h){for(let i=0;i<6;i++){const x=i*w/5;shape(c,[x-30,0,x+8,0,x+104,h,x+39,h],i%2?'#93e5ea44':'#c7f9ef38');}ridge(c,w,h,.91,.15,'#2d6da2');},
  mid(c,w,h){ridge(c,w,h,1.05,.20,'#2b6793');for(let i=0;i<8;i++)fish(c,(i*99+44)%w,h*.31+(i%4)*24,i%2?'#7ed7dc':'#a0e3e5',.55+i%3*.14);},
  near(c,w,h){band(c,w,h,16,'#205573');for(let x=28,i=0;x<w;x+=83,i++){coral(c,x,h-11,i%2?'#fa92a2':'#a497de');disc(c,x+30,h-13,13,'#376989');}},
  hoop(c){oval(c,0,0,24,35,'#22728c',11);oval(c,0,0,23,34,'#c8fff3',3);for(let i=0;i<8;i++){const a=i*Math.PI/4;const x=24*Math.cos(a),y=35*Math.sin(a);disc(c,x,y,i%2?5:7,'#70cde1');oval(c,x,y,i%2?5:7,i%2?5:7,'#c8fff3',1.5);}},
  gear(c){round(c,-18,-8,36,14,6,'#264965');round(c,-15,-5,13,8,3,'#63cfe3');round(c,2,-5,13,8,3,'#63cfe3');line(c,19,5,23,-15,'#36445f',4);line(c,21,-15,27,-15,'#ffad79',3);}
 },
 fields:{name:'Ruộng bậc thang',unit:'LIFE IN THE COUNTRYSIDE',symbol:'🌾',sky:['#a6c9df','#ffe9b1'],ink:'#234538',paper:'#f3f6df',accent:'#466837',pop:'#ffd891',gate:'#fff0a4',air:'butterfly',ground:'#407352',
  far(c,w,h){disc(c,w*.73,h*.28,41,'#fff1bd');ridge(c,w,h,.72,.30,'#93abb2');ridge(c,w,h,.83,.26,'#78a4a0');cloud(c,82,h*.43,1.3,'#e2e8dacc');cloud(c,w-195,h*.55,1.1,'#e2e8dacc');},
  mid(c,w,h){for(let i=0;i<6;i++){const y=h*.65+i*h*.065;let x=0;c.beginPath();c.moveTo(0,h);c.lineTo(0,y);for(;x<=w;x+=10)c.lineTo(x,y-23*Math.sin(x/w*6.28+i*.4));c.lineTo(w,h);c.fillStyle=['#83ac77','#639764','#9eac62','#759e57','#afae65','#64935a'][i];c.fill();c.strokeStyle='#e6cc7990';c.lineWidth=2;c.stroke();}},
  near(c,w,h){band(c,w,h,15,'#467451');for(let x=19;x<w;x+=72){for(let i=0;i<4;i++){line(c,x+i*6,h-8,x+1+i*5,h-23-(i%2)*7,'#c8c774',2);}}roof(c,w*.76,h-17,'#986852','#cfaa76',.7);},
  hoop(c){oval(c,0,0,22,34,'#466b4d',10);oval(c,0,0,22,34,'#a3cb77',4);for(let i=0;i<8;i++){const a=i*Math.PI/4;flower(c,22*Math.cos(a),34*Math.sin(a),4.4,i%2?'#ffce82':'#fff3ce');}},
  gear(c){shape(c,[-23,-7,-3,-23,20,-7,3,-3],'#efc778','#754f45');line(c,-22,-6,21,-6,'#af7950',2);}
 }
};

const cv=$("cv"),cx=cv.getContext("2d");
let cw=360,ch=250,pixel=1,cache=null,theme=THEMES.village,themeId='village';
const motion=matchMedia('(prefers-reduced-motion: reduce)');
const lowDevice=(typeof navigator.deviceMemory==='number'&&navigator.deviceMemory<=2)||(typeof navigator.hardwareConcurrency==='number'&&navigator.hardwareConcurrency<=4);
let eco=motion.matches||lowDevice, slowMs=0, frameMs=0, frameCount=0, fps=0, raf=0;
let scenery=null,artLevel=1;
const GROUND=()=>ch-25;
const altY=a=>{const top=ch<=150?43:69,bot=GROUND()-24;return bot-(bot-top)*a/4};
const TAU=Math.PI*2;
function disc(c,x,y,r,col){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,TAU);c.fill();}
function shape(c,p,fill,stroke){
 c.beginPath();c.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);c.closePath();
 if(fill){c.fillStyle=fill;c.fill();}if(stroke){c.strokeStyle=stroke;c.lineWidth=2;c.stroke();}
}
function line(c,x,y,a,b,col,width){c.strokeStyle=col;c.lineWidth=width;c.lineCap='round';c.beginPath();c.moveTo(x,y);c.lineTo(a,b);c.stroke();}
function oval(c,x,y,rx,ry,col,width=0){c.beginPath();c.ellipse(x,y,rx,ry,0,0,TAU);if(width){c.lineWidth=width;c.strokeStyle=col;c.stroke();}else{c.fillStyle=col;c.fill();}}
function round(c,x,y,w,h,r,col){c.fillStyle=col;c.beginPath();if(c.roundRect)c.roundRect(x,y,w,h,r);else c.rect(x,y,w,h);c.fill();}
function band(c,w,h,height,col){c.fillStyle=col;c.fillRect(0,h-height,w,height);}
function cloud(c,x,y,s,col){disc(c,x,y,16*s,col);disc(c,x+20*s,y-8*s,21*s,col);disc(c,x+41*s,y+1*s,16*s,col);round(c,x-6*s,y,59*s,14*s,7*s,col);}
function ridge(c,w,h,base,amp,col){
 c.beginPath();c.moveTo(0,h);for(let x=0;x<=w+8;x+=8)c.lineTo(x,h*base-h*amp*(.52+.30*Math.sin(x/w*TAU*2)+.17*Math.sin(x/w*TAU*5)));c.lineTo(w,h);c.fillStyle=col;c.fill();
}
function roof(c,x,y,roofCol,wall,s=1){c.save();c.translate(x,y);c.scale(s,s);round(c,-21,-28,72,29,2,wall);shape(c,[-36,-24,14,-55,66,-25,49,-28,-22,-28],roofCol);line(c,-25,-29,53,-29,'#df8c79',2);round(c,7,-19,13,20,2,'#85574f');round(c,-14,-18,9,8,2,'#ffe4a4');round(c,32,-18,9,8,2,'#ffe4a4');c.restore();}
function lantern(c,x,y,r){line(c,x,y-r-4,x,y+r+5,'#8e433e',1.4);oval(c,x,y,r,r*1.2,'#a84456');oval(c,x,y,r*.65,r,'#ff9265');oval(c,x,y,r*.28,r*.8,'#ffc173');}
function bamboo(c,x,y,h){for(let i=0;i<3;i++){const xx=x+i*8,yy=y-h+i*20;line(c,xx,y,xx+8,yy,'#37735f',3);for(let j=0;j<3;j++){const a=yy+10+j*18;shape(c,[xx+6,a,xx-11,a-7,xx-5,a+1],'#99bb74');shape(c,[xx+7,a+4,xx+22,a-5,xx+17,a+4],'#81ae70');}}}
function buildings(c,w,h,base,step,col,lit){for(let x=7,i=0;x<w;x+=step,i++){const z=31+(i*37)%65;round(c,x,h-base-z,step-13,z+4,3,col);for(let j=0;j<z-15;j+=12)for(let k=7;k<step-18;k+=11)if((i+j+k)%5)round(c,x+k,h-base-z+8+j,4,4,1,lit);}}
function fish(c,x,y,col,s){c.save();c.translate(x,y);c.scale(s,s);oval(c,0,0,12,6,col);shape(c,[-8,0,-19,-7,-19,7],col);disc(c,6,-1,1.1,'#275e88');c.restore();}
function coral(c,x,y,col){line(c,x,y,x,y-38,col,4);line(c,x,y-15,x-13,y-29,col,4);line(c,x,y-12,x+14,y-30,col,4);line(c,x,y-24,x+9,y-36,col,3);}
function flower(c,x,y,r,col){for(let i=0;i<5;i++){const a=i*TAU/5;disc(c,x+Math.cos(a)*r,y+Math.sin(a)*r,r*.72,col);}disc(c,x,y,r*.62,'#ed9d64');}
function star(c,x,y,r,col){c.fillStyle=col;c.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,d=i%2?r*.47:r;c.lineTo(x+Math.cos(a)*d,y+Math.sin(a)*d);}c.closePath();c.fill();}
function layer(w,h,paint){
 const el=document.createElement('canvas');el.width=Math.round(w*pixel);el.height=Math.round(h*pixel);
 const c=el.getContext('2d');c.setTransform(pixel,0,0,pixel,0,0);paint(c,w,h);return el;
}
function buildScene(){
 const sky=layer(cw,ch,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,theme.sky[0]);g.addColorStop(1,theme.sky[1]);c.fillStyle=g;c.fillRect(0,0,w,h);});
 const far=layer(cw,ch,theme.far),mid=layer(cw,ch,theme.mid),near=layer(cw,ch,(c,w,h)=>{theme.near(c,w,h);unitProps(c,w,h);});
 const still=layer(cw,ch,(c,w,h)=>{c.drawImage(sky,0,0,w,h);c.drawImage(far,0,0,w,h);c.drawImage(mid,0,0,w,h);c.drawImage(near,0,0,w,h);});
 const portal=layer(86,102,c=>{c.translate(43,51);drawUnitGate(c);});
 const mam=layer(90,90,c=>{
  c.translate(45,47);
  line(c,-10,17,-13,23,'#35415c',3);line(c,9,17,13,23,'#35415c',3);
  shape(c,[0,-15,-9,-29,-20,-28,-16,-18],'#8bdf9e','#36465b');
  shape(c,[1,-15,9,-31,23,-33,18,-21],'#72c696','#36465b');
  const g=c.createRadialGradient(-8,-9,2,0,0,22);g.addColorStop(0,'#ffe996');g.addColorStop(1,'#f4ba52');
  c.beginPath();c.ellipse(0,0,22,19,0,0,TAU);c.fillStyle=g;c.fill();c.strokeStyle='#3d3c59';c.lineWidth=2.5;c.stroke();
  oval(c,-14,6,4,2,'#f27f8f');oval(c,14,6,4,2,'#f27f8f');
 });
 return {sky,far,mid,near,still,portal,mam};
}
function resize(){
 if(!cv.clientWidth||!cv.clientHeight)return;
 const w=Math.max(1,cv.clientWidth),h=Math.max(1,cv.clientHeight),d=eco?1:Math.min(2,window.devicePixelRatio||1);
 if(cw===w&&ch===h&&pixel===d&&cache)return;
 cw=w;ch=h;pixel=d;cv.width=Math.round(w*d);cv.height=Math.round(h*d);cx.setTransform(d,0,0,d,0,0);
 cache=buildScene();
 const b=G.bird;b.x=cw*.29;b.ty=altY(G.alt);b.y=b.ty;
 for(const r of G.rings)r.y=altY(r.a);
 if(!document.hidden&&activeFlight()&&!raf)draw(0);
}
function configureScene(variant,level){
 scenery=variant;artLevel=level;
 themeId=variant.base;
 theme=Object.assign({},THEMES[themeId],{sky:variant.sky});
 const root=document.documentElement;
 root.style.setProperty('--paper',theme.paper);root.style.setProperty('--ink',theme.ink);
 root.style.setProperty('--accent',theme.accent);root.style.setProperty('--pop',theme.pop);
 $('sceneTitle').textContent=variant.scene;
 $('sceneUnit').textContent=variant.title;
 cache=null;resize();
}
function unitProps(c,w,h){
 if(!scenery)return;
 band(c,w,h,8,scenery.ground||theme.ground);
 for(let i=0;i<3;i++){
  const x=w*(.19+i*.32),y=h-19-(i%2)*9;
  c.save();c.translate(x,y);c.scale(.78,.78);
  const detail=DETAILS[scenery.prop];
  if(detail)detail(c);
  c.restore();
 }
 if(artLevel===4){
  cloud(c,w*.25,56,.7,'#4e539892');cloud(c,w*.67,73,.63,'#4e539888');
  shape(c,[w*.28,56,w*.275,70,w*.287,68,w*.279,83,w*.303,64,w*.288,65],'#ffe483');
 }
}
function drawUnitGate(c){
 theme.hoop(c);
 const style=scenery&&scenery.gate;
 if(style==='book'){
  shape(c,[-14,-34,0,-30,14,-34,14,-23,0,-20,-14,-23],'#fff2ae','#83627c');
  line(c,0,-30,0,-20,'#83627c',1);
 }else if(style==='heart'){
  disc(c,-5,-29,5,'#ff8da0');disc(c,5,-29,5,'#ff8da0');shape(c,[-10,-28,10,-28,0,-16],'#ff8da0');
 }else if(style==='leaf'){
  oval(c,-13,-30,7,4,'#b3e692');oval(c,13,-30,7,4,'#b3e692');
 }else if(style==='star')star(c,0,-30,10,'#ffdc75');
 else if(style==='flower')flower(c,0,-32,5,'#ff9ab5');
}
const DETAILS={
 school(c){roof(c,0,-4,'#977ca6','#ffe09e',.72);line(c,17,-37,17,-54,'#554970',2);shape(c,[17,-53,34,-49,17,-44],'#f690a4');},
 home(c){roof(c,0,0,'#9c5868','#f4ba82',.6);},
 friends(c){for(let i=-1;i<=1;i++){disc(c,i*14,-22-(i%2)*6,6,'#ffc78f');round(c,i*14-6,-15-(i%2)*6,12,17,5,i===0?'#a098e1':'#dc837f');}},
 peak(c){shape(c,[-24,0,-5,-33,4,-14,14,-28,26,0],'#83aab9','#477c8a');shape(c,[-11,-22,-5,-33,1,-23],'#e9f9e9');},
 lantern(c){line(c,0,-42,0,-1,'#7a5746',2);lantern(c,-8,-32,8);lantern(c,9,-26,7);},
 kite(c){shape(c,[-5,-30,7,-39,18,-27,7,-16],'#f3a184','#765e9d');line(c,7,-16,-3,0,'#e4d0a8',2);},
 heart(c){disc(c,-7,-21,9,'#f58c99');disc(c,7,-21,9,'#f58c99');shape(c,[-16,-19,16,-19,0,0],'#f58c99');},
 tree(c){line(c,0,-19,0,0,'#967052',4);disc(c,0,-29,14,'#a9cc85');disc(c,-8,-20,8,'#7daa70');},
 music(c){line(c,3,-28,3,-6,'#edb1db',4);line(c,3,-28,15,-23,'#edb1db',4);oval(c,-2,-6,7,4,'#ffd57f');},
 bowl(c){oval(c,0,-12,19,10,'#d67780');oval(c,0,-17,19,6,'#ffe0a0');line(c,5,-16,16,-32,'#eedabc',2);line(c,9,-16,23,-31,'#eedabc',2);},
 hut(c){roof(c,-8,-1,'#a57b61','#d5b480',.58);line(c,-3,0,-3,-15,'#634d45',2);},
 metro(c){round(c,-26,-19,52,20,8,'#7de2e4');round(c,-19,-15,37,7,3,'#394d7d');disc(c,18,-5,3,'#f4cf87');},
 archive(c){round(c,-18,-31,33,31,3,'#e2b785');for(let i=0;i<3;i++)line(c,-11,-23+7*i,8,-23+7*i,'#985d69',2);},
 fish(c){fish(c,0,-22,'#f6b991',1.15);coral(c,-18,0,'#de8eaa');}
};
function backdrop(dx){
 if(eco){cx.drawImage(cache.still,0,0,cw,ch);return;}
 cx.drawImage(cache.sky,0,0,cw,ch);
 wrapLayer(cache.far,dx*.12);wrapLayer(cache.mid,dx*.27);wrapLayer(cache.near,dx*.53);
}
function wrapLayer(img,offset){
 const x=Math.round(((offset%cw)+cw)%cw);
 cx.drawImage(img,-x,0,cw,ch);
 if(x)cx.drawImage(img,cw-x,0,cw,ch);
}
function ring(r){
 const large=G.effective===1?1.14:1;
 const y=r.y+(!eco&&G.effective>=3?Math.sin(visualTime*1.8)*6:0);
 cx.drawImage(cache.portal,r.x-43*large,y-51*large,86*large,102*large);
 if(r.hit===true)star(cx,r.x,r.y,11,'#fff0a8');
 else if(r.hit===false){line(cx,r.x-6,r.y-6,r.x+6,r.y+6,'#ffd2c6',3);line(cx,r.x+6,r.y-6,r.x-6,r.y+6,'#ffd2c6',3);}
}
let mood='idle',moodUntil=0;
function bird(b,t){
 const bob=eco?0:Math.sin(t*3)*2.2,tilt=eco?0:Math.max(-.32,Math.min(.32,(b.y-b.ty)*.024));
 const face=performance.now()<moodUntil?mood:'idle';
 cx.save();cx.translate(b.x,b.y+bob);cx.rotate(tilt);
 oval(cx,-20,4+(eco?0:Math.sin(b.flap)*4),9,6,'#f4aa69');oval(cx,20,4-(eco?0:Math.sin(b.flap)*4),9,6,'#f4aa69');
 if(G.effective>=4){
  const flap=eco?0:Math.sin(b.flap)*4,reach=G.effective===5?35:27;
  oval(cx,-reach/1.35,2+flap,reach/1.7,8,'#f3ce8d');
  oval(cx,reach/1.35,2-flap,reach/1.7,8,'#f3ce8d');
 }
 cx.drawImage(cache.mam,-45,-47,90,90);
 if(G.effective===2)line(cx,0,-14,1,-22,'#458362',2);
 if(G.effective>=3)flower(cx,11,-18,G.effective===5?5:4,'#f0839b');
 const blink=!eco&&t%4.4>4.23;
 if(blink||face==='happy'){
  line(cx,-12,0,-5,0,'#2d344a',2);line(cx,5,0,12,0,'#2d344a',2);
 }else{oval(cx,-8,-1,1.8,3.2,'#27324c');oval(cx,8,-1,1.8,3.2,'#27324c');}
 if(face==='oops')oval(cx,0,8,3,4,'#773f52');
 else {cx.beginPath();cx.moveTo(-6,7);cx.quadraticCurveTo(0,face==='happy'?18:13,6,7);cx.strokeStyle='#613b4c';cx.lineWidth=2;cx.stroke();}
 const item=G.accessory||0;
 if(item===1){shape(cx,[-19,-11,-4,-22,16,-11,-2,-8],'#aee58c','#4d6251');}
 else if(item===2){line(cx,-13,13,15,13,'#e87c9b',5);line(cx,12,13,21,20,'#e87c9b',4);}
 else if(item===3)THEMES.ocean.gear(cx);
 else if(item===4){shape(cx,[12,7,34,15,16,23],'#a485e5','#534b83');}
 else if(item===5){shape(cx,[-13,-10,-16,-21,-6,-16,2,-24,8,-16,17,-20,13,-10],'#ffe17c','#8c674a');}
 else theme.gear(cx);
 cx.restore();
}
function altimeter(){
 const x=21,y=altY(4)-9,hh=altY(0)-y+12;
 round(cx,x-10,y,20,hh,10,'#14204478');
 for(let i=0;i<5;i++)disc(cx,x,altY(i),i===G.alt?5:2.2,i===G.alt?'#ffdc72':'#ffffffa0');
}
const particles=Array.from({length:48},()=>({life:0,x:0,y:0,vx:0,vy:0,size:0,kind:'',color:''}));
const colors=['#ffd068','#fa86ab','#b5f0b4','#9dd9ff','#d7b1ff'];
function burst(x,y,n,kind){
 if(eco)return;
 let made=0;
 for(const p of particles){
  if(made>=n)break;
  if(p.life>0)continue;
  const confetti=kind==='confetti';
  p.x=x;p.y=y;p.vx=(Math.random()-.5)*(confetti?230:105);
  p.vy=(Math.random()-.75)*(confetti?266:150);
  p.size=2+Math.random()*5;p.life=confetti?1.35:.62+Math.random()*.24;
  p.kind=kind;p.color=colors[made%colors.length];made++;
 }
}
function paintAir(t){
 for(let i=0;i<12;i++){
  const x=((i*89.3+Math.sin(t*.73+i)*13+t*(theme.air==='butterfly'?13:7))%cw+cw)%cw;
  const y=((i*41.3+t*(theme.air==='bubble'?-19:13))%ch+ch)%ch;
  if(theme.air==='petal')oval(cx,x,y,2.7,4.5,'#f588a88a');
  else if(theme.air==='bokeh')disc(cx,x,y,2+i%4,'#edb1fa55');
  else if(theme.air==='bubble')oval(cx,x,y,2+i%4,2+i%4,'#d3fcf99c',1.2);
  else {const s=1.5+Math.abs(Math.sin(t*7+i))*3;oval(cx,x-s,y,s,2,'#f6bc76');oval(cx,x+s,y,s,2,'#f2a292');}
 }
}
function frameParticles(dt){
 if(eco)return;
 for(const p of particles){
  if(p.life<=0)continue;
  p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=150*dt;p.life-=dt;
 }
}
let visualTime=0;
function draw(t){
 visualTime=t;
 if(!cache)return;
 backdrop(G.off);
 if(!eco)paintAir(t);
 for(const r of G.rings)ring(r);
 altimeter();bird(G.bird,t);
 if(!eco)for(const p of particles){
  if(p.life<=0)continue;
  cx.globalAlpha=Math.min(1,p.life*2);
  if(p.kind==='dust')disc(cx,p.x,p.y,p.size,'#ead8a7');
  else if(p.kind==='confetti'){cx.fillStyle=p.color;cx.fillRect(p.x,p.y,p.size,p.size*.7);}
  else star(cx,p.x,p.y,p.size,p.color);
 }
 cx.globalAlpha=1;
}

