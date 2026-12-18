'use strict';
const $=id=>document.getElementById(id);
const LEVELS=[
 {name:'Mầm non',choices:3,wind:5,kinds:['pic','vi']},
 {name:'Lá non',choices:4,wind:5,kinds:['pic','vi','listen']},
 {name:'Cánh gió',choices:4,wind:4,kinds:['pic','vi','listen','fill']},
 {name:'Phi công',choices:4,wind:3,kinds:['pic','vi','listen','fill','type','spell']},
 {name:'Đại bàng',choices:4,wind:3,kinds:['pic','vi','listen','fill','type','spell','hearType'],deadline:20}
];
const ACCESSORIES=['Mũ lá','Khăn gió','Kính bay','Áo choàng','Vương miện'];
const PROGRESS_KEY='mam_progress_v1';
function cleanProgress(data){
 const result={version:1,units:{},levels:{},accessory:0};
 if(!data||data.version!==1)return result;
 for(const grade of [6,7,8,9]){
  const l=data.levels&&data.levels[grade];
  result.levels[grade]=Number.isInteger(l)&&l>=1&&l<=5?l:1;
  for(let i=1;i<=7;i++){
   const key=grade+'-'+i,row=data.units&&data.units[key];
   if(!row||typeof row!=='object')continue;
   const amount=(v,max)=>Number.isInteger(v)&&v>=0&&v<=max?v:0;
   result.units[key]={stars:amount(row.stars,3),best:amount(row.best,15),practice:amount(row.practice,Number.MAX_SAFE_INTEGER)};
  }
 }
 const max=Math.max(1,...Object.keys(result.levels).map(k=>result.levels[k]));
 if(Number.isInteger(data.accessory)&&data.accessory>=0&&data.accessory<=max)result.accessory=data.accessory;
 return result;
}
// Replace these two async adapter functions with google.script.run in a later version.
async function loadProgress(){
 try{return cleanProgress(JSON.parse(localStorage.getItem(PROGRESS_KEY)||'null'));}catch(error){return cleanProgress(null);}
}
async function saveProgress(data){
 try{localStorage.setItem(PROGRESS_KEY,JSON.stringify(cleanProgress(data)));return true;}catch(error){return false;}
}
function isUnlocked(progress,grade,unit,teacher){
 return teacher||unit===1||[...Array(unit-1)].every((_,i)=>{
  const earlier=progress.units[grade+'-'+(i+1)];
  return earlier&&earlier.stars>0;
 });
}
function scoreStars(right,total){return right===total?3:right*10>=total*9?2:right*10>=total*7?1:0;}
function norm(text){return String(text||'').normalize('NFC').toLowerCase().trim().replace(/\s+/g,' ');}
function shuffle(items){
 const a=items.slice();
 for(let i=a.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));const value=a[i];a[i]=a[k];a[k]=value;}
 return a;
}
function escaped(text){return text.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');}
function gapSentence(word){
 if(!word.ex||!word.en)return '';
 const pattern=new RegExp('(^|[^A-Za-z0-9])'+escaped(word.en)+'(?=$|[^A-Za-z0-9])','i');
 if(!pattern.test(word.ex))return '';
 return word.ex.replace(pattern,'$1______');
}
function typeGroup(type){
 const text=norm(type);
 if(/^(n\b|danh từ|cụm danh từ)/.test(text))return 'noun';
 if(/^(v\b|động từ|cụm động từ)/.test(text))return 'verb';
 if(/^(adj\b|tính từ)/.test(text))return 'adjective';
 if(/^(adv\b|trạng từ|cụm trạng từ)/.test(text))return 'adverb';
 return text;
}
function answerKey(text){return String(text||'').normalize('NFC').toLowerCase().replace(/[^\p{L}\p{M}\p{N}]/gu,'');}
const TYPED_ALIASES={"G6U4W15":["bustling"],"G6U5W07":["takepartin"],"G6U5W17":["sunscreen"],"G7U2W25":["suncream"],"G7U3W22":["joinin"],"U4W022":["giveaperformance"],"G8U6W00":["wayoflife"],"G9U2W13":["busy"],"G9U5W06":["perform"],"G9U6W01":["wayoflife"],"G9U6W22":["lifestyle"]};
function correctAnswer(q,value){
 if(q.kind==='type'||q.kind==='hearType'){
  const key=answerKey(value);
  return !!key&&(key===answerKey(q.word.en)||(TYPED_ALIASES[q.word.id]||[]).includes(key));
 }
 const clean=t=>q.kind==='spell'?norm(t).replace(/\s/g,''):norm(t);
 return clean(value)===clean(q.word.en);
}
function chooseDistractors(word,pool,kind,level,count){
 const usedEn=new Set([answerKey(word.en)]),usedVi=new Set([answerKey(word.vi)]),usedImages=new Set([word.img]);
 const group=typeGroup(word.type),head=norm(word.en).slice(0,2);
 const ranked=shuffle(pool).map(other=>{
  const term=norm(other.en),similarity=(term.slice(0,2)===head?3:0)+(term.split(' ').length===norm(word.en).split(' ').length?1:0);
  return {other,rank:(level>=3&&group&&typeGroup(other.type)===group?10:0)+(level>=4?similarity-Math.abs(term.length-word.en.length)*.15:0)};
 }).sort((a,b)=>b.rank-a.rank);
 const selected=[];
 for(const entry of ranked){
  const other=entry.other,en=answerKey(other.en),vi=answerKey(other.vi);
  if(!en||other.id===word.id||usedEn.has(en)||(vi&&usedVi.has(vi))||
     (kind==='listen'&&(!other.img||usedImages.has(other.img))))continue;
  usedEn.add(en);if(vi)usedVi.add(vi);if(other.img)usedImages.add(other.img);
  selected.push(other);
  if(selected.length>=count-1)break;
 }
 return shuffle([word].concat(selected));
}
function makeQuestion(word,kind,level,pool){
 const spec=LEVELS[level-1];
 const gap=kind==='fill'?gapSentence(word):'';
 if(kind==='fill'&&!gap)kind='vi';
 if((kind==='pic'||kind==='listen'||kind==='type')&&!word.img)kind='vi';
 const textEntry=kind==='type'||kind==='hearType'||kind==='spell';
 let options=textEntry?[]:chooseDistractors(word,pool,kind,level,spec.choices);
 if(kind==='listen'&&options.length<spec.choices){kind='vi';options=chooseDistractors(word,pool,kind,level,spec.choices);}
 let letters=kind==='spell'?shuffle(Array.from(word.en.replace(/\s/g,'').toLowerCase())):[];
 if(letters.length>1&&letters.join('')===norm(word.en).replace(/\s/g,''))letters=letters.slice(1).concat(letters[0]);
 return {word,kind,level,gap,options,letters};
}
function makePlan(main,review,base,final,groups){
 const firstUnits=final&&groups?shuffle(groups):[];
 const memory=new Map(),plan=[],used=new Set();
 let kinds=[];
 function prepare(index){
  while(plan.length<=index){
   const i=plan.length,old=!final&&base>=3&&review.length&&i%5===4,pool=old?review:main;
   const source=firstUnits[i]||pool;
   if(!kinds.length)kinds=shuffle(LEVELS[base-1].kinds);
   const kind=kinds.pop();
   const viable=kind==='fill'?source.filter(w=>gapSentence(w)):source;
   const allowed=viable.length?viable:source;
   let available=allowed.filter(w=>!used.has(w.id));
   if(!available.length){allowed.forEach(w=>used.delete(w.id));available=allowed;}
   const word=available[Math.floor(Math.random()*available.length)];
   used.add(word.id);plan.push({word,kind,pool});
  }
 }
 return {
  at(index,level){
   prepare(index);
   const key=index+':'+level;
   if(!memory.has(key)){
    const seed=plan[index],kinds=LEVELS[level-1].kinds;
    const kind=kinds.includes(seed.kind)?seed.kind:kinds[index%kinds.length];
    memory.set(key,makeQuestion(seed.word,kind,level,seed.pool));
    if(memory.size>20)memory.delete(memory.keys().next().value);
   }
   return memory.get(key);
  }
 };
}
function nextDifficulty(state,correct,locked){
 if(locked)return;
 if(correct){state.streakWrong=0;state.effective=state.base;}
 else if(++state.streakWrong>=3)state.effective=Math.max(1,state.base-1);
}
