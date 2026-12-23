// Foot placement diagrams: a top-down board with where each foot goes, what pops and which way the board is pushed.
// Board coordinates: x 0 = tail end .. 1 = nose end, y 0 = heel edge .. 1 = toe edge. Foot angle: 0 points at the nose, 90 points at the toe edge.
(function(root){
const OL={b:[.07,.5,90],f:[.62,.5,72],ar:[{p:[[.67,.5],[.86,.5]],l:'slide up'}],pop:'b'};
const F={
 ollie:OL,
 kickflip:{b:OL.b,f:[.58,.42,45],ar:[{p:[[.66,.36],[.95,.02]],c:-.04,l:'flick up and out'}],pop:'b'},
 heelflip:{b:OL.b,f:[.62,.74,88],ar:[{p:[[.66,1.1],[.95,1.32]],c:.02,l:'kick forward and out'}],pop:'b'},
 'bs-shove':{b:[.06,.72,92],f:[.5,.5,80],ar:[{p:[[.03,.9],[.1,-.05]],c:-.16,l:'scoop back'}],pop:'b'},
 'fs-shove':{b:[.06,.3,88],f:[.5,.5,80],ar:[{p:[[.03,.1],[.1,1.05]],c:.16,l:'push forward'}],pop:'b'},
 'bs-360-shove':{b:[.05,.78,95],f:[.48,.5,80],ar:[{p:[[.02,.95],[.12,-.08]],c:-.24,l:'big scoop'}],pop:'b'},
 'fs-360-shove':{b:[.05,.26,85],f:[.48,.5,80],ar:[{p:[[.02,.05],[.12,1.08]],c:.24,l:'big push'}],pop:'b'},
 'fs-180':{b:OL.b,f:OL.f,spin:'fs 180',pop:'b'},'bs-180':{b:OL.b,f:OL.f,spin:'bs 180',pop:'b'},
 'fs-360':{b:OL.b,f:OL.f,spin:'fs 360',pop:'b'},'bs-360':{b:OL.b,f:OL.f,spin:'bs 360',pop:'b'},
 impossible:{b:[.06,.62,95],f:[.5,.5,80],ar:[{p:[[.08,.85],[.32,.85]],c:-.22,l:'wrap round your foot'}],pop:'b'},
 dolphin:{b:OL.b,f:[.78,.6,82],ar:[{p:[[.82,.5],[.98,.5]],l:'nose down'}],pop:'b'},
 'ollie-north':{b:OL.b,f:OL.f,ar:[{p:[[.66,.5],[.99,.7]],l:'kick off the nose'}],pop:'b'},
 'late-flip':{b:OL.b,f:[.6,.42,60],ar:[{p:[[.66,.4],[.9,.05]],l:'flick at the top'}],pop:'b'},
 'body-varial':{b:OL.b,f:OL.f,spin:'body 180, board stays',pop:'b'}
};
// tricks made of two moves take the front foot from the flip and the back foot from the shove-it
function compose(id,AIR){if(F[id])return F[id];const a=AIR[id];if(!a)return OL;const parts=a[2].map(c=>compose(c,AIR));
 let b=OL.b,f=OL.f,ar=[],spin=null;for(const[i,c]of a[2].entries()){const p=parts[i];if(/flip|heel/.test(c)&&!/shove/.test(c)){f=p.f;ar.push(...(p.ar||[]).filter(x=>x.p[0][0]>.5))}
  if(/shove/.test(c)){b=p.b;ar.push(...(p.ar||[]).filter(x=>x.p[0][0]<.5))}if(p.spin)spin=p.spin;if(p.ar&&!/flip|heel|shove/.test(c))ar.push(...p.ar)}
 if(/bigspin/.test(id))spin=/^fs/.test(id)?'fs 180':'bs 180';if(/sex/.test(id))spin='body 180, board stays';if(/double/.test(id))ar=ar.map(x=>({...x,l:'harder '+x.l}));
 return{b,f,ar,spin,pop:'b'}}
const MAN={b:[.08,.5,90],f:[.6,.5,80],note:'weight over the back wheels'},NMAN={b:[.4,.5,80],f:[.92,.5,90],note:'weight over the front wheels'};
const NOSEY={b:[.36,.5,80],f:[.88,.5,85],pop:'f'},TAILY={b:[.07,.5,90],f:[.62,.5,78],pop:'b'};
function layout(key,M){const p=key.split('|');
 if(p[0]==='a')return{...compose(p[2],M.airBy),st:p[1]};
 if(p[0]==='g'||p[0]==='c'){const id=p[1];const NO=['nosegrind','fsnosegrind','crook','fscrook','willy','overcrook','bsnoseblunt','fsnoseblunt'],TA=['50','fs50','smith','fssmith','feeble','fsfeeble','salad','suski','fstail','bstail','bsblunt','fsblunt','hurricane'],NS2=['fsnose','bsnose','fsnosefakie'];
  const L=NO.includes(id)?NOSEY:TA.includes(id)?TAILY:NS2.includes(id)?{b:[.1,.5,90],f:[.8,.5,84],pop:'b'}:OL;return{...L,st:'reg'}}
 if(p[0]==='o'){const id=p[1];
  if(/^nose-manual|^fakie-nose|shove-nose/.test(id))return{...NMAN,st:/fakie/.test(id)?'fakie':'reg'};
  if(/manual/.test(id))return{...MAN,st:/fakie/.test(id)?'fakie':'reg'};
  if(/nocomply/.test(id))return{b:OL.b,f:[.56,.3,80],ar:[{p:[[.56,.15],[.56,-.25]],l:'step off'}],pop:'b',st:'reg'};
  if(/boneless|fastplant/.test(id))return{b:OL.b,f:[.56,.3,80],ar:[{p:[[.56,.15],[.56,-.25]],l:/fast/.test(id)?'back foot plants':'front foot plants'}],pop:'b',st:'reg'};
  return null}
 return null}
const NS='http://www.w3.org/2000/svg';
function svg(key,M,goofy){const L=layout(key,M);if(!L)return null;const st=L.st||'reg';
 const nollie=st==='nollie',sw=st==='switch',fakie=st==='fakie';
 const G=(!!goofy)!==sw; // rides like a goofy rider (goofy, or regular riding switch)
 const flip=!G; // regular: nose on the left. goofy: nose on the right
 const W=320,H=170,x0=30,x1=290,yT=52,yB=118;const bx=x=>{let v=nollie?1-x:x;v=flip?1-v:v;return x0+v*(x1-x0)},by=y=>yB-y*(yB-yT);
 const ang=a=>{let v=nollie?180-a:a;v=flip?180-v:v;return -v};
 const noseLeft=flip;let o=`<svg viewBox="0 0 ${W} ${H}" xmlns="${NS}" role="img" aria-label="Foot placement">`;
 o+=`<defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" fill="#d2362b"/></marker>
 <marker id="ahw" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" fill="#1b1a18"/></marker></defs>`;
 // deck
 o+=`<rect x="${x0}" y="${yT}" width="${x1-x0}" height="${yB-yT}" rx="33" fill="#1f1e1c"/><rect x="${x0+4}" y="${yT+4}" width="${x1-x0-8}" height="${yB-yT-8}" rx="29" fill="#2b2a27"/>`;
 for(const k of[.15,.85]){const X=x0+k*(x1-x0);o+=`<line x1="${X}" y1="${yT+5}" x2="${X}" y2="${yB-5}" stroke="#4a4844" stroke-dasharray="3 4"/>`}
 for(const k of[.24,.76])for(const dx of[-7,7])for(const dy of[-9,9])o+=`<circle cx="${x0+k*(x1-x0)+dx}" cy="${(yT+yB)/2+dy}" r="2.2" fill="#77736b"/>`;
 // labels
 const lx=noseLeft?[x0-2,x1+2]:[x1+2,x0-2];
 const ym=(yT+yB)/2,nx=noseLeft?x0-11:x1+11,tx0=noseLeft?x1+11:x0-11;o+=`<text transform="translate(${nx},${ym}) rotate(${noseLeft?-90:90})" text-anchor="middle" class="fl">NOSE</text><text transform="translate(${tx0},${ym}) rotate(${noseLeft?90:-90})" text-anchor="middle" class="fl">TAIL</text>`;
 o+=`<text x="${(x0+x1)/2}" y="${yT-8}" text-anchor="middle" class="fe">toe edge</text><text x="${(x0+x1)/2}" y="${yB+15}" text-anchor="middle" class="fe">heel edge</text>`;
 // rolling direction
 const fwd=fakie?!noseLeft:noseLeft;const ay=H-14;o+=`<path d="M${fwd?200:120},${ay} L${fwd?120:200},${ay}" stroke="#1b1a18" stroke-width="2" marker-end="url(#ahw)"/><text x="${fwd?210:110}" y="${ay+4}" text-anchor="${fwd?'start':'end'}" class="fe">${fakie?'rolling back':'rolling'}</text>`;
 // feet
 const shoe=(f,lab,col,pop)=>{const[x,y,a]=f;const X=bx(x),Y=by(y);let s=`<g transform="translate(${X},${Y}) rotate(${ang(a)})"><path d="M-27,-10 Q-31,0 -27,10 L14,12 Q30,11 30,0 Q30,-11 14,-12 Z" fill="${col}" stroke="#1b1a18" stroke-width="1.5"/></g>`;
  s+=`<text x="${X}" y="${Y+4}" text-anchor="middle" class="fk">${lab}</text>`;if(pop)s+=`<circle cx="${X}" cy="${Y}" r="25" fill="none" stroke="#ffd60a" stroke-width="2" stroke-dasharray="4 3"/>`;return s};
 const popF=nollie?'f':(L.pop||'b');
 o+=nollie?shoe(L.b,'F','#f3d34a',true)+shoe(L.f,'B','#e8553f',false):shoe(L.b,'B','#e8553f',popF==='b')+shoe(L.f,'F','#f3d34a',popF==='f');
 for(const a of L.ar||[]){const[[ax,ay2],[bx2,by2]]=a.p;const X1=bx(ax),Y1=by(ay2),X2=bx(bx2),Y2=by(by2);const c=a.c||0;const mx=(X1+X2)/2+c*(x1-x0),my=(Y1+Y2)/2-Math.abs(c)*40;
  o+=`<path d="M${X1},${Y1} Q${mx},${my} ${X2},${Y2}" fill="none" stroke="#d2362b" stroke-width="2.6" marker-end="url(#ah)"/>`;
  const tx=Math.max(40,Math.min(W-40,X2)),ty=Y2<yT?Y2-6:Y2>yB?Y2+14:Y2-8;o+=`<text x="${tx}" y="${ty}" text-anchor="middle" class="fa">${a.l}</text>`}
 if(L.spin){const bs=/^bs/.test(L.spin),cw=(bs!==G)!==fakie,xa=(x0+x1)/2-46,xb=(x0+x1)/2+46;o+=`<path d="M${cw?xa:xb},${yT-20} A60 18 0 0 ${cw?1:0} ${cw?xb:xa},${yT-20}" fill="none" stroke="#2f6fd6" stroke-width="2.4" marker-end="url(#ahw)" opacity=".9"/><text x="${(x0+x1)/2}" y="${yT-26}" text-anchor="middle" class="fs">${L.spin}</text>`}
 if(L.note)o+=`<text x="${(x0+x1)/2}" y="${yT-26}" text-anchor="middle" class="fs">${L.note}</text>`;
 o+='</svg>';return o}
function caption(key,goofy){const st=(key.split('|')[0]==='a'?key.split('|')[1]:'reg');const rider=goofy?'Goofy':'Regular';
 return{reg:`${rider}: your normal stance, rolling nose first.`,fakie:`${rider} feet, rolling backwards. Same foot spots as normal.`,nollie:`${rider}, nollie: front foot on the nose does the pop.`,switch:`Switch: your ${goofy?'regular':'goofy'} side, so the picture is flipped.`}[st]||''}
// Only tricks whose foot placement and directions were checked against trick tips (Braille, skatedeluxe, MasterClass, Wikipedia).
root.FEET_CHECKED=new Set(['ollie','kickflip','heelflip','bs-shove','fs-shove','bs-360-shove','fs-360-shove','fs-180','bs-180','varial-flip','varial-heel','360-flip','fs-flip','bs-flip','fs-heel','bs-heel','bs-bigspin']);
root.SkateFeet={svg,caption,layout};
})(typeof window!=='undefined'?window:globalThis);
