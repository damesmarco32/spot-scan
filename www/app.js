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
const reqText=r=>{const one=x=>{const l=lvl(x[0]);return`${M.name(x[0])}: ${l>=0?LEVELS[l]:'not yet'} (needs ${LEVELS[x[1]]})`};return r.any?r.any.map(one).join(' or '):one(r)};

// ---------- saving ----------
let saveTimer=null,saving=Promise.resolve();
function save(){try{localStorage.setItem('spot.v2',JSON.stringify(S))}catch(e){toast('This phone is out of space. That was not saved.')}
 if(!db||!uid||!cloudReady)return;clearTimeout(saveTimer);saveTimer=setTimeout(()=>{const snap=JSON.parse(JSON.stringify(S));saving=saving.then(()=>db.doc(`data/users/${uid}/skate2`).set(snap)).then(()=>{$('saveNote').textContent='Saved to your account.'}).catch(()=>{$('saveNote').textContent='Saved on this phone only for now.'})},600)}

// ---------- XP + toast ----------
let toastT=null;function toast(t){const e=$('toast');e.textContent=t;e.hidden=false;clearTimeout(toastT);toastT=setTimeout(()=>{e.hidden=true},2600)}
const lvlOf=xp=>Math.floor(Math.sqrt(xp/120))+1,xpFor=l=>120*(l-1)**2;
function addXp(n,why){const before=lvlOf(S.xp);S.xp+=n;paintXp();if(lvlOf(S.xp)>before)toast(`Level ${lvlOf(S.xp)}! ${why}`);else if(why)toast(`${why} +${n} XP`)}
function paintXp(){const l=lvlOf(S.xp),a=xpFor(l),b=xpFor(l+1);$('xpTxt').textContent=`Level ${l} · ${S.xp} XP`;$('xpBar').style.width=Math.round((S.xp-a)/(b-a)*100)+'%'}

// ---------- logging ----------
function log(k,r){const c=S.cells[k]=S.cells[k]||{};const before=lvl(k),first=!c.fl&&r===2&&before<1;
 c.log=[...(c.log||[]),[today(),r]].slice(-40);c.t=(c.t||0)+1;if(r===2){c.l=(c.l||0)+1;c.ll=today();if(!c.fl)c.fl=today()}
 if(S.session.d!==today())S.session={d:today(),keys:[]};const ta=S.session.tally=S.session.tally||{};const tk=ta[k]=ta[k]||[0,0,0];tk[2-r]++;
 const after=lvl(k);let msg='';
 if(first){addXp(100,`First land: ${M.name(k)}!`)}else if(r===2)S.xp+=10;
 if(after>before&&after>=2&&!first)addXp(50,`${M.name(k)} is now ${LEVELS[after]}`);
 if(r===2&&S.daily&&S.daily.d===today()&&S.daily.key===k&&!S.daily.done){S.daily.done=true;addXp(150,'Daily challenge done!')}
 paintXp();save();paintAll();if(sheetKey===k&&!$('sheet').hidden)openSheet(k)}
function logbar(k,small){const w=el('div');const b=el('div','logbar');
 const L=el('button','l','✓ Land'),C=el('button','c','~ Close'),X=el('button','m','✗ Miss');L.onclick=()=>log(k,2);C.onclick=()=>log(k,1);X.onclick=()=>log(k,0);b.append(L,C,X);
 if(!small){const a=el('button','add',S.session.keys.includes(k)?'In session':'+ Session');a.onclick=()=>{addToSession(k);a.textContent='In session'};b.append(a)}
 w.append(b);const t=(S.session.tally||{})[k];if(t)w.append(el('div','tally',`Today: ${t[0]} landed, ${t[1]} close, ${t[2]} missed`));return w}
function removeFromSession(k){S.session.keys=S.session.keys.filter(x=>x!==k);save();paintSession()}
function addToSession(k){if(!S.session.keys.includes(k))S.session.keys.push(k);save();paintSession()}
function lvChip(k){const s=st(k);const w=el('span');if(s.level<0){w.append(el('span','lv','Never'));return w}const c=el('span','lv lv'+s.level,LEVELS[s.level]);w.append(c);if(s.rusty)w.append(el('span','rusty','rusty'));return w}

// ---------- tabs ----------
const TABS=['learn','coach','session','tricks','play'];
for(const b of document.querySelectorAll('nav button'))b.onclick=()=>showTab(b.dataset.tab);
function showTab(t){for(const b of document.querySelectorAll('nav button'))b.setAttribute('aria-selected',b.dataset.tab===t);for(const s of TABS)$(s).hidden=s!==t;scrollTo(0,0)}
function seg(id,get,set){const btns=[...document.querySelectorAll(`#${id} button`)];const paint=()=>btns.forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===get()));btns.forEach(b=>b.onclick=()=>{set(b.dataset.v);paint()});paint();return paint}
// ---------- commit countdown ----------
let cdTimer=null;
function commit(cue){$('oCue').textContent=cue||'Commit. Eyes on where you land.';$('oCnt').textContent='3';$('overlay').hidden=false;$('oClose').focus();
 if(tts){try{tts.stop()}catch(e){}tts.speak(`${cue||'Commit'}. Three. Two. One. Go.`).catch(e=>{if(e&&e.code==='not_granted')tts=null})}
 let n=3;clearInterval(cdTimer);setTimeout(()=>{cdTimer=setInterval(()=>{n--;$('oCnt').textContent=n>0?String(n):'Go!';if(n<=0)clearInterval(cdTimer)},800)},tts?1600:900)}
