{
const M=window.SkateModel,{LEVELS}=M;
const $=i=>document.getElementById(i);
const el=(t,c,txt)=>{const e=document.createElement(t);if(c)e.className=c;if(txt!=null)e.textContent=txt;return e};
const today=M.today;
const SHORT=['Learning','Once','Some','Most','Locked'];

// ---------- state ----------
const SEED={};
const OLDMAP={'Ollie':'a|reg|ollie|flat','Fakie ollie':'a|fakie|ollie|flat','Switch ollie':'a|switch|ollie|flat','Nollie':'a|nollie|ollie|flat','Fakie half cab':'a|fakie|bs-180|flat','Shove-it':'a|reg|bs-shove|flat','Fakie shove-it':'a|fakie|bs-shove|flat','Nollie bs shove-it':'a|nollie|bs-shove|flat','Fs shove-it':'a|reg|fs-shove|flat','Nollie fs shove-it':'a|nollie|fs-shove|flat','Switch fs shove-it':'a|switch|fs-shove|flat','Switch bs shove-it':'a|switch|bs-shove|flat','Fakie fs shove-it':'a|fakie|fs-shove|flat','Fs 180':'a|reg|fs-180|flat','Bs 180':'a|reg|bs-180|flat','Switch fs 180':'a|switch|fs-180|flat','Nollie bs 180':'a|nollie|bs-180|flat','Heelflip':'a|reg|heelflip|flat','Kickflip':'a|reg|kickflip|flat','Fakie heelflip':'a|fakie|heelflip|flat','Inward heelflip':'a|reg|inward-heel|flat','Fakie inward heelflip':'a|fakie|inward-heel|flat','Bs heelflip':'a|reg|bs-heel|flat','Half cab heelflip':'a|fakie|bs-heel|flat','Heelflip sex-change':'a|reg|heel-sex|flat','Varial flip':'a|reg|varial-flip|flat','Half cab kickflip':'a|fakie|bs-flip|flat','Fakie threeshove':'a|fakie|bs-360-shove|flat','Threeshove':'a|reg|bs-360-shove|flat','Nollie threeshove':'a|nollie|bs-360-shove|flat','Fakie bigspin':'a|fakie|bs-bigspin|flat','Switch fs bigspin':'a|switch|fs-bigspin|flat','Nollie bs bigspin':'a|nollie|bs-bigspin|flat','Bs bigspin':'a|reg|bs-bigspin|flat','50-50 on ledges':'g|5050|ledge','Boardslide on rails and cubes':'g|board|bar','Ollie down 4-stair':'a|reg|ollie|stairs','Basic coping tricks':'o|rock','Polejam':'o|polejam','Fs noseslide':'g|fsnose|ledge','Heelflip to fs nose':'x|Heelflip to fs noseslide'};
const fresh=()=>({less:[],v:2,cells:Object.fromEntries(Object.entries(SEED).map(([k,m])=>[k,{m}])),xp:0,skip:[],ladders:[],daily:null,session:{d:today(),keys:[]},games:0});
let S=fresh(),mode='solo',feel='',frames=[],sample=null,tts=null,db=null,uid=null,cloudReady=false;
try{const m=localStorage.getItem('spot.mode');if(['solo','session','film'].includes(m))mode=m}catch(e){}
try{const f=JSON.parse(localStorage.getItem('spot.feel')||'null');if(f&&f.d===today())feel=f.v||''}catch(e){}
function migrateOld(tricks,ladders,skip){const s=fresh();for(const t of tricks||[]){if(!t||!t.name)continue;const k=OLDMAP[t.name]||M.parse(t.name)||('x|'+t.name);s.cells[k]={...(s.cells[k]||{}),m:Math.max(0,Math.min(4,+t.level||0))}}
 if(Array.isArray(ladders))s.ladders=ladders;return s}
function normalize(s){if(!s||s.v!==2||typeof s.cells!=='object')return null;s.skip=s.skip||[];s.less=s.less||['freestyle'];s.ladders=s.ladders||[];s.xp=+s.xp||0;if(!s.session||s.session.d!==today())s.session={d:today(),keys:[]};return s}
try{const v2=normalize(JSON.parse(localStorage.getItem('spot.v2')||'null'));if(v2)S=v2;else{const old=JSON.parse(localStorage.getItem('spot.book')||'null');if(Array.isArray(old)&&old.length)S=migrateOld(old,JSON.parse(localStorage.getItem('spot.ladders')||'null'))}}catch(e){}

const st=k=>M.stats(S.cells[k]);
const lvl=k=>st(k).level;
const tracked=k=>lvl(k)>=0;
function met(r){if(r&&r.any)return r.any.some(met);return lvl(r[0])>=r[1]}
const isReady=k=>!tracked(k)&&!S.skip.includes(k)&&!M.easier(k,lvl)&&M.reqs(k).every(met);
let ALL=M.allKeys();
const keysAll=()=>[...new Set([...ALL,...Object.keys(S.cells)])];
const ready=()=>ALL.filter(isReady);
const STYLES=[['freestyle','Freestyle'],['oldschool','Footplants and no-complies'],['trans','Transition'],['ledges','Ledges and rails'],['street','Street: stairs, gaps, walls and poles'],['flat','Flat tricks']];
const liked=k=>!S.less.includes(M.style(k));
const rarely=list=>Math.random()<.1?list:list.filter(liked);
const interesting=k=>!/^a\|[a-z]+\|ollie\|/.test(k)&&M.diff(k)>=2;
const owned=(min=2)=>keysAll().filter(k=>lvl(k)>=min);
const reqText=r=>{const one=x=>{const l=lvl(x[0]);return`${M.name(x[0])}: ${l>=0?LEVELS[l]:'not yet'}${l>=x[1]?'':`, needs ${LEVELS[x[1]]}`}`};return r.any?r.any.map(one).join(' or '):one(r)};

// ---------- saving ----------
let saveTimer=null,saving=Promise.resolve();
function save(){try{localStorage.setItem('spot.v2',JSON.stringify(S))}catch(e){toast('This phone is out of space. That was not saved.')}
 if(!db||!uid||!cloudReady)return;clearTimeout(saveTimer);saveTimer=setTimeout(()=>{const snap=JSON.parse(JSON.stringify(S));saving=saving.then(()=>db.doc(`data/users/${uid}/skate2`).set(snap)).then(()=>{$('saveNote').textContent='Saved to your account.'}).catch(()=>{$('saveNote').textContent='Saved on this phone only for now.'})},600)}

// ---------- XP + toast ----------

const lvlOf=xp=>Math.floor(Math.sqrt(xp/120))+1,xpFor=l=>120*(l-1)**2;
function addXp(n,why){const before=lvlOf(S.xp);S.xp+=n;paintXp();if(lvlOf(S.xp)>before)toast(`Level ${lvlOf(S.xp)}! ${why}`);else if(why)toast(`${why} +${n} XP`)}
function paintXp(){const l=lvlOf(S.xp),a=xpFor(l),b=xpFor(l+1);$('xpTxt').textContent=`Level ${l} · ${S.xp.toLocaleString()} XP`;$('xpBar').style.width=Math.round((S.xp-a)/(b-a)*100)+'%'}

// ---------- logging ----------
function log(k,r){const c=S.cells[k]=S.cells[k]||{};const before=lvl(k),first=!c.fl&&r===2&&before<1;
 c.log=[...(c.log||[]),[today(),r]].slice(-40);c.t=(c.t||0)+1;if(r===2){c.l=(c.l||0)+1;c.ll=today();if(!c.fl)c.fl=today()}
 if(S.session.d!==today())S.session={d:today(),keys:[]};const ta=S.session.tally=S.session.tally||{};const tk=ta[k]=ta[k]||[0,0,0];tk[2-r]++;
 const after=lvl(k);let msg='';
 if(first){addXp(100,`First land: ${M.name(k)}!`)}else if(r===2)S.xp+=10;
 if(after>before&&after>=2&&!first)addXp(50,`${M.name(k)} is now ${LEVELS[after]}`);
 if(r===2&&S.daily&&S.daily.d===today()&&S.daily.key===k&&!S.daily.done){S.daily.done=true;addXp(150,'Daily challenge done!')}
 paintXp();save();paintAll();if(sheetKey===k&&!$('sheet').hidden)openSheet(k)}

function removeFromSession(k){S.session.keys=S.session.keys.filter(x=>x!==k);save();paintSession()}
function addToSession(k){if(!S.session.keys.includes(k))S.session.keys.push(k);save();paintSession()}
function lvChip(k){const s=st(k);const w=el('span');if(s.level<0){w.append(el('span','lv','Never'));return w}const c=el('span','lv lv'+s.level,LEVELS[s.level]);w.append(c);if(s.rusty)w.append(el('span','rusty','rusty'));return w}

// ---------- tabs ----------
const TABS=['learn','coach','session','tricks','play'];
for(const b of document.querySelectorAll('nav button'))b.onclick=()=>showTab(b.dataset.tab);

function seg(id,get,set){const btns=[...document.querySelectorAll(`#${id} button`)];const paint=()=>btns.forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===get()));btns.forEach(b=>b.onclick=()=>{set(b.dataset.v);paint()});paint();return paint}
// ---------- commit countdown ----------
let cdTimer=null;
function commit(cue){$('oCue').textContent=cue||'Commit. Eyes on where you land.';$('oCnt').textContent='3';$('overlay').hidden=false;$('oClose').focus();
 if(tts){try{tts.stop()}catch(e){}tts.speak(`${cue||'Commit'}. Three. Two. One. Go.`).catch(e=>{if(e&&e.code==='not_granted')tts=null})}
 let n=3;clearInterval(cdTimer);setTimeout(()=>{cdTimer=setInterval(()=>{n--;$('oCnt').textContent=n>0?String(n):'Go!';Look.again($('oCnt'));if(n<=0)clearInterval(cdTimer)},800)},tts?1600:900)}
$('oClose').onclick=()=>{clearInterval(cdTimer);$('overlay').hidden=true;try{tts&&tts.stop()}catch(e){}};
addEventListener('keydown',e=>{if(e.key==='Escape'){if(!$('overlay').hidden)$('oClose').click();else if(!$('sheet').hidden)closeSheet()}});
function cueRow(cue){const r=el('div','cue');r.append(el('span',null,cue||'Commit and ride away'));const b=el('button','commit','Count me in');b.onclick=()=>commit(cue);r.append(b);return r}

// ---------- trick sheet ----------
let sheetKey=null;


$('sheet').onclick=e=>{if(e.target===$('sheet'))closeSheet()};

// ---------- tricks grid ----------
let view='flat',stance='reg';
seg('view',()=>view,v=>{view=v;paintGrid()});

function setLevel(k,v){if(v<0){if(S.cells[k]){delete S.cells[k].m;delete S.cells[k].mAt;if(!(S.cells[k].log||[]).length&&k[0]!=='x')delete S.cells[k];else if(k[0]==='x')S.cells[k].m=-1}}else{S.cells[k]=S.cells[k]||{};S.cells[k].m=v;S.cells[k].mAt=today()}save()}

let popEl=null;function closePop(){if(popEl){popEl.remove();popEl=null}}
function showPop(b,k){closePop();const p=el('div','lvpop');p.append(el('div','lvt',M.name(k)),levelRow(k,v=>{closePop();paintAll();toast(`${M.name(k)}: ${v<0?'never':LEVELS[v].toLowerCase()}`)}));document.body.append(p);
 const r=b.getBoundingClientRect(),w=Math.min(360,innerWidth-16);p.style.width=w+'px';p.style.left=Math.max(8,Math.min(innerWidth-w-8,r.left+r.width/2-w/2))+'px';const h=p.offsetHeight;p.style.top=(r.top-h-8>8?r.top-h-8:r.bottom+8)+'px';popEl=p;
 setTimeout(()=>addEventListener('pointerdown',function f(e){if(popEl&&!popEl.contains(e.target)){closePop()}removeEventListener('pointerdown',f,true)},true),0)}
function holdPick(b,k){let t=null,x0=0,y0=0,held=false;
 b.addEventListener('pointerdown',e=>{held=false;x0=e.clientX;y0=e.clientY;clearTimeout(t);t=setTimeout(()=>{held=true;navigator.vibrate&&navigator.vibrate(12);b.classList.add('held');showPop(b,k)},380)});
 const stop=()=>{clearTimeout(t);b.classList.remove('held')};
 b.addEventListener('pointermove',e=>{if(Math.abs(e.clientX-x0)>8||Math.abs(e.clientY-y0)>8)stop()});
 b.addEventListener('pointerup',stop);b.addEventListener('pointercancel',stop);b.addEventListener('pointerleave',stop);
 b.addEventListener('contextmenu',e=>e.preventDefault());
 b.addEventListener('click',e=>{if(held){e.preventDefault();held=false;return}openSheet(k)})}


// where a trick you typed yourself belongs, from its words
function customCat(k){const t=M.name(k).toLowerCase();
 if(/grind|slide|smith|feeble|crook|5-?0|board|lip|blunt|salad|suski|willy|hurricane/.test(t)&&!/powerslide/.test(t))return 'grinds';
 if(/manual/.test(t))return 'manual';
 if(/drop ?in|rock|axle|stall|coping|indy|melon|stalefish|lien|air\b|grab|disaster|handplant|invert|bowl|ramp|vert/.test(t))return 'trans';
 if(/wallie|wall ?ride|pole|bonk|slappy/.test(t))return 'street';
 if(/no.?comply|boneless|plant/.test(t))return 'oldschool';
 if(/casper|primo|rail ?stand|pogo|walk the dog|pivot/.test(t))return 'freestyle';
 if(/powerslide|revert/.test(t))return 'flatslide';
 if(/stair|gap|drop|bank|quarter|qp|kicker|hip|curb|over/.test(t))return 'places';
 return 'flat'}
