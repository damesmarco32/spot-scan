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
const TABS=['scan','learn','session','tricks','play'];
for(const b of document.querySelectorAll('nav button'))b.onclick=()=>showTab(b.dataset.tab);
function showTab(t){for(const b of document.querySelectorAll('nav button'))b.setAttribute('aria-selected',b.dataset.tab===t);for(const s of TABS)$(s).hidden=s!==t;scrollTo(0,0)}
function seg(id,get,set){const btns=[...document.querySelectorAll(`#${id} button`)];const paint=()=>btns.forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===get()));btns.forEach(b=>b.onclick=()=>{set(b.dataset.v);paint()});paint();return paint}
seg('feel',()=>feel,v=>{feel=feel===v?'':v;try{localStorage.setItem('spot.feel',JSON.stringify({d:today(),v:feel}))}catch(e){}});
const MODECAP={solo:'Solo: tricks that move you forward',session:'Session: stuff to hype the crew',film:'Film: lines that look good on camera'};
const paintModes0=seg('modes',()=>mode,v=>{mode=v;$('modeCap').textContent=MODECAP[v];try{localStorage.setItem('spot.mode',v)}catch(e){}});const paintModes=()=>{paintModes0();$('modeCap').textContent=MODECAP[mode]||MODECAP.solo};paintModes();
$('noteBtn').onclick=()=>{const t=$('spotNote'),o=t.hidden;t.hidden=!o;$('noteBtn').setAttribute('aria-expanded',o);if(o)t.focus()};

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
function stepsPanel(k){const d=el('details','more');d.append(el('summary',null,'How to build it'));{const cb=el('button','ghost small coachgo','Film a try, get coached');cb.type='button';cb.onclick=e=>{e.stopPropagation();closeSheet&&!$('sheet').hidden&&closeSheet();$('coachTrick').value=M.name(k);document.querySelector('[data-tab=session]').click();setTimeout(()=>$('coachH').scrollIntoView({behavior:'smooth'}),80)};d.append(cb)}const tt=el('div','tiptape');tt.append(el('span',null,'Trick tip'),el('b',null,M.name(k)));d.append(tt);if(M.breakdown(k,met).length>1)d.append(el('h4','lh','Build up to it'),buildList(k));d.append(lessonBlock(k));const bd=M.body(k);if(bd){d.append(el('h4','lh','What your body does'));d.append(el('p','sub',bd))}return d}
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