$('oClose').onclick=()=>{clearInterval(cdTimer);$('overlay').hidden=true;try{tts&&tts.stop()}catch(e){}};
addEventListener('keydown',e=>{if(e.key==='Escape'){if(!$('overlay').hidden)$('oClose').click();else if(!$('sheet').hidden)closeSheet()}});
function cueRow(cue){const r=el('div','cue');r.append(el('span',null,cue||'Commit and ride away'));const b=el('button','commit','Commit');b.onclick=()=>commit(cue);r.append(b);return r}

// ---------- trick sheet ----------
let sheetKey=null;
function openSheet(k){sheetKey=k;const p=$('sheetPan');p.textContent='';const s=st(k);
 const top=el('div','row');top.style.justifyContent='space-between';const h=el('h2',null,M.name(k));h.style.margin='0';const x=el('button','x','×');x.setAttribute('aria-label','Close');x.onclick=closeSheet;top.append(h,x);p.append(top);
 p.append(lvChip(k));if(s.level>=0)p.append(el('span','note',s.from==='tries'?'  from your last tries':'  set by you'));p.append(levelRow(k,()=>{paintAll();openSheet(k)}));
 const g=el('div','stats');const box=(v,l)=>{const d=el('div');d.append(el('b',null,v),el('span',null,l));return d};
 g.append(box(String(s.tries),'tries'),box(String(s.lands),'lands'),box(s.rate==null?'–':Math.round(s.rate*100)+'%','last 20'),box(s.last?(M.daysSince(s.last)===0?'today':M.daysSince(s.last)+'d ago'):'–','last land'));p.append(g);
 p.append(cueRow(M.cue(k)));p.append(logbar(k));
 {const bd=M.body(k);const bl=M.breakdown(k,met);if(bl.length>1){p.append(el('h3',null,'Build up to it'));p.append(buildList(k))}p.append(lessonBlock(k));if(bd){p.append(el('h3',null,'What your body does'));p.append(el('p','sub',bd))}}
 const rq=M.reqs(k);if(rq.length){p.append(el('h3',null,'Building blocks'));const c=el('div','chips');for(const r of rq){const ch=el('span','chip'+(met(r)?'':' no'),(met(r)?'✓ ':'✗ ')+reqText(r));c.append(ch)}p.append(c)}
 const opens=ALL.filter(o=>{if(tracked(o)||M.easier(o,lvl))return false;const rq=M.reqs(o);if(!rq.some(r=>r.any?r.any.some(x=>x[0]===k):r[0]===k))return false;return rq.every(r=>met(r)||(r.any?r.any.some(x=>x[0]===k):r[0]===k))}).slice(0,8);
 if(opens.length){p.append(el('h3',null,s.level>=3?'This opens up':'Get this to Most times to open'));const c=el('div','chips');for(const o of opens){const b=el('button','chip',M.name(o));b.style.border='0';b.style.cursor='pointer';b.onclick=()=>openSheet(o);c.append(b)}p.append(c)}
 p.append(el('h3',null,'Set the level yourself'));const sel=el('select');const o0=el('option',null,'Never done it');o0.value='-1';sel.append(o0);LEVELS.forEach((L,i)=>{const o=el('option',null,L);o.value=i;sel.append(o)});sel.value=String(S.cells[k]?.m??(s.level>=0?s.level:-1));
 sel.onchange=()=>{const v=+sel.value;if(v<0){if(S.cells[k]){delete S.cells[k].m;delete S.cells[k].mAt;if(!(S.cells[k].log||[]).length)delete S.cells[k]}}else{S.cells[k]=S.cells[k]||{};S.cells[k].m=v;S.cells[k].mAt=today()}save();paintAll();openSheet(k)};p.append(sel);
 const nx=el('label','row');nx.style.marginTop='12px';const cb=el('input');cb.type='checkbox';cb.style.width='22px';cb.style.height='22px';cb.checked=S.skip.includes(k);cb.onchange=()=>{S.skip=cb.checked?[...new Set([...S.skip,k])]:S.skip.filter(x=>x!==k);save();paintAll()};nx.append(cb,el('span',null,'Not interested, never suggest it'));p.append(nx);
 p.append(el('p','note','With 5 or more logged tries, the level follows your land rate. Setting it here overrides that until you log again.'));
 $('sheet').hidden=false}
function closeSheet(){const k=sheetKey;$('sheet').hidden=true;sheetKey=null;if(k&&slotShown.includes(k)&&tracked(k))paintNext()}
$('sheet').onclick=e=>{if(e.target===$('sheet'))closeSheet()};

// ---------- tricks grid ----------
let view='flat',stance='reg';
seg('view',()=>view,v=>{view=v;paintGrid()});
function cellBtn(k){const s=st(k);const b=el('button','cell');if(s.level>=0){b.classList.add('c'+s.level);b.textContent=SHORT[s.level];if(s.rusty)b.classList.add('r')}else if(isReady(k)){b.classList.add('ready');b.textContent='Never'}else{b.classList.add('locked');b.textContent='Never'}
 b.setAttribute('aria-label',`${M.name(k)}: ${s.level>=0?LEVELS[s.level]:isReady(k)?'ready to learn':'not unlocked'}`);holdPick(b,k);return b}