function customs(c){return Object.keys(S.cells).filter(k=>k[0]==='x'&&customCat(k)===c)}
function paintStyles(){const w=$('styles');w.textContent='';for(const[id,n]of STYLES){const b=el('button',null,n);b.setAttribute('aria-pressed',S.less.includes(id));b.onclick=()=>{S.less=S.less.includes(id)?S.less.filter(x=>x!==id):[...S.less,id];save();paintStyles();paintGrid();paintNext()};w.append(b)}}
function paintSummary(){const s=$('summary');s.textContent='';const ks=keysAll();const c=[4,3,2].map(l=>ks.filter(k=>lvl(k)===l).length);const box=(v,l)=>{const d=el('div');d.append(el('b',null,String(v)),el('span',null,l));return d};
 s.append(box(c[0],'Locked'),box(c[1],'Most times'),box(c[2],'Sometimes'),box(ready().length,'Ready to learn'))}
$('addForm').onsubmit=e=>{e.preventDefault();const v=$('newTrick').value.trim();if(!v)return;const k=M.parse(v)||('x|'+v);S.cells[k]=S.cells[k]||{};$('newTrick').value='';save();paintAll();openSheet(k)};

// ---------- session ----------



// plan: built around the tricks in your session. Warm-ups use the moves inside those tricks, in the same stance.



function buildList(k){const ol=el('ol','line');for(const x of M.breakdown(k,met)){const li=el('li');const t=el('b',null,x.t);li.append(t);const own=x.k&&x.k!==k&&lvl(x.k)>=3;if(x.k&&x.k!==k){li.append(' ',lvChip(x.k))}if(x.d&&!(own&&x.d.startsWith('If it feels shaky')))li.append(el('div','sub',x.d));ol.append(li)}return ol}
// ---- session plan: built once, then yours to edit. Saved with today's session. ----
function buildPlan(){const t0=today();let targets=S.session.keys.filter(k=>!k.startsWith('x|')).slice(0,2);let note='';
 if(!targets.length){const k=slotShown[0]||slotShown[2];if(!k)return null;targets=[k];note=`Your session was empty, so this is built around your next pick, ${M.name(k).toLowerCase()}.`}
 const spins=targets.some(k=>/180|360|bigspin/.test(k)),flips=targets.some(k=>/flip|heel|laser/.test(k));const P=[];
 P.push({t:'Get warm, 5 minutes',w:'Your legs take 2 to 5 times your body weight on every pop and landing. Warm tissue handles that better.',items:['Push around fast for 3 minutes until you feel warm','Leg swings and hip circles, 10 each side',flips?'Ankle circles and heel-to-toe rocks, 10 each way: your flick comes from the ankle':'Ankle circles, 10 each way',spins?'Trunk twists, 10 each way: your 180s turn from the shoulders':null,'5 squat jumps, knees to chest: that is the ollie\'s power'].filter(Boolean),keys:[]});
 const mv=[...new Set(targets.flatMap(M.moves))].filter(k=>!targets.includes(k));const ok=mv.filter(k=>lvl(k)>=2),weak=mv.filter(k=>lvl(k)<2);
 if(ok.length)P.push({t:'Wake up the moves',w:`The parts inside ${targets.map(k=>M.name(k).toLowerCase()).join(' and ')}, in the same stance.`,n:'3 to 5 of each, easiest first.',keys:ok});
 if(weak.length)P.push({t:'Shore up the weak part',w:'Inside today\'s trick but not solid yet. The whole trick is only as good as this part.',n:'10 tries each before the full trick.',keys:weak});
 const close=keysAll().filter(k=>{const lg=(S.cells[k]?.log||[]);const d=lg.length?lg.at(-1)[0]:null;if(!d||d===t0)return false;const day=lg.filter(e=>e[0]===d);return day.some(e=>e[1]===1)&&!day.some(e=>e[1]===2)}).filter(k=>!targets.includes(k)).slice(0,1);
 if(close.length)P.push({t:'Sleep on it',w:'You got close on this last time. Skills often settle overnight.',n:'5 tries.',keys:close});
 for(const k of targets)P.push({t:'Go for it',w:'From what you can do to the full trick, one change at a time. Tap the trick for its steps.',n:'10 tries in a row. Log every one.',keys:[k],main:true});
 const mix=[];for(const k of targets){const pr=M.parts(k).filter(x=>lvl(x)>=2);for(const x of pr){mix.push(x,k)}if(!pr.length)mix.push(k)}
 if(mix.length>=3)P.push({t:'Mix round',w:'Switching between the trick and its parts makes it stick better than the same thing over and over.',n:'One try each in this order. Go round 3 times.',keys:[...new Set(mix)]});
 const pool=keysAll().filter(k=>lvl(k)===4&&!targets.includes(k)&&!/\|ollie\|/.test(k)&&k.endsWith('|flat'));const sameFam=pool.filter(k=>targets.some(t=>famOf(t)&&famOf(t)===famOf(k)&&k.split('|')[1]===t.split('|')[1]));const fam=sameFam.length?sameFam:pool.filter(k=>targets.some(t=>M.moves(t).includes(k)));
 if(fam.length)P.push({t:'Finish on a land',w:'End with something you own, so you leave feeling good.',keys:[fam[Math.floor(Math.random()*fam.length)]]});
 return{note,steps:P,open:true,made:Date.now()}}
function swapFor(k,taken){const c=keysAll().filter(x=>x!==k&&!taken.includes(x)&&!x.startsWith('x|')&&M.cat(x)===M.cat(k)&&(lvl(x)>=2||isReady(x))&&liked(x)&&!S.skip.includes(x));
 if(!c.length)return null;c.sort((a,b)=>Math.abs(M.diff(a)-M.diff(k))-Math.abs(M.diff(b)-M.diff(k)));const top=c.slice(0,6);return top[Math.floor(Math.random()*top.length)]}
function savePlan(){save();paintPlan()}

function confirmNew(){const pl=S.session.plan;if(!pl)return true;const b=$('planOut').querySelector('.planbar .ghost');if(b&&b.dataset.sure!=='1'){b.dataset.sure='1';b.textContent='Tap again: replaces your edits';setTimeout(()=>{if(b.isConnected){b.dataset.sure='';b.textContent='New plan'}},3000);return false}return true}
$('planBtn').onclick=()=>{const pl=S.session.plan;if(pl){pl.open=!pl.open;savePlan();return}coachInit();const p=buildPlan();if(!p){$('planOut').textContent='';$('planOut').append(el('p','note','Add a trick to your session first.'));return}S.session.plan=p;savePlan();$('planOut').firstChild&&$('planOut').firstChild.scrollIntoView({behavior:'smooth',block:'start'})};

// next tricks: three slots. 1) the next logical step in your strongest family, 2) its opposite side, 3) something different
const FAM={heel:['heelflip','bs-heel','fs-heel','inward-heel','varial-heel','heel-sex','bigspin-heel','laser'],kick:['kickflip','bs-flip','fs-flip','varial-flip','kick-sex','hardflip','360-flip','bigspin-flip'],
 bshove:['bs-shove','bs-360-shove','bs-bigspin'],fshove:['fs-shove','fs-360-shove','fs-bigspin'],fsspin:['fs-180','fs-360'],bsspin:['bs-180','bs-360']};
const FAMN={heel:'heelflip',kick:'kickflip',bshove:'shove-it',fshove:'fs shove-it',fsspin:'frontside spin',bsspin:'backside spin'};
const OPP={heel:'kick',kick:'heel',bshove:'fshove',fshove:'bshove',fsspin:'bsspin',bsspin:'fsspin'};
const famOf=k=>{const p=k.split('|');if(p[0]!=='a')return null;for(const f in FAM)if(FAM[f].includes(p[2]))return f;return null};
function famScore(f){return keysAll().filter(k=>famOf(k)===f&&lvl(k)>=2&&k.split('|')[2]!==FAM[f][0]).reduce((a,k)=>a+lvl(k),0)}
function strongest(){return Object.keys(FAM).sort((a,b)=>famScore(b)-famScore(a))[0]}
const stepOrder=(a,b)=>M.diff(a)-M.diff(b)||(a.split('|')[1]==='reg'?0:1)-(b.split('|')[1]==='reg'?0:1)||(a.endsWith('|flat')?0:1)-(b.endsWith('|flat')?0:1);
function slotList(i){const r=ready().filter(k=>i<2||liked(k)||Math.random()<.1);const top=strongest();
 if(i===0)return r.filter(k=>famOf(k)===top&&k.endsWith('|flat')).sort(stepOrder).concat(r.filter(k=>famOf(k)===top&&!k.endsWith('|flat')).sort(stepOrder));
 if(i===1){const f=OPP[top];return r.filter(k=>famOf(k)===f).sort(stepOrder)}
 return r.filter(k=>(!famOf(k)||!k.endsWith('|flat'))&&famOf(k)!==top&&interesting(k)).sort(()=>Math.random()-.5)}
// when the opposite side has nothing ready, build it up: the weakest foundation trick in that family
function buildUp(f){const base=FAM[f][0];const k=`a|reg|${base}|flat`;const l=lvl(k);if(l>=3){const n=FAM[f].map(b=>`a|reg|${b}|flat`).find(x=>lvl(x)>=0&&lvl(x)<3);return n||null}return k}
function unlockers(){const m={};for(const k of ALL){if(tracked(k)||S.skip.includes(k))continue;const miss=M.reqs(k).filter(r=>!met(r));if(miss.length===1&&!miss[0].any){const id=miss[0][0]+'#'+miss[0][1];(m[id]=m[id]||[]).push(k)}}
 return Object.entries(m).map(([id,v])=>{const[k,min]=id.split('#');return{k,min:+min,opens:v}}).sort((a,b)=>b.opens.length-a.opens.length)}
function paintUnlock(){const u=$('unlock');u.textContent='';const list=unlockers().slice(0,2);if(!list.length)return;const d=el('details','more');d.append(el('summary',null,'What would unlock the most'));u.append(d);const ux=d;
 for(const x of list){const p=el('p','sub',`${M.name(x.k)} to ${LEVELS[x.min].toLowerCase()} opens ${x.opens.length}: ${x.opens.slice(0,3).map(M.name).join(', ').toLowerCase()}${x.opens.length>3?'…':''}`);ux.append(p)}}

// ---------- play: S.K.A.T.E. ----------
let G=null;
const flatOwned=()=>keysAll().filter(k=>lvl(k)>=2&&(k.startsWith('a|')&&k.endsWith('|flat')||['o|manual','o|nocomply','o|boneless','o|nose-manual'].includes(k)));
function newGame(){G={you:0,app:0,phase:'appSet',trick:null,msg:'The app sets first.'};appSet()}
function appSet(){const pool=flatOwned();if(!pool.length){G.msg='Set a few flat tricks to Sometimes or better in My tricks first.';return paintSkate()}
 const w=pool.map(k=>[k,lvl(k)===3?3:lvl(k)===2?2:1]);let r=Math.random()*w.reduce((a,b)=>a+b[1],0);let k=pool[0];for(const[x,ww]of w){r-=ww;if(r<=0){k=x;break}}
 G.trick=k;if(Math.random()<Math.max(.35,.92-.09*M.diff(k))){G.phase='youMatch';G.msg=`The app landed ${M.name(k)}. Match it.`}else{G.phase='youSet';G.msg=`The app bailed on ${M.name(k)}. Your turn to set.`}paintSkate()}
function letters(n){const w=el('div','letters');'SKATE'.split('').forEach((c,i)=>w.append(el('span',i<n?'on':null,c)));return w}
function endCheck(){if(G.you>=5){G.phase='over';G.msg='S.K.A.T.E. The app wins this one. Run it back.';return true}if(G.app>=5){G.phase='over';G.msg='You win!';S.games=(S.games||0)+1;addXp(100,'You beat the app!');return true}return false}
function paintSkate(){const c=$('skate');c.textContent='';if(!G){c.append(el('p',null,'Classic game of S.K.A.T.E. The app calls tricks you already land. Your tries are logged too.'));const b=el('button','go','Start a game');b.onclick=newGame;c.append(b);return}
 const v=el('div','versus');const a=el('div'),b=el('div');a.append(el('b',null,'You'),letters(G.you));b.append(el('b',null,'App'),letters(G.app));v.append(a,b);c.append(v,el('h3',null,G.msg));
 if(G.phase==='youMatch'){c.append(cueRow(M.cue(G.trick)));const r=el('div','acts');const L=el('button','go','✓ I landed it'),X=el('button','ghost','✗ Missed');L.style.width='auto';L.onclick=()=>{log(G.trick,2);G.phase='youSet';G.msg='Matched. Your turn to set.';paintSkate()};X.onclick=()=>{log(G.trick,0);G.you++;if(!endCheck()){G.phase='youSet';G.msg=`You get a letter. Your turn to set.`}paintSkate()};r.append(L,X);c.append(r)}
 else if(G.phase==='youSet'){const sel=el('select');sel.setAttribute('aria-label','Your trick');for(const k of flatOwned().sort((x,y)=>lvl(y)-lvl(x))){const o=el('option',null,`${M.name(k)} (${LEVELS[lvl(k)]})`);o.value=k;sel.append(o)}c.append(sel);
  const r=el('div','acts');const L=el('button','go','✓ I landed it'),X=el('button','ghost','✗ Missed');L.style.width='auto';
  L.onclick=()=>{const k=sel.value;log(k,2);const ok=Math.random()<Math.max(.25,.9-.11*M.diff(k)-(lvl(k)<=2?.1:0));if(!ok){G.app++;if(!endCheck())G.msg=`The app missed ${M.name(k)}. Letter for the app.`}else G.msg=`The app matched ${M.name(k)}.`;if(G.phase!=='over'){G.phase='next'}paintSkate()};
  X.onclick=()=>{log(sel.value,0);G.msg='You missed your set. The app sets next.';G.phase='next';paintSkate()};r.append(L,X);c.append(r)}
 else if(G.phase==='next'){const b=el('button','go','App sets next');b.onclick=appSet;c.append(b)}
 else if(G.phase==='over'){const b=el('button','go','New game');b.onclick=newGame;c.append(b)}}

