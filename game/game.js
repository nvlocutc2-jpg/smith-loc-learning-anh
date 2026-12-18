'use strict';
const G={state:'map',grade:6,unit:1,mode:'test',base:1,effective:1,alt:3,stars:0,right:0,asked:0,streak:0,streakWrong:0,wrong:[],off:0,rings:[],bird:{x:0,y:0,ty:0,flap:0},accessory:0};
const dataCache=new Map(),imageCache=new Map(),jobTimers=new Set();
const QUESTION_TYPES={pic:'Nhìn hình chọn từ',vi:'Chọn từ đúng nghĩa',listen:'Nghe chọn hình',fill:'Điền từ vào câu',type:'Nhìn hình gõ từ',spell:'Sắp xếp chữ cái',hearType:'Nghe rồi gõ từ'};
let progress=cleanProgress(null),view='mapScreen',epoch=0,lastFrame=0,lastPaint=0,muted=false,audioContext;
function box(tag,text,css){
 const node=document.createElement(tag);
 if(text!==undefined)node.textContent=text;
 if(css)node.className=css;
 return node;
}
function clear(node){while(node.firstChild)node.removeChild(node.firstChild);}
function activeFlight(){return view==='gameScreen';}
function show(screen){
 view=screen;
 document.documentElement.classList.toggle('playing',screen==='gameScreen');
 document.documentElement.classList.remove('typing-answer');
 for(const name of ['mapScreen','readyScreen','gameScreen','resultScreen'])$(name).hidden=name!==screen;
 if(screen!=='gameScreen')stopFrame();
 window.scrollTo(0,0);
}
function resetJobs(){
 epoch++;
 for(const task of jobTimers)clearTimeout(task);
 jobTimers.clear();
}
function later(delay,fn){
 const token=epoch;
 const timer=setTimeout(()=>{jobTimers.delete(timer);if(epoch===token)fn();},delay);
 jobTimers.add(timer);
}
function savedRecord(){return progress.units[G.grade+'-'+G.unit]||{stars:0,best:0,practice:0};}
function availableAccessory(){return Math.max(1,...[6,7,8,9].map(g=>progress.levels[g]||1));}
function updateGear(){
 const picker=$('gear');clear(picker);picker.add(new Option('Theo cảnh',0));
 for(let n=1;n<=availableAccessory();n++)picker.add(new Option(ACCESSORIES[n-1],n));
 picker.value=String(progress.accessory);
}
function renderMap(message=''){
 clear($('stations'));updateGear();
 for(const button of $('grades').children)button.setAttribute('aria-pressed',String(Number(button.dataset.grade)===G.grade));
 for(let i=1;i<=7;i++){
  const key=G.grade+'-'+i,record=progress.units[key],stars=record?record.stars:0;
  const unlocked=isUnlocked(progress,G.grade,i,$('teacherOpen').checked);
  const info=UNITS[key];
  const station=box('button',undefined,'station');station.type='button';station.disabled=!unlocked;
  station.dataset.unit=i;
  station.appendChild(box('span',unlocked?(i===7?'🏁':String(i)):'🔒','station-id'));
  const label=box('span',undefined,'station-name');
  label.appendChild(box('span',i===7?'Chặng tổng kết':'Unit '+i+' · '+info.title));
  label.appendChild(box('span',i===7?'15 câu · ôn cả 6 Unit':info.scene+' · Cấp '+Math.min(i,5),'station-scene'));
  station.appendChild(label);station.appendChild(box('span','★'.repeat(stars)+'☆'.repeat(3-stars),'station-stars'));
  station.setAttribute('aria-label',label.textContent+' · '+stars+' sao'+(unlocked?'':' · đang khóa'));
  station.onclick=()=>openUnit(i);
  const row=box('li');row.appendChild(station);$('stations').appendChild(row);
 }
 $('mapMessage').textContent=message;
}
function returnMap(){
 resetJobs();G.state='map';if(window.speechSynthesis)window.speechSynthesis.cancel();
 show('mapScreen');renderMap();
}
function openUnit(unit){
 if(!isUnlocked(progress,G.grade,unit,$('teacherOpen').checked))return;
 G.unit=unit;G.state='ready';show('readyScreen');
 const info=UNITS[G.grade+'-'+unit];
 const tier=Math.min(unit,5);
 $('readyTitle').textContent=unit===7?'Chặng tổng kết · Lớp '+G.grade:'Unit '+unit+' · '+info.title;
 $('readyText').textContent=(unit===7?'15 câu từ 6 Unit':info.scene)+' · Cấp '+tier+' '+LEVELS[tier-1].name;
 $('testTitle').textContent=unit===7?'Tổng kết · 15 câu':'Unit test · 10 câu';
 $('loadStatus').textContent='';
 const challenge=document.querySelector('[data-mode=challenge]');
 challenge.hidden=unit===7||!savedRecord().stars;
 challenge.querySelector('b').textContent=tier===5?'Thử thách lại · Cấp 5':'Thử thách lại · Cấp '+(tier+1);
 document.querySelector('[data-mode=practice]').hidden=unit===7;
}
async function loadUnit(grade,unit){
 const key=grade+'-'+unit;
 if(!dataCache.has(key))dataCache.set(key,(async()=>{
  const response=await fetch('./data/g'+grade+'u'+unit+'.json');
  if(!response.ok)throw Error('Không tải được dữ liệu Unit '+unit+'.');
  const data=await response.json();
  if(!Array.isArray(data)||data.length<4)throw Error('Dữ liệu Unit '+unit+' chưa đầy đủ.');
  return data;
 })());
 try{return await dataCache.get(key);}catch(error){dataCache.delete(key);throw error;}
}
async function start(mode){
 if(view!=='readyScreen'||G.state==='loading')return;
 resetJobs();const token=epoch,grade=G.grade,unit=G.unit;
 G.state='loading';$('loadStatus').textContent='Đang chuẩn bị từ vựng…';
 const lock=mode!=='practice'?Number($('teacherLevel').value):0;
 const base=lock||Math.min(5,unit+(mode==='challenge'?1:0));
 try{
  let main,groups=null,review=[];
  if(unit===7){
   const all=await Promise.all([1,2,3,4,5,6].map(i=>loadUnit(grade,i)));
   groups=all;main=[].concat(...all);
  }else{
   main=await loadUnit(grade,unit);
   if(base>=3&&unit>1){
    const past=await Promise.all(Array.from({length:unit-1},(_,i)=>loadUnit(grade,i+1)));
    review=[].concat(...past);
   }
  }
  if(epoch!==token)return;
  progress.levels[grade]=Math.max(progress.levels[grade]||1,base);
  const accessory=progress.accessory;
  Object.assign(G,{state:'fly',mode,base,effective:base,locked:!!lock,total:unit===7?15:10,alt:3,stars:0,right:0,asked:0,streak:0,streakWrong:0,wrong:[],off:0,rings:[],cur:null,accessory,sourceWords:main.concat(review),plan:makePlan(main,review,base,unit===7,groups)});
  for(const p of particles)p.life=0;
  show('gameScreen');
  const info=UNITS[grade+'-'+unit]||Object.assign({},UNITS[grade+'-6'],{scene:'Chặng tổng kết',title:'Lớp '+grade});
  configureScene(info,base);
  G.bird.x=cw*.29;G.bird.y=G.bird.ty=altY(3);
  spawnGate();ensureFrame();
  saveProgress(progress);
 }catch(error){
  if(epoch!==token)return;
  G.state='ready';$('loadStatus').textContent=error.message+' Hãy thử lại hoặc mở trò chơi qua GitHub Pages.';
 }
}
function audioWord(word){
 if(muted||document.hidden||!window.speechSynthesis)return;
 try{
  window.speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(word);
  u.lang='en-US';u.rate=.85;window.speechSynthesis.speak(u);
 }catch(error){}
}
function tone(correct){
 if(muted||document.hidden)return;
 try{
  const Audio=window.AudioContext||window.webkitAudioContext;if(!Audio)return;
  audioContext=audioContext||new Audio();
  if(audioContext.state==='suspended')audioContext.resume().catch(()=>{});
  const time=audioContext.currentTime,osc=audioContext.createOscillator(),gain=audioContext.createGain();
  osc.frequency.setValueAtTime(correct?520:390,time);
  osc.frequency.exponentialRampToValueAtTime(correct?1020:160,time+.2);
  gain.gain.setValueAtTime(.085,time);gain.gain.exponentialRampToValueAtTime(.001,time+.22);
  osc.connect(gain);gain.connect(audioContext.destination);osc.start(time);osc.stop(time+.25);
 }catch(error){}
}
function imagesFor(q){
 if(q.kind==='listen')return q.options.map(w=>w.img);
 if(q.kind==='pic'||q.kind==='type')return [q.word.img];
 return [];
}
function imageReady(url,priority){
 if(!url)return Promise.resolve(false);
 if(!imageCache.has(url)){
  const request=new Promise(resolve=>{
   const image=new Image();
   const timer=setTimeout(()=>resolve(false),3000);
   const done=value=>{clearTimeout(timer);image.onload=image.onerror=null;resolve(value);};
   image.onload=()=>done(image.naturalWidth>0);
   image.onerror=()=>done(false);
   if('fetchPriority'in image)image.fetchPriority=priority?'high':'low';
   image.src=url;
  });
  imageCache.set(url,request);
  if(imageCache.size>28)imageCache.delete(imageCache.keys().next().value);
 }
 return imageCache.get(url);
}
function preparePictures(q,priority){return Promise.all(imagesFor(q).map(url=>imageReady(url,priority))).then(values=>values.every(Boolean));}
function spawnGate(){
 G.state='fly';
 clear($('qBody'));$('qBody').textContent='Mầm đang bay tới cổng tiếp theo…';
 clear($('qOpts'));$('qOpts').className='opts';$('toast').textContent='';$('float').hidden=true;$('wind').className='wind off';
 const goal=Math.min(4,G.alt+1);
 G.rings=[{x:Math.min(cw+50,G.bird.x+220),y:altY(goal),a:goal,hit:null,passed:false}];
 G.cur=G.plan.at(G.asked,G.effective);
 G.images=preparePictures(G.cur,true);
 for(let i=1;i<=2;i++)if(G.mode==='practice'||G.asked+i<G.total)preparePictures(G.plan.at(G.asked+i,G.effective),false);
 hud();
}
function hud(){
 $('hStar').textContent='⭐ '+G.stars+' · Bậc '+G.alt;
 $('hProg').textContent=G.mode==='practice'?'Đúng '+G.right+' · Kỷ lục '+savedRecord().practice:'Câu '+Math.min(G.total,G.asked+(G.state==='ask'||G.state==='loadingQuestion'?1:0))+'/'+G.total;
 $('qNum').textContent=G.mode==='practice'?'Câu '+(G.asked+1):(G.asked+1)+'/'+G.total;
}
async function ask(){
 G.state='loadingQuestion';hud();
 const token=epoch,q=G.cur,loaded=await G.images;
 if(token!==epoch||G.state!=='loadingQuestion')return;
 if(!loaded)G.cur=makeQuestion(q.word,'vi',q.level,G.sourceWords);
 renderQuestion(!loaded);
}
function img(url,label){
 const node=box('img');node.alt=label||'';node.src=url;node.decoding='async';return node;
}
function keepAnswerVisible(){
 const input=document.activeElement;
 const viewport=window.visualViewport;
 if(!activeFlight()||!input||!viewport||!input.closest('.answer-entry'))return;
 const form=input.parentElement;
 const rect=form.getBoundingClientRect(),top=viewport.offsetTop,bottom=top+viewport.height;
 if(rect.bottom>bottom-6)window.scrollBy(0,Math.ceil(rect.bottom-bottom+6));
 else if(rect.top<top+6)window.scrollBy(0,Math.floor(rect.top-top-6));
}
if(window.visualViewport){
 window.visualViewport.addEventListener('resize',keepAnswerVisible);
}
function renderQuestion(fallback){
 const q=G.cur,spec=LEVELS[q.level-1];
 G.state='ask';G.t0=performance.now();G.deadline=spec.deadline?G.t0+spec.deadline*1000:0;
 document.documentElement.classList.remove('typing-answer');
 clear($('qBody'));clear($('qOpts'));$('qOpts').className=q.kind==='listen'?'opts pics':'opts';
 $('qType').textContent=QUESTION_TYPES[q.kind];hud();
 $('wind').className='wind';void $('wind').offsetWidth;$('wind').style.setProperty('--wind-time',spec.wind+'s');$('wind').classList.add('go');
 G.timeLabel=-1;
 if(fallback)$('toast').textContent='Ảnh chưa tải được. Câu này chuyển sang chọn từ theo nghĩa.';
 const body=$('qBody');
 function listen(){
  const button=box('button','🔊 Nghe từ','listen');button.type='button';button.onclick=()=>audioWord(q.word.en);
  body.appendChild(button);
  later(120,()=>{if(G.state==='ask'&&G.cur===q)audioWord(q.word.en);});
 }
 if(q.kind==='pic'||q.kind==='type'){
  const picture=img(q.word.img,'Hình minh họa câu hỏi');picture.className='qpic';body.appendChild(picture);
  picture.onerror=()=>{if(G.state==='ask'&&G.cur===q){G.cur=makeQuestion(q.word,'vi',q.level,G.sourceWords);renderQuestion(true);}};
 }else if(q.kind==='listen'||q.kind==='hearType')listen();
 else body.appendChild(box('p',q.kind==='fill'?q.gap:q.kind==='spell'?q.word.vi:'“'+q.word.vi+'”',q.kind==='fill'?'qsent':'qbig'));
 if(q.kind==='type'||q.kind==='hearType'){
  const form=box('form',undefined,'answer-entry'),input=box('input');input.type='text';input.autocomplete='off';input.autocapitalize='none';input.spellcheck=false;
  input.placeholder='Gõ từ tiếng Anh';input.setAttribute('aria-label','Gõ từ tiếng Anh');
  input.addEventListener('focus',()=>{
   document.documentElement.classList.add('typing-answer');
   requestAnimationFrame(keepAnswerVisible);
  });
  input.addEventListener('blur',()=>{
   document.documentElement.classList.remove('typing-answer');
   if(activeFlight())requestAnimationFrame(resize);
  });
  const submit=box('button','Trả lời','act');submit.type='submit';
  form.appendChild(input);form.appendChild(submit);form.onsubmit=e=>{e.preventDefault();if(input.value.trim())answer(input.value);};
  $('qOpts').appendChild(form);
 }else if(q.kind==='spell'){
  const shown=box('div','Chọn chữ cái theo thứ tự','spell-written'),pieces=box('div',undefined,'spell-pieces'),controls=box('div',undefined,'spell-controls'),chosen=[];
  const paint=()=>{shown.textContent=chosen.length?chosen.map(b=>b.textContent).join(''):'Chọn chữ cái theo thứ tự';};
  for(const letter of q.letters){
   const button=box('button',letter,'opt');button.type='button';
   button.onclick=()=>{if(G.state!=='ask')return;chosen.push(button);button.disabled=true;paint();};
   pieces.appendChild(button);
  }
  const undo=box('button','← Xóa chữ cuối','act alt'),submit=box('button','Trả lời','act');
  undo.onclick=()=>{const last=chosen.pop();if(last)last.disabled=false;paint();};
  submit.onclick=()=>{if(chosen.length)answer(chosen.map(b=>b.textContent).join(''));};
  controls.appendChild(undo);controls.appendChild(submit);
  $('qOpts').appendChild(shown);$('qOpts').appendChild(pieces);$('qOpts').appendChild(controls);
 }else for(const option of q.options){
  const button=box('button',undefined,q.kind==='listen'?'opt pic':'opt');button.type='button';
  if(q.kind==='listen'){
   const picture=img(option.img,'');picture.onerror=()=>{if(G.state==='ask'&&G.cur===q){G.cur=makeQuestion(q.word,'vi',q.level,G.sourceWords);renderQuestion(true);}};
   button.setAttribute('aria-label','Hình '+($('qOpts').children.length+1));button.appendChild(picture);
  }else button.textContent=option.en;
  button.dataset.wordId=option.id;button.onclick=()=>answer(option.en,button);$('qOpts').appendChild(button);
 }
 updateClock(performance.now());
}
function updateClock(now){
 if(G.state!=='ask')return;
 const seconds=G.deadline?Math.max(0,Math.ceil((G.deadline-now)/1000)):0;
 if(G.timeLabel!==seconds){G.timeLabel=seconds;$('levelsInfo').textContent='Cấp '+G.cur.level+' · '+LEVELS[G.cur.level-1].name+(G.deadline?' · Còn '+seconds+' giây':'');}
 if(G.deadline&&now>=G.deadline)answer('',null,true);
}
function answer(value,button,timedOut=false){
 if(G.state!=='ask')return;
 const now=performance.now(),q=G.cur;
 timedOut=timedOut||Boolean(G.deadline&&now>=G.deadline);
 const correct=!timedOut&&correctAnswer(q,value);
 const fast=correct&&now-G.t0<LEVELS[q.level-1].wind*1000;
 G.state='feedback';G.asked++;
 document.documentElement.classList.remove('typing-answer');
 for(const item of $('qOpts').querySelectorAll('button,input')){
  item.disabled=true;
  if(item.dataset.wordId===q.word.id)item.classList.add('ok');
 }
 $('wind').className='wind off';
 const portal=G.rings[0];portal.hit=correct;
 mood=correct?'happy':'oops';moodUntil=now+1080;
 const mark=$('float');mark.hidden=true;void mark.offsetWidth;
 mark.className='float-feedback'+(correct?'':' oops');
 if(correct){
  G.right++;G.streak++;G.alt=Math.min(4,G.alt+1);G.stars+=fast?2:1;
  mark.textContent='+1 ⭐'+(fast?' · +1 gió xuôi':'')+(G.streak>=2?' · Combo ×'+G.streak:'');
  $('toast').textContent='Đúng rồi!';burst(G.bird.x,G.bird.y,12,'spark');
 }else{
  if(button)button.classList.add('bad');
  G.alt=Math.max(0,G.alt-1);G.streak=0;
  G.wrong.push({word:q.word,value:timedOut?'Hết giờ':value,kind:q.kind});
  mark.textContent=timedOut?'Hết giờ · xuống 1 bậc':'Ối! Xuống 1 bậc';
  $('toast').textContent='Đáp án: '+q.word.en+' · '+q.word.vi;
  if(!eco){const stage=$('stage');stage.classList.remove('impact');void stage.offsetWidth;stage.classList.add('impact');burst(G.bird.x,G.bird.y+10,9,'dust');}
 }
 mark.hidden=false;$('toast').className='toast '+(correct?'ok':'bad');
 G.bird.ty=altY(G.alt);tone(correct);hud();
 nextDifficulty(G,correct,G.locked);
 later(correct?950:1580,()=>{
  if(G.mode==='practice'&&G.alt===0){finishGame();return;}
  G.state='pass';
 });
}
async function finishGame(){
 if(G.state==='result')return;
 G.state='result';
 const token=epoch,key=G.grade+'-'+G.unit,record=savedRecord();
 const stars=G.mode==='practice'?0:scoreStars(G.right,G.total);
 const newBest=G.mode==='practice'&&G.right>record.practice;
 if(G.mode==='practice')record.practice=Math.max(G.right,record.practice);
 else {record.stars=Math.max(record.stars,stars);record.best=Math.max(record.best,G.right);}
 progress.units[key]=record;
 show('resultScreen');
 const area=$('res');clear(area);
 const displayed=G.mode==='practice'?Math.max(1,scoreStars(G.right,G.asked)):stars;
 area.appendChild(box('div','★'.repeat(displayed)+'☆'.repeat(3-displayed),'res-star'));
 area.appendChild(box('span',G.mode==='practice'?(newBest?'Kỷ lục mới':'Hoàn thành lượt bay'):stars?'Qua trạm':'Chưa qua trạm','res-badge'));
 area.appendChild(box('div',G.right+'/'+G.asked+' câu đúng','big'));
 area.appendChild(box('p',G.mode==='practice'?'Kỷ lục: '+record.practice+' câu đúng · '+G.stars+' sao gió':'Điểm '+(10*G.right/G.total).toFixed(1).replace('.',',')+' · '+G.stars+' sao gió','sub'));
 clear($('wrongBox'));
 $('wrongBox').appendChild(box('h3',G.wrong.length?'Ôn lại câu sai':'Không có câu sai'));
 for(const miss of G.wrong){
  const row=box('div',undefined,'wrong'),label=box('div');
  if(miss.word.img){
   const image=box('img');image.alt='';image.loading='lazy';image.decoding='async';
   image.onerror=()=>{image.hidden=true;};image.src=miss.word.img;row.appendChild(image);
  }
  label.appendChild(box('b',miss.word.en+' · '+miss.word.vi));
  label.appendChild(box('span','Bạn trả lời: '+(miss.value||'—')));
  row.appendChild(label);$('wrongBox').appendChild(row);
 }
 if(stars===3||newBest){
  tone(true);
  if(!eco){
   const confetti=box('div',undefined,'result-sprinkles');confetti.setAttribute('aria-hidden','true');
   for(let i=0;i<18;i++){
    const piece=box('i');piece.style.setProperty('--x',Math.round(Math.cos(i*2.399)*140)+'px');
    piece.style.setProperty('--y',Math.round(Math.sin(i*2.399)*80)+'px');
    piece.style.background=colors[i%colors.length];confetti.appendChild(piece);
   }
   area.appendChild(confetti);
   setTimeout(()=>{if(confetti.parentNode)confetti.parentNode.removeChild(confetti);},650);
  }
 }
 if(!(await saveProgress(progress))&&token===epoch)area.appendChild(box('p','Trình duyệt chưa cho phép lưu tiến độ.','note'));
}
function stopFrame(){if(raf)cancelAnimationFrame(raf);raf=0;lastFrame=lastPaint=0;frameMs=frameCount=0;}
function ensureFrame(){if(!raf&&activeFlight()&&!document.hidden)raf=requestAnimationFrame(frame);}
function useLite(){
 const flag=motion.matches||lowDevice||slowMs>=2000;
 if(flag)document.documentElement.setAttribute('data-lite','');
 else document.documentElement.removeAttribute('data-lite');
 if(flag!==eco){eco=flag;for(const p of particles)p.life=0;if(activeFlight()){cache=null;resize();}}
}
function frame(now){
 raf=0;if(document.hidden||!activeFlight())return;
 const gap=lastFrame?now-lastFrame:0;lastFrame=now;
 frameMs+=gap;frameCount+=gap?1:0;
 if(frameMs>=500){
  fps=Math.round(frameCount*1000/frameMs);
  slowMs=fps<40?slowMs+frameMs:(eco&&slowMs>=2000?slowMs:0);
  frameMs=frameCount=0;useLite();
 }
 if(eco&&lastPaint&&now-lastPaint<1000/30){ensureFrame();return;}
 const dt=Math.min(.06,lastPaint?(now-lastPaint)/1000:1/60);lastPaint=now;
 updateClock(now);
 const b=G.bird,ringItem=G.rings[0];
 b.flap+=dt*10;b.y+=(b.ty-b.y)*Math.min(1,dt*7);
 const speed=G.state==='fly'||G.state==='pass'?153:0;
 if(!eco)G.off+=speed*dt;
 if(ringItem){
  ringItem.x-=speed*dt;
  if(G.state==='fly'&&ringItem.x<=b.x+106)ask();
  if(G.state==='pass'&&ringItem.x<b.x-45){
   if(G.mode!=='practice'&&G.asked>=G.total){finishGame();return;}
   spawnGate();
  }
 }
 frameParticles(dt);draw(now/1000);ensureFrame();
}
for(let i=1;i<=5;i++)$('teacherLevel').add(new Option('Cấp '+i+' · '+LEVELS[i-1].name,i));
for(const button of $('grades').children)button.onclick=()=>{G.grade=Number(button.dataset.grade);renderMap();};
$('teacherOpen').onchange=()=>renderMap();
$('gear').onchange=async()=>{progress.accessory=Number($('gear').value);if(!(await saveProgress(progress)))$('mapMessage').textContent='Trình duyệt chưa cho phép lưu phụ kiện.';};
for(const button of document.querySelectorAll('.back-map'))button.onclick=returnMap;
for(const button of document.querySelectorAll('[data-mode]'))button.onclick=()=>start(button.dataset.mode);
$('again').onclick=()=>openUnit(G.unit);
$('hMute').onclick=()=>{
 muted=!muted;if(muted&&window.speechSynthesis)window.speechSynthesis.cancel();
 $('hMute').textContent=muted?'🔇':'🔊';$('hMute').setAttribute('aria-label',muted?'Bật âm thanh':'Tắt âm thanh');
};
document.addEventListener('visibilitychange',()=>{if(document.hidden){stopFrame();if(window.speechSynthesis)window.speechSynthesis.cancel();}else ensureFrame();});
addEventListener('resize',()=>{if(activeFlight())resize();});
if(motion.addEventListener)motion.addEventListener('change',useLite);else if(motion.addListener)motion.addListener(useLite);
loadProgress().then(data=>{progress=data;renderMap();});
useLite();
window.mamPerformance=()=>({fps,lite:eco,devicePixelRatio:pixel,particles:eco?0:12+particles.filter(p=>p.life>0).length});