function setLevel(k,v){if(v<0){if(S.cells[k]){delete S.cells[k].m;delete S.cells[k].mAt;if(!(S.cells[k].log||[]).length&&k[0]!=='x')delete S.cells[k];else if(k[0]==='x')S.cells[k].m=-1}}else{S.cells[k]=S.cells[k]||{};S.cells[k].m=v;S.cells[k].mAt=today()}save()}
function levelRow(k,done){const row=el('div','lvpick');const cur=st(k).level;[[-1,'Never'],[0,'Learning'],[1,'Once'],[2,'Some'],[3,'Most'],[4,'Locked']].forEach(([v,n])=>{const b=el('button','cell '+(v<0?'locked':'c'+v),n);b.type='button';if(v===cur)b.classList.add('cur');b.onclick=e=>{e.stopPropagation();setLevel(k,v);done&&done(v)};row.append(b)});return row}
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
function table(cols,rows){const t=el('table','grid');const hr=el('tr');hr.append(el('th',null,''));for(const c of cols)hr.append(el('th',null,c));t.append(hr);for(const[label,keys]of rows){const tr=el('tr');tr.append(el('td',null,label));for(const k of keys){const td=el('td');td.append(cellBtn(k));tr.append(td)}t.append(tr)}return t}
function paintGrid(){const o=$('gridOut');o.textContent='';const sr=$('stanceRow');sr.textContent='';
 if(view==='flat'){o.append(table(M.STANCES.map(s=>s[1]),M.AIR.map(a=>[a[1],M.STANCES.map(([s])=>`a|${s}|${a[0]}|flat`)])))}
 else if(view==='places'){const sg=el('div','seg');sg.style.setProperty('--n',4);for(const[s,n]of M.STANCES){const b=el('button',null,n);b.setAttribute('aria-pressed',s===stance);b.onclick=()=>{stance=s;paintGrid()};sg.append(b)}sr.append(sg);
  const rows=M.AIR.filter(a=>a[3]<4).map(a=>[a[1],['drop','stairs','qp'].map(p=>`a|${stance}|${a[0]}|${p}`)]);o.append(table(['Curb or drop','Stairs or gap','Bank or QP'],rows))}
 else if(view==='grinds'){o.append(table(['Curb','Ledge','Bar','Rail','Coping'],M.GRIND.map(g=>[g[1],M.GRIND_PLACES.map(([p])=>`g|${g[0]}|${p}`)])));
  const outs=ALL.filter(k=>k[0]==='c'&&(tracked(k)||isReady(k)));if(outs.length){o.append(el('h3',null,'Out tricks'));o.append(table(['Level'],outs.map(k=>[M.name(k),[k]])))}}
 else{const groups=[['Manuals','manual','flat'],['Flat ground slides','flat','flat'],['Walls, poles and curbs','street','street'],['Footplants and no-complies','oldschool','oldschool'],['Transition','trans','trans'],['Freestyle','freestyle','freestyle']];
  for(const[t,c,sty]of groups){const rows=M.OTHER.filter(x=>x[2]===c).map(x=>[x[1],['o|'+x[0]]]);const own=customs(c==='flat'?'flatslide':c);for(const k of own)rows.push([M.name(k),[k]]);const tb=table(['Level'],rows);if(S.less.includes(sty)){const d=el('details','more');d.append(el('summary',null,t+' (you see less of this)'),tb);o.append(d)}else{o.append(el('h3',null,t),tb)}}}
 if(view!=='other'){const own=customs(view);if(own.length){o.append(el('h3',null,'Your own'));o.append(table(['Level'],own.map(k=>[M.name(k),[k]])))}}}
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
function paintSession(){const ul=$('sessList');ul.textContent='';if(S.session.d!==today())S.session={d:today(),keys:[]};if(typeof paintPlan==='function')paintPlan();
 if(!S.session.keys.length)ul.append(el('p','note','Nothing here yet. Tap Try it on a pick in Next trick, or tap any trick in My tricks. Then log every try here.'));
 for(const k of S.session.keys){const li=el('li');const top=el('div','top');const n=el('div');const h=el('h3',null,M.name(k));h.style.cursor='pointer';h.onclick=()=>openSheet(k);n.append(h,lvChip(k));
  const x=el('button','x','×');x.setAttribute('aria-label','Remove '+M.name(k));x.onclick=()=>{S.session.keys=S.session.keys.filter(y=>y!==k);save();paintSession()};top.append(n,x);li.append(top);li.append(logbar(k,true));ul.append(li)}}
function paintDaily(){const o=$('daily');o.textContent='';if(!S.daily||S.daily.d!==today()){const r=ready().filter(interesting).filter(liked);if(!r.length){return}let h=0;for(const ch of today())h=(h*31+ch.charCodeAt(0))>>>0;S.daily={d:today(),key:r[h%r.length],done:false};save()}
 const d=el('div','daily'+(S.daily.done?' done':''));const t=el('div');t.append(el('div','tag',S.daily.done?'Daily challenge done':'Daily challenge · +150 XP'),el('h3',null,M.name(S.daily.key)));d.append(t);
 if(!S.daily.done){const b=el('button','ghost small','+ Session');b.style.color='inherit';b.style.borderColor='currentColor';b.style.flex='none';b.onclick=()=>addToSession(S.daily.key);d.append(b)}o.append(d)}

// plan: built around the tricks in your session. Warm-ups use the moves inside those tricks, in the same stance.
function stepsPanel(k){const d=el('details','more');d.append(el('summary',null,'How to build it'));{const cb=el('button','ghost small coachgo','Film a try, get coached');cb.type='button';cb.onclick=e=>{e.stopPropagation();closeSheet&&!$('sheet').hidden&&closeSheet();$('coachTrick').value=M.name(k);showTab('coach');setTimeout(()=>$('coachH').scrollIntoView({behavior:'smooth'}),80)};d.append(cb)}const tt=el('div','tiptape');tt.append(el('span',null,'Trick tip'),el('b',null,M.name(k)));d.append(tt);if(M.breakdown(k,met).length>1)d.append(el('h4','lh','Build up to it'),buildList(k));d.append(lessonBlock(k));const bd=M.body(k);if(bd){d.append(el('h4','lh','What your body does'));d.append(el('p','sub',bd))}return d}
function feetBlock(k){if(!window.SkateFeet||!window.FEET_CHECKED||!FEET_CHECKED.has(k.split('|')[0]==='a'?k.split('|')[2]:k))return null;const g=!!S.goofy;const sv=SkateFeet.svg(k,M,g);if(!sv)return null;const w=el('div','feet');
 const hd=el('div','feethd');hd.append(el('h4','lh','Where your feet go'));const t=el('button','ftog',g?'Goofy ⇄':'Regular ⇄');t.type='button';t.setAttribute('aria-label','Switch between regular and goofy');
 t.onclick=e=>{e.stopPropagation();S.goofy=!S.goofy;save();const nw=feetBlock(k);if(nw)w.replaceWith(nw)};hd.append(t);w.append(hd);
 const pic=el('div','feetpic');pic.innerHTML=sv;w.append(pic);const cap=el('p','feetcap');cap.append(el('span','fkey b','B'),' back foot  ',el('span','fkey f','F'),' front foot  ',el('span','fkey p','◌'),' pops.  '+SkateFeet.caption(k,g));w.append(cap);return w}