// lines: built the way skaters build them. Open with a smooth setup you own, push, keep the tricks you land most times in the middle,
// finish on your hardest trick (the ender). Every trick starts in the stance the last one left you in, and no trick repeats.
const baseOf=k=>{const p=k.split('|');return p[0]==='a'?p[2]:p[0]==='c'?p[1]:p[1]};
const LINE_SHAPES=[['flat','obs','flat'],['flat','flat','obs'],['obs','flat','obs'],['flat','obs','flat','obs'],['flat','obs','obs']];
function makeLine(){const ok=k=>liked(k)&&!S.skip.includes(k);const pick=a=>a[Math.floor(Math.random()*a.length)];
 const isFlat=k=>(k.startsWith('a|')&&k.endsWith('|flat'))||(k.startsWith('o|')&&M.style(k)==='flat');
 const isObs=k=>k.startsWith('g|')||k.startsWith('c|')||(k.startsWith('a|')&&!k.endsWith('|flat'))||(k.startsWith('o|')&&['oldschool','trans','street'].includes(M.cat(k))&&M.diff(k)>=3);
 const pool=keysAll().filter(ok);
 for(let t=0;t<400;t++){const shape=pick(LINE_SHAPES);const line=[];let fail=false;
  for(let i=0;i<shape.length;i++){const last=i===shape.length-1;const want=shape[i]==='flat'?isFlat:isObs;
   let c=pool.filter(k=>want(k)&&lvl(k)>=(last?2:3)&&!line.some(x=>baseOf(x)===baseOf(k))&&(!line.length||M.canFollow(line.at(-1),k)));
   if(i===0){const smooth=c.filter(k=>lvl(k)>=4);if(smooth.length)c=smooth}
   if(last){const top=Math.max(...line.map(M.diff));c=c.filter(k=>M.diff(k)>=top&&interesting(k)).sort((x,y)=>M.diff(y)-M.diff(x));c=c.slice(0,Math.max(3,Math.ceil(c.length*.4)))}else if(i>0)c=c.filter(k=>M.diff(k)<=Math.max(...line.map(M.diff))+1);
   if(!c.length){fail=true;break}line.push(pick(c))}
  if(!fail)return line}
 return null}
const GAMES=[
 ['Ten in a row','Pick a trick you land most times and try to land it 10 times in a row. Reset to zero on a miss.',()=>owned(3).length>0],
 ['Flat round','Land 5 different flat tricks in a row without repeating one.',()=>flatOwned().length>=5],
 ['Two stances','Pick a trick you have in two stances. Land it in one, then go again and land it in the other.',()=>M.AIR.some(a=>M.STANCES.filter(([s])=>lvl(`a|${s}|${a[0]}|flat`)>=2).length>=2)],
 ['One obstacle, three ways','Pick one obstacle and land three different tricks on or off it.',()=>true],
 ['Three-trick line','Flat trick, obstacle trick, flat trick, without stopping. Each one starts in the stance the last one left you in.',()=>true],
 ['One push','One push only. How many tricks can you land before you stop?',()=>true],
 ['Slow motion','Land your easiest flip trick at the slowest speed you can.',()=>lvl('a|reg|heelflip|flat')>=3||lvl('a|reg|kickflip|flat')>=3],
 ['Fakie hour','10 minutes, everything rolling fakie.',()=>keysAll().filter(k=>k.startsWith('a|fakie|')&&lvl(k)>=2).length>=3],
 ['Nollie hour','10 minutes, nollie only.',()=>keysAll().filter(k=>k.startsWith('a|nollie|')&&lvl(k)>=2).length>=3],
 ['Bank only','10 minutes, only the quarter pipe and banks.',()=>true],
 ['Something new','Land something you have never logged before, even a no-comply or a boneless.',()=>true],
 ['Copy and clean','Redo your last landed trick, but higher and cleaner. Film it if you can.',()=>true]];
let gi=-1;function newGameIdea(){const ok=GAMES.filter(g=>g[2]());let n;do{n=Math.floor(Math.random()*ok.length)}while(ok.length>1&&n===gi);gi=n;const g=ok[n];const c=$('gameCard');c.textContent='';c.append(el('h3',null,g[0]),el('p',null,g[1]))}
$('gameBtn').onclick=newGameIdea;

function trackFor(name){return M.parse(name)||('x|'+String(name).slice(0,80))}
// ---------- ladder ----------
$('ladderForm').onsubmit=e=>{e.preventDefault();buildLadder()};
// Ladder steps come from the trick model: same trick on smaller things first, one change at a time.
function ladderRungs(k,goal){const p=k.split('|'),R=[];const add=(step,where,key)=>R.push({step,where,key,cue:M.cue(key),lands:0});
 if(p[0]==='a'&&p[3]!=='flat'){const[,s,b,pl]=p,at=x=>`a|${s}|${b}|${x}`,ol=x=>`a|${s}|ollie|${x}`;
  add(M.name(at('flat')),'Flat ground, rolling. Clean and high before you go on.',at('flat'));
  if(b!=='ollie')add(M.name(ol(pl==='stairs'?'drop':pl)),'Same speed and same landing, without the trick.',ol(pl==='stairs'?'drop':pl));
  if(pl==='stairs'){add(M.name(at('drop')),'The lowest curb you can find.',at('drop'));add(M.name(at('stairs')),'The smallest one around: 2 or 3 stairs.',at('stairs'))}
  else add(M.name(at(pl)),pl==='qp'?'Low on a mellow bank.':'The lowest curb you can find.',at(pl))}
 else if(p[0]==='g'){const[,b,pl]=p,at=x=>`g|${b}|${x}`;const way=pl==='coping'?['curb','ledge','coping']:['curb','ledge','bar','hand'].slice(0,['curb','ledge','bar','hand'].indexOf(pl)+1);
  const where={curb:'A painted or waxed curb.',ledge:'A low one, below your knee.',bar:'A low, flat one.',hand:'The smallest, mellowest one around.',coping:'The smallest ramp around. Start with a short one.'};
  if(pl==='curb')add('Ollie','Flat ground, high enough to clear the curb.','a|reg|ollie|flat');
  for(const x of way){if(x==='hand')add('Ollie down stairs','The stairs next to that rail, so the drop is not new.','a|reg|ollie|stairs');add(M.name(at(x)),where[x],at(x))}}
 else for(const x of M.breakdown(k,met))if(x.k!==k)add(x.t,x.d||'',x.k||k);
 add(goal,'The real one. Go when the last step feels boring.',k);
 // start at the last thing already landed most times, but keep at least three steps
 let from=0;R.forEach((r,i)=>{if(i<R.length-3&&r.key!==k&&lvl(r.key)>=3)from=i});
 return R.slice(from).slice(-6)}
function buildLadder(){const goal=$('ladderGoal').value.trim();if(!goal)return;const o=$('ladderOut');o.textContent='';const k=M.parse(goal);
 if(!k){const d=el('div','err');d.append(el('p',null,'I don\u2019t know that trick. Name it the way it is in My tricks, like "kickflip down stairs" or "boardslide on a handrail".'));o.append(d);return}
 S.ladders.unshift({id:Date.now().toString(36),goal,rungs:ladderRungs(k,goal).map(({key,...r})=>r)});$('ladderGoal').value='';save();paintLadders()}
function paintLadders(){const box=$('ladderList');box.textContent='';if(!S.ladders.length){box.append(el('p','note','No ladders yet.'));return}
 for(const lad of S.ladders){const c=el('div','lad');const cur=lad.rungs.findIndex(x=>x.lands<3);const h=el('h3',null,lad.goal);c.append(h);if(cur===-1)c.append(el('p',null,'Ladder done. You did it.'));
  lad.rungs.forEach((g,i)=>{const r=el('div','rung'+(g.lands>=3?' done':i===cur?' now':' locked'));r.append(el('div','n',g.lands>=3?'✓':String(i+1)));const body=el('div');body.append(el('b',null,g.step));if(g.where)body.append(el('p','why',g.where));
   if(i===cur){body.append(cueRow(g.cue));const l=el('div','lands');for(let k=0;k<3;k++)l.append(el('span',k<g.lands?'f':null));const k=trackFor(g.step);
    const add=el('button','ghost small','Landed it');add.onclick=()=>{g.lands=Math.min(3,g.lands+1);log(k,2);if(g.lands===3)addXp(75,'Ladder step cleared!');paintLadders()};
    const miss=el('button','ghost small','Missed');miss.onclick=()=>log(k,0);
    l.append(el('small','note',`${g.lands} of 3`),add,miss);body.append(l)}r.append(body);c.append(r)});
  const del=el('button','ghost small','Remove ladder');del.style.marginTop='10px';del.onclick=()=>{S.ladders=S.ladders.filter(x=>x!==lad);save();paintLadders()};c.append(del);box.append(c)}}

