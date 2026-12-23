// Moving tricks between copies of Spot scan.
//
// Transfer code: "SPOT1.<z|j>.<base64url data>.<checksum>". z is deflated JSON, j is plain JSON.
// The checksum catches a code that was cut short while copying.
//
// Merging: the state we last imported is kept as the base. Only what changed in the incoming copy
// since that base is applied, so importing the same code twice adds nothing, and tries logged in
// both copies are added together instead of one side overwriting the other.
(function(root){
const enc=new TextEncoder(),dec=new TextDecoder();
const toB64=u=>{let s='';for(const b of u)s+=String.fromCharCode(b);return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')};
const fromB64=t=>Uint8Array.from(atob(t.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
const sum=t=>{let h=2166136261;for(let i=0;i<t.length;i++){h^=t.charCodeAt(i);h=Math.imul(h,16777619)}return(h>>>0).toString(36)};
const pipe=async(bytes,stream)=>new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(stream)).arrayBuffer());
const clone=x=>x===undefined?undefined:JSON.parse(JSON.stringify(x));
// key order must not matter: the saved copy can come back with its keys in another order
const stable=x=>Array.isArray(x)?x.map(stable):x&&typeof x==='object'?Object.fromEntries(Object.keys(x).sort().map(k=>[k,stable(x[k])])):x;
const same=(a,b)=>JSON.stringify(stable(a))===JSON.stringify(stable(b));

async function encode(state){const raw=enc.encode(JSON.stringify(state));let kind='j',bytes=raw;
 if(typeof CompressionStream==='function'){try{bytes=await pipe(raw,new CompressionStream('deflate'));kind='z'}catch(e){bytes=raw;kind='j'}}
 const body=toB64(bytes);return`SPOT1.${kind}.${body}.${sum(body)}`}

async function decode(text){const t=String(text||'').trim();let state;
 if(t.startsWith('{')){try{state=JSON.parse(t)}catch(e){throw new Error('That backup is damaged or cut short.')}}
 else{const m=t.replace(/\s+/g,'').match(/SPOT1\.([zj])\.([A-Za-z0-9_-]+)\.([a-z0-9]+)/);
  if(!m)throw new Error('That is not a Spot scan code. Copy the whole code, starting with SPOT1.');
  if(sum(m[2])!==m[3])throw new Error('Part of the code is missing. Copy the whole code and try again.');
  let bytes=fromB64(m[2]);
  if(m[1]==='z'){if(typeof DecompressionStream!=='function')throw new Error('This code needs iOS 16.4 or newer.');bytes=await pipe(bytes,new DecompressionStream('deflate'))}
  state=JSON.parse(dec.decode(bytes))}
 return check(state)}

// keep only what the app understands, so a damaged or odd file can't break it
function check(s){if(!s||typeof s!=='object'||s.v!==2||!s.cells||typeof s.cells!=='object'||Array.isArray(s.cells))throw new Error('No Spot scan tricks found in there.');
 const day=d=>typeof d==='string'&&/^\d{4}-\d\d-\d\d$/.test(d);const count=n=>Number.isFinite(n)&&n>0?Math.floor(n):0;const strs=a=>Array.isArray(a)?a.filter(x=>typeof x==='string'):[];
 const cells={};
 for(const[k,c]of Object.entries(s.cells)){if(!/^[agcox]\|/.test(k)||!c||typeof c!=='object')continue;const o={};
  if(Number.isInteger(c.m)&&c.m>=-1&&c.m<=4)o.m=c.m;if(day(c.mAt))o.mAt=c.mAt;
  if(Array.isArray(c.log))o.log=c.log.filter(e=>Array.isArray(e)&&day(e[0])&&[0,1,2].includes(e[1])).map(e=>[e[0],e[1]]);
  if(count(c.t))o.t=count(c.t);if(count(c.l))o.l=count(c.l);if(day(c.ll))o.ll=c.ll;if(day(c.fl))o.fl=c.fl;cells[k]=o}
 const out={v:2,cells,xp:count(s.xp),games:count(s.games),skip:strs(s.skip),less:strs(s.less),ladders:[],daily:null,session:{d:'',keys:[]}};
 if(typeof s.goofy==='boolean')out.goofy=s.goofy;
 if(typeof s.about==='string'&&s.about){out.about=s.about.slice(0,1000);if(typeof s.aboutAt==='string')out.aboutAt=s.aboutAt.slice(0,30)}
 for(const l of Array.isArray(s.ladders)?s.ladders:[]){if(!l||!Array.isArray(l.rungs))continue;out.ladders.push({id:String(l.id||l.goal),goal:String(l.goal||''),rungs:l.rungs.filter(Boolean).map(r=>({step:String(r.step||''),where:String(r.where||''),cue:String(r.cue||''),lands:Math.min(3,count(r.lands))}))})}
 if(s.daily&&day(s.daily.d)&&typeof s.daily.key==='string')out.daily={d:s.daily.d,key:s.daily.key,done:!!s.daily.done};
 const ss=s.session;if(ss&&day(ss.d)){out.session={d:ss.d,keys:strs(ss.keys)};
  if(ss.tally&&typeof ss.tally==='object'){out.session.tally={};for(const[k,v]of Object.entries(ss.tally))if(Array.isArray(v)&&v.length===3)out.session.tally[k]=v.map(count)}
  if(ss.plan&&Array.isArray(ss.plan.steps))out.session.plan={note:String(ss.plan.note||''),open:!!ss.plan.open,made:count(ss.plan.made),steps:ss.plan.steps.filter(Boolean).map(p=>{const q={t:String(p.t||''),keys:strs(p.keys)};if(p.w)q.w=String(p.w);if(p.n)q.n=String(p.n);if(p.main)q.main=true;if(Array.isArray(p.items))q.items=strs(p.items);return q})}}
 return out}

const later=(a,b)=>!a?b:!b?a:a>b?a:b,earlier=(a,b)=>!a?b:!b?a:a<b?a:b;
const added=(now,was)=>Math.max(0,(now||0)-(was||0));
// apply what changed between base and theirs to mine
const mergeSet=(mine,theirs,base)=>{const out=mine.filter(x=>theirs.includes(x)||!base.includes(x));for(const x of theirs)if(!base.includes(x)&&!out.includes(x))out.push(x);return out};

function mergeCell(mine,theirs,base){const m=mine||{},b=base||{},o=clone(m);
 const n=added(theirs.t,b.t);
 if(n){const fresh=(theirs.log||[]).slice(-Math.min(n,40));o.log=[...(m.log||[]),...fresh].sort((x,y)=>x[0]<y[0]?-1:x[0]>y[0]?1:0).slice(-40);o.t=(m.t||0)+n}
 const l=added(theirs.l,b.l);if(l)o.l=(m.l||0)+l;
 const ll=later(m.ll,theirs.ll),fl=earlier(m.fl,theirs.fl);if(ll)o.ll=ll;if(fl)o.fl=fl;
 // a level set by hand: the newer one wins
 if(theirs.m!==undefined&&(theirs.m!==b.m||theirs.mAt!==b.mAt)&&(m.m===undefined||(theirs.mAt||'')>(m.mAt||''))){o.m=theirs.m;if(theirs.mAt)o.mAt=theirs.mAt;else delete o.mAt}
 return o}

function merge(mine,theirs,base){const b=base||{cells:{},skip:[],less:[],ladders:[],xp:0,games:0,session:{d:'',keys:[]}};const o=clone(mine);
 for(const k of Object.keys(theirs.cells))o.cells[k]=mergeCell(mine.cells[k],theirs.cells[k],b.cells[k]);
 // set back to never in the other copy, and not touched here since
 for(const k of Object.keys(b.cells))if(!theirs.cells[k]&&mine.cells[k]&&same(mine.cells[k],b.cells[k]))delete o.cells[k];
 o.xp=(mine.xp||0)+added(theirs.xp,b.xp);o.games=(mine.games||0)+added(theirs.games,b.games);
 o.skip=mergeSet(mine.skip||[],theirs.skip,b.skip||[]);o.less=mergeSet(mine.less||[],theirs.less,b.less||[]);
 if(theirs.goofy!==undefined&&theirs.goofy!==b.goofy)o.goofy=theirs.goofy;
 if(theirs.about&&(!mine.about||(theirs.aboutAt||'')>(mine.aboutAt||''))){o.about=theirs.about;if(theirs.aboutAt)o.aboutAt=theirs.aboutAt;else delete o.aboutAt}
 const had=new Set((b.ladders||[]).map(l=>l.id));o.ladders=clone(mine.ladders||[]);
 for(const l of theirs.ladders){const here=o.ladders.find(x=>x.id===l.id);if(here)here.rungs.forEach((r,i)=>{if(l.rungs[i]&&l.rungs[i].step===r.step)r.lands=Math.max(r.lands,l.rungs[i].lands)});else if(!had.has(l.id))o.ladders.push(clone(l))}
 const ms=mine.session||{d:'',keys:[]},ts=theirs.session,bs=b.session&&b.session.d===ts.d?b.session:{keys:[],tally:{}};
 if(ts.d>ms.d)o.session=clone(ts);
 else if(ts.d&&ts.d===ms.d){o.session.keys=mergeSet(ms.keys,ts.keys,bs.keys);if(!ms.plan&&ts.plan)o.session.plan=clone(ts.plan);
  for(const[k,v]of Object.entries(ts.tally||{})){const was=(bs.tally||{})[k]||[0,0,0],now=(ms.tally||{})[k]||[0,0,0];const add=v.map((x,i)=>added(x,was[i]));if(add.some(Boolean)){o.session.tally=o.session.tally||{};o.session.tally[k]=now.map((x,i)=>x+add[i])}}}
 if(theirs.daily&&(!mine.daily||theirs.daily.d>mine.daily.d))o.daily=clone(theirs.daily);else if(theirs.daily&&mine.daily&&theirs.daily.d===mine.daily.d&&theirs.daily.done){if(theirs.daily.key===mine.daily.key)o.daily.done=true;else if(!mine.daily.done)o.daily=clone(theirs.daily)}
 return o}

root.SpotMove={encode,decode,check,merge,same,clone};
})(typeof window!=='undefined'?window:globalThis);