function lessonBlock(k){const f=document.createDocumentFragment();const L=window.SkateLessons&&SkateLessons.lesson(k);if(!L)return f;
 const fd=feetBlock(k);if(fd)f.append(fd);else if(window.SkateFeet&&k[0]!=='x')f.append(el('p','note','Foot picture not shown: this trick hasn\'t been checked against a real trick tip yet.'));
 f.append(el('h4','lh','How to do it'));if(!L.checked){const n=el('p','note nolesson');n.append(el('b',null,'No full lesson yet. '),'We couldn\u2019t find a trick tip detailed enough to write real steps for this one, so we\u2019re not showing guesses.');f.append(n);if(L.def){const d=el('p','sub defn');d.append(el('b',null,'What it is: '),L.def[0]+' ',el('small','psrc',L.def[1]));f.append(d)}f.append(el('p','sub','Use the building blocks above, and film a try with Coach cam for general feedback.'));return f}const ol=el('ol','steps');for(const[t,d]of L.stages){const li=el('li');li.append(el('b',null,t),el('span',null,d));ol.append(li)}f.append(ol);
 if(L.probs&&L.probs.length){f.append(el('h4','lh','If it goes wrong'));const ul=el('ul','fixes probs');for(const[see,why,fix,src]of L.probs){const li=el('li');li.append(el('b',null,see));if(why){const w=el('span','pwhy');w.append(el('i',null,'Why: '),why);li.append(w)}const fx=el('span','pfix');fx.append(el('i',null,'Fix: '),fix);li.append(fx,el('small','psrc',src));ul.append(li)}f.append(ul)}
 
 if(L.check){const c=el('p','gotit');c.append(el('b',null,'You\u2019ve got it when '),L.check.charAt(0).toLowerCase()+L.check.slice(1));f.append(c)}return f}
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
 for(const k of targets)P.push({t:'Go for it',w:'From what you can do to the full trick, one change at a time. Open Steps for the build-up.',n:'10 tries in a row. Log every one.',keys:[k],main:true});
 const mix=[];for(const k of targets){const pr=M.parts(k).filter(x=>lvl(x)>=2);for(const x of pr){mix.push(x,k)}if(!pr.length)mix.push(k)}
 if(mix.length>=3)P.push({t:'Mix round',w:'Switching between the trick and its parts makes it stick better than the same thing over and over.',n:'One try each in this order. Go round 3 times.',keys:[...new Set(mix)]});
 const pool=keysAll().filter(k=>lvl(k)===4&&!targets.includes(k)&&!/\|ollie\|/.test(k)&&k.endsWith('|flat'));const sameFam=pool.filter(k=>targets.some(t=>famOf(t)&&famOf(t)===famOf(k)&&k.split('|')[1]===t.split('|')[1]));const fam=sameFam.length?sameFam:pool.filter(k=>targets.some(t=>M.moves(t).includes(k)));
 if(fam.length)P.push({t:'Finish on a land',w:'End with something you own, so you leave feeling good.',keys:[fam[Math.floor(Math.random()*fam.length)]]});
 return{note,steps:P,open:true,made:Date.now()}}
function swapFor(k,taken){const c=keysAll().filter(x=>x!==k&&!taken.includes(x)&&!x.startsWith('x|')&&M.cat(x)===M.cat(k)&&(lvl(x)>=2||isReady(x))&&liked(x)&&!S.skip.includes(x));
 if(!c.length)return null;c.sort((a,b)=>Math.abs(M.diff(a)-M.diff(k))-Math.abs(M.diff(b)-M.diff(k)));const top=c.slice(0,6);return top[Math.floor(Math.random()*top.length)]}
