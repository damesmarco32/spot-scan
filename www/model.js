// Spot scan trick model: tricks are built from parts, so building blocks are checked by rules, not guesses.
// Levels: 0 Learning, 1 Landed once, 2 Sometimes, 3 Most times, 4 Locked.
(function(root){
const LEVELS=['Learning','Landed once','Sometimes','Most times','Locked'];
const STANCES=[['reg','Regular'],['fakie','Fakie'],['nollie','Nollie'],['switch','Switch']];
const AIR_PLACES=[['flat','Flat'],['drop','Off a curb or drop'],['stairs','Down stairs or a gap'],['qp','On a bank or quarter pipe']];
const GRIND_PLACES=[['curb','Curb'],['ledge','Ledge'],['bar','Flat bar'],['hand','Handrail'],['coping','Coping']];
// [id, name, parts that must land at least Sometimes, difficulty 1-5]
const AIR=[
 ['ollie','Ollie',[],1],['bs-shove','Shove-it',[],1],['fs-shove','Fs shove-it',[],2],
 ['bs-360-shove','Threeshove',['bs-shove'],3],['fs-360-shove','Fs 360 shove-it',['fs-shove'],3],
 ['fs-180','Fs 180',['ollie'],1],['bs-180','Bs 180',['ollie'],2],['fs-360','Fs 360',['fs-180'],4],['bs-360','Bs 360',['bs-180'],4],
 ['kickflip','Kickflip',['ollie'],2],['heelflip','Heelflip',['ollie'],2],
 ['varial-flip','Varial flip',['kickflip','bs-shove'],3],['hardflip','Hardflip',['kickflip','fs-shove'],4],['360-flip','360 flip',['kickflip','bs-360-shove'],4],
 ['varial-heel','Varial heelflip',['heelflip','fs-shove'],3],['inward-heel','Inward heelflip',['heelflip','bs-shove'],3],['laser','Laser flip',['heelflip','fs-360-shove'],5],
 ['fs-flip','Fs flip',['kickflip','fs-180'],3],['bs-flip','Bs flip',['kickflip','bs-180'],3],['fs-heel','Fs heelflip',['heelflip','fs-180'],3],['bs-heel','Bs heelflip',['heelflip','bs-180'],3],
 ['bs-bigspin','Bigspin',['bs-360-shove','bs-180'],3],['fs-bigspin','Fs bigspin',['fs-360-shove','fs-180'],3],
 ['bigspin-flip','Bigspin flip',['kickflip','bs-bigspin'],4],['bigspin-heel','Bigspin heelflip',['heelflip','bs-bigspin'],4],
 ['heel-sex','Heelflip body varial',['heelflip'],3],['kick-sex','Kickflip body varial',['kickflip'],3],
 ['impossible','Impossible',['ollie'],3],['ollie-north','Ollie north',['ollie'],2],['body-varial','Body varial',['ollie'],2],
 ['double-flip','Double kickflip',['kickflip'],4],['double-heel','Double heelflip',['heelflip'],4],['late-flip','Late flip',['kickflip'],4],
 ['dolphin','Dolphin flip',['kickflip','fs-shove'],5],['fs-bigspin-flip','Fs bigspin flip',['kickflip','fs-bigspin'],5]
];
const GRIND=[
 ['5050','50-50',[],[],1],['50','5-0',['5050'],[],2],['nosegrind','Nosegrind',['5050'],['a|nollie|ollie|flat'],3],
 ['board','Boardslide',[],[],1],['lip','Lipslide',['board'],[],3],
 ['fsnose','Fs noseslide',['5050'],['a|reg|fs-180|flat'],2],['bsnose','Bs noseslide',['5050'],['a|reg|bs-180|flat'],2],
 ['fstail','Fs tailslide',['5050'],['a|reg|fs-180|flat'],3],['bstail','Bs tailslide',['5050'],['a|reg|bs-180|flat'],3],
 ['crook','Crooked grind',['nosegrind'],[],3],['smith','Smith grind',['50'],[],3],['feeble','Feeble grind',['5050'],[],3],
 ['fs5050','Fs 50-50',[],['a|reg|ollie|flat'],1],['fs50','Fs 5-0',['fs5050'],[],2],['fsnosegrind','Fs nosegrind',['fs5050'],['a|nollie|ollie|flat'],3],
 ['fsboard','Fs boardslide',['board'],[],2],['fscrook','Fs crooked grind',['fsnosegrind'],[],4],['fssmith','Fs smith grind',['fs50'],[],3],['fsfeeble','Fs feeble grind',['fs5050'],[],3],
 ['salad','Salad grind',['5050'],[],3],['suski','Suski grind',['fs5050'],[],3],['willy','Willy grind',['5050'],[],3],['fsnosefakie','Fs noseslide to fakie',['fsnose'],['a|fakie|ollie|flat'],4],
 ['overcrook','Overcrook',['crook'],[],4],['hurricane','Hurricane',['5050'],['a|reg|fs-180|flat'],4],
 ['bsblunt','Bs bluntslide',['bstail'],[],4],['fsblunt','Fs bluntslide',['fstail'],[],4],['bsnoseblunt','Bs noseblunt',['bsnose'],[],5],['fsnoseblunt','Fs noseblunt',['fsnose'],[],5]
];
// [id, name, kind, requirements "key:min", cue]
const OTHER=[
 ['manual','Manual','manual','a|reg|ollie|flat:3'],['nose-manual','Nose manual','manual','o|manual:3,a|nollie|ollie|flat:2'],
 ['nocomply','No-comply','oldschool','a|reg|ollie|flat:2'],['nocomply180','No-comply 180','oldschool','o|nocomply:3,a|reg|fs-180|flat:2'],
 ['boneless','Boneless','oldschool','a|reg|ollie|flat:2'],['wallie','Wallie','street','a|reg|ollie|flat:3'],['bonk','Bonk','street','a|reg|ollie|flat:3'],
 ['polejam','Polejam','street','a|reg|ollie|flat:3'],['slappy','Slappy 50-50 on a curb','street','g|5050|curb:2'],
 ['dropin','Drop in','trans',''],['rock','Rock to fakie','trans',''],['axle','Axle stall','trans','o|dropin:2'],['tailstall','Tail stall','trans','o|rock:2'],
 ['fsrock','Fs rock','trans','o|rock:3,a|reg|fs-180|flat:2'],['rocknroll','Rock and roll','trans','o|rock:3,a|reg|bs-180|flat:2'],
 ['fsdisaster','Fs disaster','trans','o|axle:3,a|reg|fs-180|flat:3'],['bsdisaster','Bs disaster','trans','o|axle:3,a|reg|bs-180|flat:2'],
 ['wallride','Wallride','street','a|reg|ollie|flat:4,o|rock:2'],
 ['casper','Casper','freestyle','a|reg|ollie|flat:3'],['railstand','Rail stand','freestyle','a|reg|ollie|flat:3'],['primo','Primo slide','freestyle','o|railstand:3'],['pogo','Pogo','freestyle','o|railstand:3'],['walkdog','Walk the dog','freestyle',''],['pivot360','360 pivot','freestyle',''],
 ['shove-manual','Shove-it to manual','manual','a|reg|bs-shove|flat:4,o|manual:3'],['heel-manual','Heelflip to manual','manual','a|reg|heelflip|flat:4,o|manual:3'],
 ['kick-manual','Kickflip to manual','manual','a|reg|kickflip|flat:4,o|manual:3'],['manual-shove','Manual, shove-it out','manual','o|manual:3,a|reg|bs-shove|flat:4'],
 ['shove-nose-manual','Shove-it to nose manual','manual','a|reg|bs-shove|flat:4,o|nose-manual:3'],['nose-manual-shove','Nose manual, nollie shove-it out','manual','o|nose-manual:3,a|nollie|bs-shove|flat:3'],
 ['fakie-manual','Fakie manual','manual','o|manual:3,a|fakie|ollie|flat:3'],['fakie-nose-manual','Fakie nose manual','manual','o|nose-manual:3,a|fakie|ollie|flat:3'],
 ['revert','Bs revert','flat','a|reg|ollie|flat:3'],['fs-revert','Fs revert','flat','a|reg|ollie|flat:3'],['powerslide','Powerslide','flat','a|reg|ollie|flat:2'],
 ['fastplant','Fastplant','oldschool','o|boneless:3'],['nocomply-shove','No-comply shove-it','oldschool','o|nocomply:3,a|reg|bs-shove|flat:3'],
 ['bs-air','Bs air','trans','o|rock:3'],['fs-air','Fs air','trans','o|rock:3'],['indy','Indy air','trans','o|bs-air:2'],['melon','Melon','trans','o|bs-air:3'],['stalefish','Stalefish','trans','o|bs-air:3'],['lien','Lien air','trans','o|fs-air:3'],
 ['nosestall','Nose stall','trans','o|rock:3'],['pivot','Pivot to fakie','trans','o|rock:2'],['blunt','Blunt to fakie','trans','o|tailstall:3,o|rock:3'],['handplant','Bs handplant','trans','o|bs-air:3'],['tailgrab','Tail grab air','trans','o|bs-air:2'],['feeblestall','Feeble stall','trans','o|axle:3'],['sweeper','Sweeper','trans','o|rock:3']
];
const OUTS=['fs-180','bs-180','bs-shove','fs-shove','heelflip','kickflip'];
const CUES={ollie:'snap the tail, slide the front foot up the grip','bs-shove':'scoop the tail behind you, let it spin under','fs-shove':'push the tail out in front, catch it on the bolts',
 'bs-360-shove':'scoop harder, let it go all the way round','fs-360-shove':'push it round in front, wait for the grip','fs-180':'pop and look where you want to land','bs-180':'wind up, pop, let the turn finish itself',
 'fs-360':'keep the turn going, eyes lead the board','bs-360':'wind up big, eyes over the shoulder',kickflip:'flick off the corner of the nose',heelflip:'pop, kick out past the heel edge',
 'varial-flip':'scoop and flick together, the board does the rest','hardflip':'pop it up between your legs, flick forward','360-flip':'scoop round, flick off the corner','varial-heel':'push it forward as the heel flicks',
 'inward-heel':'scoop back, kick the heel out','laser':'scoop round hard, heel flicks forward','fs-flip':'flick and open up together','bs-flip':'wind up, flick as you turn','fs-heel':'open up, the board follows the turn',
 'bs-heel':'turn your back to the way you go, flick on the way up','bs-bigspin':'spin with the board, land where it lands','fs-bigspin':'push it round and follow it',
 'bigspin-flip':'spin with it, flick on the way up','bigspin-heel':'spin with it, heel kicks out','heel-sex':'flip it, then let your body turn over it','kick-sex':'flip it, then let your body turn over it',
 '5050':'lock both trucks, eyes on the end','50':'weight on the back truck, nose up','nosegrind':'front truck on, tail hovering','board':'eyes down the line, knees soft','lip':'back truck over first',
 fsnose:'pop onto the nose, eyes to the end','bsnose':'turn your back, nose on, look down the line','fstail':'tail on, shoulders open','bstail':'tail on, eyes down the line','crook':'front truck on, nose pressed down','smith':'back truck locked, front dips below','feeble':'back truck on, front truck over the far side',
 manual:'nose just off the ground, eyes ahead','nose-manual':'hover the tail like it is on a string',nocomply:'step off, pop it up with your back foot',nocomply180:'step off and swing the board round',boneless:'grab, plant, jump, bring the board',
 wallie:'roll the front wheels up, pop off it',bonk:'tap the front truck and pull away',polejam:'aim the nose at the pole, pop over',slappy:'carve into the curb, let the trucks grind',dropin:'lean forward, front truck down',rock:'front truck over the coping, roll back',
 axle:'lock both trucks on the coping',tailstall:'tail on the coping, lean back in',casper:'flip it onto your back foot and balance',railstand:'stand it on its edge, feet on the rails',primo:'slide on the rails, stay over the board',pogo:'stand it on the tail and bounce',walkdog:'pivot the nose, then the tail, keep stepping',pivot360:'spin on the back wheels, keep the nose up',fsrock:'rock it, then swing back in',rocknroll:'rock it, then turn back in',fsdisaster:'set the middle of the board on the coping',bsdisaster:'set the middle of the board on the coping',
 wallride:'aim the wheels at the wall, lean into it',impossible:'scoop and let it wrap round your back foot','ollie-north':'pop, then kick the front foot off the nose','body-varial':'jump and turn, the board stays put',
 'double-flip':'flick harder and higher, let it turn twice','double-heel':'kick out further, wait for two','late-flip':'ollie first, flick it at the top','dolphin':'push the nose down and forward between your feet','fs-bigspin-flip':'push it round frontside, flick as you follow',
 fs5050:'face the ledge, both trucks on',fs50:'face the ledge, weight on the back truck',fsnosegrind:'face the ledge, front truck on',fsboard:'chest to the rail, slide it out',fscrook:'front truck on, nose pressed over the far side',fssmith:'back truck on, front dips toward you',fsfeeble:'back truck on, front truck over the far side',
 salad:'back truck on, nose angled down the far side',suski:'back truck on, nose angled down toward you',willy:'front truck on, tail hanging toward you',fsnosefakie:'nose on, shoulders back, ride it out backwards',overcrook:'front truck on, nose pushed over the far side',hurricane:'turn past the ledge, back truck pinned',
 bsblunt:'pop high, tail and back wheels on top',fsblunt:'pop high, tail on top, chest to the ledge',bsnoseblunt:'pop over, nose and front wheels on top',fsnoseblunt:'pop over facing it, nose on top',
 'kick-manual':'flick, land on the back wheels, hold','manual-shove':'hold it, then scoop off the end','shove-nose-manual':'catch it on the nose, keep the tail up','nose-manual-shove':'hold the nose, scoop it off the end',
 'fakie-manual':'rolling backwards, lift the front','fakie-nose-manual':'rolling backwards, lift the tail',revert:'land, then swing the back wheels round','fs-revert':'land, open your chest, swing it round',powerslide:'turn the board sideways and lean into it',
 fastplant:'back foot down, pop off the ground','nocomply-shove':'step off, scoop it with your back foot',
 'bs-air':'grab heel side, back to the wall','fs-air':'grab toe side, face the wall',indy:'back hand grabs between your toes',melon:'front hand grabs heel side, tweak forward',stalefish:'back hand reaches behind your back leg',lien:'front hand grabs heel side, lean frontside',
 nosestall:'nose on the coping, roll back in',pivot:'back truck on the coping, swing back in',blunt:'tail and back wheels over the coping',handplant:'hand on the coping, board overhead',tailgrab:'pop off the lip, grab the tail',feeblestall:'back truck on, front truck over the coping',sweeper:'foot down on the deck, sweep the board round','shove-manual':'catch it with your back foot on the tail','heel-manual':'land on the back wheels and hold it'};

const airBy=Object.fromEntries(AIR.map(a=>[a[0],a])),grindBy=Object.fromEntries(GRIND.map(g=>[g[0],g])),otherBy=Object.fromEntries(OTHER.map(o=>[o[0],o]));
const placeName=Object.fromEntries([...AIR_PLACES,...GRIND_PLACES]);
const stanceName=Object.fromEntries(STANCES);

const onPlace=pl=>pl==='coping'?'on coping':'on a '+placeName[pl].toLowerCase();
// an easier version of something you already have is not worth suggesting
const ORDER={drop:1,stairs:2,curb:1,ledge:2,bar:3,hand:4};
function easier(key,lvl){const p=key.split('|');if(p[0]==='a'&&p[3]==='drop')return lvl(`a|${p[1]}|${p[2]}|stairs`)>=2;if(p[0]==='g'&&ORDER[p[2]]){for(const q of Object.keys(ORDER))if(ORDER[q]>ORDER[p[2]]&&!['drop','stairs'].includes(q)&&lvl(`g|${p[1]}|${q}`)>=2)return true}return false}
function name(key){const p=key.split('|');
 if(p[0]==='a'){const[,st,b,pl]=p;const base=airBy[b];if(!base)return key;let n=base[1];
  if(st==='fakie'&&b==='bs-180')n='Half cab';else if(st==='fakie'&&b==='bs-360')n='Full cab';else if(st==='fakie'&&b==='bs-heel')n='Half cab heelflip';else if(st==='fakie'&&b==='bs-flip')n='Half cab kickflip';
  else if(st!=='reg')n=stanceName[st]+' '+n.charAt(0).toLowerCase()+n.slice(1);
  if(pl==='drop')n+=' off a curb or drop';else if(pl==='stairs')n+=' down stairs or a gap';else if(pl==='qp')n+=' on a bank or quarter pipe';return n}
 if(p[0]==='g'){const g=grindBy[p[1]];return g?`${g[1]} ${onPlace(p[2])}`:key}
 if(p[0]==='o'){const o=otherBy[p[1]];return o?o[1]:key}
 if(p[0]==='c'){const g=grindBy[p[1]],a=airBy[p[3]];return g&&a?`${g[1]} ${onPlace(p[2])}, ${a[1].charAt(0).toLowerCase()+a[1].slice(1)} out`:key}
 if(p[0]==='x')return p.slice(1).join('|');return key}
function cue(key){const p=key.split('|');const id=p[0]==='a'?p[2]:p[0]==='c'?p[1]:p[1];return CUES[id]||'commit and ride away'}
function cat(key){const p=key.split('|');if(p[0]==='a')return p[3]!=='flat'?'place':p[1]!=='reg'?'stance':'flat';if(p[0]==='g'||p[0]==='c')return p[2]==='bar'||p[2]==='hand'?'rail':p[2]==='coping'?'trans':'ledge';if(p[0]==='o')return otherBy[p[1]]?otherBy[p[1]][2]:'oldschool';return 'custom'}
// style a trick belongs to, for the skater's likes and dislikes
function style(key){const p=key.split('|');if(p[0]==='a')return p[3]==='qp'?'trans':p[3]==='flat'?'flat':'street';if(p[0]==='g'||p[0]==='c')return p[2]==='coping'?'trans':'ledges';if(p[0]==='o'){const k=otherBy[p[1]]?otherBy[p[1]][2]:'';return k==='trans'?'trans':k==='freestyle'?'freestyle':k==='oldschool'?'oldschool':k==='street'?'street':'flat'}return 'custom'}
function diff(key){const p=key.split('|');let d=p[0]==='a'?(airBy[p[2]]||[0,0,0,3])[3]:p[0]==='g'?(grindBy[p[1]]||[0,0,0,0,2])[4]:2;if(p[0]==='a'&&p[1]!=='reg')d+=1;if(p[0]==='a'&&p[3]!=='flat')d+=1;return Math.min(6,d)}

// requirements for a key: list of [key, min]
function reqs(key){const p=key.split('|');const R=[];
 if(p[0]==='a'){const[,st,b,pl]=p;const base=airBy[b];if(!base)return R;
  if(pl!=='flat'){R.push([`a|${st}|${b}|flat`,3]);if(pl==='drop'&&b!=='ollie')R.push([`a|${st}|ollie|drop`,2]);if(pl==='stairs')R.push([b==='ollie'?`a|${st}|ollie|drop`:`a|${st}|ollie|stairs`,3]);if(pl==='stairs'&&b!=='ollie')R.push([`a|${st}|${b}|drop`,2]);return R}
  if(st!=='reg'){R.push([`a|reg|${b}|flat`,3]);for(const c of base[2])R.push([`a|${st}|${c}|flat`,3]);if(!base[2].length&&b!=='ollie'&&(st==='nollie'||st==='switch'))R.push([`a|${st}|ollie|flat`,2]);return R}
  for(const c of base[2])R.push([`a|reg|${c}|flat`,3]);return R}
 if(p[0]==='g'){const[,b,pl]=p;const g=grindBy[b];if(!g)return R;const up={curb:['curb','ledge','bar','hand'],ledge:['ledge','bar','hand'],bar:['bar','hand'],hand:['hand'],coping:['coping','ledge','curb']}[pl]||[pl];for(const c of g[2])R.push(up.length>1?{any:up.map(q=>[`g|${c}|${q}`,3])}:[`g|${c}|${pl}`,3]);for(const x of g[3])R.push([x,2]);
  if(pl==='curb')R.push(['a|reg|ollie|flat',3]);
  else if(pl==='ledge')R.push({any:[[`g|${b}|curb`,3],[`g|${b}|bar`,2]]});
  else if(pl==='bar')R.push({any:[[`g|${b}|ledge`,3],[`g|${b}|curb`,3]]});
  else if(pl==='hand'){R.push([`g|${b}|bar`,3]);R.push(['a|reg|ollie|stairs',2])}
  else if(pl==='coping')R.push({any:[[`g|${b}|curb`,2],[`g|${b}|ledge`,2]]});return R}
 if(p[0]==='o'){const o=otherBy[p[1]];if(!o||!o[3])return R;return o[3].split(',').map(x=>{const i=x.lastIndexOf(':');return[x.slice(0,i),+x.slice(i+1)]})}
 if(p[0]==='c'){R.push([`g|${p[1]}|${p[2]}`,3]);R.push([`a|reg|${p[3]}|flat`,4]);return R}
 return R}

function allKeys(){const K=[];for(const a of AIR)for(const[s]of STANCES)for(const[pl]of AIR_PLACES){if(pl!=='flat'&&a[3]>=4)continue;K.push(`a|${s}|${a[0]}|${pl}`)}
 for(const g of GRIND)for(const[pl]of GRIND_PLACES)K.push(`g|${g[0]}|${pl}`);for(const o of OTHER)K.push(`o|${o[0]}`);
 for(const g of ['5050','50','board','fsnose'])for(const pl of['curb','ledge','bar'])for(const a of OUTS)K.push(`c|${g}|${pl}|${a}`);return K}

// parse free text like "fakie heelflip down the 4 stair" into a key, or null
function parse(text){if(/casper (disaster|flip|slide|stall)/i.test(text))return null;let t=' '+String(text).toLowerCase().replace(/[^a-z0-9\- ]/g,' ').replace(/\s+/g,' ')+' ';
 if(/half ?cab heel/.test(t))t=t.replace(/half ?cab heel(flip)?/,'fakie bs heelflip');if(/half ?cab (kick)?flip/.test(t))t=t.replace(/half ?cab (kick)?flip/,'fakie bs flip');if(/full ?cab/.test(t))t=t.replace(/full ?cab/,'fakie bs 360');if(/half ?cab/.test(t))t=t.replace(/half ?cab/,'fakie bs 180');
 const nrm=x=>x.toLowerCase().replace(/[^a-z0-9\- ]/g,' ').replace(/\s+/g,' ').trim();for(const o of[...OTHER].sort((a,b)=>b[1].length-a[1].length))if(t.includes(' '+nrm(o[1])))return`o|${o[0]}`;
 for(const g of[...GRIND].sort((a,b)=>b[1].length-a[1].length)){const gn=g[1].toLowerCase();if(t.includes(gn)||(g[0]==='5050'&&/50 ?50/.test(t))){let pl=/handrail|hand rail/.test(t)?'hand':/rail|bar|pipe rail/.test(t)?'bar':/coping|quarter|bowl|ramp/.test(t)?'coping':/curb/.test(t)?'curb':'ledge';
   const out=OUTS.find(a=>t.includes(' '+airBy[a][1].toLowerCase()+' out'));if(out&&['5050','50','board','fsnose'].includes(g[0])&&pl!=='hand'&&pl!=='coping')return`c|${g[0]}|${pl}|${out}`;return`g|${g[0]}|${pl}`}}
 let st='reg';const sm=t.match(/ (fakie|nollie|switch) /);if(sm){st=sm[1];t=t.replace(sm[0],' ')}
 const alias=[['kickflip body varial','kick-sex'],['heelflip body varial','heel-sex'],['fs 360 shove','fs-360-shove'],['fs bigspin flip','fs-bigspin-flip'],['threeshove','bs-360-shove'],['360 shove','bs-360-shove'],['3 shove','bs-360-shove'],['fs 360 shove','fs-360-shove'],['fs shove','fs-shove'],['frontside shove','fs-shove'],['bs shove','bs-shove'],['shove','bs-shove'],['shuv','bs-shove'],
  ['fs bigspin','fs-bigspin'],['bigspin heel','bigspin-heel'],['bigspin flip','bigspin-flip'],['bs bigspin','bs-bigspin'],['bigspin','bs-bigspin'],['heelflip sex','heel-sex'],['heel sex','heel-sex'],['kickflip sex','kick-sex'],
  ['varial heel','varial-heel'],['inward heel','inward-heel'],['laser','laser'],['varial flip','varial-flip'],['varial kickflip','varial-flip'],['hardflip','hardflip'],['360 flip','360-flip'],['tre flip','360-flip'],[' tre ','360-flip'],
  ['fs heel','fs-heel'],['frontside heel','fs-heel'],['bs heel','bs-heel'],['backside heel','bs-heel'],['fs flip','fs-flip'],['frontside flip','fs-flip'],['fs kickflip','fs-flip'],['bs flip','bs-flip'],['backside flip','bs-flip'],['bs kickflip','bs-flip'],
  ['double kickflip','double-flip'],['double flip','double-flip'],['double heel','double-heel'],['late flip','late-flip'],['dolphin','dolphin'],['forward flip','dolphin'],['fs bigspin flip','fs-bigspin-flip'],['impossible','impossible'],['ollie north','ollie-north'],['body varial','body-varial'],
  ['heelflip','heelflip'],['heel','heelflip'],['kickflip','kickflip'],['flip','kickflip'],['fs 360','fs-360'],['bs 360','bs-360'],['fs 180','fs-180'],['frontside 180','fs-180'],['bs 180','bs-180'],['backside 180','bs-180'],['ollie','ollie']];
 let b=null;for(const[a,id]of alias)if(t.includes(a)){b=id;break}if(!b){if(st!=='reg'&&t.trim().split(' ').length<=4)b='ollie';else return null}
 const pl=/stair|gap|set/.test(t)?'stairs':/curb|drop|ledge|off /.test(t)?'drop':/bank|quarter|ramp|transition/.test(t)?'qp':'flat';return`a|${st}|${b}|${pl}`}

// a skater's state: cells keyed by trick key
function today(){const d=new Date();return`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`}
function daysSince(s){if(!s)return Infinity;const[y,m,d]=s.split('-').map(Number);return Math.round((new Date(today()+'T00:00:00')-new Date(y,m-1,d))/864e5)}
function stats(c){if(!c)return{level:-1,tries:0,lands:0,rate:null,recent:0};const log=(c.log||[]).filter(e=>daysSince(e[0])<=90).slice(-20);const lands=log.filter(e=>e[1]===2).length;
 let level=c.m??-1,from='you';if(log.length>=5&&!(c.mAt&&log.length&&c.mAt>=log.at(-1)[0])){const r=lands/log.length;level=r>=.8?4:r>=.5?3:r>=.2?2:lands>0?1:0;if(c.ll&&level<1)level=1;from='tries'}
 else if(level<0&&c.ll)level=1;else if(level<0&&(c.log||[]).length)level=0;const rusty=level>=2&&c.ll&&daysSince(c.ll)>30;return{level,from,tries:c.t||0,lands:c.l||0,rate:log.length?lands/log.length:null,recent:log.length,rusty,last:c.ll}}

// ---------- how a trick is built: body mechanics and build-up steps ----------
// what the body does for each base move (from trick-tip guides and ollie biomechanics studies)
const BODY={
 ollie:'Back foot snaps the tail with a quick calf push, then both knees pull up to your chest. The front ankle bends up so the shoe drags the board level. Speed of the snap matters more than force.',
 'bs-shove':'Back foot scoops the tail back and a little down, behind your heel. Jump straight up and keep your shoulders still so the board spins under you, not you.',
 'fs-shove':'Back foot pushes the tail forward with the toes, in front of you. Shoulders stay square. This feels backwards to most people, which is why it is weak for many skaters.',
 'bs-360-shove':'Same scoop as a shove-it but longer and harder, and a higher jump to give it time to go round.',
 'fs-360-shove':'Same push as a fs shove-it but longer and harder. Wait until you see the grip before you land.',
 'fs-180':'Wind your shoulders back toward your heels, then open your chest toward where you are going. Shoulders lead, hips follow, the board follows your hips.',
 'bs-180':'Wind your shoulders toward your toes, then turn your back to where you are going and look over your lead shoulder at the landing.',
 'fs-360':'A fs 180 wind-up, but you keep turning: head and eyes go first and pull the rest round.',
 'bs-360':'A bigger bs wind-up, eyes over the shoulder the whole way. Arms help carry the turn.',
 kickflip:'Front foot slides up and flicks off the heel-side corner of the nose, out and forward. The ankle does the flick, the knee pulls up out of the way.',
 heelflip:'Front toes hang off the toe edge. The heel kicks forward and out past the nose. The knee lifts straight up after so the board can flip.'};
// a short drill for each base move
const FEEL={ollie:'Standing ollies on grass or carpet',
 'bs-shove':'Standing shove-it scoops on grass, no flick','fs-shove':'Standing fs shove scoops on grass, holding on to something',
 'bs-360-shove':'Shove-its with a harder scoop and a higher jump','fs-360-shove':'Fs shove-its with a harder push and a higher jump',
 'fs-180':'Rolling fs 90s, then fs 180s along a line on the ground','bs-180':'Rolling bs 90s, then bs 180s, looking over the shoulder',
 'fs-360':'Fs 180s, then fs 180 plus a pivot on the back wheels to finish the turn','bs-360':'Bs 180s, then bs 180 plus a pivot on the back wheels',
 kickflip:'Standing kickflips on grass, holding a rail or a friend',heelflip:'Standing heelflips on grass, holding a rail or a friend'};
const SPIN={'fs-180':'fs','bs-180':'bs','fs-360':'fs','bs-360':'bs'},SHOVE={'bs-shove':1,'fs-shove':1,'bs-360-shove':1,'fs-360-shove':1},FLIP={kickflip:1,heelflip:1};
const low=s=>s.charAt(0).toLowerCase()+s.slice(1),cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
// the parts of a trick, in the same stance, flat ground
function parts(key){const p=key.split('|');if(p[0]!=='a')return reqs(key).filter(r=>!r.any).map(r=>r[0]);const[,st,b,pl]=p;const base=airBy[b];if(!base)return[];
 if(pl!=='flat')return[`a|${st}|${b}|flat`];return base[2].map(c=>`a|${st}|${c}|flat`)}
// the moves inside a trick, all the way down, in one stance: used for warm-ups
function moves(key){const p=key.split('|');if(p[0]!=='a'){return parts(key)}const[,st,b]=p;const out=[];const walk=id=>{const a=airBy[id];if(!a)return;for(const c of a[2])walk(c);if(!out.includes(id))out.push(id)};walk(b);
 if(!out.includes('ollie'))out.unshift('ollie');return out.filter(id=>id!==b).sort((x,y)=>(x==='ollie'?-1:0)-(y==='ollie'?-1:0)||airBy[x][3]-airBy[y][3]).map(id=>`a|${st}|${id}|flat`)}
function body(key){const p=key.split('|');if(p[0]!=='a')return null;const base=airBy[p[2]];if(!base)return null;const ids=[...base[2],p[2]].filter(i=>BODY[i]);
 const txt=(BODY[p[2]]?[BODY[p[2]]]:base[2].map(c=>BODY[c]).filter(Boolean));let t=txt.join(' ');
 if(p[1]==='nollie')t+=' In nollie the front foot pops and the back foot does the work the front foot normally does.';
 if(p[1]==='switch')t+=' Switch is your other side: expect it to feel like learning again, the pop leg is weaker.';
 if(p[1]==='fakie')t+=' Fakie, you pop the same tail but roll backwards, so lean a touch over the tail.';return t}
// step-by-step build-up: from what you can do to the full trick
function breakdown(key,ok){const pick=r=>r.any?((ok&&r.any.find(ok))||r.any[0])[0]:r[0];const p=key.split('|');const S=[];const nm=name(key);
 if(p[0]==='a'){const[,st,b,pl]=p;const base=airBy[b];if(!base)return S;const stn=st==='reg'?'':stanceName[st].toLowerCase()+' ';
  if(pl!=='flat'){const flat=`a|${st}|${b}|flat`;S.push({t:`${name(flat)} on flat, popped high`,d:'If it isn\'t clean and high on flat, it won\'t be on the obstacle.',k:flat});
   const ol=`a|${st}|ollie|${pl}`;if(b!=='ollie')S.push({t:`${name(ol)}, a few times`,d:'Learn the speed, the pop spot and the landing without the trick.',k:ol});
   S.push({t:pl==='qp'?'Do it low on the bank first, then move up':pl==='stairs'?'Do it down the smallest gap or 2-3 stair first':'Do it off the lowest curb first',d:'Same trick, smaller scare.'});
   S.push({t:nm,d:'Commit: eyes on the landing, not the board.',k:key});return S}
  if(st!=='reg'&&base[2].length===0&&b!=='ollie'){S.push({t:`${stanceName[st]} ollies`,d:'Set your feet and pop in this stance first.',k:`a|${st}|ollie|flat`})}
  if(st!=='reg'){const r=`a|reg|${b}|flat`;S.push({t:`${name(r)}, regular`,d:'Remind your body of the whole move.',k:r})}
  for(const c of base[2]){const ck=`a|${st}|${c}|flat`;S.push({t:name(ck),d:FEEL[c]?'If it feels shaky: '+low(FEEL[c])+'.':'',k:ck})}
  const flips=base[2].filter(c=>FLIP[c]||airBy[c]&&airBy[c][2].some(x=>FLIP[x])),spins=base[2].filter(c=>SPIN[c]),shoves=base[2].filter(c=>SHOVE[c]);
  if(flips.length&&spins.length){const dir=SPIN[spins[0]];S.push({t:cap(`${stn}${airBy[flips[0]][1].toLowerCase()} with a ${dir} 90`),d:`Turn only halfway. It teaches the flick and the ${dir} shoulder turn at the same time without needing the full 180.`});
   S.push({t:`Standing ${low(base[1])} on grass`,d:'Just the turn and the flick together, no rolling. Find the timing.'})}
  else if(flips.length&&shoves.length){S.push({t:`${name(`a|${st}|${shoves[0]}|flat`)} with a tiny flick`,d:'Let the scoop do most of the work and add a small flick. Grow the flick each try.'});
   S.push({t:`Standing ${low(base[1])} on grass`,d:'Feel the board spin and flip under you.'})}
  else if(shoves.length&&spins.length){S.push({t:`${name(`a|${st}|${shoves[0]}|flat`)} while you turn a little ${SPIN[spins[0]]}`,d:'Body follows the board. Land on the bolts.'})}
  else if(FEEL[b]&&!base[2].length){S.push({t:FEEL[b],d:'Learn the movement with no fear of rolling.'})}
  S.push({t:`${nm}, rolling slowly`,d:spins.length?'Landing on the bolts or pivoting to finish the turn is fine at first.':'Catch it with your front foot first, then the back.',k:key});return S}
 if(p[0]==='g'){const g=grindBy[p[1]];for(const r of reqs(key)){const k=pick(r);S.push({t:name(k),d:'',k})}
  S.push({t:`Ollie up onto it and next to it`,d:'Feel the height and the speed you need.'});S.push({t:name(key),d:'Start slow and short. Lock in, then ride it out.',k:key});return S}
 if(p[0]==='c'){S.push({t:name(`g|${p[1]}|${p[2]}`),d:'Lock it in and grind to the end.',k:`g|${p[1]}|${p[2]}`});S.push({t:`${airBy[p[3]][1]} off a curb`,d:'The out is a small drop: pop off the end.',k:`a|reg|${p[3]}|drop`});S.push({t:name(key),d:'Pop as the back truck reaches the end.',k:key});return S}
 for(const r of reqs(key)){const k=pick(r);S.push({t:name(k),d:'',k})}S.push({t:nm,d:cue(key),k:key});return S}

// ---------- stance flow: which stance a trick starts in and rides away in ----------
// A body 180 swaps which end leads: regular<->fakie, nollie<->switch.
// A body 180 over a board that doesn't turn (sex change) swaps your feet: regular<->switch, fakie<->nollie.
// Board-only spins (shove-its) and flips don't change your stance. A 360 body spin brings you back.
const TURN={reg:'fakie',fakie:'reg',nollie:'switch',switch:'nollie'},SWAPF={reg:'switch',switch:'reg',fakie:'nollie',nollie:'fakie'};
const BODY180=new Set(['fs-180','bs-180','fs-flip','bs-flip','fs-heel','bs-heel','bs-bigspin','fs-bigspin','bigspin-flip','bigspin-heel','fs-bigspin-flip']);
const SEXCH=new Set(['heel-sex','kick-sex','body-varial']);
const O_EXIT={rock:'fakie',nocomply180:'fakie',revert:'fakie','fs-revert':'fakie',nosestall:'fakie',pivot:'fakie',blunt:'fakie','fakie-manual':'fakie','fakie-nose-manual':'fakie'},O_IN={'fakie-manual':'fakie','fakie-nose-manual':'fakie'};
function stanceIn(key){const p=key.split('|');if(p[0]==='a')return p[1];if(p[0]==='o')return O_IN[p[1]]||'reg';return 'reg'}
function stanceOut(key){const p=key.split('|');if(p[0]==='g'&&p[1]==='fsnosefakie')return 'fakie';
 if(p[0]==='a'){const st=p[1],b=p[2];if(BODY180.has(b))return TURN[st];if(SEXCH.has(b))return SWAPF[st];return st}
 if(p[0]==='c'){return BODY180.has(p[3])?TURN.reg:'reg'}
 if(p[0]==='o')return O_EXIT[p[1]]||'reg';return 'reg'}
const ST_WORD={reg:'regular',fakie:'fakie',nollie:'nollie',switch:'switch'};
// rides away in: regular and nollie both roll nose first with your normal feet, so either can follow the other
// fakie and switch likewise share a rolling direction and leading foot, so they can follow each other too
const ROLL={reg:'N',nollie:'N',fakie:'F',switch:'F'};
function rideAway(key){const o=stanceOut(key);return ROLL[o]==='N'?'regular':o==='switch'?'switch':'fakie'}
function canFollow(prev,next){return ROLL[stanceOut(prev)]===ROLL[stanceIn(next)]}
function lineOk(keys){for(let i=1;i<keys.length;i++)if(!canFollow(keys[i-1],keys[i]))return i;return -1}

root.SkateModel={rideAway,stanceIn,stanceOut,canFollow,lineOk,ST_WORD,parts,moves,body,breakdown,easier,style,LEVELS,STANCES,AIR_PLACES,GRIND_PLACES,AIR,GRIND,OTHER,OUTS,name,cue,cat,diff,reqs,allKeys,parse,stats,today,daysSince,airBy,grindBy,otherBy,placeName};
})(typeof window!=='undefined'?window:globalThis);