// ---------- the look: the scene behind every screen, lettering, paint, and the parts drawn on top of it ----------
// Everything in here is about how it looks and moves. What a trick is, what counts as ready and what gets saved lives in the rest.
const Look=(()=>{
 const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,B=document.body,root=document.documentElement;
 const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),again=e=>{e.classList.remove('play');void e.offsetWidth;e.classList.add('play')};
 // words painted on, one letter at a time, as big as the space allows
 function letters(e,t,max=80,min=30,lines=2){e.textContent='';e.setAttribute('aria-label',t);let n=0;t.split(' ').forEach((w,i)=>{if(i)e.append(' ');const s=el('span','wd');s.setAttribute('aria-hidden','true');for(const c of w){const l=el('span','ltr',c);l.style.setProperty('--i',n++);s.append(l)}e.append(s)});fitText(e,max,min,lines)}
 function fitText(e,max,min,lines){if(!e.clientWidth)return;const cs=getComputedStyle(e),pad=parseFloat(cs.paddingTop)+parseFloat(cs.paddingBottom),W=e.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight);const wide=()=>Math.max(...[...e.children].map(s=>s.offsetWidth));
  let one=max;for(;one>=46;one-=4){e.style.fontSize=one+'px';if(e.offsetHeight-pad<one*1.6&&wide()<=W)return}
  for(let z=Math.min(max,64);z>=min;z-=3){e.style.fontSize=z+'px';if(wide()<=W&&e.offsetHeight-pad<=z*lines*1.12)return}}
 // the sky, city and street are one place: every tab looks at another part of it
 const CL=[[-90,70,420,.3],[230,150,480,.45],[560,60,400,.3],[860,170,520,.5],[1180,90,430,.35],[-260,260,560,.7],[430,250,640,.6],[1010,280,600,.7]];
 const ORD=['learn','how','coach','session','tricks','play'],HOR={learn:596,how:560,coach:600,session:690,tricks:760,play:560},BASE={learn:0,coach:0,session:0,tricks:0,play:0,how:0};
 const clouds=[...document.querySelectorAll('.cl')],city=$('city'),street=$('street'),dim=$('dim');clouds.forEach((c,i)=>c.style.width=CL[i][2]+'px');
 let at='learn',cam=0,camV=0,my=596,myV=0,lx=0,ly=0,tx=0,ty=0,tm=0,jolt=0,H=innerHeight,scr=0,flat=0,px=innerWidth/2,py=H*.6;
 // on anything wider than a phone the scene is blown up to fill it
 let wideK=1;const fitScene=()=>{wideK=Math.max(1,innerWidth/760);$('scene').style.zoom=wideK};fitScene();
 const place=()=>{const W=1500,h=my*H/wideK/844;street.style.transform=`translate3d(${-400-lx*46-cam*.09}px,${h-ly*22}px,0)`;city.style.transform=`translate3d(${-180-lx*16-cam*.035}px,${h-277-ly*16}px,0)`;
  clouds.forEach((c,i)=>{const[x,y,w,d]=CL[i],X=((x-cam*d-tm*d*13)%W+W)%W;c.style.transform=`translate3d(${(X>W-w-60?X-W:X)-lx*42*d}px,${y-ly*26*d+Math.sin(tm*.6+i)*5}px,0)`})};
 const setDim=()=>{dim.style.opacity=Math.max(flat,clamp(scr/320,0,1)*.74).toFixed(3);B.style.setProperty('--sc',clamp(scr/60,0,1).toFixed(2))};
 const go=t=>{if(t===at)return;at=t;B.dataset.t=t;if(!calm)again($('cutf'));if(calm){cam=ORD.indexOf(t)*300;my=HOR[t];place()}};
 addEventListener('scroll',()=>{if(!B.classList.contains('insheet')){scr=scrollY;setDim()}},{passive:true});
 $('sheetPan').addEventListener('scroll',e=>{scr=e.target.scrollTop;setDim()},{passive:true});
 addEventListener('resize',()=>{H=innerHeight;size();fitScene();if(calm)place()});
 addEventListener('pointerdown',e=>{px=e.clientX;py=e.clientY},{capture:true,passive:true});
 addEventListener('pointermove',e=>{tx=e.clientX/innerWidth*2-1;ty=e.clientY/H*2-1},{passive:true});
 for(const v of['pointerup','pointercancel'])addEventListener(v,()=>{tx=ty=0},{passive:true});
 // paint that flies when something lands
 const fx=$('fx'),g=fx.getContext('2d');let bits=[];const size=()=>{fx.width=innerWidth*2;fx.height=H*2};size();
 // a bump you can feel, where the phone has one
 const thump=k=>{try{plug('Haptics')?.impact({style:k>=1?'HEAVY':k>.6?'MEDIUM':'LIGHT'})?.catch(()=>{})}catch(e){}};
 const hit=k=>{thump(k);if(!calm)jolt=9*k};
 const burst=(x=px,y=py,n=22)=>{if(calm)return;const a0=-1.57+(Math.random()-.5);for(let i=0;i<n*1.5;i++){const a=a0+(Math.random()-.5)*2.6,s=4+Math.random()**2*20,b=Math.random()**3;bits.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,r:.8+b*7,c:i%6?'#d92c1e':'#f1eee6',l:1,st:Math.random()<.45?8+Math.random()*16:999,p:[...Array(7)].map(()=>.6+Math.random()*.7)})}};
 const paintBits=dt=>{if(!bits.length)return;g.setTransform(2,0,0,2,0,0);g.clearRect(0,0,innerWidth,H);bits=bits.filter(b=>b.l>0&&b.y<H+40);for(const b of bits){const m=Math.hypot(b.vx,b.vy);b.st-=dt;if(b.st>0){b.vy+=.6*dt;b.vx*=.97**dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.l-=.006*dt}else{if(b.r>4)b.y+=.5*dt;b.l-=.012*dt}
  g.globalAlpha=clamp(b.l*4,0,1);g.fillStyle=b.c;g.save();g.translate(b.x,b.y);g.rotate(Math.atan2(b.vy,b.vx));if(b.st>0)g.scale(1+m*.09,1/(1+m*.03));g.beginPath();b.p.forEach((k,i)=>{const t=i*.8976;g.lineTo(Math.cos(t)*b.r*k,Math.sin(t)*b.r*k)});g.fill();g.restore()}g.globalAlpha=1};
 // the skater: throw them away for another trick, tap for a slow spin
 const sk=$('sk'),man=sk.querySelector('.skm'),shade=$('shade');let sx=0,sy=0,sr=-10,vx=0,vy=0,vr=0,held=null,away=0,hx=0,hy=0,mv=0,lpx=0,fv=0,slow=0,air=0;
 const toss=(d,then)=>{if(away)return;if(calm){then();return}away=1;vx=d*34;vy=-12;vr=d*3;setTimeout(()=>{sx=-d*innerWidth*1.4;sy=60;sr=-10-d*30;vx=vy=vr=0;away=0;then()},300)};
 const hop=()=>{if(!calm)vy=-14};
 sk.addEventListener('pointerdown',e=>{if(away)return;held=e.pointerId;hx=e.clientX;hy=e.clientY;mv=fv=0;lpx=hx;sk.setPointerCapture(e.pointerId)});
 sk.addEventListener('pointermove',e=>{if(held!==e.pointerId)return;mv=Math.max(mv,Math.hypot(e.clientX-hx,e.clientY-hy));fv=e.clientX-lpx;lpx=e.clientX;sx=e.clientX-hx;sy=(e.clientY-hy)*.5;sr=-10+sx*.07;vx=vy=vr=0});
 sk.addEventListener('pointerup',()=>{if(held===null)return;held=null;if(mv<8){if(!calm){vy=-24;vr=36;slow=1;air=1}}else if(Math.abs(sx)>110||Math.abs(fv)>14)api.onThrow?.(sx>0?1:-1)});
 sk.addEventListener('pointercancel',()=>{held=null});
 // the die: drag it round, let go to throw
 const die=$('dice'),cube=$('cube'),DF=['rotateY(0)','rotateY(90deg)','rotateY(180deg)','rotateY(-90deg)','rotateX(90deg)','rotateX(-90deg)'],DR=[[0,0],[0,-90],[0,180],[0,90],[-90,0],[90,0]];let df=0,cx=0,cy=0,cxT=0,cyT=0,wx=0,wy=0,grab=null,spun=0;
 cube.innerHTML=DF.map(f=>`<u style="transform:${f} translateZ(79px)"></u>`).join('')+DF.map((f,i)=>`<i style="transform:${f} translateZ(83px);--k:${[0,.38,.1,.3,0,.5][i]};color:${i%2?'#ee4a34':'#f4f1e8'}"></i>`).join('');
 const faces=[...cube.querySelectorAll('i')],face=(i,t)=>{const f=faces[i],big=Math.max(...t.split(/[ -]/).map(w=>w.length));f.textContent=t;f.style.fontSize=Math.min(48,Math.floor(255/Math.max(big,4)),t.length>16?30:48)+'px'};
 const throwDie=t=>{const was=df;while(df===was)df=Math.floor(Math.random()*6);face(df,t);faces.forEach((f,i)=>f.style.color=i!==df&&i%2?'#ee4a34':'#f4f1e8');if(calm){[cx,cy]=[cxT,cyT]=DR[df];turn();return}const near=(v,b,n)=>b+360*(Math.round((v-b)/360)+n);cxT=near(cx,DR[df][0],1);cyT=near(cy,DR[df][1],2);again($('thr'))};
 const turn=()=>{cube.style.transform=`rotateX(${cx-20}deg) rotateY(${cy-28}deg)`};turn();
 die.addEventListener('pointerdown',e=>{grab=[e.clientX,e.clientY,cxT,cyT];spun=0});
 die.addEventListener('pointermove',e=>{if(!grab||!(e.buttons||e.pointerType==='touch'))return;const dx=e.clientX-grab[0];spun=Math.max(spun,Math.abs(dx));cyT=grab[3]+dx*.8;if(calm){cy=cyT;turn()}});
 const free=()=>{if(!grab)return;grab=null;cxT=DR[df][0]+360*Math.round((cxT-DR[df][0])/360);cyT=DR[df][1]+360*Math.round((cyT-DR[df][1])/360);if(calm){cy=cyT;turn()}};for(const v of['pointerup','pointercancel','pointerleave'])die.addEventListener(v,free);
 // one clock for all of it
 let last=0;const tick=now=>{requestAnimationFrame(tick);const dt=Math.min(3,(now-last)/16.7||1);last=now;if(document.hidden)return;tm+=dt/60;
  const hxx=Math.sin(tm*1.3)*.16+Math.sin(tm*3.1+1)*.07,hyy=Math.sin(tm*1.7+2)*.16+Math.sin(tm*4.3)*.06;lx+=(tx+hxx-lx)*.08*dt;ly+=(ty+hyy-ly)*.08*dt;slow=Math.max(0,slow-.013*dt);
  if(jolt){jolt*=.86**dt;if(jolt<.3)jolt=0;const j=jolt,v=B.classList.contains('insheet')?$('sheetPan'):$(at);if(v)v.style.translate=j?`${(Math.random()-.5)*j*2}px ${(Math.random()-.5)*j*2}px`:'';lx+=(Math.random()-.5)*j*.03;ly+=(Math.random()-.5)*j*.05}
  const goal=ORD.indexOf(at)*300;camV+=((goal-cam)*.02-camV*.2)*dt;cam+=camV*dt;myV+=((HOR[at]-my)*.03-myV*.24)*dt;my+=myV*dt;place();
  if(at==='learn'){const q=dt*(1-.78*Math.min(1,slow*1.6));if(held===null){if(!away){vx+=(-sx*.03-vx*.16)*q;vy+=(-sy*.03-vy*.12)*q;const tr=-10+360*Math.round((sr+10)/360);vr+=((tr-sr)*.012-vr*.07)*q}sx+=vx*q;sy+=vy*q;sr+=vr*q}
   man.style.transform=`translate3d(${sx-lx*30}px,${sy-ly*16}px,0) rotate(${sr+lx*2}deg)`;if(air&&!slow&&sy>-6&&Math.abs(vr)<4){air=0;hit(1);const r=sk.getBoundingClientRect();burst(innerWidth/2,r.bottom+60,12)}const lift=Math.max(0,-sy);shade.style.transform=`translateX(${sx-lx*40}px) scale(${Math.max(.45,1-lift/420)},1)`}
  if(at==='play'&&(Math.abs(cxT-cx)+Math.abs(cyT-cy)+Math.abs(wx)+Math.abs(wy)>.02)){wx+=((cxT-cx)*.012-wx*.16)*dt;wy+=((cyT-cy)*.012-wy*.16)*dt;cx+=wx*dt;cy+=wy*dt;turn()}
  paintBits(dt)};
 B.dataset.t='learn';place();if(!calm)requestAnimationFrame(tick);
 // boards lean away from your finger
 $('gridOut').addEventListener('pointermove',e=>{if(calm)return;for(const b of $('gridOut').querySelectorAll('.see')){const r=b.getBoundingClientRect(),dx=r.left+r.width/2-e.clientX,dy=r.top+110-e.clientY,d=Math.hypot(dx,dy*.55),f=clamp(1-d/130,0,1)*22,p=b.querySelector('.push').style;p.setProperty('--ox',(dx/(d||1)*f).toFixed(1));p.setProperty('--oy',(dy/(d||1)*f*.5).toFixed(1))}},{passive:true});
 for(const v of['pointerup','pointercancel','pointerleave'])$('gridOut').addEventListener(v,()=>{for(const p of $('gridOut').querySelectorAll('.push')){p.style.removeProperty('--ox');p.style.removeProperty('--oy')}});
 const eye=new IntersectionObserver(l=>l.forEach(x=>x.target.classList.toggle('see',x.isIntersecting)),{rootMargin:'40px'});
 const api={calm,again,letters,go,hit,burst,toss,hop,face,throwDie,eye,wasDrag:()=>{const s=spun>8;spun=0;return s},tab:()=>at,
  open(t,d){B.classList.add('insheet');flat=d;scr=$('sheetPan').scrollTop;go('how');setDim()},
  shut(t){B.classList.remove('insheet');flat=0;scr=scrollY;go(t);setDim()},onThrow:null};
 return api})();

// a short word in paint at the top of the screen
let toastT=null,saidAt=0;function toast(t){const e=$('toast');e.textContent=t;e.classList.toggle('long',t.length>18);e.hidden=false;Look.again(e);saidAt=Date.now();clearTimeout(toastT);toastT=setTimeout(()=>{e.hidden=true},1500+t.length*35)}
const tabNow=()=>document.querySelector('nav [aria-selected=true]').dataset.tab;
function showTab(t){for(const b of document.querySelectorAll('nav button'))b.setAttribute('aria-selected',b.dataset.tab===t);for(const s of TABS)$(s).hidden=s!==t;scrollTo(0,0);Look.go(t);
 const h=$(t).querySelector('.ttl');if(h)Look.letters(h,h.getAttribute('aria-label')||h.textContent,56,40);
 if(t==='learn'){freshNext();paintDaily()}if(t==='tricks')paintGrid();if(t==='play'){if(!$('diceTxt').childElementCount)Look.letters($('diceTxt'),'Give it a roll',72,40);if(!G)paintSkate()}
 if(t==='session'){const u=$('sessList');u.classList.add('in');setTimeout(()=>u.classList.remove('in'),1000)}}
// what you feel when a try is logged
{const count=log;log=(k,r)=>{const t=Date.now();count(k,r);if(r===2){Look.hit(1);Look.burst();if(saidAt<t)toast(['Stomped','Clean','Bolts'][(S.cells[k].l||0)%3])}}}

// ---------- boards ----------
const DECKS=[0,1,2,4,6,7,8,9,10,11,12,13],ORDER={};for(const l of[M.AIR,M.GRIND,M.OTHER])l.forEach((t,i)=>{if(!(t[0]in ORDER))ORDER[t[0]]=i});
function deckOf(k){const p=k.split('|'),b=p[0]==='a'?p[2]:p[1];if(/bigspin/.test(b))return 5;if(b==='bs-shove')return 3;let n=ORDER[b];if(n==null){n=0;for(const c of b)n=n*31+c.charCodeAt(0)>>>0}return DECKS[n%DECKS.length]}
function deck(n,l){const d=el('span','dk');const im=(f,c)=>{const i=el('img',c);i.src=`img/${f}.webp`;i.alt='';d.append(i);return i};im('d-wood');if(l>=0)im('d'+n,'art').style.setProperty('--l',l===4?4.5:l);if(l===4)im('d-slid');return d}
function boardBtn(k,name,i){const s=st(k),ok=s.level<0&&isReady(k),b=el('button','bd'+(s.level>=0?'':ok?' ready':' nope'));b.type='button';b.style.setProperty('--i',i%8);b.style.setProperty('--r',[-5,4,-3,6,4,-5,3,-6][i%8]+'deg');b.dataset.k=k;
 const sw=el('span','sway'),pu=el('span','push');pu.append(deck(deckOf(k),s.level));sw.append(pu);b.append(sw,el('span',null,name),el('small',null,s.level>=0?SHORT[s.level]:ok?'Ready to learn':'Never'));if(s.rusty)b.append(el('span','rusty','rusty'));
 b.setAttribute('aria-label',`${M.name(k)}: ${s.level>=0?LEVELS[s.level]:ok?'ready to learn':'never'}`);holdPick(b,k);Look.eye.observe(b);return b}
