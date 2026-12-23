// Turns body points from the phone's own body tracking into coaching. No network, no AI service.
// Input: {w,h,dur,frames:[{t,p:{joint:[x,y,confidence]}}]}, x and y from 0 to 1, y down the picture.
// It only sees the body. It never sees the board, the feet's angle or the flick, and never claims to.
(function(root){
const MIN=.3;
// Leg numbers are the height from hip to ankle next to a straight leg (1). A knee angle would only work if the knees bent
// sideways to the camera, and on a board they mostly bend toward it.
const LIMIT={rise:.15,ground:.08,crouch:.88,tuck:.74,stiff:.93,lean:18,over:.35,tilt:16};
const LEG=1.45; // a straight leg, hip to ankle, is at least this many torsos long
const fin=a=>a.filter(Number.isFinite);
const mid=a=>{const s=fin(a).sort((x,y)=>x-y);return s.length?s[s.length>>1]:NaN};
const avg=a=>{const s=fin(a);return s.length?s.reduce((x,y)=>x+y,0)/s.length:NaN};
const deg=r=>r*180/Math.PI;
const NEED=['leftAnkle','rightAnkle','leftHip','rightHip','leftShoulder','rightShoulder','root','neck'];
// One point per joint per frame, with single-frame jumps taken out
function points(clip){const ratio=clip.w/clip.h,F=clip.frames,fps=(F.length-1)/((F.at(-1)?.t-F[0]?.t)||1),out=F.map(f=>({t:f.t}));
 for(const n of NEED){const q=F.map(f=>{const v=f.p&&f.p[n];return v&&v[2]>=MIN?[v[0]*ratio,v[1]]:null});
  const near=(a,i,k)=>[a[i-1],a[i],a[i+1]].filter(Boolean).map(v=>v[k]);
  const m=q.map((v,i)=>v&&[mid(near(q,i,0)),mid(near(q,i,1))]);
  const s=fps>=18?m.map((v,i)=>v&&[avg(near(m,i,0)),avg(near(m,i,1))]):q;s.forEach((v,i)=>{out[i][n]=v})}
 return out}
function body(f){const both=(a,b)=>a&&b?[(a[0]+b[0])/2,(a[1]+b[1])/2]:a||b;
 const la=f.leftAnkle,ra=f.rightAnkle,ls=f.leftShoulder,rs=f.rightShoulder,hip=f.root||both(f.leftHip,f.rightHip),neck=f.neck||both(ls,rs),ank=both(la,ra);
 // low: the lower foot, so a push with one foot is not taken for a jump
 return{t:f.t,la,ra,ls,rs,hip,neck,ank,low:la&&ra?Math.max(la[1],ra[1]):ank?ank[1]:NaN,leg:hip&&ank?ank[1]-hip[1]:NaN,torso:hip&&neck?Math.hypot(neck[0]-hip[0],neck[1]-hip[1]):NaN,ok:!!(hip&&neck&&ank)}}
function read(clip){const B=points(clip).map(body);const good=B.map((b,i)=>b.ok?i:-1).filter(i=>i>=0);
 if(good.length<8||good.length<B.length*.45)return{fail:'body'};
 if(!(mid(good.map(i=>B[i].torso))>.03))return{fail:'small'};
 const n=Math.max(3,Math.round(good.length*.15)),A=good.slice(0,n),Z=good.slice(-n),end=I=>({t:avg(I.map(i=>B[i].t)),y:mid(I.map(i=>B[i].low)),s:mid(I.map(i=>B[i].torso)),x:mid(I.map(i=>B[i].hip[0]))});
 // Someone rolling toward the phone gets bigger, and the ground under them moves down the picture with their size
 const a=end(A),z=end(Z),u=t=>(t-a.t)/(z.t-a.t),near=Math.abs(z.s/a.s-1)>.2;
 const flat=mid(good.map(i=>B[i].torso)),size=B.map(b=>near?1/Math.max(.2/a.s,1/a.s+(1/z.s-1/a.s)*u(b.t)):flat);
 const floor=i=>a.y+(z.y-a.y)*(near?(size[i]-a.s)/(z.s-a.s):u(B[i].t));
 const raw=B.map((b,i)=>b.ok?(floor(i)-b.low)/size[i]:NaN);
 // two moments in a row have to agree, so one bad reading is not a jump and a short hop still is
 const rise=raw.map((v,i)=>{if(!Number.isFinite(v))return NaN;const pair=fin([raw[i-1],raw[i+1]]).map(q=>Math.min(q,v));return pair.length?Math.max(...pair):v});
 let peak=-1;for(const i of good)if(rise[i]>LIMIT.rise&&(peak<0||rise[i]>rise[peak]+1e-9||Math.abs(rise[i]-rise[peak])<1e-9&&raw[i]>raw[peak]))peak=i;
 if(peak<0)return{fail:'jump'};
 const pop=good.filter(i=>i<peak&&rise[i]<LIMIT.ground).at(-1),land=good.find(i=>i>peak&&rise[i]<LIMIT.ground);
 if(pop===undefined)return{fail:'early'};
 const T=i=>B[i].t,air=land===undefined?2*(T(peak)-T(pop)):T(land)-T(pop),scale=flat;
 const dir=Math.abs(z.x-a.x)>scale*.6?Math.sign(z.x-a.x):0;
 const legs=fin(good.map(i=>B[i].leg/size[i])).sort((p,q)=>p-q),long=Math.max(LEG,legs[Math.floor(legs.length*.95)]);
 const leg=i=>B[i].leg/size[i]/long,least=I=>I.reduce((m,i)=>leg(i)<leg(m)?i:m,I[0]);
 const crouch=least(good.filter(i=>i<=pop&&T(i)>=T(pop)-3*air));
 const lean=i=>{const b=B[i];return deg(Math.atan2(b.neck[0]-b.hip[0],b.hip[1]-b.neck[1]))};
 const tilt=i=>{const b=B[i];if(!b||!b.ls||!b.rs||Math.abs(b.ls[0]-b.rs[0])<size[i]*.35)return NaN;const[f,k]=(b.ls[0]-b.rs[0])*(dir||1)>0?[b.ls,b.rs]:[b.rs,b.ls];return deg(Math.atan2(f[1]-k[1],Math.abs(f[0]-k[0])))};
 const down=land===undefined?[]:good.filter(i=>i>=land&&T(i)<=T(land)+.9*air),touch=down.filter(i=>T(i)<=T(land)+.35*air);
 const over=i=>{const b=B[i];if(!b.la||!b.ra)return NaN;const s=Math.abs(b.la[0]-b.ra[0]);return s<size[i]*.25?NaN:(b.hip[0]-b.ank[0])/s};
 // a clip that stops right after touchdown can't show whether the knees bent
 const enough=down.length&&T(down.at(-1))-T(land)>=.4*air;
 const m={rise:rise[peak],crouch:leg(crouch),tuck:leg(peak),landKnee:enough?leg(least(down)):NaN,landLean:mid(touch.map(lean))*(dir||1),landOver:mid(touch.map(over))*(dir||1),popTilt:mid([pop-1,pop,pop+1].map(tilt))};
 return{at:{crouch,pop,peak,land:land===undefined?null:land},dir,m,air,seen:good.length/B.length}}
// Where to look closely after a first quick pass: from a little before the crouch to the roll away. Follows slow motion too.
function closer(clip){const r=read(clip);if(r.fail)return r;const F=clip.frames,t=i=>F[i].t,step=t(1)-t(0),air=Math.max(r.air,.3);
 const h=['root','neck'].map(k=>F[r.at.pop].p[k]).find(v=>v&&v[2]>=MIN);
 return{from:Math.max(0,t(r.at.pop)-Math.max(1.3,3*air)-step),to:Math.min(clip.dur,(r.at.land==null?clip.dur:t(r.at.land))+Math.max(.9,2*air)+step),near:h?[h[0],h[1]]:null}}

// What each number means in words. s is how far past the limit it is, so the biggest problem is said first.
function judge(r){const{m,at,dir}=r,out=[];
 const add=(area,frame,v,bad,s,seen,fix,why,drill)=>{if(!Number.isFinite(v)||frame==null)return;out.push({area,frame,bad,s:bad?s:0,seen,fix:bad?fix:'',why,drill})};
 add('Legs and knees',at.crouch,m.crouch,m.crouch>LIMIT.crouch,(m.crouch-LIMIT.crouch)/.1,m.crouch>LIMIT.crouch?'You stay quite tall before the pop.':'Good bend in your knees before the pop.','Crouch lower before you pop.','A deeper crouch gives your legs more room to push, so the pop gets higher.','Roll slowly and do 5 crouch-and-jumps on the board without popping, then 5 with the pop.');
 add('Knees in the air',at.peak,m.tuck,m.tuck>LIMIT.tuck,(m.tuck-LIMIT.tuck)/.15,m.tuck>LIMIT.tuck?'Your legs stay long at the highest point.':'You pull your knees up well at the highest point.','Pull both knees toward your chest after the pop.','The board can only come as high as your feet let it.','Stand beside the board and do 10 jumps, knees to chest. Then try the same height on the trick.');
 add('Landing',at.land,m.landKnee,m.landKnee>LIMIT.stiff,(m.landKnee-LIMIT.stiff)/.06,m.landKnee>LIMIT.stiff?'Your legs look stiff when you touch down.':'You soak up the landing with your knees.','Bend your knees as the wheels touch down.','Bent knees keep you over the board and take the hit out of the landing.','Do 5 small jumps off the board into a low, quiet landing.');
 if(dir){const back=m.landLean<-LIMIT.lean,fwd=m.landLean>LIMIT.lean;
  add('Upper body',at.land,m.landLean,back||fwd,(Math.abs(m.landLean)-LIMIT.lean)/14,back?'Your upper body leans back on the landing, away from where you are rolling.':fwd?'Your upper body tips forward on the landing, toward where you are rolling.':'Your upper body stays over the board on the landing.',back?'Bring your chest over the board before you land.':'Keep your chest up as you land.',back?'Leaning back pushes the board out in front of you.':'Tipping forward loads the front wheels and can pitch you off.','Land 5 easy ollies and freeze for a second with your chest over the middle of the board.');
  const b=m.landOver<-LIMIT.over,f=m.landOver>LIMIT.over;
  add('Weight and balance',at.land,m.landOver,b||f,(Math.abs(m.landOver)-LIMIT.over)/.25,b?'Your hips land behind the middle of your feet.':f?'Your hips land in front of the middle of your feet.':'Your hips land between your feet.','Aim to land with your hips right between your feet.','When your hips are off to one side, the board shoots the other way.','Do 5 slow tries and only think about where your hips are when you land.')}
 add('Shoulders',at.pop,m.popTilt,Math.abs(m.popTilt)>LIMIT.tilt,(Math.abs(m.popTilt)-LIMIT.tilt)/16,Math.abs(m.popTilt)<=LIMIT.tilt?'Your shoulders are level when you pop.':dir?(m.popTilt>0?'Your leading shoulder drops as you pop.':'Your trailing shoulder drops as you pop.'):'One shoulder drops as you pop.','Keep your shoulders level with the board when you pop.','Your body follows your shoulders, so a dropped shoulder pulls you off to one side.','Roll in your stance with both arms out level, then pop without letting them tip.');
 return out}
root.CoachRead={read,judge,closer,LIMIT};
})(typeof window!=='undefined'?window:globalThis);
