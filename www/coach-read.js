// Turns body points from the phone's own body tracking into coaching. No network, no AI service.
// Input: {w,h,dur,frames:[{t,p:{joint:[x,y,confidence]}}]}, x and y from 0 to 1, y down the picture.
// It only sees the body. It never sees the board, the feet's angle or the flick, and never claims to.
(function(root){
const MIN=.3;
const LIMIT={rise:.25,ground:.08,crouch:135,tuck:.72,stiff:150,lean:18,over:.35,tilt:16};
const mid=a=>{const s=a.filter(Number.isFinite).sort((x,y)=>x-y);return s.length?s[s.length>>1]:NaN};
const avg=a=>{const s=a.filter(Number.isFinite);return s.length?s.reduce((x,y)=>x+y,0)/s.length:NaN};
const deg=r=>r*180/Math.PI;
function angle(a,b,c){if(!a||!b||!c)return NaN;const u=[a[0]-b[0],a[1]-b[1]],v=[c[0]-b[0],c[1]-b[1]],n=Math.hypot(...u)*Math.hypot(...v);return n?deg(Math.acos(Math.max(-1,Math.min(1,(u[0]*v[0]+u[1]*v[1])/n)))):NaN}
function body(f,ratio){const g=n=>{const q=f.p&&f.p[n];return q&&q[2]>=MIN?[q[0]*ratio,q[1]]:null};
 const both=(a,b)=>a&&b?[(a[0]+b[0])/2,(a[1]+b[1])/2]:a||b;
 const la=g('leftAnkle'),ra=g('rightAnkle'),lk=g('leftKnee'),rk=g('rightKnee'),lh=g('leftHip'),rh=g('rightHip'),ls=g('leftShoulder'),rs=g('rightShoulder');
 const hip=g('root')||both(lh,rh),neck=g('neck')||both(ls,rs),ank=both(la,ra);
 return{t:f.t,la,ra,ls,rs,hip,neck,ank,knee:avg([angle(lh,lk,la),angle(rh,rk,ra)]),leg:hip&&ank?ank[1]-hip[1]:NaN,torso:hip&&neck?Math.hypot(neck[0]-hip[0],neck[1]-hip[1]):NaN,ok:!!(hip&&neck&&ank)}}
function read(clip){const B=clip.frames.map(f=>body(f,clip.w/clip.h));const good=B.map((b,i)=>b.ok?i:-1).filter(i=>i>=0);
 if(good.length<8||good.length<B.length*.45)return{fail:'body'};
 const size=mid(good.map(i=>B[i].torso));if(!(size>.03))return{fail:'small'};
 const n=Math.max(3,Math.round(good.length*.15)),A=good.slice(0,n),Z=good.slice(-n);
 const a=[avg(A),mid(A.map(i=>B[i].ank[1]))],z=[avg(Z),mid(Z.map(i=>B[i].ank[1]))];
 const floor=i=>a[1]+(z[1]-a[1])*(i-a[0])/(z[0]-a[0]);
 const raw=B.map((b,i)=>b.ok?(floor(i)-b.ank[1])/size:NaN);
 const rise=raw.map((v,i)=>Number.isFinite(v)?mid([raw[i-1],v,raw[i+1]].filter(Number.isFinite)):NaN);
 let peak=-1;for(const i of good)if(rise[i]>LIMIT.rise&&(peak<0||rise[i]>rise[peak]))peak=i;
 if(peak<0)return{fail:'jump'};
 const before=good.filter(i=>i<peak),after=good.filter(i=>i>peak);
 const pop=before.filter(i=>rise[i]<LIMIT.ground).at(-1),land=after.find(i=>rise[i]<LIMIT.ground);
 if(pop===undefined)return{fail:'early'};
 const x0=mid(A.map(i=>B[i].hip[0])),x1=mid(Z.map(i=>B[i].hip[0]));const dir=Math.abs(x1-x0)>size*.6?Math.sign(x1-x0):0;
 const upTo=good.filter(i=>i<=pop);const kneeOk=upTo.filter(i=>Number.isFinite(B[i].knee));
 const crouch=kneeOk.length?kneeOk.reduce((m,i)=>B[i].knee<B[m].knee?i:m):pop;
 const tall=[...good].map(i=>B[i].leg).filter(Number.isFinite).sort((p,q)=>p-q);const leg=tall[Math.floor(tall.length*.9)];
 const lean=i=>{const b=B[i];return deg(Math.atan2(b.neck[0]-b.hip[0],b.hip[1]-b.neck[1]))};
 const tilt=i=>{const b=B[i];if(!b.ls||!b.rs||Math.abs(b.ls[0]-b.rs[0])<size*.35)return NaN;const[f,k]=(b.ls[0]-b.rs[0])*(dir||1)>0?[b.ls,b.rs]:[b.rs,b.ls];return deg(Math.atan2(f[1]-k[1],Math.abs(f[0]-k[0])))};
 const down=land===undefined?[]:good.filter(i=>i>=land&&i<=land+Math.max(3,Math.round(B.length*.08)));
 const over=i=>{const b=B[i];if(!b.la||!b.ra)return NaN;const s=Math.abs(b.la[0]-b.ra[0]);return s<size*.25?NaN:(b.hip[0]-b.ank[0])/s};
 const m={rise:rise[peak],crouch:B[crouch].knee,tuck:B[peak].leg/leg,landKnee:down.length?Math.min(...down.map(i=>B[i].knee).filter(Number.isFinite),999):NaN,landLean:avg(down.slice(0,3).map(lean))*(dir||1),landOver:avg(down.slice(0,3).map(over))*(dir||1),popTilt:tilt(pop)};
 if(m.landKnee===999)m.landKnee=NaN;
 return{at:{crouch,pop,peak,land:land===undefined?null:land},dir,m,seen:good.length/B.length}}

// What each number means in words. s is how far past the limit it is, so the biggest problem is said first.
function judge(r){const{m,at,dir}=r,out=[];
 const add=(area,frame,v,bad,s,seen,fix,why,drill)=>{if(!Number.isFinite(v)||frame==null)return;out.push({area,frame,bad,s:bad?s:0,seen,fix:bad?fix:'',why,drill})};
 add('Legs and knees',at.crouch,m.crouch,m.crouch>LIMIT.crouch,(m.crouch-LIMIT.crouch)/25,m.crouch>LIMIT.crouch?'You stay quite tall before the pop.':'Good bend in your knees before the pop.','Crouch lower before you pop.','A deeper crouch gives your legs more room to push, so the pop gets higher.','Roll slowly and do 5 crouch-and-jumps on the board without popping, then 5 with the pop.');
 add('Knees in the air',at.peak,m.tuck,m.tuck>LIMIT.tuck,(m.tuck-LIMIT.tuck)/.15,m.tuck>LIMIT.tuck?'Your legs stay long at the highest point.':'You pull your knees up well at the highest point.','Pull both knees toward your chest after the pop.','The board can only come as high as your feet let it.','Stand beside the board and do 10 jumps, knees to chest. Then try the same height on the trick.');
 add('Landing',at.land,m.landKnee,m.landKnee>LIMIT.stiff,(m.landKnee-LIMIT.stiff)/20,m.landKnee>LIMIT.stiff?'Your legs look stiff when you touch down.':'You soak up the landing with your knees.','Bend your knees as the wheels touch down.','Bent knees keep you over the board and take the hit out of the landing.','Do 5 small jumps off the board into a low, quiet landing.');
 if(dir){const back=m.landLean<-LIMIT.lean,fwd=m.landLean>LIMIT.lean;
  add('Upper body',at.land,m.landLean,back||fwd,(Math.abs(m.landLean)-LIMIT.lean)/14,back?'Your upper body leans back on the landing, away from where you are rolling.':fwd?'Your upper body tips forward on the landing, toward where you are rolling.':'Your upper body stays over the board on the landing.',back?'Bring your chest over the board before you land.':'Keep your chest up as you land.',back?'Leaning back pushes the board out in front of you.':'Tipping forward loads the front wheels and can pitch you off.','Land 5 easy ollies and freeze for a second with your chest over the middle of the board.');
  const b=m.landOver<-LIMIT.over,f=m.landOver>LIMIT.over;
  add('Weight and balance',at.land,m.landOver,b||f,(Math.abs(m.landOver)-LIMIT.over)/.25,b?'Your hips land behind the middle of your feet.':f?'Your hips land in front of the middle of your feet.':'Your hips land between your feet.','Aim to land with your hips right between your feet.','When your hips are off to one side, the board shoots the other way.','Do 5 slow tries and only think about where your hips are when you land.')}
 add('Shoulders',at.pop,m.popTilt,Math.abs(m.popTilt)>LIMIT.tilt,(Math.abs(m.popTilt)-LIMIT.tilt)/16,Math.abs(m.popTilt)<=LIMIT.tilt?'Your shoulders are level when you pop.':dir?(m.popTilt>0?'Your leading shoulder drops as you pop.':'Your trailing shoulder drops as you pop.'):'One shoulder drops as you pop.','Keep your shoulders level with the board when you pop.','Your body follows your shoulders, so a dropped shoulder pulls you off to one side.','Roll in your stance with both arms out level, then pop without letting them tip.');
 return out}
root.CoachRead={read,judge,LIMIT};
})(typeof window!=='undefined'?window:globalThis);