function savePlan(){save();paintPlan()}
function paintPlan(){const o=$('planOut'),b=$('planBtn');o.textContent='';const pl=S.session.plan;
 b.textContent=!pl?'Plan my session':pl.open?'Hide plan':'Show my plan';b.setAttribute('aria-expanded',!!(pl&&pl.open));
 if(!pl||!pl.open)return;
 const bar=el('div','planbar');const nw=el('button','ghost small','New plan');nw.type='button';nw.onclick=()=>{if(confirmNew()){const p=buildPlan();if(p){S.session.plan=p;savePlan()}}};
 const all=el('button','ghost small','Add all to session');all.type='button';all.onclick=()=>{for(const st of pl.steps)for(const k of st.keys)if(!k.startsWith('x|'))addToSession(k);toast('Added to today\u2019s session')};bar.append(nw,all);o.append(bar);
 if(pl.note)o.append(el('p','note',pl.note));
 pl.steps.forEach((stp,si)=>{const c=el('div','card planstep'+(stp.main?' main':''));const hd=el('div','pshead');hd.append(el('span','tag',`Step ${si+1}`));
  const rm=el('button','x','×');rm.type='button';rm.setAttribute('aria-label','Remove this step');rm.onclick=()=>{pl.steps.splice(si,1);savePlan()};hd.append(rm);c.append(hd,el('h3',null,stp.t));if(stp.w)c.append(el('p','why',stp.w));
  if(stp.items){const ol=el('ol','line');for(const t of stp.items)ol.append(el('li',null,t));c.append(ol)}
  if(stp.keys.length||!stp.items){const ul=el('ul','prows');stp.keys.forEach((k,ki)=>{const li=el('li');const top=el('div','prow');const nm=el('button','pname',M.name(k));nm.type='button';nm.onclick=()=>openSheet(k);
    const tools=el('div','ptools');const mk=(lab,aria,fn,dis)=>{const x=el('button','pt',lab);x.type='button';x.setAttribute('aria-label',aria);x.disabled=!!dis;x.onclick=fn;tools.append(x)};
    mk('↑','Move up',()=>{[stp.keys[ki-1],stp.keys[ki]]=[stp.keys[ki],stp.keys[ki-1]];savePlan()},ki===0);
    mk('↓','Move down',()=>{[stp.keys[ki+1],stp.keys[ki]]=[stp.keys[ki],stp.keys[ki+1]];savePlan()},ki===stp.keys.length-1);
    mk('⇄','Swap for a similar trick',()=>{const n=swapFor(k,stp.keys);if(!n){toast('No similar trick to swap in');return}stp.keys[ki]=n;savePlan()});
    mk('×','Remove',()=>{stp.keys.splice(ki,1);savePlan()});
    top.append(nm,lvChip(k),tools);li.append(top,logbar(k,true));ul.append(li)});c.append(ul);
   const af=el('form','padd');const inp=el('input');inp.placeholder='+ add a trick';inp.setAttribute('list','coachList');inp.setAttribute('aria-label','Add a trick to this step');const go=el('button','ghost small','Add');af.append(inp,go);
   af.onsubmit=e=>{e.preventDefault();const t=inp.value.trim();if(!t)return;const k=M.parse(t)||('x|'+t.toLowerCase());if(k.startsWith('x|')&&!S.cells[k]){S.cells[k]={m:-1}}if(!stp.keys.includes(k))stp.keys.push(k);savePlan()};c.append(af)}
  if(stp.n)c.append(el('p','pnote',stp.n));o.append(c)})}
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
let slotIdx=[0,0,0],slotShown=[null,null,null];
function slotWhy(i){const top=strongest();return i===0?`Next step · ${FAMN[top]} tricks`:i===1?`The other side · ${FAMN[OPP[top]]} tricks`:'Something different'}
const SLOTC=['#e8341c','#1d3fbf','#1f7a3f'];
function pickShell(i,tag){const c=el('div','card pk');c.style.setProperty('--c',SLOTC[i]);const t=el('div','tag');t.append(el('b',null,'Clip 0'+(i+1)),el('span',null,tag));c.append(t);
 return c}
function slotCard(i){const list=slotList(i);let k=list.length?list[slotIdx[i]%list.length]:null;
 if(!k&&i===1){const f=OPP[strongest()],b=buildUp(f);if(b){slotShown[i]=b;return buildCard(b,f)}}
 if(!k){const c=pickShell(i,slotWhy(i));c.append(el('p','sub','Nothing ready here yet. Log some tries and this fills up.'));slotShown[i]=null;return c}
 slotShown[i]=k;return nextCard(k,i)}
function buildCard(k,f){const c=pickShell(1,`The other side · ${FAMN[f]} tricks`);const opens=ALL.filter(o=>!tracked(o)&&famOf(o)===f&&o.endsWith('|flat')&&o.split('|')[2]!==k.split('|')[2]&&M.reqs(o).some(r=>!r.any&&r[0]===k)).map(M.name);
 c.append(el('h3',null,`Level up ${M.name(k).toLowerCase()}`),el('p','sub',`It's at ${lvl(k)>=0?LEVELS[lvl(k)].toLowerCase():'never'}. Get it to most times and it opens ${opens.length?opens.slice(0,3).join(', ').toLowerCase():'this whole family'}.`));
 c.append(stepsPanel(k));c.append(actRow(c,k,1));return c}
const blocksText=k=>M.reqs(k).map(r=>r.any?M.name(r.any.find(met)?.[0]||r.any[0][0]):M.name(r[0])).join(' + ');
const ICO={no:'<path d="M6 6l12 12M18 6L6 18"/>',re:'<path d="M20 12a8 8 0 1 1-2.3-5.6M20 4v5h-5"/>',yes:'<path d="M12 3.5l2.6 5.3 5.9.9-4.2 4.1 1 5.8L12 16.9l-5.3 2.7 1-5.8-4.2-4.1 5.9-.9z"/>',how:'<path d="M5 6h14M5 12h10M5 18h6"/>'};
function ctlBtn(cls,ico,label){const b=el('button','cb '+cls);b.type='button';if(ico)b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+ico+'</svg>';b.append(el('span',null,label));b.setAttribute('aria-label',label);return b}
function actRow(c,k,i){const a=el('div','ctl');const no=ctlBtn('',ICO.no,'Nope'),re=ctlBtn('',ICO.re,'Swap'),add=ctlBtn('tog',null,''),yes=ctlBtn('',ICO.yes,'Got it'),how=ctlBtn('',ICO.how,'Steps');
 const paintAdd=()=>{const on=S.session.keys.includes(k);add.classList.toggle('on',on);add.setAttribute('aria-pressed',on);add.querySelector('span').textContent=on?'In sesh':'Add to sesh';add.setAttribute('aria-label',on?'In your sesh, tap to remove':'Add to sesh')};paintAdd();
 add.onclick=()=>{if(S.session.keys.includes(k)){removeFromSession(k);toast('Taken out of your sesh')}else{addToSession(k);toast('Added to your sesh')}paintAdd()};
 re.onclick=()=>{slotIdx[i]++;refill(c,i)};
 how.onclick=()=>{const d=c.querySelector('details');if(d){d.open=!d.open;how.classList.toggle('on',d.open)}};if(!c.querySelector('details')&&!M.breakdown(k,met).length)how.disabled=true;
 yes.onclick=()=>{const q=el('div','acts3');const done=v=>{S.cells[k]=S.cells[k]||{};S.cells[k].m=v;S.cells[k].mAt=today();save();paintAll();toast(`${M.name(k)} saved as ${LEVELS[v].toLowerCase()}`);refill(c,i)};
  for(const[v,t]of[[1,'Landed once'],[2,'Sometimes'],[4,'Locked']]){const b=el('button',v===2?'pri':null,t);b.onclick=()=>done(v);q.append(b)}
  const hint=el('p','sub ctr','How well do you land it?');a.replaceWith(hint,q)};
 no.onclick=()=>{if(!S.skip.includes(k))S.skip.push(k);save();toast('Won\'t suggest that again');refill(c,i)};a.append(no,re,add,yes,how);return a}