function fleet(rows){const f=el('div','fleet');rows.forEach(([n,k],i)=>f.append(boardBtn(k,n,i)));return f}
function levelRow(k,done){const row=el('div','lvpick'),cur=st(k).level;[[-1,'Never'],[0,'Learning'],[1,'Once'],[2,'Some'],[3,'Most'],[4,'Locked']].forEach(([v,n])=>{const b=el('button',v===cur?'cur':null);b.type='button';b.append(deck(deckOf(k),v),el('span',null,n));b.setAttribute('aria-label',n);b.setAttribute('aria-pressed',v===cur);b.onclick=e=>{e.stopPropagation();setLevel(k,v);Look.hit(v===4?1:.5);if(v===4)Look.burst();done&&done(v);const d=$('gridOut').querySelector(`[data-k="${CSS.escape(k)}"] .dk`);if(d&&!Look.calm)Look.again(d)};row.append(b)});return row}
let place='drop',spot='curb';
function pickRow(list,get,set){const r=el('div','tabrow');for(const[v,n]of list){const b=el('button',null,n);b.type='button';b.setAttribute('aria-pressed',v===get);b.onclick=()=>{set(v);paintGrid();if(!Look.calm)[...$('gridOut').querySelectorAll('.see .dk,.bd:nth-child(-n+8) .dk')].slice(0,12).forEach((d,i)=>setTimeout(()=>Look.again(d),i*45))};r.append(b)}return r}
function paintGrid(){if($('tricks').hidden)return;const o=$('gridOut'),sr=$('stanceRow');Look.eye.disconnect();const keep=o.offsetHeight;o.style.minHeight=keep+'px';o.textContent='';sr.textContent='';
 const stances=()=>sr.append(pickRow(M.STANCES,stance,v=>{stance=v}));
 if(view==='flat'){stances();o.append(fleet(M.AIR.map(a=>[a[1],`a|${stance}|${a[0]}|flat`])))}
 else if(view==='places'){sr.append(pickRow([['drop','Curb'],['stairs','Stairs or gap'],['qp','Bank or quarter']],place,v=>{place=v}));stances();o.append(fleet(M.AIR.filter(a=>a[3]<4).map(a=>[a[1],`a|${stance}|${a[0]}|${place}`])))}
 else if(view==='grinds'){sr.append(pickRow(M.GRIND_PLACES.map(([p],i)=>[p,['Curb','Ledge','Bar','Rail','Coping'][i]]),spot,v=>{spot=v}));o.append(fleet(M.GRIND.map(g=>[g[1],`g|${g[0]}|${spot}`])));
  const outs=ALL.filter(k=>k[0]==='c'&&(tracked(k)||isReady(k)));if(outs.length)o.append(el('h3',null,'Out tricks'),fleet(outs.map(k=>[M.name(k),k])))}
 else for(const[t,c,sty]of[['Manuals','manual','flat'],['Flat ground slides','flat','flat'],['Walls, poles and curbs','street','street'],['Footplants and no-complies','oldschool','oldschool'],['Transition','trans','trans'],['Freestyle','freestyle','freestyle']]){
  const f=fleet(M.OTHER.filter(x=>x[2]===c).map(x=>[x[1],'o|'+x[0]]).concat(customs(c==='flat'?'flatslide':c).map(k=>[M.name(k),k])));
  if(S.less.includes(sty)){const d=el('details','more');d.append(el('summary',null,t+' (you see less of this)'),f);o.append(d)}else o.append(el('h3',null,t),f)}
 if(view!=='other'){const own=customs(view);if(own.length)o.append(el('h3',null,'Your own'),fleet(own.map(k=>[M.name(k),k])))}
 o.style.minHeight=''}

// ---------- next trick: one pick at a time, three kinds ----------
let slotIdx=[0,0,0],slotShown=[null,null,null],slot=0,build=null;
const FAMP={heel:'heelflips',kick:'kickflips',bshove:'shove-its',fshove:'fs shove-its',fsspin:'frontside spins',bsspin:'backside spins'};
const ICO={re:'<path d="M20 12a8 8 0 1 1-2.3-5.6M20 4v5h-5"/>',how:'<path d="M5 6h14M5 12h10M5 18h6"/>',back:'<path d="M15 5l-7 7 7 7"/>'};
const svgIcon=n=>`<svg viewBox="0 0 24 24" aria-hidden="true">${ICO[n]}</svg>`;
// someone new: the classic first tricks in the order people learn them, then the easiest of the rest
const EASE=['a|reg|ollie|flat','o|manual','a|reg|bs-shove|flat','a|reg|fs-180|flat','o|dropin','a|reg|bs-180|flat','a|reg|fs-shove|flat','o|nocomply','o|boneless','o|rock','a|reg|kickflip|flat','a|reg|heelflip|flat'];
const isNew=()=>Object.keys(S.cells).filter(k=>lvl(k)>=2).length<6,easy=k=>{const i=EASE.indexOf(k);return i<0?50+M.diff(k):i};
const fromScratch=()=>ready().filter(liked).sort((a,b)=>easy(a)-easy(b));
function fillSlot(i){let list=slotList(i);const old=slotShown[i];if(isNew())list=(i===2?list:fromScratch()).filter(k=>!slotShown.some((y,j)=>j!==i&&y===k)).sort((a,b)=>easy(a)-easy(b)).slice(0,6);let k=list.length?list[slotIdx[i]%list.length]:null;if(k&&k===old&&list.length>1)k=list[(list.indexOf(k)+1)%list.length];if(i===1){build=null;if(!k){const f=OPP[strongest()],b=buildUp(f);if(b&&(tracked(b)||isReady(b))){k=b;build=f}}}
 if(!k){const r=fromScratch().filter(x=>!slotShown.some((y,j)=>j!==i&&y===x));if(r.length)k=r[slotIdx[i]%Math.min(r.length,8)]} // someone new still gets a first trick
 slotShown[i]=k}
const stale=i=>{const k=slotShown[i];return !k||S.skip.includes(k)||(i===1&&build?lvl(k)>=3:!isReady(k))};
function freshNext(){for(let i=0;i<3;i++)if(stale(i))fillSlot(i);paintCard();paintUnlock()}
function paintNext(){for(let i=0;i<3;i++){slotShown[i]=null;fillSlot(i)}paintCard();paintUnlock()}
function slotWhy(i){const t=strongest(),f=famOf(slotShown[i]);if(i===2)return'Something different';if(!famScore(t)||(f!==t&&f!==OPP[t]))return i?'Another good one to start with':'A good place to start';return i?`The other side: ${FAMP[OPP[t]]}`:`Next step from your ${FAMP[t]}`}
const blocksText=k=>M.reqs(k).map(r=>r.any?M.name(r.any.find(met)?.[0]||r.any[0][0]):M.name(r[0])).join(' + ');
const cap=t=>t?t.charAt(0).toUpperCase()+t.slice(1):t;
function paintCard(){const s=$('slots');s.textContent='';['Next step','Other side','Different'].forEach((n,i)=>{const b=el('button',null,n);b.type='button';b.setAttribute('aria-pressed',i===slot);b.onclick=()=>{if(i===slot)return;const d=i>slot?-1:1;slot=i;Look.toss(d,paintCard)};s.append(b)});
 const o=$('nextOut'),k=slotShown[slot];o.textContent='';const c=el('div','pk'),h=el('h3','hand'),w=el('p','why');c.append(h,w);o.append(c);
 if(!k){Look.letters(h,'Nothing yet',72,34);w.append(el('b',null,'Nothing is ready here'),'Log some tries or set your levels in My tricks, and this fills up.');return}
 Look.letters(h,M.name(k),80,30);
 if(slot===1&&build){const opens=ALL.filter(x=>!tracked(x)&&famOf(x)===build&&x.endsWith('|flat')&&x.split('|')[2]!==k.split('|')[2]&&M.reqs(x).some(r=>!r.any&&r[0]===k)).map(M.name);w.append(el('b',null,slotWhy(1)),`Get it to most times and it opens ${opens.length?opens.slice(0,2).join(' and ').toLowerCase():'this whole family'}.`)}
 else{const cu=M.cue(k),bl=blocksText(k);w.append(el('b',null,slotWhy(slot)),cu&&cu!=='commit and ride away'?cap(cu)+(/[.!?]$/.test(cu)?'':'.'):bl?'Builds on '+bl.toLowerCase().replaceAll(' + ',' and ')+'.':'')}
 const row=el('div','ctl'),cb=(ic,t,fn)=>{const b=el('button','cb');b.type='button';b.innerHTML=svgIcon(ic);b.append(el('span',null,t));b.onclick=fn;return b};
 const add=el('button','go');add.type='button';const paintAdd=()=>{const on=S.session.keys.includes(k);add.textContent=on?'In your sesh':'Add to sesh';add.classList.toggle('alt',on);add.setAttribute('aria-pressed',on)};paintAdd();
 add.onclick=()=>{Look.again(add);Look.hit(.7);if(S.session.keys.includes(k)){removeFromSession(k);toast('Taken out')}else{addToSession(k);toast('In your sesh');Look.burst();Look.hop()}paintAdd()};
 row.append(cb('re','Swap',()=>swapPick(1)),add,cb('how','Steps',()=>openSheet(k)));
 const two=el('div','two'),got=el('button','ghost','I can do it'),no=el('button','ghost','Not for me');got.type=no.type='button';
 got.onclick=()=>{const q=el('div','how5');q.append(el('p',null,'How well do you land it?'),levelRow(k,v=>{paintAll();if(v>=0)toast(`${SHORT[v]}`);if(stale(slot))Look.toss(1,()=>{fillSlot(slot);paintCard();paintUnlock()});else paintCard()}));const b=el('button','ghost','Back');b.type='button';b.onclick=paintCard;q.append(b);row.replaceWith(q);two.remove()};
 no.onclick=()=>{if(!S.skip.includes(k))S.skip.push(k);save();toast('Won’t suggest it again');Look.toss(-1,()=>{fillSlot(slot);paintCard();paintUnlock()})};two.append(got,no);c.append(row,two)}
function swapPick(d){Look.toss(d,()=>{slotIdx[slot]++;fillSlot(slot);paintCard()})}
Look.onThrow=swapPick;
function paintDaily(){const o=$('daily');o.textContent='';if(!S.daily||S.daily.d!==today()){let r=ready().filter(interesting).filter(liked);if(!r.length)return;if(r.length>1){if(isNew())r=r.sort((a,b)=>easy(a)-easy(b)).slice(0,6);const n=slotShown[0]||slotList(0)[0]||fromScratch()[0];r=r.filter(k=>k!==n)}let h=0;for(const ch of today())h=(h*31+ch.charCodeAt(0))>>>0;S.daily={d:today(),key:r[h%r.length],done:false};save()}
 const k=S.daily.key,d=el('div','daily'),n=el('h3','hand'),two=el('div','two');d.append(el('p','tag',S.daily.done?'Daily challenge done':'Daily challenge, +150 XP when you land it'),n);o.append(d);Look.letters(n,M.name(k),48,26);if(S.daily.done)return;
 const b=el('button','ghost',S.session.keys.includes(k)?'In your sesh':'Add to sesh'),h=el('button','ghost','Steps');b.type=h.type='button';b.onclick=()=>{if(S.session.keys.includes(k))return;addToSession(k);b.textContent='In your sesh';toast('In your sesh');Look.burst()};h.onclick=()=>openSheet(k);two.append(b,h);d.append(two)}

// ---------- session ----------
function logbar(k,small){const w=el('div'),b=el('div','logrow'),t=(S.session.tally||{})[k],msg=t?[[t[0],'landed'],[t[1],'close'],[t[2],'missed']].filter(x=>x[0]).map(x=>x.join('\u00a0')).join(', '):'No tries today';
 b.append(el('span','tally',msg));for(const[c,n,r]of[['m','Miss',0],['c','Close',1],['l','Landed',2]]){const x=el('button',c,n);x.type='button';x.onclick=()=>{log(k,r);if(w.isConnected)w.replaceWith(logbar(k,small));if(r!==2){const row=document.querySelector(`[data-row="${CSS.escape(k)}"]`);row?.classList.add('shk')}};b.append(x)}w.append(b);
 if(!small){const a=el('button','ghost');a.type='button';const p=()=>{a.textContent=S.session.keys.includes(k)?'In your sesh':'Add to sesh'};p();a.onclick=()=>{if(S.session.keys.includes(k))removeFromSession(k);else{addToSession(k);toast('In your sesh')}p()};w.append(a)}return w}
function paintSession(){const ul=$('sessList');ul.textContent='';if(S.session.d!==today())S.session={d:today(),keys:[]};paintPlan();
 if(!S.session.keys.length){const p=el('li','none','Nothing here yet. Add a trick from Next trick or My tricks, then log every try here.');ul.append(p)}
 S.session.keys.forEach((k,i)=>{const li=el('li','boardrow');li.style.setProperty('--i',i);li.dataset.row=k;const l=el('div','lie'),im=el('img');im.src=`img/d${deckOf(k)}.webp`;im.alt='';const h=el('h3'),n=M.name(k),b=el('button',null,n);b.type='button';h.style.fontSize=(n.length>30?24:n.length>17?32:44)+'px';b.onclick=()=>openSheet(k);h.append(b);
  const x=el('button','x','×');x.type='button';x.setAttribute('aria-label','Take out '+n);x.onclick=()=>removeFromSession(k);l.append(im,h,x);li.append(l,logbar(k,true));ul.append(li)})}
function paintPlan(){const o=$('planOut'),b=$('planBtn');o.textContent='';const pl=S.session.plan;b.textContent=!pl?'Plan my session':pl.open?'Hide the plan':'Show my plan';b.classList.toggle('alt',!!(pl&&pl.open));b.setAttribute('aria-expanded',!!(pl&&pl.open));if(!pl||!pl.open)return;
 const bar=el('div','planbar'),nw=el('button','ghost small','New plan'),all=el('button','ghost small','Add all to sesh');nw.type=all.type='button';nw.onclick=()=>{if(confirmNew()){const p=buildPlan();if(p){S.session.plan=p;savePlan()}}};
 all.onclick=()=>{for(const s of pl.steps)for(const k of s.keys)if(!k.startsWith('x|')&&!S.session.keys.includes(k))S.session.keys.push(k);save();paintSession();toast('In your sesh')};bar.append(nw,all);o.append(bar);if(pl.note)o.append(el('p','note ctr',pl.note));
 pl.steps.forEach((s,si)=>{const c=el('div','planstep'+(s.main?' main':'')),hd=el('div','pshead'),rm=el('button','x','×');rm.type='button';rm.setAttribute('aria-label','Remove this step');rm.onclick=()=>{pl.steps.splice(si,1);savePlan()};hd.append(el('span','num',String(si+1)),el('h3',null,s.t),rm);c.append(hd);if(s.w)c.append(el('p','why',s.w));
  if(s.items){const ol=el('ol','line');for(const t of s.items)ol.append(el('li',null,t));c.append(ol)}
  if(s.keys.length||!s.items){const ul=el('ul','prows');s.keys.forEach((k,ki)=>{const li=el('li');li.dataset.row=k;const top=el('div','prow'),nm=el('button','pname',M.name(k));nm.type='button';nm.append(lvChip(k));nm.onclick=()=>openSheet(k);const tools=el('div','ptools'),mk=(lab,aria,fn,dis)=>{const x=el('button','pt',lab);x.type='button';x.setAttribute('aria-label',aria);x.disabled=!!dis;x.onclick=fn;tools.append(x)};
    if(s.keys.length>1){mk('↑','Move up',()=>{[s.keys[ki-1],s.keys[ki]]=[s.keys[ki],s.keys[ki-1]];savePlan()},ki===0);mk('↓','Move down',()=>{[s.keys[ki+1],s.keys[ki]]=[s.keys[ki],s.keys[ki+1]];savePlan()},ki===s.keys.length-1)}
    mk('⇄','Swap for a similar trick',()=>{const n=swapFor(k,s.keys);if(!n){toast('No similar trick to swap in');return}s.keys[ki]=n;savePlan()});mk('×','Remove',()=>{s.keys.splice(ki,1);savePlan()});top.append(nm,tools);li.append(top,logbar(k,true));ul.append(li)});c.append(ul);
   const af=el('form','padd'),inp=el('input'),go=el('button','ghost small','Add');inp.placeholder='Add a trick';inp.setAttribute('list','coachList');inp.setAttribute('aria-label','Add a trick to this step');af.append(inp,go);
   af.onsubmit=e=>{e.preventDefault();const t=inp.value.trim();if(!t)return;const k=M.parse(t)||('x|'+t.toLowerCase());if(k.startsWith('x|')&&!S.cells[k])S.cells[k]={m:-1};if(!s.keys.includes(k))s.keys.push(k);savePlan()};c.append(af)}
  if(s.n)c.append(el('p','pnote',s.n));o.append(c)})}