// ---------- scanning on your own Claude account ----------
// The Claude key lives on the small server only. The app knows the server's address and its own code.
const DEPLOY='https://deploy.workers.cloudflare.com/?url=https://github.com/damesmarco32/spot-scan/tree/main/server',CLAUDE='https://claude.ai/artifact/GSJJzfAYKNLLFNGQg37UWz';
const QUALITY={standard:['Standard','About 3 to 6¢ a scan, 5 to 10¢ a clip',2,10],best:['Best eye','About twice the price',4,20]};
let AI=null;try{AI=JSON.parse(localStorage.getItem('spot.ai')||'null')}catch(e){}if(!AI||typeof AI!=='object')AI={};
const saveAI=()=>{try{localStorage.setItem('spot.ai',JSON.stringify(AI))}catch(e){}paintAI()};
const aiOn=()=>!!(AI.url&&AI.ok);
function appCode(){if(!AI.code){AI.code=btoa(String.fromCharCode(...crypto.getRandomValues(new Uint8Array(24)))).replace(/\+/g,'-').replace(/\//g,'_');saveAI()}return AI.code}
class AskError extends Error{constructor(code,x={}){super(code);this.code=code;Object.assign(this,x)}}
const clock=t=>new Date(t).toLocaleTimeString([],{hour:'numeric',minute:'2-digit'});
function whenOpen(t){const d=new Date(t);return(d.toDateString()===new Date().toDateString()?'at ':'tomorrow at ')+clock(t)}
// every way it can go wrong, said plainly
const PROBLEM={
 offline:()=>'No internet right now. Your photo is still here, so try again when you have signal.',
 no_answer:()=>'Your server did not answer. Check your signal and try again.',
 cut:()=>'The connection dropped before the answer was finished. Try again.',
 hidden:()=>'The app went to the background, so the answer got cut off. Keep it open and try again.',
 slow:()=>'No answer came for a long time, so it was stopped. Try again.',
 daily_limit:e=>`That is today’s limit. ${e.retryAt?`The next one opens ${whenOpen(e.retryAt)}.`:''}`,
 wrong_code:()=>'Your server does not know this app’s code. Open Scanning in My tricks and copy the code again.',
 not_set_up:()=>'Your server is missing its key or app code. Add both in Cloudflare, then try again.',
 bad_key:()=>'Claude did not accept the key on your server. Put a new key in Cloudflare.',
 no_credit:()=>'Your Claude credit has run out. Add more in the Claude Console.',
 claude_busy:()=>'Claude is busy right now. Wait a minute and try again. This one was not counted.',
 claude_unreachable:()=>'Your server could not reach Claude. Try again in a minute.',
 too_big:()=>'That was too big to send. Try another photo or a shorter clip.',
 refusal:()=>'Claude would not read that one. Try a different picture.'};
const problem=e=>(PROBLEM[e&&e.code]||(()=>'Something went wrong while reading it. Try again.'))(e);
const canRetry=e=>!['daily_limit','wrong_code','not_set_up','bad_key','no_credit','refusal'].includes(e&&e.code);
async function toServer(path,init={}){
 let r;try{r=await fetch(AI.url+path,{...init,cache:'no-store',headers:{Authorization:'Bearer '+appCode(),...init.headers}})}
 catch(e){throw new AskError(navigator.onLine===false?'offline':init.signal?.reason||'no_answer')}
 if(!r.ok){let j={};try{j=await r.json()}catch(e){}throw new AskError(j.code||'server_error',{retryAt:j.retryAt})}return r}
const b64=blob=>new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(r.result.slice(r.result.indexOf(',')+1));r.onerror=()=>no(new AskError('unreadable'));r.readAsDataURL(blob)});
// Sends pictures and words, reads the answer as it arrives. onStep hears 'looking', then 'writing'.
async function ask(kind,text,blobs,schema,onStep){
 if(navigator.onLine===false)throw new AskError('offline');
 const stop=new AbortController();let idle=0,lock=null,hid=document.hidden;const alive=()=>{clearTimeout(idle);idle=setTimeout(()=>stop.abort('slow'),90000)};
 const seen=()=>{if(document.hidden)hid=true};document.addEventListener('visibilitychange',seen);
 try{lock=await navigator.wakeLock?.request('screen')}catch(e){}
 try{alive();const quality=QUALITY[AI.quality]?AI.quality:'standard',images=await Promise.all(blobs.map(b64));
  const r=await toServer('/ask',{method:'POST',signal:stop.signal,headers:{'Content-Type':'text/plain'},body:JSON.stringify({kind,quality,text,schema,images})});
  onStep('looking');const read=r.body.getReader(),dec=new TextDecoder();let buf='',out='',why=null,inT=0,outT=0,over=false;
  const event=d=>{if(d.type==='message_start'){const u=d.message.usage||{};inT=(u.input_tokens||0)+(u.cache_read_input_tokens||0)+(u.cache_creation_input_tokens||0)}
   else if(d.type==='content_block_start'&&d.content_block.type==='fallback')out='';
   else if(d.type==='content_block_delta'&&d.delta.type==='text_delta'){if(!out)onStep('writing');out+=d.delta.text}
   else if(d.type==='message_delta'){why=d.delta.stop_reason||why;outT=d.usage?.output_tokens||outT}
   else if(d.type==='message_stop')over=true;
   else if(d.type==='error')throw new AskError('cut')};
  for(;;){let p;try{p=await read.read()}catch(e){throw new AskError(stop.signal.aborted?stop.signal.reason:hid?'hidden':'cut')}
   alive();if(p.done)break;buf+=dec.decode(p.value,{stream:true});let i;while((i=buf.indexOf('\n'))>=0){const l=buf.slice(0,i).trimEnd();buf=buf.slice(i+1);if(l.startsWith('data:'))event(JSON.parse(l.slice(5)))}}
  const[,,pin,pout]=QUALITY[quality],cents=(inT*pin+outT*pout)/1e4,m=today().slice(0,7);if(!AI.spent||AI.spent.m!==m)AI.spent={m,cents:0,n:0};AI.spent.cents+=cents;AI.spent.n++;saveAI();
  if(!over)throw new AskError(hid?'hidden':'cut');if(why==='refusal')throw new AskError('refusal');if(why!=='end_turn')throw new AskError('unfinished');
  let data;try{data=JSON.parse(out)}catch(e){throw new AskError('unfinished')}
  return{data,cents,left:+(r.headers.get('X-Left')??NaN)}}
 finally{clearTimeout(idle);document.removeEventListener('visibilitychange',seen);lock?.release?.().catch(()=>{})}}
// short builders for the answer's shape
const T={type:'string'},N={type:'integer'},one=(...v)=>({type:'string',enum:v}),many=items=>({type:'array',items}),obj=p=>({type:'object',properties:p,required:Object.keys(p),additionalProperties:false}),words=(...k)=>obj(Object.fromEntries(k.map(x=>[x,T])));
const cost=c=>c<1?'less than 1¢':c<100?`about ${Math.round(c)}¢`:`about $${(c/100).toFixed(2)}`;
const leftText=(r,w)=>`${Number.isFinite(r.left)?`${r.left} ${w}${r.left===1?'':'s'} left today. `:''}That one cost ${cost(r.cents)}.`;

function paintAI(){const on=aiOn();$('aiState').textContent=on?`Scanning is on.${AI.spent?` This month: ${cost(AI.spent.cents)}.`:''}`:'Scanning is not switched on yet.';
 if(!on&&!scanning)scanStat('Scanning is not switched on yet.','off',['Switch it on',aiSheet]);else if($('scanStat').classList.contains('off'))scanStat('')}
const link=(t,href,c='ghost filebtn')=>{const a=el('a',c,t);a.href=href;a.target='_blank';a.rel='noopener';return a};
async function copyText(t){try{await navigator.clipboard.writeText(t)}catch(e){const x=el('textarea');x.value=t;document.body.append(x);x.select();document.execCommand('copy');x.remove()}toast('Copied')}
function serverUrl(t){t=t.trim();if(/sk-ant/.test(t))throw new Error('That is your secret key. Never paste it here. Paste the address that ends in workers.dev.');
 try{const u=new URL(/^https?:/i.test(t)?t:'https://'+t);if(/\.workers\.dev$/.test(u.hostname))return'https://'+u.hostname}catch(e){}throw new Error('Paste the address that ends in workers.dev.')}
function aiSheet(){if(aiOn())return aiSettings();const p=sheet('Switch on scanning');
 p.append(el('p','sub','Do this once, in about 15 minutes. After that, spot scans and Coach cam run right here, on your own Claude account.'));
 const ol=el('ol','steps'),step=(t,d,...x)=>{const li=el('li');li.append(el('b',null,t),el('span',null,d),...x);ol.append(li)};
 step('Get a Claude key','Sign up in the Claude Console. Under Billing add $5 and leave auto-reload off, so it can never spend more than you put in. Then make an API key and copy it.',link('Add credit','https://platform.claude.com/settings/billing'),link('Make a key','https://platform.claude.com/settings/keys'));
 step('Open Cloudflare','It is free and keeps your key hidden. Sign up and connect GitHub when it asks. Paste the key in the box called ANTHROPIC_API_KEY. Never paste it in a chat, or here.',link('Open Cloudflare',DEPLOY));
 const cp=el('button','ghost filebtn','Copy app code');cp.type='button';cp.onclick=()=>copyText(appCode());
 step('Add your app code','Copy it here, paste it in the box called APP_CODE, then tap Deploy.',cp);
 const inp=el('input');inp.placeholder='https://….workers.dev';inp.setAttribute('aria-label','Your server address');inp.inputMode='url';inp.autocapitalize='off';inp.autocomplete='off';inp.spellcheck=false;inp.value=AI.url||'';
 step('Paste your server’s address','When Cloudflare is done it shows an address that ends in workers.dev.',inp);
 const msg=el('p','note');msg.setAttribute('role','status');const go=el('button','go','Test and switch on');
 go.onclick=async()=>{msg.textContent='';try{AI.url=serverUrl(inp.value)}catch(e){msg.textContent=e.message;return}go.disabled=true;go.textContent='Testing…';
  try{await toServer('/status');AI.ok=true;saveAI();aiSettings();toast('Scanning is on')}catch(e){AI.ok=false;saveAI();msg.textContent=problem(e)}go.disabled=false;go.textContent='Test and switch on'};
 p.append(ol,msg,go,el('p','note ctr','Not ready yet? Scanning still works in the Claude version.'),link('Open the Claude version',CLAUDE))}
function aiSettings(){const p=sheet('Scanning is on');const left=el('p','sub','Checking what is left today…');p.append(left);
 toServer('/status').then(r=>r.json()).then(s=>{left.textContent=`Left today: ${s.scan.left} of ${s.scan.max} scans and ${s.coach.left} of ${s.coach.max} clips.`}).catch(e=>{left.textContent=problem(e)});
 if(AI.spent)p.append(el('p','note',`This month: ${count(AI.spent.n,'read')}, ${cost(AI.spent.cents)}. The exact amount is in the Claude Console.`));
 p.append(el('h3',null,'How good an eye'));const sg=el('div','seg');sg.id='aiQ';sg.style.setProperty('--n',2);for(const k in QUALITY){const b=el('button');b.type='button';b.dataset.v=k;b.append(el('b',null,QUALITY[k][0]),el('span',null,QUALITY[k][1]));sg.append(b)}p.append(sg);seg('aiQ',()=>AI.quality||'standard',v=>{AI.quality=v;saveAI()});
 p.append(el('h3',null,'About you'),el('p','sub','How you skate, what you love, what you avoid, what scares you. It is sent with each scan, so the ideas fit you.'));
 const ta=el('textarea');ta.id='about';ta.setAttribute('aria-label','About you');ta.maxLength=1000;ta.placeholder='e.g. 3 years skating, mostly flat. I love quarter pipes and avoid rails.';ta.value=S.about||'';ta.onchange=()=>{S.about=ta.value.trim().slice(0,1000);S.aboutAt=new Date().toISOString();save();toast('Saved')};p.append(ta);
 p.append(el('p','note','Photos and frames go to your server and on to Claude. Your server keeps nothing. Anthropic, who make Claude, may keep them for up to 30 days.'));
 const off=el('button','ghost filebtn','Switch off scanning');off.type='button';off.onclick=()=>{AI.ok=false;saveAI();closeSheet();toast('Scanning is off')};p.append(off)}
$('aiBtn').onclick=aiSheet;

// ---------- getting pictures out of the phone ----------
const within=(p,ms,code)=>{let t;return Promise.race([p,new Promise((_,no)=>{t=setTimeout(()=>no(new AskError(code)),ms)})]).finally(()=>clearTimeout(t))};
const once=(t,ev)=>new Promise((ok,no)=>{t.addEventListener(ev,ok,{once:true});t.addEventListener('error',()=>no(new AskError('unreadable')),{once:true})});
function loadImg(src){const i=new Image(),p=once(i,'load');i.src=src;return within(p,20000,'unreadable').then(()=>i)}
// A camera photo can fail one way and open another, so try three before giving up.
async function openPhoto(f){const u=URL.createObjectURL(f);try{return await loadImg(u)}catch(e){}finally{setTimeout(()=>URL.revokeObjectURL(u),30000)}
 try{return await within(createImageBitmap(f),20000,'unreadable')}catch(e){}
 return loadImg(`data:${f.type||'image/jpeg'};base64,${await b64(f)}`)}
const sizeOf=s=>[s.naturalWidth||s.videoWidth||s.width,s.naturalHeight||s.videoHeight||s.height];
async function shrink(src,max=1280,q=.8){const[w,h]=sizeOf(src);if(!w||!h)throw new AskError('unreadable');const s=Math.min(1,max/Math.max(w,h)),c=document.createElement('canvas');c.width=Math.max(1,Math.round(w*s));c.height=Math.max(1,Math.round(h*s));c.getContext('2d').drawImage(src,0,0,c.width,c.height);
 const b=await new Promise(ok=>c.toBlob(ok,'image/jpeg',q));if(!b||b.type!=='image/jpeg')throw new AskError('unreadable');return b}
function tooDark(src){const c=document.createElement('canvas');c.width=c.height=8;const x=c.getContext('2d');x.drawImage(src,0,0,8,8);const d=x.getImageData(0,0,8,8).data;let m=0;for(let i=0;i<d.length;i+=4)m=Math.max(m,d[i],d[i+1],d[i+2]);return m<6}
// An iPhone loads a clip only once it plays, and only while it is on the page. pick(length) gives the times to grab.
async function clipFrames(f,pick,max,q){const url=URL.createObjectURL(f),v=document.createElement('video');v.muted=true;v.playsInline=true;v.setAttribute('playsinline','');v.setAttribute('muted','');v.preload='auto';v.className='clipread';v.src=url;document.body.append(v);
 try{const ready=within(once(v,'loadeddata'),20000,'clip');v.load();v.play().then(()=>v.pause(),()=>{});await ready.catch(()=>{throw new AskError('clip')});v.pause();
  const d=Number.isFinite(v.duration)&&v.duration>0?v.duration:1,out=[];
  for(const want of pick(d)){const t=Math.min(Math.max(0,d-.02),Math.max(0,want));
   try{if(Math.abs(v.currentTime-t)>.005){const s=within(once(v,'seeked'),6000,'clip');v.currentTime=t;await s}await new Promise(ok=>setTimeout(ok,30));if(!tooDark(v))out.push({t,blob:await shrink(v,max,q)})}catch(e){if(v.error)throw new AskError('clip')}}
  return{frames:out,dur:d}}
 finally{v.remove();v.removeAttribute('src');v.load();URL.revokeObjectURL(url)}}
Object.assign(PROBLEM,{unreadable:()=>'That picture would not open. Try another one, or take it with the Camera app first and pick it from your photos.',
 clip:()=>'That clip would not open. Try a shorter one, or a photo.',dark:()=>'That clip came out black, so there was nothing to read. Try another one.'});
// An iPhone sometimes restarts a home screen app while the camera is open, and the picture is lost. Leave a mark so it can be said.
function cameraMark(input){input.addEventListener('click',()=>{try{localStorage.setItem('spot.cam',input.id+' '+Date.now())}catch(e){}});for(const ev of['change','cancel'])input.addEventListener(ev,()=>localStorage.removeItem('spot.cam'))}
function cameraLost(){const m=(localStorage.getItem('spot.cam')||'').split(' ');localStorage.removeItem('spot.cam');return Date.now()-m[1]<6e5?m[0]:''}

// ---------- scan ----------
let scanning=false;
async function fishCanvas(blob){const u=URL.createObjectURL(blob);const img=await loadImg(u);URL.revokeObjectURL(u);const W=720,H=720,SW=1000,SH=Math.round(SW*Math.max(1,img.naturalHeight/img.naturalWidth));
 const s=document.createElement('canvas');s.width=SW;s.height=SH;const sc=s.getContext('2d');const k=Math.max(SW/img.naturalWidth,SH/img.naturalHeight);sc.drawImage(img,(SW-img.naturalWidth*k)/2,(SH-img.naturalHeight*k)/2,img.naturalWidth*k,img.naturalHeight*k);
 const src=sc.getImageData(0,0,SW,SH).data,c=document.createElement('canvas');c.width=W;c.height=H;const cx=c.getContext('2d'),out=cx.createImageData(W,H),o=out.data,R=W*.5,fov=64*Math.PI/180,f=(SW/2)/Math.tan(fov);
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const nx=(x-W/2)/R,ny=(y-H/2)/R,r=Math.hypot(nx,ny)+1e-6,i=(y*W+x)*4;o[i+3]=255;if(r>=1)continue;const rr=Math.tan(r*fov)*f,sx=Math.round(nx/r*rr+SW/2),sy=Math.round(ny/r*rr+SH/2);
  if(sx<0||sx>=SW||sy<0||sy>=SH)continue;const ca=1+.022*r*r*r*r,cl=(v,m)=>Math.min(m,Math.max(0,Math.round(v))),sxr=cl(nx/r*rr*ca+SW/2,SW-1),syr=cl(ny/r*rr*ca+SH/2,SH-1),sxb=cl(nx/r*rr/ca+SW/2,SW-1),syb=cl(ny/r*rr/ca+SH/2,SH-1);const j=(sy*SW+sx)*4,jr=(syr*SW+sxr)*4,jb=(syb*SW+sxb)*4,fall=Math.pow(Math.min(1,Math.max(0,(1-r)/.025)),1.3),v=(1-.12*Math.min(1,Math.max(0,(r-.8)/.2)))*fall,gl=Math.exp(-(((r-.955)/.018)**2))*.22*fall;o[i]=src[jr]*v+255*gl;o[i+1]=src[j+1]*v+200*gl;o[i+2]=src[jb+2]*v+130*gl}
 cx.putImageData(out,0,0);c.setAttribute('role','img');c.setAttribute('aria-label','Your spot, fisheye view');return c}