function nextCard(k,i){const c=pickShell(i,slotWhy(i));c.append(el('h3',null,M.name(k)));const b=blocksText(k);if(b)c.append(el('p','sub','Builds on '+b.toLowerCase()));
 const cu=M.cue(k);if(cu&&cu!=='commit and ride away')c.append(el('p','sub','Tip: '+cu));
 c.append(stepsPanel(k));
 c.append(actRow(c,k,i));return c}
function refill(card,i){card.replaceWith(slotCard(i));paintUnlock()}
function paintNext(){const o=$('nextOut');o.textContent='';for(let i=0;i<3;i++)o.append(slotCard(i));paintUnlock()}
function unlockers(){const m={};for(const k of ALL){if(tracked(k)||S.skip.includes(k))continue;const miss=M.reqs(k).filter(r=>!met(r));if(miss.length===1&&!miss[0].any){const id=miss[0][0]+'#'+miss[0][1];(m[id]=m[id]||[]).push(k)}}
 return Object.entries(m).map(([id,v])=>{const[k,min]=id.split('#');return{k,min:+min,opens:v}}).sort((a,b)=>b.opens.length-a.opens.length)}
function paintUnlock(){const u=$('unlock');u.textContent='';const list=unlockers().slice(0,2);if(!list.length)return;const d=el('details','more');d.append(el('summary',null,'What would unlock the most'));u.append(d);const ux=d;
 for(const x of list){const p=el('p','sub',`${M.name(x.k)} to ${LEVELS[x.min].toLowerCase()} opens ${x.opens.length}: ${x.opens.slice(0,3).map(M.name).join(', ').toLowerCase()}${x.opens.length>3?'…':''}`);ux.append(p)}}

// ---------- play: S.K.A.T.E. ----------
let G=null;
const flatOwned=()=>keysAll().filter(k=>lvl(k)>=2&&(k.startsWith('a|')&&k.endsWith('|flat')||['o|manual','o|nocomply','o|boneless','o|nose-manual'].includes(k)));
function newGame(){G={you:0,app:0,phase:'appSet',trick:null,msg:'The app sets first.'};appSet()}
function appSet(){const pool=flatOwned();if(!pool.length){G.msg='Add a few flat tricks to your book first.';return paintSkate()}
 const w=pool.map(k=>[k,lvl(k)===3?3:lvl(k)===2?2:1]);let r=Math.random()*w.reduce((a,b)=>a+b[1],0);let k=pool[0];for(const[x,ww]of w){r-=ww;if(r<=0){k=x;break}}
 G.trick=k;if(Math.random()<Math.max(.35,.92-.09*M.diff(k))){G.phase='youMatch';G.msg=`The app landed ${M.name(k)}. Match it.`}else{G.phase='youSet';G.msg=`The app bailed on ${M.name(k)}. Your turn to set.`}paintSkate()}
function letters(n){const w=el('div','letters');'SKATE'.split('').forEach((c,i)=>w.append(el('span',i<n?'on':null,c)));return w}
function endCheck(){if(G.you>=5){G.phase='over';G.msg='S.K.A.T.E. The app wins this one. Run it back.';return true}if(G.app>=5){G.phase='over';G.msg='You win!';S.games=(S.games||0)+1;addXp(100,'You beat the app!');return true}return false}
function paintSkate(){const c=$('skate');c.textContent='';if(!G){c.append(el('p',null,'Classic game of S.K.A.T.E. The app calls tricks from your own book, picking ones you land sometimes or most times. Your tries are logged too.'));const b=el('button','go','Start a game');b.onclick=newGame;c.append(b);return}
 const v=el('div','versus');const a=el('div'),b=el('div');a.append(el('b',null,'You'),letters(G.you));b.append(el('b',null,'App'),letters(G.app));v.append(a,b);c.append(v,el('h3',null,G.msg));
 if(G.phase==='youMatch'){c.append(cueRow(M.cue(G.trick)));const r=el('div','acts');const L=el('button','go','✓ I landed it'),X=el('button','ghost','✗ Missed');L.style.width='auto';L.onclick=()=>{log(G.trick,2);G.phase='youSet';G.msg='Matched. Your turn to set.';paintSkate()};X.onclick=()=>{log(G.trick,0);G.you++;if(!endCheck()){G.phase='youSet';G.msg=`You get a letter. Your turn to set.`}paintSkate()};r.append(L,X);c.append(r)}
 else if(G.phase==='youSet'){const sel=el('select');sel.setAttribute('aria-label','Your trick');for(const k of flatOwned().sort((x,y)=>lvl(y)-lvl(x))){const o=el('option',null,`${M.name(k)} (${LEVELS[lvl(k)]})`);o.value=k;sel.append(o)}c.append(sel);
  const r=el('div','acts');const L=el('button','go','✓ I landed it'),X=el('button','ghost','✗ Missed');L.style.width='auto';
  L.onclick=()=>{const k=sel.value;log(k,2);const ok=Math.random()<Math.max(.25,.9-.11*M.diff(k)-(lvl(k)<=2?.1:0));if(!ok){G.app++;if(!endCheck())G.msg=`The app missed ${M.name(k)}. Letter for the app.`}else G.msg=`The app matched ${M.name(k)}.`;if(G.phase!=='over'){G.phase='next'}paintSkate()};
  X.onclick=()=>{log(sel.value,0);G.msg='You missed your set. The app sets next.';G.phase='next';paintSkate()};r.append(L,X);c.append(r)}
 else if(G.phase==='next'){const b=el('button','go','App sets next');b.onclick=appSet;c.append(b)}
 else if(G.phase==='over'){const b=el('button','go','New game');b.onclick=newGame;c.append(b)}}