// ---------- full screen: a trick, or a word with you ----------
function sheetTop(title,back){const p=$('sheetPan');p.textContent='';p.classList.remove('first');const t=el('div','top'),x=el('button','x');x.type='button';x.setAttribute('aria-label',back?'Back':'Close');x.innerHTML=svgIcon('back');x.onclick=()=>closeSheet();const h=el('h2',null,title);h.style.fontSize=(title.length>34?28:title.length>20?34:title.length>14?37:46)+'px';t.append(x,h);p.append(t);return p}
function sheet(title){sheetKey=null;const p=sheetTop(title);p.scrollTop=0;$('sheet').setAttribute('aria-label',title);$('sheet').hidden=false;Look.open(title,.62);return p}
function closeSheet(){$('sheet').hidden=true;sheetKey=null;lessonStep=0;Look.shut(tabNow());if(tabNow()==='learn'){freshNext();paintDaily()}}
let lessonStep=0;
function openSheet(k){const same=sheetKey===k&&!$('sheet').hidden,y=$('sheetPan').scrollTop;if(!same)lessonStep=0;sheetKey=k;const p=sheetTop(M.name(k),true),s=st(k);$('sheet').setAttribute('aria-label',M.name(k));$('sheet').hidden=false;const pic=!!feetBlock(k);Look.open(k,pic?0:.3);if(!pic){const l=el('div','lie'),im=el('img');im.src=`img/d${deckOf(k)}.webp`;im.alt='';l.append(im);p.append(l)}
 p.append(lessonBlock(k));p.append(logbar(k));
 const film=el('button','ghost','Film a try, get coached');film.type='button';film.onclick=()=>{closeSheet();$('coachTrick').value=M.name(k);showTab('coach')};p.append(film);
 p.append(el('h4','lh','How well you land it'),levelRow(k,()=>{paintAll();openSheet(k)}));if(s.level>=0)p.append(el('p','note ctr',(s.from==='tries'?'Worked out from your last tries.':'Set by you. After 5 logged tries it follows your land rate.')+(s.rusty?' It’s been a while, so it may be rusty.':'')));
 if(s.tries){const g=el('div','stats'),box=(v,l)=>{const d=el('div');d.append(el('b',null,v),el('span',null,l));return d},ago=s.last?M.daysSince(s.last):null;g.append(box(String(s.tries),'tries'),box(String(s.lands),'landed'),box(s.rate==null?'–':Math.round(s.rate*100)+'%','of the last 20'),box(ago==null?'–':ago===0?'today':ago+'d','last land'));p.append(g)}
 p.append(cueRow(cap(M.cue(k))));
 if(M.breakdown(k,met).length>1)p.append(el('h4','lh','Build up to it'),buildList(k));const L=window.SkateLessons&&SkateLessons.lesson(k);p.append(wrongBlock(L));
 const bd=M.body(k);if(bd)p.append(el('h4','lh','What your body does'),el('p','sub ctr',bd));
 const rq=M.reqs(k);if(rq.length){const c=el('div','chips');for(const r of rq)c.append(el('span','chip'+(met(r)?'':' no'),(met(r)?'✓ ':'✗ ')+reqText(r)));p.append(el('h4','lh','Building blocks'),c)}
 const has=r=>r.any?r.any.some(x=>x[0]===k):r[0]===k,opens=ALL.filter(o=>{if(tracked(o)||M.easier(o,lvl))return false;const q=M.reqs(o);return q.some(has)&&q.every(r=>met(r)||has(r))}).slice(0,8);
 if(opens.length){const c=el('div','chips');for(const o of opens){const b=el('button','chip',M.name(o));b.type='button';b.onclick=()=>openSheet(o);c.append(b)}p.append(el('h4','lh',s.level>=3?'This opens up':'Land it most times to open'),c)}
 const nx=el('label','row'),cb=el('input');cb.type='checkbox';cb.checked=S.skip.includes(k);cb.onchange=()=>{S.skip=cb.checked?[...new Set([...S.skip,k])]:S.skip.filter(x=>x!==k);save()};nx.append(cb,el('span',null,'Never suggest this one'));p.append(nx);p.scrollTop=same?y:0}
function wrongBlock(L){const f=document.createDocumentFragment();if(!L)return f;if(L.checked&&L.probs&&L.probs.length){f.append(el('h4','lh','If it goes wrong'));const ul=el('ul','fixes probs');for(const[see,why,fix,src]of L.probs){const li=el('li');li.append(el('b',null,see));if(why){const w=el('span','pwhy');w.append(el('i',null,'Why: '),why);li.append(w)}const x=el('span','pfix');x.append(el('i',null,'Fix: '),fix);li.append(x,el('small','psrc',src));ul.append(li)}f.append(ul)}
 if(L.checked&&L.check){const c=el('p','gotit');c.append(el('b',null,'You’ve got it when '),L.check.charAt(0).toLowerCase()+L.check.slice(1));f.append(c)}return f}
function lessonBlock(k){const f=document.createDocumentFragment(),L=window.SkateLessons&&SkateLessons.lesson(k),fd=feetBlock(k);if(fd)f.append(fd);if(!L)return f;
 if(!L.checked){const n=el('p','sub ctr');n.append(el('b',null,'No full lesson yet. '),'We couldn’t find a trick tip detailed enough to write real steps for this one, so we’re not showing guesses.');f.append(n);if(L.def){const d=el('p','sub ctr');d.append(el('b',null,'What it is: '),L.def[0]+' ',el('small','psrc',L.def[1]));f.append(d)}return f}
 const box=el('div','stp'),dots=el('div','dots'+(L.stages.length>8?' many':'')),N=L.stages.length;box.setAttribute('aria-live','polite');const go=i=>{lessonStep=Math.max(0,Math.min(N-1,i));[...box.children].forEach((d,j)=>{d.classList.toggle('on',j===lessonStep);d.setAttribute('aria-hidden',j!==lessonStep)});[...dots.children].forEach((b,j)=>j===lessonStep?b.setAttribute('aria-current','step'):b.removeAttribute('aria-current'));const h=box.children[lessonStep].firstChild;Look.letters(h,h.getAttribute('aria-label')||h.textContent,56,34)};
 L.stages.forEach(([t,d],i)=>{const s=el('div');s.append(el('h3','hand',t),el('p',null,d));box.append(s);const b=el('button',null,String(i+1));b.type='button';b.setAttribute('aria-label',`Step ${i+1} of ${N}: ${t}`);b.onclick=()=>go(i);dots.append(b)});
 let x0=null;box.onpointerdown=e=>{x0=e.clientX};box.onpointerup=e=>{if(x0!=null&&Math.abs(e.clientX-x0)>36)go(lessonStep+(e.clientX<x0?1:-1));x0=null};box.onpointercancel=()=>{x0=null};
 f.append(box,dots);requestAnimationFrame(()=>box.isConnected&&go(Math.min(lessonStep,N-1)));return f}

// the board from above. Foot spots and arrows come from feet.js; this only draws them.
function feetBlock(k){const p=k.split('|'),base=p[0]==='a'?p[2]:k;if(!window.SkateFeet||!window.FEET_CHECKED||!FEET_CHECKED.has(base))return null;const L=SkateFeet.layout(k,M);if(!L)return null;const goofy=!!S.goofy,sta=L.st||'reg',nol=sta==='nollie',G=goofy!==(sta==='switch'),left=!G;
 const X=x=>{let v=nol?1-x:x;v=left?1-v:v;return 30+v*260},Y=y=>118-y*66,A=a=>{let v=nol?180-a:a;v=left?180-v:v;return -v},T=(x,y,t,c='',r=0)=>`<text ${r?`transform="translate(${x},${y}) rotate(${r})"`:`x="${x}" y="${y}"`} text-anchor="middle" class="${c}">${t}</text>`;
 const foot=(f,front,pops)=>{const x=X(f[0]),y=Y(f[1]);return`<g transform="translate(${x},${y}) rotate(${A(f[2])})"><image href="img/sole-${front?'f':'b'}.webp" x="-52" y="-21.2" width="104" height="42.4"/></g>${pops?`<ellipse cx="${x}" cy="${y}" rx="30" ry="58" fill="none" stroke="#f1eee6" stroke-width="2" stroke-dasharray="5 5"/>`:''}`};
 const pf=nol?'f':(L.pop||'b');let marks=T(left?6:314,85,'NOSE','',left?-90:90)+T(left?314:6,85,'TAIL','',left?90:-90)+T(160,42,'toe edge')+T(160,136,'heel edge');
 for(const a of L.ar||[]){const[[a1,b1],[a2,b2]]=a.p,x1=X(a1),y1=Y(b1),x2=X(a2),y2=Y(b2),c=a.c||0,mx=(x1+x2)/2+c*260,my=(y1+y2)/2-Math.abs(c)*40,an=Math.atan2(y2-my,x2-mx),hd=s=>`${x2-11*Math.cos(an+s)},${y2-11*Math.sin(an+s)}`;
  marks+=`<path class="arr" d="M${x1},${y1} Q${mx},${my} ${x2},${y2}" fill="none" stroke="#f1eee6" stroke-width="5" stroke-linecap="round"/><path d="M${hd(.55)} L${x2},${y2} L${hd(-.55)}" fill="none" stroke="#f1eee6" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`+T(Math.max(52,Math.min(268,x2)),y2<52?y2-9:y2>118?y2+19:y2-12,a.l,'fa')}
 if(L.spin){const cw=(/^bs/.test(L.spin)!==G)!==(sta==='fakie'),xa=114,xb=206,s=cw?xa:xb,e=cw?xb:xa,q=cw?-1:1;marks+=`<path class="arr" d="M${s},26 A60 18 0 0 ${cw?1:0} ${e},26" fill="none" stroke="#f1eee6" stroke-width="4" stroke-linecap="round"/><path d="M${e+q*11},21 L${e},27 L${e+q*3},14" fill="none" stroke="#f1eee6" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`+T(160,4,L.spin,'fa')}
 const w=el('div','feet'),d=el('div','demo');d.setAttribute('role','img');d.setAttribute('aria-label',`Foot spots for ${M.name(k)}, seen from above`);
 d.innerHTML=`<div class="tilt"><i class="shad"></i><div class="lift"><div class="turn"><div class="flp"><div class="face"><img src="img/grip.webp" alt=""></div><div class="face u"><img src="img/under.webp" alt=""></div></div><div class="fg"><svg viewBox="0 0 320 170">${foot(L.b,nol,nol?true:pf==='b')}${foot(L.f,!nol,nol?false:pf==='f')}<g class="marks">${marks}</g></svg></div></div></div></div>`;
 w.append(d);const act=el('div','two'),sw=el('button','ftog',goofy?'Goofy, switch to regular':'Regular, switch to goofy');sw.type='button';sw.onclick=()=>{S.goofy=!S.goofy;save();const n=feetBlock(k);if(n)w.replaceWith(n)};
 const mv=Look.calm?null:boardMove(k,L,X,Y,G);if(mv){const b=el('button','ftog','Watch the board');b.type='button';b.onclick=()=>watchBoard(d,mv);act.append(b)}act.append(sw);
 const c=el('p','feetcap');c.textContent=`Red is your front foot, white is your back foot. The ringed foot pops. ${SkateFeet.caption(k,goofy)}`;w.append(c,act);return w}
// which way the board goes, read off the same arrows. Left out where the arrow and the turn could be read two ways.
function boardMove(k,L,X,Y,G){const b=k.split('|')[2]||'',sta=L.st||'reg';let yaw=0,roll=0;if(/kick|flip/.test(b)&&!/heel/.test(b))roll=-360;if(/heel/.test(b))roll=360;const big=/360|bigspin/.test(b)?360:180,sc=(L.ar||[]).find(a=>a.p[0][0]<.5);
 if(sc)yaw=(X(sc.p[0][0])-160)*(Y(sc.p[1][1])-Y(sc.p[0][1]))>0?big:-big;let body=0;if(/^(fs|bs) 180/.test(L.spin||''))body=(/^bs/.test(L.spin)!==G)!==(sta==='fakie')?180:-180;if(!sc)yaw=body;
 if((yaw||body)&&sta!=='reg'&&sta!=='switch')return null;if(sc&&body&&Math.sign(yaw)!==Math.sign(body))return null;return{yaw,roll,body}}