const FEELS={fresh:'The skater feels FRESH: push them, make the stretch trick ambitious but reachable.',tired:'The skater feels TIRED: low-risk flowing lines with tricks they own, a small stretch trick.',scared:'The skater feels SCARED: build confidence with tricks they land Most times or Locked, a very small fear step.',bored:'The skater feels BORED: include a fun constraint game and weird creative uses of the spot.'};
const MODES={solo:'SOLO mode: training. Tricks that move them forward, one stretch trick from READY, one fear step (smaller version of an obstacle they avoid).',session:'SESSION mode: they skate with others and want respect. Stylish or surprising tricks they land Most times or Locked, clever uses of obstacles, a crowd-pleaser stretch trick.',film:'FILM mode: tricks and lines that read well on camera. For each line: where the filmer stands, lens and angle, direction for light and background.'};
const CUE_RULE='Every "cue" is ONE short line (max 10 words) about what the BOARD or the skater\'s path should do, or a vivid analogy, never body-part instructions.';
const bookText=()=>keysAll().filter(k=>lvl(k)>=1).sort((a,b)=>lvl(b)-lvl(a)).map(k=>`- ${M.name(k)}: ${LEVELS[lvl(k)]}${st(k).rusty?' (rusty)':''}`).join('\n');
const readyText=()=>ready().slice(0,80).map(M.name).join('; ');
const aboutText=()=>`Rides ${S.goofy?'goofy':'regular'}. ${S.about||''}`.trim();
const SPOT=obj({spot:T,obstacles:many(words('name','detail')),wildcards:many(words('trick','how','cue')),warmups:many(words('trick','where','cue')),combos:many(words('trick','where','why','cue')),stretch:obj({trick:T,where:T,why:T,cue:T,steps:many(T)}),fear_step:words('trick','where','why','cue','scary_goal'),lines:many(obj({name:T,steps:many(T),why:T,cue:T})),camera:many(words('for','tip')),game:words('name','rules'),unsure:T});
function spotPrompt(frames,note){return `You are a creative skateboarding coach who knows real trick progressions. Look at the skate spot in the image(s)${frames.length>1?' (stills from one clip)':''} and suggest what this skater should try there.

SKATER: ${aboutText()}
TRICKS THEY HAVE (with level, from their own tracked tries):
${bookText()}

READY TO LEARN (every building block is already in their book): ${readyText()||'none'}

${MODES[mode]}
${feel?FEELS[feel]:''}
${S.less.length?`STYLES THEY DON'T LIKE: ${S.less.map(x=>STYLES.find(y=>y[0]===x)[1]).join(', ')}. Do not suggest these (freestyle means primos, caspers, rail stands, pogos, walk the dog and similar flatland tricks). At most one, only if it is truly special for this spot.`:''}
${note?`Skater's note about the spot: ${note}`:''}

HARD RULES, grounded in reality:
1. Every trick you name must be one they have (listed above, Sometimes or better), one from READY TO LEARN, or a placement or combo of tricks they have.
2. Never invent stance versions. A stance version only counts if that exact stance version is listed. E.g. no nollie heelflip sex-change unless nollie heelflip sex-change is listed or READY.
3. A trick on a bigger obstacle needs the same trick on a smaller one first. Do not suggest a trick down stairs if they don't have it off a curb.
4. Name tricks the way skaters say them (half cab, fs 180, 50-50) so the app can track them.
5. STANCE FLOW in lines: each trick must start in the stance the previous trick rode away in. You can never change stance between tricks without a trick that does it. A body 180 (fs/bs 180, half cab, fs/bs flips and heelflips, bigspins, 180 outs) swaps regular<->fakie and nollie<->switch. A sex change swaps regular<->switch and fakie<->nollie. Shove-its, flips, manuals and grinds/slides with a straight out keep your stance. Rock to fakie and no-comply 180 leave you fakie. Regular and nollie can follow each other, and so can fakie and switch (fs 180 then a switch trick is fine). E.g. heelflip then switch ollie is WRONG; fs 180 then fakie heelflip is right. Write each line step as one trick name only.
6. LINES like real skate video lines: open with a smooth setup trick they have Locked, push, link 3 to 5 tricks using the obstacles in the order you'd actually roll past them, keep the middle to tricks they land Most times or better, and finish on the hardest or biggest trick (the ender). Never repeat a trick in one line. Say in "why" how the line flows through this spot.
Be creative inside those rules: unusual uses of the spot (wallies, bonks, no-complies, boneless, slappies, manuals across pads, reverts, fakie tricks off banks, transfers), surprising combos of tricks they own, lines with flow. Avoid boring obvious ideas.
${CUE_RULE} If you can't judge something (height, ground), say it in "unsure". Remember they ride ${S.goofy?'goofy':'regular'}.
Return JSON only, in this shape. Where you have nothing good for a field, leave its text empty:
{"spot":"one sentence","obstacles":[{"name":"","detail":""}],"wildcards":[{"trick":"","how":"exactly what to do here","cue":""}],"warmups":[{"trick":"","where":"","cue":""}],"combos":[{"trick":"","where":"","why":"","cue":""}],"stretch":{"trick":"","where":"","why":"","cue":"","steps":[""]},"fear_step":{"trick":"","where":"","why":"","cue":"","scary_goal":""},"lines":[{"name":"","steps":["",""],"why":"","cue":""}],"camera":[{"for":"","tip":""}],"game":{"name":"","rules":""},"unsure":""}
Give 2-3 wildcards (most creative ideas for THIS spot), 2 warmups, 2-3 combos, 1-2 lines of 3-5 tricks. camera only in film mode, else [].`}
function scanStat(t,kind='',...btns){$('scanStat').hidden=!t;$('scanStat').className='scanstat '+kind;$('scanMsg').textContent=t;$('scanActs').textContent='';for(const[label,fn]of btns){const b=el('button',null,label);b.type='button';b.onclick=fn;$('scanActs').append(b)}}
const inLens=n=>{const l=el('div','lens');l.append(n);$('dropIn').replaceChildren(l)};
$('drop').addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();$('file').click()}});
// Every way to the camera ends here, so this is the one place that checks it can work.
$('file').addEventListener('click',e=>{if(scanning){e.preventDefault();toast('Still reading the spot')}else if(!aiOn()){e.preventDefault();aiSheet()}});
$('goBtn').onclick=()=>$('file').click();
$('file').onchange=async()=>{const f=$('file').files[0];if(!f)return;frames=[];const clip=f.type.startsWith('video/');scanning=true;$('goBtn').classList.add('busy');$('out').textContent='';
 scanStat(clip?'Got your clip. Opening it…':'Got your photo. Opening it…');let got=false;
 try{if(clip){frames=(await clipFrames(f,d=>[.15,.5,.85].map(p=>d*p),1024,.78)).frames.map(x=>x.blob);if(!frames.length)throw new AskError('dark')}else frames=[await shrink(await openPhoto(f))];
  try{inLens(await fishCanvas(frames[0]))}catch(e){const i=new Image();i.className='hero';i.src=URL.createObjectURL(frames[0]);inLens(i)}got=true}
 catch(e){frames=[];scanStat(problem(e),'bad',['Try another',()=>$('file').click()])}
 $('file').value='';scanning=false;$('goBtn').classList.remove('busy');if(got)scanSpot()};
async function scanSpot(){if(scanning)return;if(!aiOn()){aiSheet();return}const note=$('spotNote').value.trim();if(!frames.length&&!note)return;scanning=true;const btn=$('goBtn');btn.classList.add('busy');btn.setAttribute('aria-label','Reading the spot');$('out').textContent='';
 const t0=Date.now(),STEP={sending:'Sending your photo…',looking:'Looking at the spot…',writing:'Writing up your ideas…'};let step='sending';const tell=()=>{const s=Math.round((Date.now()-t0)/1000);scanStat(STEP[step]+(s>3?` ${s} s`:'')+(s>20?'. This can take a minute, so keep the app open.':''),'live')};tell();
 // screen readers hear each step once, not every second
 const tick=setInterval(()=>{$('scanMsg').setAttribute('aria-live','off');tell()},1000);
 try{const r=await ask('scan',spotPrompt(frames,note),frames,SPOT,s=>{step=s;$('scanMsg').setAttribute('aria-live','polite');tell()});clearInterval(tick);$('scanMsg').setAttribute('aria-live','polite');
  try{localStorage.setItem('spot.last',JSON.stringify({d:today(),r:r.data}))}catch(e){}
  scanStat('Done. '+leftText(r,'scan'),'good',['Scan this one again',scanSpot]);render(r.data)}
 catch(e){clearInterval(tick);$('scanMsg').setAttribute('aria-live','polite');const setup=['wrong_code','not_set_up','bad_key'].includes(e.code);scanStat(problem(e),'bad',...(canRetry(e)?[['Try again',scanSpot]]:setup?[['Fix it',()=>{AI.ok=false;saveAI();aiSheet()}]]:e.code==='refusal'?[['Try another',()=>$('file').click()]]:[]));if(!e.code)console.error(e)}
 finally{scanning=false;btn.classList.remove('busy');btn.setAttribute('aria-label','Record: take a photo and scan the spot')}}
$('spotNote').addEventListener('change',()=>{if(scanning||!aiOn()||!$('spotNote').value.trim())return;scanStat('Notes added.','',[frames.length?'Scan again with your notes':'Get ideas from notes only',scanSpot])});
function trackFor(name){return M.parse(name)||('x|'+String(name).slice(0,80))}
function ideaCard(tag,o,extra){const c=el('div','card');c.append(el('span','tag',tag),el('h3',null,o.trick||''));if(o.where)c.append(el('p','sub',o.where));if(o.how)c.append(el('p','sub',o.how));if(extra)c.append(extra);c.append(cueRow(o.cue));
 if(o.trick){const k=trackFor(o.trick);const a=el('div','acts');const add=el('button','ghost small',S.session.keys.includes(k)?'In session':'+ Session');add.onclick=()=>{addToSession(k);add.textContent='In session'};a.append(add,lvChip(k));c.append(a)}return c}
function render(r){const o=$('out');o.textContent='';if(!r||typeof r!=='object'){o.append(el('div','err','No ideas came back. Try again.'));return}
 o.append(el('h2',null,'What it sees'));if(r.spot)o.append(el('p',null,r.spot));const ch=el('div','chips');for(const ob of r.obstacles||[])ch.append(el('span','chip',[ob.name,ob.detail].filter(Boolean).join(': ')));o.append(ch);
 if(r.unsure)o.append(el('p','note',`Not sure about: ${r.unsure} Fix it in the box above and run again.`));
 if(r.game&&r.game.name){const c=el('div','card');c.append(el('span','tag','Game'),el('h3',null,r.game.name),el('p',null,r.game.rules||''));o.append(c)}
 const sec=(t,list,tag)=>{if((list||[]).length){o.append(el('h2',null,t));for(const x of list)o.append(ideaCard(tag,x))}};
 sec('Wildcards',r.wildcards,'Something different');sec('Warm up',r.warmups,'Warm-up');sec('New combos',r.combos,'You have this, try it here');
 if(r.stretch&&r.stretch.trick){o.append(el('h2',null,'Stretch trick'));let ol=null;if((r.stretch.steps||[]).length){ol=el('ol','line');for(const s of r.stretch.steps)ol.append(el('li',null,s))}o.append(ideaCard('Go for it',r.stretch,ol))}
 if(r.fear_step&&r.fear_step.trick){o.append(el('h2',null,'Fear step'));const c=ideaCard('One small step',r.fear_step);if(r.fear_step.scary_goal){const b=el('button','ghost small',`Build a full ladder to ${r.fear_step.scary_goal}`);b.style.marginTop='10px';b.onclick=()=>{$('ladderGoal').value=r.fear_step.scary_goal;showTab('play');buildLadder()};c.append(b)}o.append(c)}
 const lines=(r.lines||[]).filter(l=>{const ks=(l.steps||[]).map(x=>M.parse(String(x)));for(let i=1;i<ks.length;i++)if(ks[i-1]&&ks[i]&&!M.canFollow(ks[i-1],ks[i]))return false;return true});
 if(lines.length){o.append(el('h2',null,'Lines'));for(const l of lines){const c=el('div','card');c.append(el('span','tag','Line'),el('h3',null,l.name||'Line'));const ol=el('ol','line');for(const s of l.steps||[]){const li=el('li',null,s);const k=M.parse(String(s));if(k&&M.rideAway(k)!=='regular')li.append(el('span','note',' · rides away '+M.rideAway(k)));ol.append(li)}c.append(ol);if(l.why)c.append(el('p','why',l.why));c.append(cueRow(l.cue));o.append(c)}}
 if((r.camera||[]).length){o.append(el('h2',null,'Filming'));for(const k of r.camera){const c=el('div','card');c.append(el('span','tag','Camera'),el('h3',null,k.for||''),el('p',null,k.tip||''));o.append(c)}}
 o.firstChild.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})}
function lastScan(){let l=null;try{l=JSON.parse(localStorage.getItem('spot.last')||'null')}catch(e){}if(!aiOn()||!l||!l.r||M.daysSince(l.d)>7)return;scanStat(`Your last scan is from ${M.daysSince(l.d)===0?'today':count(M.daysSince(l.d),'day')+' ago'}.`,'',['See it again',()=>{scanStat('');render(l.r)}])}
// the round picture: your own one stays on this phone
function paintLens(){let u=null;try{u=localStorage.getItem('spot.lens')}catch(e){}const h=document.querySelector('#dropIn img.hero');if(h)h.src=u||'img/lens.jpg';const r=document.documentElement.style;if(u)r.setProperty('--lens',`url("${u}")`);else r.removeProperty('--lens')}
$('lensBtn').onclick=()=>{if(!localStorage.getItem('spot.lens')){$('lensFile').click();return}const p=sheet('Lens picture');p.append(el('p','sub','This is only the picture in the round lens. It does not scan anything.'));const a=el('button','go','Pick another'),b=el('button','ghost filebtn','Put the original back');a.onclick=()=>{closeSheet();$('lensFile').click()};b.onclick=()=>{localStorage.removeItem('spot.lens');paintLens();closeSheet()};p.append(a,b)};
$('lensFile').onchange=async()=>{const f=$('lensFile').files[0];if(!f)return;toast('Opening your picture…');
 try{const i=await openPhoto(f),[w,h]=sizeOf(i),n=Math.min(w,h),c=document.createElement('canvas');c.width=c.height=800;c.getContext('2d').drawImage(i,(w-n)/2,(h-n)/2,n,n,0,0,800,800);
  localStorage.setItem('spot.lens',c.toDataURL('image/jpeg',.82));paintLens();toast('Lens picture changed')}
 catch(e){toast(e.name==='QuotaExceededError'?'This phone is out of space. Not saved.':'That picture would not open')}$('lensFile').value=''};
// the commit countdown uses the phone's own voice
if('speechSynthesis'in window)tts={speak:async t=>{const u=new SpeechSynthesisUtterance(t);u.lang='en-US';u.rate=.95;speechSynthesis.speak(u)},stop:()=>speechSynthesis.cancel()};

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
// ---------- Coach cam ----------
const CLIP=obj({trick_seen:T,landed:one('yes','no','unclear'),phases:many(obj({frame:N,phase:one('approach','setup','pop','flick or scoop','in the air','catch','landing','ride away','not useful')})),summary:T,fix_first:obj({issue:T,why:T,how:T,drill:T,frame:N}),areas:many(obj({area:one('Feet','Weight and balance','Shoulders','Hips','Legs and knees','Head and eyes'),seen:T,fix:T,frame:N,sure:one('clear','estimate',"can't see")})),good:many(T),cant_see:many(T),film_tip:T});
function feetText(k){try{if(!window.FEET_CHECKED||!FEET_CHECKED.has(k.split('|')[0]==='a'?k.split('|')[2]:k))return'';const L=SkateFeet.layout(k,M);if(!L)return'';const w=([x,y,a])=>`${x<.2?'on the tail':x<.4?'just in front of the back bolts':x<.7?'around the front bolts':'on the nose'}, ${y<.35?'toward the heel edge':y>.65?'toward the toe edge':'in the middle'}, about ${Math.round(a)} degrees across`;return `Back foot ${w(L.b)}. Front foot ${w(L.f)}.`+(L.ar&&L.ar.length?' Moves: '+L.ar.map(a=>a.l).join(', ')+'.':'')+(L.spin?' Body: '+L.spin+'.':'')}catch(e){return''}}
let coaching=false,coachClip=null,coachUrls=[];
async function runCoach(f){if(coaching)return;coaching=true;const out=$('coachOut');out.textContent='';const tn=$('coachTrick').value.trim();
 const busy=el('div','coachBusy'),say=el('b',null,'Got your clip. Pulling out frames…');busy.setAttribute('role','status');busy.append(el('span','recdot'),say);out.append(busy);busy.scrollIntoView({block:'center'});
 const fail=e=>{busy.remove();const p=el('p','note coachBad',problem(e));p.setAttribute('role','alert');out.append(p);const setup=['wrong_code','not_set_up','bad_key'].includes(e.code);if(canRetry(e)&&coachClip||setup){const w=el('div','acts3 coachActs'),b=el('button','pri',setup?'Fix it':'Try again');b.type='button';b.onclick=setup?()=>{AI.ok=false;saveAI();aiSheet()}:()=>runCoach(null);w.append(b);out.append(w)}if(!e.code)console.error(e)};
 try{let got=coachClip;
  if(f){coachClip=null;const c=await clipFrames(f,d=>{const a=d>8?d/2-4:d*.04,b=d>8?d/2+4:d*.96;return Array.from({length:10},(_,i)=>a+(b-a)*i/9)},640,.72);if(c.frames.length<4)throw new AskError(c.frames.length?'clip':'dark');coachUrls.forEach(u=>URL.revokeObjectURL(u));coachUrls=[];for(const x of c.frames){x.url=URL.createObjectURL(x.blob);coachUrls.push(x.url)}got=coachClip={...c,cut:c.dur>8}}
  const strip=el('div','fstrip');got.frames.forEach((fr,i)=>{const d=el('figure');const im=el('img');im.src=fr.url;im.alt=`Frame ${i+1}`;d.append(im,el('figcaption',null,`${i+1} · ${fr.t.toFixed(2)}s`));d.id='cf'+i;strip.append(d)});out.append(strip);
  if(got.cut)out.append(el('p','note','Your clip is long, so only the middle 8 seconds were read. Trim it to the one try for a better read.'));
 const k=M.parse(tn);const L=k&&window.SkateLessons?SkateLessons.lesson(k):null;
 const ref=!L?'':!L.checked?`NOTE: the app has no sourced lesson for this trick yet${L.def?' (what it is: '+L.def[0]+')':''}. Coach from general good technique, say in fix_first or the film tip that the app has no full lesson for this trick, and don't invent trick-specific rules.\n`:`HOW THIS TRICK SHOULD LOOK (coach notes from trick tips):\n${L.stages.map(([a,b])=>`- ${a}: ${b}`).join('\n')}\n${L.probs?'Common problems for this trick (from trick tips; use these first when you diagnose): '+L.probs.map(([see,why,fix])=>see+(why?' (why: '+why+')':'')+' -> '+fix).join('; '):''}\nFoot placement: ${feetText(k)}`;
  const prompt=`You are an expert skateboarding coach doing video analysis. You get ${got.frames.length} frames, in order, from ONE attempt filmed on a phone. Frame times: ${got.frames.map((f,i)=>`${i+1}=${f.t.toFixed(2)}s`).join(', ')}.
The skater rides ${S.goofy?'GOOFY (right foot forward)':'REGULAR (left foot forward)'} unless the frames clearly show otherwise. They say the trick is: "${tn||'not given, work it out'}".
${ref}

Look at each frame closely: foot position on the board (which bolts, how far on the tail/nose, toe or heel edge, angle), where the hips sit over the board, shoulder line versus the board, knee bend, arms, head and eyes, and what the board is doing.
Rules:
- Only describe what you can actually see. One phone camera cannot measure weight: judge balance only from where the hips and shoulders sit over the board and the bolts. Say so when it is an estimate.
- If a body part is out of frame, blurred or hidden, say "can't see" instead of guessing.
- Name the frame number for every point.
- Be specific and practical, like a coach at the spot. Plain words, no jargon without explanation.
- Pick ONE thing to fix first: the one that would most change the result.
Return JSON only:
{"trick_seen":"what trick it looks like","landed":"yes|no|unclear","phases":[{"frame":1,"phase":"approach|setup|pop|flick or scoop|in the air|catch|landing|ride away|not useful"}],
"summary":"2 sentences on what happened",
"fix_first":{"issue":"","why":"how it causes the result you see","how":"exactly what to change","drill":"one drill to practise it","frame":1},
"areas":[{"area":"Feet","seen":"","fix":"","frame":1,"sure":"clear|estimate|can't see"},{"area":"Weight and balance","seen":"","fix":"","frame":1,"sure":"clear|estimate|can't see"},{"area":"Shoulders","seen":"","fix":"","frame":1,"sure":"..."},{"area":"Hips","seen":"","fix":"","frame":1,"sure":"..."},{"area":"Legs and knees","seen":"","fix":"","frame":1,"sure":"..."},{"area":"Head and eyes","seen":"","fix":"","frame":1,"sure":"..."}],
"good":["things done well, with frame numbers"],
"cant_see":["what you could not judge and why"],
"film_tip":"one tip to film the next try better, or empty"}`;
  say.textContent='Sending the frames…';const r=await ask('coach',prompt,got.frames.map(x=>x.blob),CLIP,s=>{say.textContent=s==='looking'?'Reading your try. This can take a minute…':'Writing up your coaching…'});
  busy.remove();if(!L||!L.checked)out.append(el('p','note unchk','Heads up: there is no full lesson for this trick in the app yet, so this is general technique, not trick-specific.'));
  coachRender(out,r.data,got);out.append(el('p','note ctr',leftText(r,'clip')))}
 catch(e){fail(e)}finally{coaching=false}}