// dice + games
let diceKey=null;
function showTrick(){const r=rarely(ready().filter(interesting));if(!r.length){$('diceTxt').textContent='Nothing ready';$('diceSub').textContent='Get a few more tricks to Most times and roll again.';diceKey=null;return false}diceKey=r[Math.floor(Math.random()*r.length)];$('diceTxt').textContent=M.name(diceKey);$('diceSub').textContent=`You have: ${M.reqs(diceKey).map(reqText).join(', ')}`;$('diceAdd').hidden=false;return true};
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
function showLine(){const line=makeLine();const tx=$('diceTxt'),sub=$('diceSub');
 if(!line){tx.textContent='No line fits yet';sub.textContent='Lock a few more tricks, on flat and on an obstacle, then roll again.';diceKey=null;return false}
 tx.textContent='';const ol=el('ol','dline');line.forEach((k,i)=>{const li=el('li');const role=i===0?'Setup':i===line.length-1?'Ender':'Then';li.append(el('span','role',role),el('b',null,M.name(k)));const rw=M.rideAway(k);if(rw!=='regular'&&i<line.length-1)li.append(el('span','ride','rides away '+rw));ol.append(li)});tx.append(ol);
 sub.textContent='Push between tricks and keep your speed. Your hardest trick goes last.';diceKey=line;$('diceAdd').hidden=false;return true};
let diceKind='trick',rolling=false;
function rollDice(kind){if(rolling)return;diceKind=kind||diceKind;const d=$('dice'),tx=$('diceTxt'),sub=$('diceSub');closeDicePick();$('diceHow').hidden=true;
 const finish=()=>{const ok=diceKind==='line'?showLine():showTrick();$('diceHow').hidden=!ok||!diceKey;d.classList.remove('rolling');d.classList.add('landed');setTimeout(()=>d.classList.remove('landed'),500);rolling=false};
 if(matchMedia('(prefers-reduced-motion: reduce)').matches){d.classList.add('fadeq');setTimeout(()=>{d.classList.remove('fadeq');finish()},150);return}
 rolling=true;d.classList.add('rolling');sub.textContent='rolling…';const pool=keysAll().filter(k=>liked(k));let n=0;const steps=14;
 const tick=()=>{tx.textContent=pool.length?M.name(pool[Math.floor(Math.random()*pool.length)]):'…';n++;if(n<steps)setTimeout(tick,30+n*n*0.9);else finish()};tick()}
$('rollNew').onclick=()=>rollDice('trick');$('rollLine').onclick=()=>rollDice('line');
$('dice').onclick=e=>{if(e.target.closest('#diceHow,.dicepick'))return;rollDice()};
$('dice').onkeydown=e=>{if((e.key==='Enter'||e.key===' ')&&e.target===$('dice')){e.preventDefault();rollDice()}};
function closeDicePick(){document.querySelector('.dicepick')?.remove()}
function openHow(k){openSheet(k);setTimeout(()=>{const h=[...$('sheetPan').querySelectorAll('h4.lh')][0];if(h)h.scrollIntoView({behavior:'smooth',block:'start'})},350)}
$('diceHow').onclick=e=>{e.stopPropagation();if(!diceKey)return;if(!Array.isArray(diceKey)){openHow(diceKey);return}
 if(document.querySelector('.dicepick')){closeDicePick();return}const m=el('div','dicepick');m.append(el('span','dph','Steps for which trick?'));
 diceKey.forEach(k=>{const b=el('button',null,M.name(k));b.type='button';b.onclick=ev=>{ev.stopPropagation();closeDicePick();openHow(k)};m.append(b)});$('dice').append(m)};
$('diceAdd').onclick=()=>{if(diceKey){[].concat(diceKey).forEach(addToSession);toast('Added to your session')}};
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
 for(const lad of S.ladders){const c=el('div','card');const cur=lad.rungs.findIndex(x=>x.lands<3);const h=el('h3',null,lad.goal);c.append(h);if(cur===-1)c.append(el('p',null,'Ladder done. You did it.'));
  lad.rungs.forEach((g,i)=>{const r=el('div','rung'+(g.lands>=3?' done':i===cur?' now':' locked'));r.append(el('div','n',g.lands>=3?'✓':String(i+1)));const body=el('div');body.append(el('b',null,g.step));if(g.where)body.append(el('p','why',g.where));
   if(i===cur){body.append(cueRow(g.cue));const l=el('div','lands');for(let k=0;k<3;k++)l.append(el('span',k<g.lands?'f':null));const k=trackFor(g.step);
    const add=el('button','ghost small','Landed it');add.onclick=()=>{g.lands=Math.min(3,g.lands+1);log(k,2);if(g.lands===3)addXp(75,'Ladder step cleared!');paintLadders()};
    const miss=el('button','ghost small','Missed');miss.onclick=()=>log(k,0);
    l.append(el('small','note',`${g.lands} of 3`),add,miss);body.append(l)}r.append(body);c.append(r)});
  const del=el('button','ghost small','Remove ladder');del.style.marginTop='10px';del.onclick=()=>{S.ladders=S.ladders.filter(x=>x!==lad);save();paintLadders()};c.append(del);box.append(c)}}