function watchBoard(d,m){if(d.dataset.on)return;d.dataset.on=1;d.classList.add('busy');const q=s=>d.querySelector(s),D={duration:1250,easing:'cubic-bezier(.35,0,.4,1)',fill:'forwards'},an=[];const run=(s,k,o)=>{const a=q(s).animate(k,o);an.push(a);return a};
 run('.lift',[{transform:'scale(1)'},{transform:'scale(1.22) translateY(-30px)',offset:.45},{transform:'scale(1)'}],D);run('.shad',[{transform:'none',opacity:1},{transform:'translate(26px,44px) scale(.72)',opacity:.5,offset:.45},{transform:'none',opacity:1}],D);
 run('.flp',[{transform:'rotateX(0)'},{transform:'rotateX(0)',offset:.1},{transform:`rotateX(${m.roll}deg)`,offset:.78},{transform:`rotateX(${m.roll}deg)`}],D);run('.fg',[{transform:'rotate(0)'},{transform:`rotate(${(m.body-m.yaw)/2}deg) scale(1.16)`,offset:.45},{transform:`rotate(${m.body-m.yaw}deg)`}],D);
 run('.turn',[{transform:'rotate(0)'},{transform:`rotate(${m.yaw}deg)`}],D).onfinish=()=>{if(d.isConnected){Look.hit(1);const r=d.getBoundingClientRect();Look.burst(innerWidth/2,r.top+r.height*.62,14)}setTimeout(()=>{an.forEach(a=>a.cancel());d.classList.remove('busy');delete d.dataset.on},900)}}

// ---------- dice ----------
let diceKey=null,diceKind='trick',rolling=false;
function dicePool(){const r=isNew()?fromScratch().slice(0,8):ready().filter(interesting).filter(liked);return r.length?r:keysAll().filter(k=>tracked(k)&&liked(k))}
function dressDie(but){const p=dicePool().filter(k=>k!==but&&M.name(k).length<18).sort(()=>Math.random()-.5);for(let i=0;i<6;i++)Look.face(i,p.length?M.name(p[i%p.length]):['Ollie','Manual','Shove-it','Kickflip','Heelflip','Fs 180'][i])}
function rollDice(kind){if(rolling)return;diceKind=kind||diceKind;rolling=true;$('diceActs').hidden=true;const tx=$('diceTxt'),sub=$('diceSub');tx.style.opacity=0;sub.textContent='';let line=null,k=null;
 if(diceKind==='line')line=makeLine();else{const r=rarely(ready().filter(interesting));k=r.length?r[Math.floor(Math.random()*r.length)]:null}
 dressDie(k);Look.throwDie(line?'Line':k?M.name(k):'?');
 setTimeout(()=>{rolling=false;tx.style.opacity=1;tx.textContent='';tx.removeAttribute('aria-label');diceKey=line||k;$('diceActs').hidden=!diceKey;$('diceHow').hidden=!k;$('diceAdd').textContent=line?'Add them all to sesh':'Add to sesh';Look.hit(1.5);const b=$('dice').getBoundingClientRect();Look.burst(innerWidth/2,b.top+240,14);
  if(k){Look.letters(tx,M.name(k),76,30);const r=M.reqs(k).length,t=blocksText(k).toLowerCase().replace(/ \+ (?!.* \+ )/,' and ').replaceAll(' + ',', ');sub.textContent=r?`It builds on ${t}, and you have ${r>1?r>2?'them all':'both':'that'}.`:'You’re ready for this one.'}
  else if(line){tx.style.fontSize='';const o=el('ol','dline');line.forEach((q,i)=>{const li=el('li'),b=el('button',null,M.name(q)),ride=M.rideAway(q);b.type='button';b.onclick=()=>openSheet(q);li.append(b,el('span',null,(i===0?'Setup':i===line.length-1?'Ender':'Then')+(ride!=='regular'&&i<line.length-1?', rides away '+ride:'')));o.append(li)});tx.append(o);sub.textContent='Push between tricks and keep your speed. Your hardest trick goes last. Tap a trick for its steps.'}
  else if(diceKind==='line'){Look.letters(tx,'No line fits yet',60,34);sub.textContent='Lock a few more tricks, on flat and on an obstacle, then roll again.'}
  else{Look.letters(tx,'Nothing ready',60,34);sub.textContent='Set your levels in My tricks, or get a few more to Most times, and roll again.'}},Look.calm?150:1180)}
$('rollNew').onclick=()=>rollDice('trick');$('rollLine').onclick=()=>rollDice('line');
$('dice').onclick=()=>{if(!Look.wasDrag())rollDice()};$('dice').onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();rollDice()}};
$('diceHow').onclick=()=>{if(diceKey&&!Array.isArray(diceKey))openSheet(diceKey)};
$('diceAdd').onclick=()=>{if(diceKey){[].concat(diceKey).forEach(addToSession);toast('In your sesh');Look.burst()}};
$('diceSub').textContent='It only picks tricks you’re ready for.';dressDie();

// ---------- small screens of their own ----------
// a game needs tricks: say so, and show the way
{const game=paintSkate;paintSkate=()=>{if(flatOwned().length){game();return}G=null;const c=$('skate');c.textContent='';c.append(el('p',null,'The app calls tricks you already land, and it doesn’t know any yet.'));const b=el('button','ghost','Set my levels');b.type='button';b.onclick=()=>showTab('tricks');c.append(b)}}
// what went wrong with a clip should never sit below the edge of the screen
new MutationObserver(()=>{const b=$('coachOut').querySelector('.coachBad');if(b)b.scrollIntoView({block:'center',behavior:Look.calm?'auto':'smooth'})}).observe($('coachOut'),{childList:true});
// the first minute: which way you stand and what you can do, so the first pick fits
const STARTERS=['a|reg|ollie|flat','a|reg|bs-shove|flat','a|reg|fs-180|flat','a|reg|bs-180|flat','a|reg|kickflip|flat','a|reg|heelflip|flat','o|manual','o|dropin'];
function welcome(){const p=sheet('What can you do?');p.classList.add('first');const done=()=>{localStorage.setItem('spot.welcomed','1');if(!S.daily?.done)S.daily=null;paintNext();closeSheet();paintAll()};p.querySelector('.x').onclick=done;
 p.append(el('h4','lbl','Which foot goes in front?'));const row=el('div','tabrow'),paintRow=()=>{row.textContent='';for(const[g,n]of[[false,'Left, regular'],[true,'Right, goofy']]){const b=el('button',null,n);b.type='button';b.setAttribute('aria-pressed',!!S.goofy===g);b.onclick=()=>{S.goofy=g;save();paintRow()};row.append(b)}};paintRow();
 p.append(row,el('p','sub','Tap the tricks you can land. Every tap goes up a level.'));const f=el('div','fleet few'),go=el('button','go'),paintGo=()=>{go.textContent=STARTERS.some(tracked)?'Let’s go':'I’m brand new'};
 STARTERS.forEach((k,i)=>{const b=el('button','bd'),paint=()=>{const l=lvl(k),sw=el('span','sway'),n=M.name(k);sw.append(deck(deckOf(k),l));b.textContent='';b.append(sw,el('span',null,n),el('small',null,l<0?'Never':SHORT[l]));b.setAttribute('aria-label',`${n}: ${l<0?'never':LEVELS[l]}. Tap to go up a level`)};b.type='button';b.style.setProperty('--i',i);b.style.setProperty('--r',[-5,4,-3,6,4,-5,3,-6][i]+'deg');
  b.onclick=()=>{const l=lvl(k),n=l<0?1:l===4?-1:l+1;setLevel(k,n);paint();if(!Look.calm)Look.again(b.querySelector('.dk'));Look.hit(n===4?1:.4);if(n===4)Look.burst();paintGo()};paint();f.append(b)});
 go.type='button';go.onclick=done;paintGo();const o=el('button','ghost','I have a backup');o.type='button';o.onclick=()=>{localStorage.setItem('spot.welcomed','1');bringSheet(false)};p.append(f,go,o)}
{const bring=bringSheet;bringSheet=first=>first?welcome():bring(false)}
// the bar makes room for the keyboard, and waits a beat so it never lands under a finger
{let t;const typing=e=>e.target.matches?.('input:not([type=checkbox]):not([type=time]):not([type=file]),textarea');addEventListener('focusin',e=>{clearTimeout(t);if(typing(e))document.body.classList.add('typing');else t=setTimeout(()=>document.body.classList.remove('typing'),350)});addEventListener('focusout',()=>{clearTimeout(t);t=setTimeout(()=>document.body.classList.remove('typing'),350)})}
{const safe=safeSheet;safeSheet=first=>{safe(first);if(first)$('sheetPan').classList.add('first')}}

// ---------- paint + boot ----------
function paintAll(){ALL=M.allKeys();paintStyles();paintXp();paintSummary();paintGrid();paintSession();paintDaily();paintLadders();paintUnlock()}
paintAll();paintNext();paintSkate();newGameIdea();
function coachInit(){const dl=$('coachList');if(!dl||dl.childElementCount)return;const seen=new Set();for(const k of keysAll()){const n=M.name(k);if(seen.has(n))continue;seen.add(n);const o=el('option');o.value=n;dl.append(o)}}
// ---------- Coach cam, read on the phone ----------
const native=window.capacitorExports,plug=n=>native?native.registerPlugin(n):null;
const Pose=plug('PoseCoach');
const FAIL={body:'I couldn’t follow your body for enough of that clip. Film side on, with your whole body in frame and good light.',small:'You’re too small in the picture to read. Stand 3 to 4 metres away.',jump:'I couldn’t find a pop in that clip. Coach cam reads tricks where you jump, filmed with a still phone. Keep filming until you have rolled away.',early:'The clip starts too late. Start filming a second before you pop.',
 camera_denied:'Coach cam can’t use your camera. Turn it on in Settings, under Spot scan, or pick a clip instead.',no_camera:'There is no camera here. Pick a clip instead.',unreadable:'That clip would not open. Try another one.',tracking:'Body tracking did not work on this phone. Try again, or restart the app.'};
const BONES=[['neck','leftShoulder'],['neck','rightShoulder'],['leftShoulder','leftElbow'],['leftElbow','leftWrist'],['rightShoulder','rightElbow'],['rightElbow','rightWrist'],['neck','root'],['root','leftHip'],['root','rightHip'],['leftHip','leftKnee'],['leftKnee','leftAnkle'],['rightHip','rightKnee'],['rightKnee','rightAnkle']];
let coaching=false;
async function drawBody(f){const i=new Image();i.src=f.img;await i.decode();const c=document.createElement('canvas');c.width=i.naturalWidth;c.height=i.naturalHeight;const x=c.getContext('2d');x.drawImage(i,0,0);x.lineWidth=Math.max(2,c.width/110);x.lineCap='round';x.strokeStyle='#ffd60a';x.fillStyle='#e0241b';
 const at=n=>{const q=f.p[n];return q&&q[2]>=.3?[q[0]*c.width,q[1]*c.height]:null};for(const[a,b]of BONES){const p=at(a),q=at(b);if(p&&q){x.beginPath();x.moveTo(...p);x.lineTo(...q);x.stroke()}}
 for(const n in f.p){const p=at(n);if(p&&!/Eye|Ear/.test(n)){x.beginPath();x.arc(...p,x.lineWidth*1.3,0,7);x.fill()}}c.className='frm';return c}
function pickFrames(n,at){const keep=new Set(Object.values(at).filter(v=>v!=null));for(let i=0;keep.size<10&&i<10;i++)keep.add(Math.round(i*(n-1)/9));return[...keep].sort((a,b)=>a-b)}
async function runCoach(source){if(coaching)return;const tn=$('coachTrick').value.trim(),out=$('coachOut');coaching=true;let busy=null;
 const bad=t=>{out.hidden=false;out.textContent='';const p=el('p','note coachBad',t);p.setAttribute('role','alert');out.append(p)};
 const start=()=>{if(busy)return;out.hidden=false;out.textContent='';busy=el('div','coachBusy');busy.setAttribute('role','status');busy.append(el('span','recdot'),el('b',null,'Reading your try…'));out.append(busy);busy.scrollIntoView({block:'center'})};
 let ear=null;try{ear=await Pose.addListener('reading',start);const first=await Pose.analyze({source});if(first.cancelled)return;start();
  const near=CoachRead.closer(first);if(near.fail){bad(FAIL[near.fail]);return}
  const clip=await Pose.closeUp(near),r=CoachRead.read(clip);if(r.fail){bad(FAIL[r.fail]);return}
  const list=CoachRead.judge(r),shown=pickFrames(clip.frames.length,r.at),NAME={[r.at.crouch]:'crouch',[r.at.pop]:'pop',[r.at.peak]:'highest point'};if(r.at.land!=null)NAME[r.at.land]='landing';
  const strip=el('div','fstrip');for(const[n,i]of shown.entries()){const d=el('figure',NAME[i]?'key':null);d.id='cf'+i;const c=await drawBody(clip.frames[i]);c.setAttribute('role','img');c.setAttribute('aria-label',`Frame ${n+1}`);d.append(c,el('figcaption',null,`${n+1}${NAME[i]?' · '+NAME[i]:''}`));strip.append(d)}
  out.textContent='';out.append(el('h3',null,tn||'Your try'),strip);if(first.cut)out.append(el('p','note','Your clip is long, so only the middle 15 seconds were read.'));
  const see=i=>{const b=el('button','frbtn',`Frame ${shown.indexOf(i)+1}`);b.type='button';b.onclick=()=>{const f=$('cf'+i);f.scrollIntoView({behavior:'smooth',inline:'center',block:'nearest'});f.classList.add('flash');setTimeout(()=>f.classList.remove('flash'),1200)};return b};
  const top=list.filter(a=>a.bad).sort((a,b)=>b.s-a.s)[0],c=el('div','fixfirst');c.append(el('div','tiptape'));c.firstChild.append(el('span',null,top?'Fix this first':'Looking good'),el('b',null,top?top.fix:'Nothing stood out in your body position'));
  if(top){for(const[a,b]of[['Why',top.why],['Drill',top.drill]]){const p=el('p');p.append(el('b',null,a+': '),b);c.append(p)}c.append(see(top.frame))}else c.append(el('p',null,'If it still isn’t working, the problem is probably in your feet or the flick, which Coach cam can’t see. Check the lesson.'));out.append(c);
  const ul=el('ul','areas');for(const a of list){const li=el('li'),row=el('div','arow');row.append(el('b',null,a.area),el('span','sure '+(a.bad?'est':'ok'),a.bad?'Work on it':'Good'));li.append(row,el('p',null,a.seen));if(a.fix){const p=el('p','afix');p.append(el('b',null,'Try: '),a.fix);li.append(p)}li.append(see(a.frame));ul.append(li)}out.append(ul);
  const no=['The board, your foot placement and your flick'];if(r.at.land==null)no.push('The landing, because the clip ends before it. Keep filming until you roll away.');else if(!r.dir)no.push('Your balance on the landing, because you weren’t rolling across the picture');
  out.append(el('h4','lh','Couldn’t judge'));const u=el('ul','good cant');for(const t of no)u.append(el('li',null,t));out.append(u);
  const k=tn&&M.parse(tn);if(k){out.append(el('h4','lh','How did it go?'),logbar(k));const b=el('button','ghost','See the lesson');b.type='button';b.style.marginTop='12px';b.onclick=()=>openSheet(k);out.append(b)}
  out.scrollIntoView({block:'start',behavior:'smooth'})}
 catch(e){bad(FAIL[e&&e.code]||'Something went wrong while reading it. Try again.');if(!e||!FAIL[e.code])console.error(e)}
 finally{coaching=false;busy?.remove();ear?.remove?.();Pose?.done?.()?.catch?.(()=>{})}}