function coachRender(out,r,got){const ph={};for(const p of r.phases||[])ph[p.frame]=p.phase;
 [...out.querySelectorAll('.fstrip figure')].forEach((f,i)=>{const p=ph[i+1];if(p&&p!=='not useful'){f.classList.add('key');f.querySelector('figcaption').textContent=`${i+1} · ${p}`}});
 const go=n=>{const f=$('cf'+(n-1));if(f){f.scrollIntoView({behavior:'smooth',inline:'center',block:'nearest'});f.classList.add('flash');setTimeout(()=>f.classList.remove('flash'),1200)}};
 const fb=n=>{const b=el('button','frbtn',`Frame ${n}`);b.type='button';b.onclick=()=>go(n);return b};
 const h=el('div','coachHead');h.append(el('span','tag',r.landed==='yes'?'Landed':r.landed==='no'?'Not landed':'Hard to tell'),el('h3',null,r.trick_seen||'Your try'));out.append(h);
 if(r.summary)out.append(el('p',null,r.summary));
 const ff=r.fix_first;if(ff&&ff.issue){const c=el('div','fixfirst');c.append(el('div','tiptape'));c.firstChild.append(el('span',null,'Fix this first'),el('b',null,ff.issue));
  for(const[a,b]of[['Why',ff.why],['How',ff.how],['Drill',ff.drill]])if(b){const p=el('p');p.append(el('b',null,a+': '),b);c.append(p)}if(ff.frame)c.append(fb(ff.frame));out.append(c)}
 const ul=el('ul','areas');for(const a of r.areas||[]){const li=el('li');const top=el('div','arow');top.append(el('b',null,a.area),el('span','sure '+(a.sure==='clear'?'ok':a.sure==='estimate'?'est':'no'),a.sure==='clear'?'Clear':a.sure==='estimate'?'Estimate':'Can\u2019t see'));li.append(top);
  if(a.seen)li.append(el('p',null,a.seen));if(a.fix&&a.sure!=="can't see"){const p=el('p','afix');p.append(el('b',null,'Try: '),a.fix);li.append(p)}if(a.frame&&a.sure!=="can't see")li.append(fb(a.frame));ul.append(li)}out.append(ul);
 if((r.good||[]).length){out.append(el('h4','lh','Doing well'));const u=el('ul','good');for(const g of r.good)u.append(el('li',null,g));out.append(u)}
 if((r.cant_see||[]).length){out.append(el('h4','lh','Couldn\u2019t judge'));const u=el('ul','good cant');for(const g of r.cant_see)u.append(el('li',null,g));out.append(u)}
 if(r.film_tip)out.append(el('p','note','Next clip: '+r.film_tip));
 const again=el('label','ghost','Film another try');again.htmlFor='coachFile';const w=el('div','coachActs');w.append(again);out.append(w)}