// ---------- paint + boot ----------
function paintAll(){ALL=M.allKeys();paintStyles();paintXp();paintSummary();paintGrid();paintSession();paintDaily();paintLadders();paintUnlock()}
paintAll();paintNext();paintSkate();newGameIdea();
function coachInit(){const dl=$('coachList');if(!dl||dl.childElementCount)return;const seen=new Set();for(const k of keysAll()){const n=M.name(k);if(seen.has(n))continue;seen.add(n);const o=el('option');o.value=n;dl.append(o)}}
// ---------- Coach cam, read on the phone ----------
const native=window.capacitorExports,plug=n=>native?native.registerPlugin(n):null;
const Pose=plug('PoseCoach');
const FAIL={body:'I couldn’t follow your body for enough of that clip. Film side on, with your whole body in frame and good light.',small:'You’re too small in the picture to read. Stand 3 to 4 metres away.',jump:'I couldn’t find a pop in that clip. Coach cam reads tricks where you jump, filmed with a still phone.',early:'The clip starts too late. Start filming a second before you pop.',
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
 let ear=null;try{ear=await Pose.addListener('reading',start);const clip=await Pose.analyze({source});if(clip.cancelled)return;start();
  const r=CoachRead.read(clip);if(r.fail){bad(FAIL[r.fail]);return}
  const list=CoachRead.judge(r),shown=pickFrames(clip.frames.length,r.at),NAME={[r.at.crouch]:'crouch',[r.at.pop]:'pop',[r.at.peak]:'highest point'};if(r.at.land!=null)NAME[r.at.land]='landing';
  const strip=el('div','fstrip');for(const[n,i]of shown.entries()){const d=el('figure',NAME[i]?'key':null);d.id='cf'+i;const c=await drawBody(clip.frames[i]);c.setAttribute('role','img');c.setAttribute('aria-label',`Frame ${n+1}`);d.append(c,el('figcaption',null,`${n+1}${NAME[i]?' · '+NAME[i]:''}`));strip.append(d)}
  out.textContent='';out.append(el('h3',null,tn||'Your try'),strip);if(clip.cut)out.append(el('p','note','Your clip is long, so only the middle 8 seconds were read.'));
  const see=i=>{const b=el('button','frbtn',`Frame ${shown.indexOf(i)+1}`);b.type='button';b.onclick=()=>{const f=$('cf'+i);f.scrollIntoView({behavior:'smooth',inline:'center',block:'nearest'});f.classList.add('flash');setTimeout(()=>f.classList.remove('flash'),1200)};return b};
  const top=list.filter(a=>a.bad).sort((a,b)=>b.s-a.s)[0],c=el('div','fixfirst');c.append(el('div','tiptape'));c.firstChild.append(el('span',null,top?'Fix this first':'Looking good'),el('b',null,top?top.fix:'Nothing stood out in your body position'));
  if(top){for(const[a,b]of[['Why',top.why],['Drill',top.drill]]){const p=el('p');p.append(el('b',null,a+': '),b);c.append(p)}c.append(see(top.frame))}else c.append(el('p',null,'If it still isn’t working, the problem is probably in your feet or the flick, which Coach cam can’t see. Check the lesson.'));out.append(c);
  const ul=el('ul','areas');for(const a of list){const li=el('li'),row=el('div','arow');row.append(el('b',null,a.area),el('span','sure '+(a.bad?'est':'ok'),a.bad?'Work on it':'Good'));li.append(row,el('p',null,a.seen));if(a.fix){const p=el('p','afix');p.append(el('b',null,'Try: '),a.fix);li.append(p)}li.append(see(a.frame));ul.append(li)}out.append(ul);
  const no=['The board, your foot placement and your flick'];if(r.at.land==null)no.push('The landing, because the clip ends before it. Keep filming until you roll away.');else if(!r.dir)no.push('Your balance on the landing, because you weren’t rolling across the picture');
  out.append(el('h4','lh','Couldn’t judge'));const u=el('ul','good cant');for(const t of no)u.append(el('li',null,t));out.append(u);
  const k=tn&&M.parse(tn);if(k){out.append(el('h4','lh','How did it go?'),logbar(k));const b=el('button','ghost','See the lesson');b.type='button';b.style.marginTop='12px';b.onclick=()=>openSheet(k);out.append(b)}
  out.scrollIntoView({block:'start',behavior:'smooth'})}
 catch(e){bad(FAIL[e&&e.code]||'Something went wrong while reading it. Try again.');if(!e||!FAIL[e.code])console.error(e)}
 finally{coaching=false;busy?.remove();ear?.remove?.()}}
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
function sheet(title){sheetKey=null;const p=$('sheetPan');p.textContent='';const top=el('div','row');top.style.justifyContent='space-between';top.style.flexWrap='nowrap';const h=el('h2',null,title);h.style.margin='0';const x=el('button','x','×');x.setAttribute('aria-label','Close');x.onclick=closeSheet;top.append(h,x);p.append(top);$('sheet').hidden=false;return p}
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
function paintRemind(){const r=remind();$('remindState').textContent=r.days.length?`Reminders: ${r.days.map(d=>DAYS[d]).join(', ')} at ${r.time}`:'Reminders are off'}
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

(()=>{const w=document.getElementById('bgw');if(!w||matchMedia('(prefers-reduced-motion: reduce)').matches)return;let tick=false;
 const set=()=>{tick=false;const y=scrollY||document.documentElement.scrollTop||0;const max=innerHeight*.12;w.style.transform=`translate3d(0,${-Math.min(max,y*.06)}px,0)`};
 addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(set)}},{passive:true})})();