$('coachFilm').onclick=$('goBtn').onclick=()=>runCoach('camera');$('coachPick').onclick=()=>runCoach('library');
$('coachTrick').addEventListener('focus',coachInit);coachInit();

async function openPhoto(f){const u=URL.createObjectURL(f),i=new Image();i.src=u;try{await i.decode();return i}finally{setTimeout(()=>URL.revokeObjectURL(u),30000)}}
const sizeOf=s=>[s.naturalWidth,s.naturalHeight];
// the round picture: your own one stays on this phone
function paintLens(){let u=null;try{u=localStorage.getItem('spot.lens')}catch(e){}const h=document.querySelector('#dropIn img.hero');if(h)h.src=u||'img/lens.jpg';const r=document.documentElement.style;if(u)r.setProperty('--lens',`url("${u}")`);else r.removeProperty('--lens')}
$('lensBtn').onclick=()=>{if(!localStorage.getItem('spot.lens')){$('lensFile').click();return}const p=sheet('Lens picture');p.append(el('p','sub','This is only the picture in the round lens. It does not scan anything.'));const a=el('button','go','Pick another'),b=el('button','ghost filebtn','Put the original back');a.onclick=()=>{closeSheet();$('lensFile').click()};b.onclick=()=>{localStorage.removeItem('spot.lens');paintLens();closeSheet()};p.append(a,b)};
$('lensFile').onchange=async()=>{const f=$('lensFile').files[0];if(!f)return;toast('Opening your picture…');
 try{const i=await openPhoto(f),[w,h]=sizeOf(i),n=Math.min(w,h),c=document.createElement('canvas');c.width=c.height=800;c.getContext('2d').drawImage(i,(w-n)/2,(h-n)/2,n,n,0,0,800,800);
  localStorage.setItem('spot.lens',c.toDataURL('image/jpeg',.82));paintLens();toast('Lens picture changed')}
 catch(e){toast(e.name==='QuotaExceededError'?'This phone is out of space. Not saved.':'That picture would not open')}$('lensFile').value=''};
// the commit countdown uses the phone's own voice
if('speechSynthesis'in window)tts={speak:async t=>{const u=new SpeechSynthesisUtterance(t);u.lang='en-US';u.rate=.95;speechSynthesis.speak(u)},stop:()=>speechSynthesis.cancel()};
// ---------- your data: backup, bring in, undo ----------
const read=k=>{try{return JSON.parse(localStorage.getItem(k)||'null')}catch(e){return null}};
const triesIn=s=>Object.values(s.cells).reduce((a,c)=>a+(c.t||0),0);
const tricksIn=s=>Object.values(s.cells).filter(c=>M.stats(c).level>=0).length;
const count=(n,w)=>`${n} ${n===1?w:w+'s'}`;

async function bringIn(text){const theirs=await SpotMove.decode(text);const before={state:SpotMove.clone(S),base:read('spot.base')};
 const next=normalize(SpotMove.merge(S,theirs,before.base));
 localStorage.setItem('spot.undo',JSON.stringify(before));localStorage.setItem('spot.v2',JSON.stringify(next));localStorage.setItem('spot.base',JSON.stringify(theirs));localStorage.setItem('spot.welcomed','1');
 S=next;paintAll();paintNext();return{tricks:tricksIn(S),tries:triesIn(S),changed:!SpotMove.same(before.state,S)}}
function undoBring(){const u=read('spot.undo');if(!u||!u.state)return;S=normalize(u.state);if(u.base)localStorage.setItem('spot.base',JSON.stringify(u.base));else localStorage.removeItem('spot.base');localStorage.removeItem('spot.undo');save();paintAll();paintNext();toast('Undone')}
function bringSheet(first){const p=sheet(first?'Got your tricks?':'Bring tricks in');
 p.append(el('p','sub',first?'If you have a Spot scan backup, paste its code to bring every level, trick and session over.':'Paste a code or pick a backup file. New tries are added to what you have here, so nothing is lost, and using the same code twice adds nothing.'));
 const ta=el('textarea');ta.placeholder='Paste your code here';ta.setAttribute('aria-label','Your code');ta.autocapitalize='off';ta.autocomplete='off';ta.spellcheck=false;
 const msg=el('p','note');msg.setAttribute('role','status');const go=el('button','go','Bring them in');
 const run=async t=>{go.disabled=true;msg.textContent='';try{const r=await bringIn(t);const q=sheet(r.changed?'You’re in':'Already here');q.append(el('p','sub',r.changed?`You now have ${count(r.tricks,'trick')} and ${count(r.tries,'logged try').replace('trys','tries')} in this app.`:'Everything in that code was already in this app, so nothing changed.'));
   const ok=el('button','go','Show my tricks');ok.onclick=()=>{closeSheet();showTab('tricks')};q.append(ok);if(r.changed){const u=el('button','ghost','Undo');u.style.margin='14px auto 0';u.style.display='block';u.onclick=()=>{closeSheet();undoBring()};q.append(u)}}
  catch(e){msg.textContent=e.name==='QuotaExceededError'?'This phone is out of space, so nothing was changed.':e.message||'That did not work. Copy the whole code and try again.';go.disabled=false}};
 go.onclick=()=>{if(ta.value.trim())run(ta.value);else msg.textContent='Paste your code first.'};
 const f=el('input','sr');f.type='file';f.id='bringFile';f.accept='.txt,.json,text/plain,application/json';f.onchange=async()=>{if(f.files[0])run(await f.files[0].text())};
 const fl=el('label','ghost filebtn','Pick a backup file');fl.htmlFor='bringFile';p.append(ta,msg,go,f,fl);
 if(first){const s=el('button','ghost filebtn','Start fresh');s.onclick=()=>{localStorage.setItem('spot.welcomed','1');closeSheet()};p.append(s)}}
$('bringBtn').onclick=()=>bringSheet(false);
function paintBackup(){const d=localStorage.getItem('spot.backup');$('backupNote').textContent=d?`Last backup: ${M.daysSince(d)===0?'today':count(M.daysSince(d),'day')+' ago'}`:'No backup yet'}
$('backupBtn').onclick=async()=>{const code=await SpotMove.encode(S);const file=new File([code],`spot-scan-backup-${today()}.txt`,{type:'text/plain'});const done=()=>{localStorage.setItem('spot.backup',today());paintBackup()};
 if(navigator.canShare&&navigator.canShare({files:[file]})){try{await navigator.share({files:[file]});done()}catch(e){if(e.name!=='AbortError')showCode(code,done)}return}showCode(code,done)};
function showCode(code,done){const p=sheet('Your backup');p.append(el('p','sub','Copy this code and keep it somewhere safe, like Notes.'));const ta=el('textarea');ta.readOnly=true;ta.value=code;const b=el('button','go','Copy');b.onclick=async()=>{try{await navigator.clipboard.writeText(code)}catch(e){ta.select();document.execCommand('copy')}done();toast('Copied')};p.append(ta,b)}

// ---------- safety and privacy ----------
const lines=(p,rows)=>{const ol=el('ul','fixes');for(const[a,b]of rows){const li=el('li');li.append(el('b',null,a),el('span',null,b));ol.append(li)}p.append(ol)};
function safeSheet(first){const p=sheet('Skate within your limits');p.append(el('p','sub','Skateboarding can hurt you. The app gives ideas, and you decide what is safe for you today.'));
 lines(p,[['Wear a helmet','Pads and wrist guards too, above all when you try something new.'],['Check the spot','Look for cars, people, cracks and wet ground. Only skate where it is allowed.'],['Build up slowly','Learn it on flat, then low, then higher. Skip any idea that feels wrong.'],['Stop when it hurts','Coach cam gives estimates. It is not a trainer or a doctor.']]);
 const b=el('button','go',first?'Got it':'Close');b.onclick=()=>{closeSheet();if(first){localStorage.setItem('spot.safe','1');if(!localStorage.getItem('spot.welcomed')&&!Object.keys(S.cells).length)bringSheet(true)}};p.append(b);if(first)p.querySelector('.x').onclick=b.onclick}
$('safeBtn').onclick=()=>safeSheet(false);
$('privBtn').onclick=()=>{const p=sheet('Privacy');lines(p,[['Nothing is collected','Spot scan has no accounts, no ads and no tracking. It sends nothing to us or anyone else.'],['Your clips stay here','Coach cam reads your clip on this phone. Clips you film in the app are saved to your Photos, if you allow it.'],['Your tricks stay here','Levels, sessions and ladders are stored on this phone, and in your own iPhone backup if you have that on.'],['Deleting it','Delete the app and everything it stored goes with it.']])};
// ---------- practice reminders ----------
const Notes=plug('LocalNotifications'),DAYS=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
const remind=()=>read('spot.remind')||{days:[],time:'17:00'};
function paintRemind(){const r=remind();$('remindState').textContent=r.days.length?`${r.days.map(d=>DAYS[d]).join(', ')} at ${new Date('2020-01-01T'+r.time).toLocaleTimeString([],{hour:'numeric',minute:'2-digit'})}`:'Off'}
async function setRemind(r){const ids=DAYS.map((_,d)=>({id:100+d}));
 if(r.days.length){let p=await Notes.checkPermissions();if(p.display!=='granted')p=await Notes.requestPermissions();if(p.display!=='granted')throw new Error('Notifications are off for Spot scan. Turn them on in Settings, then try again.')}
 await Notes.cancel({notifications:ids});
 if(r.days.length){const[hour,minute]=r.time.split(':').map(Number);await Notes.schedule({notifications:r.days.map(d=>({id:100+d,title:'Time for a sesh?',body:'Your next trick is waiting. Even 20 minutes counts.',schedule:{on:{weekday:d+1,hour,minute},repeats:true}}))})}
 localStorage.setItem('spot.remind',JSON.stringify(r));paintRemind()}
$('remindBtn').onclick=()=>{const r=remind(),p=sheet('Practice reminders');p.append(el('p','sub','Pick your days. With none picked, reminders are off.'));const w=el('div','styles');DAYS.forEach((n,d)=>{const b=el('button',null,n);b.type='button';const on=()=>b.setAttribute('aria-pressed',r.days.includes(d));on();b.onclick=()=>{r.days=r.days.includes(d)?r.days.filter(x=>x!==d):[...r.days,d].sort();on()};w.append(b)});
 const l=el('label','lbl','What time?'),t=el('input');t.type='time';t.id='remindTime';l.htmlFor=t.id;t.value=r.time;const msg=el('p','note');msg.setAttribute('role','status');const b=el('button','go','Save');
 b.onclick=async()=>{r.time=t.value||'17:00';b.disabled=true;try{await setRemind(r);closeSheet();toast(r.days.length?'Reminders are on':'Reminders are off')}catch(e){msg.textContent=e.message||'That did not work. Try again.';b.disabled=false}};p.append(w,l,t,msg,b)};

// ---------- a second copy, because iPhones can clear web storage when space runs low ----------
const Keep=plug('Preferences'),KEPT=['spot.v2','spot.base','spot.welcomed','spot.safe','spot.backup','spot.remind'];
let keepTimer=null;const keep=()=>{clearTimeout(keepTimer);keepTimer=null;const o={};for(const k of KEPT){const v=localStorage.getItem(k);if(v!=null)o[k]=v}return Keep.set({key:'spot',value:JSON.stringify(o)}).catch(e=>console.error(e))};
async function keepStart(){if(!localStorage.getItem('spot.safe')){try{const{value}=await Keep.get({key:'spot'});const o=JSON.parse(value||'null');if(o&&o['spot.safe']){for(const k in o)localStorage.setItem(k,o[k]);location.reload();return false}}catch(e){console.error(e)}}
 const put=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){put.call(this,k,v);if(KEPT.includes(k)){clearTimeout(keepTimer);keepTimer=setTimeout(keep,800)}};return true}

// ---------- start ----------
$('saveNote').textContent='Saved on this phone.';paintBackup();paintLens();paintRemind();
let day=today();document.addEventListener('visibilitychange',()=>{if(document.hidden){if(keepTimer)keep();return}if(today()!==day){day=today();paintAll();paintNext()}});
keepStart().then(ok=>{if(ok&&!localStorage.getItem('spot.safe'))safeSheet(true)});

}