$('coachFile').addEventListener('click',e=>{if(coaching){e.preventDefault();toast('Still reading your try')}else if(!aiOn()){e.preventDefault();aiSheet()}});
$('coachFile').onchange=async()=>{const f=$('coachFile').files[0];if(!f)return;await runCoach(f);$('coachFile').value=''};
$('coachTrick').addEventListener('focus',coachInit);coachInit();

// ---------- your data: backup, bring in, undo ----------
const standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
const isIOS=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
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
 p.append(el('p','sub',first?'If you used Spot scan in Claude, paste your code to bring every level, trick and session over. Nothing in the Claude version changes.':'Paste a code or pick a backup file. New tries are added to what you have here, so nothing is lost, and using the same code twice adds nothing.'));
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

// ---------- start ----------
$('saveNote').textContent='Saved on this phone.';paintBackup();paintAI();paintLens();lastScan();
for(const id of['file','coachFile','lensFile'])cameraMark($(id));
{const id=cameraLost(),t='Your phone restarted the app while the camera was open, so that picture was lost. Take it with the Camera app first, then come back and pick it from your photos.';if(id==='file')scanStat(t,'bad',['Pick it now',()=>$('file').click()]);else if(id==='coachFile'){showTab('session');$('coachOut').append(el('p','note coachBad',t.replace('picture','clip')))}else if(id)toast('That picture was lost. Try again.')}
navigator.storage?.persist?.().catch(()=>{});
function installSheet(){const p=sheet('Put it on your home screen');const ol=el('ol','steps');for(const[a,b]of[['Tap Share','The square with an arrow. If you don’t see it, tap the ••• button first.'],['Tap Add to Home Screen','You may need to scroll down. If it asks, leave Open as Web App on.'],['Open it from your home screen','Add your tricks there, not here. Safari and the app keep separate data.']]){const li=el('li');li.append(el('b',null,a),el('span',null,b));ol.append(li)}p.append(ol)}
if(isIOS&&!standalone)installSheet();else if(!localStorage.getItem('spot.welcomed')&&!Object.keys(S.cells).length)bringSheet(true);

// a new day, or a new version, while the app was sitting in the background
let day=today(),hiddenAt=0,updated=false;
document.addEventListener('visibilitychange',()=>{if(document.hidden){hiddenAt=Date.now();return}if(updated&&Date.now()-hiddenAt>18e5){location.reload();return}if(today()!==day){day=today();paintAll();paintNext()}navigator.serviceWorker?.getRegistration().then(r=>r&&r.update()).catch(()=>{})});
if('serviceWorker'in navigator){const had=!!navigator.serviceWorker.controller;navigator.serviceWorker.addEventListener('controllerchange',()=>{if(had)updated=true});navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).catch(()=>{})}

}

(()=>{const w=document.getElementById('bgw');if(!w||matchMedia('(prefers-reduced-motion: reduce)').matches)return;let tick=false;
 const set=()=>{tick=false;const y=scrollY||document.documentElement.scrollTop||0;const max=innerHeight*.12;w.style.transform=`translate3d(0,${-Math.min(max,y*.06)}px,0)`};
 addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(set)}},{passive:true})})();
