/* Hooligans Studios • Lose My Tempura • Engine playback only. */

(function(){
'use strict';
const Q=new URLSearchParams(location.search);
const canvas=document.getElementById('c'),ctx=canvas.getContext('2d',{alpha:false});
const stored=(key,def)=>{try{return localStorage.getItem('TempuraV4.'+key)??def}catch{return def}};
const save=(key,v)=>{try{localStorage.setItem('TempuraV4.'+key,String(v))}catch{}};
const REPLAY=RGS.replay,EM=RGS.ENGINE_MODE,DIG=1e6;
const money=n=>Math.round((n+Number.EPSILON)*DIG)/DIG;
const fmt=n=>RGS.money(n),fmtLike=(n,final)=>RGS.moneyFixed(n,RGS.decimals(final));

const blank=()=>[0,0,0,0,0,0], cap=TempuraConfig.maxWinX,clamp=x=>Math.min(1,Math.max(0,x));
const g={ctx,ready:false,w:0,h:0,L:null,dpr:1,t:0,phase:'splash',
 elapsed:0,p:0,u:0,step:null,stepNo:0,book:null,board:TempuraBook.decodeBoard('81607545382670d6B1682547375180'),mode:'base',
 replay:null,flags:{},rgsWait:false,error:'',fatal:false,rgsBook:null,resume:null,roundAt:0,bets:[],bet:0,balance:0,win:0,total:0,

 left:0,spins:8,rail:blank(),carry:0,speed:Math.max(0,Math.min(2,Number(stored('speed',0))|0)),
 muted:Q.has('mute')?Q.get('mute')==='1':stored('mute','0')==='1',vol:Math.max(0,Math.min(1,Number.isFinite(+stored('vol',1))?+stored('vol',1):1)),volOpen:false,auto:0,menu:null,offer:null,page:0,
 down:'',hover:'',hits:[],tier:'',fmt,fmtLike,noticeEnd:0,action,hit:(id,r,fn)=>g.hits.push({id,...r,fn}),
 totalPrev:0,touch:false};
try{g.touch=matchMedia('(pointer: coarse)').matches}catch{}
// One monetary animation per payout. The plaque or the receipt owns the number.
// The count resumes from the last displayed amount and swaps at each real tier threshold.
// Seven named tiers: NICE 5x, BIG 20x, MEGA 50x, EPIC 100x, FEAST 250x, BANQUET 1,000x, MAX at the cap (5,000x). Only names, looks and sound live here: what a round pays is untouched.
const TIER_NAME=['','NICE','BIG','MEGA','EPIC','FEAST','BANQUET','MAX'],MAXI=7,TH=[0,5,20,50,100,250,1000];
const tierOf=(x,capped)=>capped?MAXI:x>=1000?6:x>=250?5:x>=100?4:x>=50?3:x>=20?2:x>=5?1:0;
let plan=null,tplan=null,lastTier=0,evAt=0,evList=[],jumpN=0,stepWinN=0,band='';
let stopUntil=0;const hitstop=ms=>{if(ms>0)stopUntil=performance.now()+ms};   // a few frames of dead stillness: the clock, the reels, the chef and every count hold
const SF=()=>[1,.55,.3][g.speed];
// Stage boundaries are real multiples of the bet. Start where the
// previous printed ticket stopped, even late in a capped feature.
function receiptPlan(x,rank,from,summary){
  const start=Math.min(x,Math.max(0,from));
  const sit=g.speed===2?.38:Math.max(.75,(summary?1.4:2)*SF());
  if(!(x>0))return Count.make([{v0:0,v1:0,D:.45,flat:true}],SF(),sit);
  if(g.speed===2)return Count.make([{v0:start,v1:x,D:summary?1.15:1.3,tier:rank,swap:rank}],1,sit);
  const specs=[],levels=[...TH,cap],span=[0,1.6,1.8,1.85,1.85,1.9,1.95,2];
  let value=start,face=rank?Math.max(1,tierOf(start,false)):0;
  const add=(v,swap,duration)=>{
    specs.push({v0:value,v1:v,D:duration,tier:face,swap,punch:Math.min(.43,.22+.035*specs.length)});
    value=v;if(swap)face=swap;
  };
  for(let t=1;t<=rank;t++){
    const mark=levels[t];
    if(mark<=value+1e-8||mark>x+1e-8)continue;
    const frac=(mark-value)/(mark-levels[t-1]);
    add(mark,t,span[t]*Math.max(.4,Math.sqrt(frac)));
  }
  if(x>value+1e-8||!specs.length){
    const gap=levels[rank+1]||cap,part=(x-value)/Math.max(.01,gap-value);
    const D=rank?Math.max(.2,1.8*Math.sqrt(Math.min(1,part))):3.15;
    add(x,0,D);
  }
  const length=specs.reduce((sum,s)=>sum+s.D,0);
  const factor=Math.min(15,Math.max(summary?3.1:1.1,length))/length;
  for(const spec of specs)spec.D*=factor;
  const quick=(!summary && feature() && !g.book?.capped) ? .6 : 1;
  return Count.make(specs,SF()*quick,sit);
}
function tierPlan(x,rank,from=0){return receiptPlan(x,rank,from,false)}
const bandOf=x=>x<1?'tiny':x<3?'small':'good'
function tallyPlan(x,v0,bd,still){
  const sf=SF(),amp=bd==='good'?.3:bd==='small'?.18:.1;
  if(still)return Count.make([{v0:x,v1:x,D:.5,flat:true,punch:amp}],sf,bd==='good'?1.2*sf:.4);
  if(g.speed===2)return Count.make([{v0,v1:x,D:.34,flat:true,punch:amp}],1,.25);
  const D=bd==='tiny'?.4:bd==='small'?.68:1.12;
  return Count.make([{v0,v1:x,D,flat:bd!=='good',punch:amp}],sf,bd==='good'?1.2*sf:.3);
}
function totalPlan(x){return receiptPlan(x,tierOf(x,x>=cap-1e-8),0,true)}
const curPlan=()=>g.phase==='total'?tplan:(g.phase==='award'||g.phase==='tally')?plan:null;
g.count=()=>{const pl=curPlan();if(!pl||!(pl.x>0))return 1;return Math.min(1,Math.max(0,Count.at(pl,g.elapsed)/pl.x))};
// The tier on screen right now: the plate the count has swapped to, never above g.tier (g.tier itself never changes).
g.tierIdx=()=>{
  if(g.phase==='award'&&plan)return Count.tierAt(plan,g.elapsed);
  return Math.max(0,TIER_NAME.indexOf(g.tier));
};
g.aw=()=>plan?{...plan,len:awardLength}:null;
g.cplan=g.activeCount=curPlan;
g.shownWin=()=>g.phase==='spin'?(g.winDisp??g.win):g.phase==='award'||g.phase==='tally'?money(g.win*g.count()):g.win;
g.bandNow=()=>band;
g.wiping=()=>!!queued;
// A win screen follows this round. The receipt then stops at "win x tickets" and the win screen reveals the amount, counting up from the win.
g.awardNext=()=>g.phase==='spin'&&!!g.book&&(g.book.capped||g.book.win>=5);
// The receipt's beats in the step's own progress: when each ticket lands on it (dep to arr) and how much of the sequence plays.
g.tearBeats=st=>{
  const K=st.total<1?.7:1,cols=[0,1,2,3,4,5].filter(c=>st.rail[c]>0),n=cols.length,d=n>1?Math.min(.055,.2/(n-1)):0;
  const arr=cols.map((c,j)=>(.42-(n-1-j)*d)*K);
  return {K,cols,arr,dep:arr.map(a=>a-.17*K),scale:g.awardNext()?.74:1};
};
g.shownTotal=()=>g.totalPrev;
g.shownBalance=()=>g.balance;
FryAssets.bind(g);

const feature=()=>g.mode==='bonus'||g.mode==='meltdown';
let previous=0,since=0,stepAt=0,duration=0,nextAt=Infinity,lastTick=-1,stops=0,landed=0,slapped=false,
    returnMode='base',slamCued=false,started=0,basePayout=0,totalX=0,awardLength=1,notice='',noticeEnd=0,queued=null,startBalance=0,sessionAt=performance.now();
const speed=()=>[1,.54,.27][g.speed];
function log(){}
function cue(name,value=0){window.__SC.beat(name+' '+value);log(name,value);Score.cue(name,value)}
function cancel(){log('cancel');Score.cancel()}
function mode(m){g.mode=m;log('mode',m);Score.mode(m)}
// The count's sound events, fired once each as the phase clock passes them.
function startEvents(pl){evList=Count.events(pl);evAt=0;jumpN=0}
function fireEvents(pl){
  while(evAt<evList.length&&evList[evAt].t<=g.elapsed){
    const e=evList[evAt++]
    if(e.kind==='tick')Score.winTick(e.rate)
    else if(e.kind==='jump'){jumpN++;Score.winJump()}
    else if(e.kind==='slam'){lastTier=Math.max(lastTier,e.tier);log('win',e.tier);Score.winTier(e.tier)}
    else if(e.kind==='land')Score.winLand()
  }
}
function flash(str){notice=str;noticeEnd=g.t+2.2;g.noticeEnd=noticeEnd}
let waitingSpin=false,cutAfterReply=false;
function rgsError(e){waitingSpin=cutAfterReply=false;g.auto=0;g.rgsWait=false;g.error=RGS.errText(e);g.fatal=RGS.fatal(e);console.warn(e)}
// A book is checked once: its rounds must add up to the RGS payout, to the cent. A mismatch is a bug, so stop.
function openBook(b,i){
  let sum=0;
  for(const r of b.rounds)sum+=TempuraBook.decodeRound(r,null).win;
  if(Math.round(sum*100)!==Math.round(b.payout*100))throw Object.assign(new Error('book rounds add to '+sum+' but payout is '+b.payout),{code:'ERR_BOOK'});
  return {rounds:b.rounds,payout:b.payout,i,mode:b.mode,bonus:b.bonus};
}
function runBook(book){g.book=book;g.win=0;g.winDisp=null;stepWinN=0;if(!feature())Score.ladder(true);g.tier='';g.stepNo=-1;phase('spin');advance()}
// Engine: start a round from its book (a resumed round or a replay): a base or rush round plays its own book and
// triggers its bonus from the same book; a bought bonus starts straight into its spins.
function playBook(m,b){
  g.rgsBook=openBook(b,m==='bonus'||m==='meltdown'?-1:0);basePayout=g.win=g.total=totalX=0;returnMode=m==='rush'?'rush':'base';g.roundAt=performance.now();
  if(m==='bonus'||m==='meltdown'){g.book=null;cue('drop');wipe(()=>startFeature(m))}
  else{mode(m);runBook(TempuraBook.decodeRound(g.rgsBook.rounds[0],g.board))}
}
// The round is over: a round that paid is closed with the RGS (RGS.end sends nothing for a loss); a replay never calls the wallet.
function endRound(){
  const b=g.rgsBook;if(!b)return;g.rgsBook=null;
  if(g.replay){g.replay.win=money(b.payout*g.bet);g.replay.x=b.payout;g.replay.st='done';return}
  g.rgsWait=true;
  RGS.end(g.roundAt).then(bal=>{g.rgsWait=false;if(bal!=null)g.balance=bal;if(!feature()&&!g.bets.includes(g.bet))g.bet=g.bets[RGS.defaultLevel]}).catch(e=>{rgsError(e);g.fatal=true;g.error='Reload the game to finish the open round.'});
}
function phase(name){
  window.__SC.beat('phase '+name);
  if(name==='intro'||name==='total'||name==='splash')g.volOpen=false;
  g.phase=name;g.elapsed=g.p=g.u=0;g.step=null;g.hits.length=0;lastTick=-1;
  if(name==='idle'&&g.replay)g.replay.idleAt=g.t;
  // An intro or total entered behind the curtain starts its clock when the curtain has cleared, so its entrance is seen.
  since=queued&&(name==='intro'||name==='total')?queued.at+queued.span:g.t;

}
// Two sliding noren panels cover the swap. Input remains locked at the join.
function wipe(fn){
  if(queued)return;
  queued={at:g.t,span:[.49,.34,.23][g.speed],fn,changed:false};
}
function shutter(){
  if(!queued)return;
  const t=clamp((g.t-queued.at)/queued.span),q=clamp(Math.min(t,1-t)*2.35);
  const h=g.h*(1-Math.pow(1-q,3)),w=g.w/6;
  ctx.save();
  for(let j=0;j<6;j++){
    const y=h-g.h+Math.sin(q*Math.PI)*g.h*.027*(j%3);
    ctx.fillStyle=j%2?'#153e53':'#18475b';ctx.fillRect(j*w,y-g.h*.1,w+1,g.h*1.1);
    ctx.fillStyle='#0b263e';ctx.fillRect(j*w,y-g.h*.1,w*.037,g.h*1.1);
    ctx.fillStyle='#4edfc0';ctx.fillRect(j*w,y+g.h*.925,w,g.h*.012);
    ctx.fillStyle='#ffc153';ctx.fillRect(j*w,y+g.h*.95,w,g.h*.006);
  }
  if(q>.3){const im=g.img.logo,ww=Math.min(g.w*.39,g.h*.66),hh=ww*im.height/im.width;
    ctx.globalAlpha=clamp((q-.3)*2.5);ctx.drawImage(im,(g.w-ww)/2,h-g.h*.5-hh/2,ww,hh)}
  ctx.restore();
}
function resize(){
  g.w=innerWidth;g.h=innerHeight;
  g.dpr=Math.min(devicePixelRatio||1,3,3200/g.w,2700/g.h);
  canvas.width=Math.round(g.w*g.dpr);canvas.height=Math.round(g.h*g.dpr);
  ctx.setTransform(canvas.width/g.w,0,0,canvas.height/g.h,0,0);
  ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.lineJoin='round';ctx.lineCap='round';
  g.L=Pass.layout(g.w,g.h);
  g.down=g.hover='';if(g.ready)draw();
}
// The volume slider's own setter: remembered, applies at once, un-mutes when raised from silence.
g.setVol=v=>{g.vol=Math.max(0,Math.min(1,v));save('vol',g.vol.toFixed(3));Score.volume(g.vol);if(g.muted&&g.vol>0){g.muted=false;save('mute',0);Score.mute(false)}};

let featurePayingSpins=0;
function startFeature(which,quiet=false){
  g.pinStep=null;g.pinAt=-1;
  featurePayingSpins=Number(basePayout>0);
  Score.ladder(true);
  // The spin that started a natural bonus is part of the round: TOTAL WIN opens on its win (a bought bonus has none).
  g.auto=0;g.left=g.spins;totalX=basePayout;g.total=g.totalPrev=money(totalX*g.bet);
  g.rail=which==='meltdown'?[2,0,0,0,0,3]:blank();g.carry=0;
  mode(which);phase('intro');if(!quiet)cue('bonus');nextAt=Infinity;
}
function buy(which){
  if(queued||g.replay||g.flags.disabledBuyFeature||g.rgsWait||g.resume||g.error||feature()||g.phase!=='idle'||g.auto)return;
  g.menu=null;g.offer=null;
  if(which==='rush'||which==='base'){mode(which);cue('click');return}
  if(!['bonus','meltdown'].includes(which))return;

    const price=g.bet*(which==='bonus'?100:300);
    if(g.replay||g.flags.disabledBuyFeature||g.rgsWait||g.error)return;
    if(g.balance+1e-9<price){g.auto=0;flash('LOW BALANCE');return}
    g.rgsWait=true;
    RGS.play(EM[which],g.bet).then(r=>{
      g.rgsWait=false;g.balance=r.balance;g.roundAt=performance.now();g.rgsBook=openBook(r.book,-1);
      returnMode=g.mode==='rush'?'rush':'base';basePayout=g.win=0;g.book=null;cue('drop');
      wipe(()=>startFeature(which));
    }).catch(rgsError);

}
function spin(){
  if(g.phase!=='idle'||g.menu||queued||g.rgsWait||g.error)return;
  if(g.resume&&!feature()){const r=g.resume;g.resume=null;nextAt=Infinity;if(r.stake>0)g.bet=r.stake;try{playBook(r.mode,r.book)}catch(e){rgsError(e)}return}
  if(g.replay&&!feature()){nextAt=Infinity;g.replay.win=null;g.replay.x=null;g.replay.st='run';try{const r=RGS.replayRound;playBook(r.mode,r.book)}catch(e){rgsError(e)}return}
  const free=feature();nextAt=Infinity;noticeEnd=0;g.noticeEnd=0;
  if(free&&!g.left){finishFeature();return}

    // Engine: the RGS owns the balance and picks the book. Bonus spins come from the same book, no further call.
    if(free){
      if(g.left>0)g.left--;else return;
      const rd=g.rgsBook&&g.rgsBook.rounds[++g.rgsBook.i];
      if(!rd){g.left=0;finishFeature();return}
      runBook(TempuraBook.decodeRound(rd,g.board));return;
    }
    const cost=g.bet*(g.mode==='rush'?3:1);
    if(g.balance+1e-9<cost){g.auto=0;flash('LOW BALANCE');return}
    if(g.auto>0)g.auto--;returnMode=g.mode==='rush'?'rush':'base';basePayout=g.total=totalX=0;g.win=0;
    g.rgsWait=waitingSpin=true;cutAfterReply=false;
    RGS.play(EM[g.mode],g.bet).then(r=>{
      const early=cutAfterReply;g.rgsWait=waitingSpin=cutAfterReply=false;g.balance=r.balance;g.roundAt=performance.now();
      g.rgsBook=openBook(r.book,0);
      runBook(TempuraBook.decodeRound(g.rgsBook.rounds[0],g.board));
      if(early)finishSpin();
    }).catch(rgsError);

}
function advance(){
  if(g.step&&g.step.kind==='trigger')Score.trigStop();
  const s=g.book.steps[++g.stepNo];
  if(!s){settle();return}
  // A small receipt (under 1x) is a quick beat: 1.0x its own length, not the 1.6x a big one gets.
  g.step=s;g.u=0;stepAt=g.t;stops=0;slapped=false;slamCued=false;landed=0;duration=s.duration*speed()*(s.kind==='tear'?(s.total<1?1:1.6)*g.tearBeats(s).scale:s.kind==='trigger'?2.95/s.duration:1);   // a bonus gets just over two seconds
  g.rail=s.rail;g.carry=s.carry;
  switch(s.kind){
    case 'spin':cue('spin');break;
    case 'print':cue('print');break;
    case 'trigger':Score.trigStart();hitstop([250,150,0][g.speed]);break;
    case 'tear':cue('tear');g.win=money(g.win+s.amount*g.bet);g.winDisp=money(s.base*g.bet);break;
    case 'scrap':cue('clear');break;
    case 'win':{
      // The plaque holds back the last win of the round: the count after the round (BELLS.md section 2) is what reveals it.
      const prev=g.win;g.win=money(g.win+s.amount*g.bet);
      const later=g.book.steps.slice(g.stepNo+1).some(t=>t.kind==='win'||t.kind==='tear');
      g.winDisp=later?g.win:prev;stepWinN++;log('win',0);Score.stepWin(stepWinN-1);break}
    case 'clear':case 'fall':cue(s.kind);break;
  }
}
function spinFrame(){
  const s=g.step;
  g.u=clamp((g.t-stepAt)/duration);
  if(s.kind==='spin'){
    const at=g.u*s.duration;
    while(stops<6&&at>=s.stops[stops]){
      // The reels a slam stop brings down together make one thump; every bell among them still rings.
      const slammed=s.slamStop!=null&&s.stops[stops]>=s.slamStop;
      if(!slammed||!slamCued){cue('stop',stops);if(slammed)slamCued=true}
      if(s.bells.some(i=>i%6===stops))cue('bell',stops);
      stops++;
      if(stops<6&&s.slamAt==null&&s.anticipation!==-1&&stops>=s.anticipation)cue('anticipation',stops);
    }
  }
  if(s.kind==='tear'){
    const b=g.tearBeats(s),u=g.u*b.scale;
    if(!g.awardNext()&&g.u>=.6*b.K+.02)g.winDisp=g.win;
    while(landed<b.arr.length&&u>=b.arr[landed])cue('tick',landed++%5);
    if(u>.6*b.K&&!slapped){cue('slap');slapped=true;Score.ladder()}
  }
  if(s.kind==='trigger'){
    // One bell after another, then the ribbon lands.
    // BELLS.md section 4: a 250 ms freeze, then each scatter pulses in turn (220 ms apart) with a bell a step higher, then the name slams in with the horn.
    while(landed<s.bells.length&&g.u>=.02+.075*landed){Score.trigBell(landed);landed++}
    if(g.u>.6&&!slapped){cue('slap');slapped=true;Score.trigSlam()}
  }
  if(s.kind==='print'&&g.u>.4&&!slapped){cue('clear');slapped=true}
  if(s.kind==='print'&&g.u>=.8&&!landed){landed=1;Score.ladder()}
  if(s.kind==='print'&&g.mode==='meltdown'&&g.u>=.8&&g.pinStep!==s){g.pinStep=s;g.pinAt=g.t;g.pinFrom=s.beforeRail.reduce((a,v)=>a+v,0);cue('slap')}
  if(g.u>=1)advance();
}
function skip(){
  if(g.phase!=='spin'||!g.step)return;
  const s=g.step;
  if(s.kind==='spin'){
    // Slam stop: the reels still turning land together 0.13 s from now and bounce; the step ends 0.17 s after that.
    // The book is not touched: the step is a copy with its own stops. The reels draw the braking from slamAt / slamStop.
    const now=g.u*s.duration,to=+(now+.13).toFixed(3);
    if(s.slamAt!=null||!s.stops.some(v=>v>now))return;   // a second press does nothing; with every reel down there is nothing to slam
    cancel();
    const copy={...s,stops:s.stops.map(v=>v>now?to:v),slamAt:now,slamStop:to,duration:+(to+.17).toFixed(3)};
    g.book.steps[g.stepNo]=g.step=copy;duration=copy.duration*speed();
    return;
  }
  cancel();
  // Stopping a win that still has tickets to come goes to the tickets, never past them.
  const print=b=>b.steps.findIndex((t,k)=>k>g.stepNo&&t.kind==='print'),at=print(g.book);
  if(s.kind==='trigger')advance();
  else if(at>0){
    g.win=money(g.book.steps.slice(0,at).reduce((a,t)=>a+(t.kind==='win'?money(t.amount*g.bet):0),0));
    g.stepNo=at-1;advance();
  }else settle();
}
function settle(fast=false){
  const b=g.book;
  // Printers that fired went poof: their spots stay empty until the next spin.
  const fired=new Set((b.steps.find(t=>t.kind==='print')?.prints||[]).map(p=>p.i));
  g.board=b.board.map((c,i)=>fired.has(i)?{id:'empty',mult:0}:c);
  g.rail=b.rail;g.carry=b.carry;g.win=money(b.win*g.bet);
  // The credit waits for the end of the count (complete), so nothing on screen shows the final amount ahead of the counter.
  let x=b.win;
  if(feature()){if(b.win>0)featurePayingSpins++;g.totalPrev=g.total;totalX=money(totalX+b.win);g.total=money(totalX*g.bet)}
  else basePayout=b.win;
  // A capped bonus spin ends the round: the award, the plaque and the bar speak for the whole round (the cap), not for this spin's share.
  if(fast){complete(true);return}
  const tear=b.steps.find(t=>t.kind==='tear');let seen=tear?tear.base:money((g.winDisp??0)/g.bet);
  if(feature()&&b.capped){seen+=totalX-b.win;x=totalX;g.win=g.total}
  const i=tierOf(x,b.capped);
  if(i){
    g.tier=TIER_NAME[i];
    plan=tierPlan(x,i,Math.min(seen,x));awardLength=plan.total;phase('award');startEvents(plan);
    const t0=Count.tierAt(plan,0);lastTier=t0;log('win',t0);Score.winStart(t0,i,g.speed);
  }else if(x>0&&!tear){
    // A small torn receipt already showed the full value and played the slap.
    // A win under the first tier still gets its own count and its own sound (Tiny, Small, Good).
    band=bandOf(x);const still=false;
    const from=still?x:Math.min(x,Math.max(0,(g.winDisp==null?0:g.winDisp)/g.bet));
    plan=tallyPlan(x,from,band,still);awardLength=plan.total;phase('tally');startEvents(plan);log('band',band);Score.winStart(0,0,g.speed,band);
  }else complete();
}
function complete(fast=false){
  plan=null;g.winDisp=null;Score.winStop();

  if(!feature()&&g.book?.trigger){
    // The trigger's ribbon stays up until the curtain covers it.
    const which=g.book.trigger;if(g.step&&g.step.kind!=='trigger')g.step=null;
    if(fast)startFeature(which,true);else wipe(()=>startFeature(which));return;
  }
  if(feature()&&(g.book.capped||fast&&!g.left)){finishFeature(fast);return}
  if(!feature())endRound();
  // Printer wilds that had no win to multiply jam: paper pokes out, snaps back, a small puff (reels.js).
  g.jamAt=!fast&&g.book&&!g.book.win?g.t:-9;g.jamFor=.62*[1,.6,.35][g.speed];
  // After the last bonus spin the board holds for a moment before the curtain.
  phase('idle');nextAt=feature()?g.t+(g.left?.43:1)*speed():g.auto?g.t+.43*speed():Infinity;
  if(fast&&feature())spin();
}
function finishFeature(fast=false){
  g.left=0;g.step=null;
  const showTotal=()=>{phase('total');endRound();log('total');

    // Keep the exit receipt. An unchanged result needs no reprint, count or sound.
    if(featurePayingSpins<2||g.book?.capped||totalX>=cap-1e-8){
      const x=g.total/g.bet;
      tplan=Count.make([{v0:x,v1:x,D:.001,flat:true,tier:tierOf(x,x>=cap-1e-8)}],1,0);
      tplan.land=0;tplan.finished=true;awardLength=tplan.total;g.p=1;
      evList=[];evAt=jumpN=0;return;
    }
    tplan=totalPlan(g.total/g.bet);awardLength=tplan.total;startEvents(tplan);jumpN=0;
    const tt=tierOf(g.total/g.bet,g.total/g.bet>=cap-1e-8);Score.winStart(Count.tierAt(tplan,0),tt,g.speed,'total')};
  if(fast)showTotal();else wipe(showTotal);
}
// Each fresh Space affects just one selected ticket. A fast finish takes
// the book's final board, rail, amount and trigger through the same settlement
// as normal playback. The caller must never synthesize a second round.
function cutEffects(){
  stopUntil=0;evAt=evList.length;Score.cut();
}
function finishSpin(){
  if(queued||g.error||g.flags.disabledSlamstop||!g.book)return;
  const rolling=g.phase==='spin';
  if(!rolling&&g.phase!=='award'&&g.phase!=='tally')return;
  const pendingBells=rolling&&g.step?.kind==='spin'
    ?g.step.bells.map(i=>i%6).filter(col=>col>=stops):[];
  const bonus=g.book.trigger;
  const won=g.book.win>0;
  cutEffects();log('fast',g.step?.kind||g.phase);
  if(rolling)settle(true);else complete(true);
  // Abbreviated contacts are cut again by the next fresh press. The next
  // free spin and the feature total run their own audio instead.
  if(g.phase==='idle'||g.phase==='intro'){
    if(pendingBells.length)for(const col of pendingBells)cue('bell',col);
    else if(bonus)cue('bonus');
    else if(won)Score.quickBank();
  }
}
function freshSpace(){
  if(g.menu||g.volOpen||g.error||queued||g.freeze||g.flags.disabledSpacebar)return;
  if(g.auto){g.auto=0;nextAt=Infinity;return}
  if(g.phase==='splash'){proceed();return}
  if(g.phase==='total'){
    if(g.elapsed<tplan.land){
      cutEffects();since=g.t-tplan.total;g.elapsed=tplan.total;g.p=1;
      if(g.total>0)Score.quickBank();
    }else{
      cutEffects();leaveTotal();
    }
    return;
  }
  if(g.rgsWait){
    // A pending play may be cut on receipt. Never queue a subsequent wager.
    if(waitingSpin&&!g.flags.disabledSlamstop)cutAfterReply=true;
    return;
  }
  if(g.phase==='intro'){
    cutEffects();phase('idle');g.win=0;spin();return;
  }
  if(g.phase==='idle'){
    cutEffects();spin();return;
  }
  finishSpin();
}
function leaveTotal(){
  Score.winStop();mode(returnMode);g.rail=blank();g.carry=0;g.win=g.total;g.book=null;g.total=0;
  if(!g.bets.includes(g.bet))g.bet=g.bets[RGS.defaultLevel];
  phase('idle');nextAt=Infinity;
}
function proceed(){
  if(queued||g.error)return;
  if(!g.auto&&(g.phase==='spin'||((g.phase==='award'||g.phase==='tally')&&g.elapsed<plan.land-.02)||(g.phase==='total'&&g.elapsed<tplan.land))){if(!g.flags.disabledSlamstop)window.__SC.slam();return}
  if(g.phase==='splash'){
    // The splash leaves through the noren shutter, like every other swap.
    cue('logo');wipe(()=>{phase('idle');if(g.resume)nextAt=g.t+.55});
  }else if(g.phase==='intro'){
    wipe(()=>{phase('idle');g.win=0;nextAt=g.t+.59*speed()});
  }else if(g.phase==='total'){
    // A tap during the count shows the final number with the land sounds; a second tap in the hold ends it.
    if(g.elapsed<tplan.land){since=g.t-tplan.land;g.elapsed=tplan.land;evAt=evList.length;Score.winLand(true);return}
    if(g.p<1){since=g.t-tplan.total;g.elapsed=tplan.total;g.p=1;return}
    wipe(leaveTotal);
  }else if(g.phase==='award'||g.phase==='tally'){
    cancel();
    // A tap during the count jumps to the final value with the land sounds; the number then sits, and a tap ends the hold.
    if(g.elapsed<plan.land-.02){since=g.t-plan.land;g.elapsed=plan.land;evAt=evList.length;lastTier=Math.max(lastTier,Count.tierAt(plan,plan.land));Score.winLand(true);return}
    complete()
  }
  else if(g.phase==='spin'){if(!g.flags.disabledSlamstop)skip()}
  else spin();
}
function action(id,arg){
  if(!g.ready||queued)return;
  if(g.error){if(id==='dismiss'&&!g.fatal){g.error='';cue('click')}return}
  // An open round waits to be finished at its own bet: until it has started, the bet, the buys and autoplay do nothing.
  if(g.resume&&(id==='bet'||id==='buy'||id==='auto'))return;
  switch(id){
    case 'spin':case 'continue':proceed();break;
    case 'speed':if(g.flags.disabledTurbo)break;g.speed=(g.speed+1)%(g.flags.disabledSuperTurbo?2:3);save('speed',g.speed);cue('click');break;
    case 'vol':g.volOpen=!g.volOpen;break;
    case 'mute':g.muted=!g.muted;Score.mute(g.muted);save('mute',+g.muted);if(!g.muted){Score.unlock();cue('click')}break;
    case 'close':g.menu=null;g.page=0;g.offer=null;cue('click');break;
    case 'bet':if(g.phase==='idle'&&!g.auto&&!g.rgsWait&&!g.replay&&!feature()&&g.bets.includes(arg)&&g.bet!==arg){g.bet=arg;g.win=0;cue('click')}break;
    case 'buy':buy(arg);break;
    case 'auto':if(feature()||g.replay||(arg>0&&(g.flags.disabledAutoplay||g.rgsWait||g.phase!=='idle')))break;
      g.menu=null;g.auto=Math.max(0,arg|0);if(g.auto)spin();else nextAt=Infinity;break;
  }
}
function update(){
  if(queued){
    const k=(g.t-queued.at)/queued.span;
    if(!queued.changed&&k>=.5){queued.changed=true;queued.fn()}
    if(k>=1)queued=null;else return;
  }
  g.elapsed=g.t-since;
  g.p=g.phase==='total'&&tplan?.finished?1:clamp(g.elapsed/(g.phase==='award'||g.phase==='tally'||g.phase==='total'?awardLength:.65));
  if(g.phase==='spin')spinFrame();
  else if(g.phase==='idle'&&!g.menu&&g.t>=nextAt)spin();
  else if((g.phase==='award'||g.phase==='tally')&&g.p>=1)complete();
  else if(g.phase==='award'||g.phase==='tally'||g.phase==='total'){
    const pl=g.phase==='total'?tplan:plan;if(pl)fireEvents(pl)
  }
}
// The board shakes once as the bonus name slams in (u .6 to .72 of the trigger).
function trigShake(){
  const st=g.phase==='spin'&&g.step;if(!st||st.kind!=='trigger'||g.u<.6||g.u>.74)return [0,0]
  const k=1-(g.u-.6)/.14,a=Math.min(g.w,g.h)*.011*k;return [Math.sin(g.u*520)*a,Math.cos(g.u*470)*a*.8]
}
function draw(){
  needsPaint=false;g.hits.length=0;
  ctx.save();
  if(!['intro','total','splash'].includes(g.phase)){
    Pass.background(g);Pass.frame(g);{const sh=Pass.tearShake(g),tk=trigShake();ctx.save();ctx.translate(sh[0]+tk[0],sh[1]+tk[1]);Reels.draw(g);ctx.restore()}Pass.foreground(g);
    Menu.hud(g);
    if(noticeEnd>g.t&&!g.menu){const p=g.L.plaque;g.txt(notice,p.cx,p.cy,p.h*.54,'#ffbb62',p.w*.88)}
  }
  // The award is drawn before the menu, so a menu opened during a count sits on top of the frozen award.
  Awards.draw(g);
  if(!['intro','total','splash'].includes(g.phase))Menu.overlay(g);
  Menu.volume(g);
  shutter();
  engineOverlay();
  ctx.restore();
}
// Engine extras: the jurisdiction read-outs (net position, session time, RTP), the replay's mode and cost, the error box.
// NET / TIME / RTP: landscape stacks them as right-aligned rows in the top right corner (the plaque, logo, board and chef stay clear);
// portrait keeps one line at the top when that line clears the logo and the board, else the same corner rows.
function readouts(parts){
  const {w,h,L}=g,sz=Math.max(8,Math.min(h*.032,w*.026,15)),ink='#0a1427',font=sz+'px "Tempura Brush"';
  const rowsAt=()=>{
    ctx.save();ctx.font=font;
    const lim=Math.max(sz*4,Math.min(w*.3,w-(L.frame.x+L.frame.w)-sz)),ws=parts.map(t=>Math.min(lim,ctx.measureText(t).width+sz*.3));
    ctx.restore();
    parts.forEach((t,i)=>g.txt(t,w-sz*.5-ws[i]/2,sz*.9+i*sz*1.22,sz,'#fff1cc',lim,ink,sz*.16));
  };
  if(!L.portrait){rowsAt();return}
  const psz=Math.max(8,Math.min(h*.03,w*.034));ctx.save();ctx.font=psz+'px "Tempura Brush"';
  const line=parts.join('   '),tw=Math.min(w*.9,ctx.measureText(line).width),box={x:w/2-tw/2,y:0,w:tw,h:psz*1.5};ctx.restore();
  const hit=r=>r&&r.w&&r.h&&box.x<r.x+r.w&&box.x+box.w>r.x&&box.y<r.y+r.h&&box.y+box.h>r.y;
  if([L.logo,L.plaque,L.board,L.frame].some(hit)){rowsAt();return}
  g.txt(line,w/2,psz*.9,psz,'#fff1cc',w*.9,ink,psz*.16);
}
function engineOverlay(){
  const f=g.flags;
  if(g.ready&&!g.replay&&g.phase!=='splash'&&(f.displayNetPosition||f.displaySessionTimer||f.displayRTP)){
    const parts=[];
    if(f.displayNetPosition){const n=money(g.balance-startBalance);parts.push('NET '+(n<0?'-':'+')+fmt(Math.abs(n)))}
    if(f.displaySessionTimer){const t=Math.floor((performance.now()-sessionAt)/1000);parts.push('TIME '+Math.floor(t/60)+':'+String(t%60).padStart(2,'0'))}
    if(f.displayRTP)parts.push('RTP 96.10%');
    readouts(parts);
  }
  if(g.replay&&g.L)Menu.replay(g);
  if(g.error)Menu.error(g);
}
function raf(now){
  // An open menu stops the game clock: a spin, an award, a bonus or autoplay carry on from the same frame when it closes.
  const held=now<stopUntil;if(!document.hidden){if(!g.menu&&!g.freeze&&!held)g.t+=Math.max(0,now-previous)/1000;if(!g.menu&&!g.freeze&&!held)update();draw()}
  previous=now;requestAnimationFrame(raf);
}
function at(x,y){return g.hits.find(r=>x>=r.x&&x<r.x+r.w&&y>=r.y&&y<r.y+r.h)}
let capture;
canvas.addEventListener('pointerdown',e=>{
  if(!g.ready||!e.isPrimary||e.button!==0||queued)return;
  if(needsPaint)draw();
  e.preventDefault();Score.unlock();const x=e.clientX,y=e.clientY,r=at(x,y);
  // A click away from the volume popover closes it and does nothing else (it never skips a win or starts a spin).
  if(g.volOpen&&!(r&&['vol','volume','volicon','volpanel'].includes(r.id))){g.volOpen=false;draw();return}
  if(r){
    g.down=r.id;capture=r;canvas.setPointerCapture(e.pointerId);
    if(r.id==='slider'||r.id==='volume')r.fn(x,y);
  }else if(!g.menu&&g.phase!=='idle'&&!g.error)proceed();
  draw();
});
canvas.addEventListener('pointermove',e=>{
  const r=at(e.clientX,e.clientY);g.hover=r?.id||'';
  canvas.style.cursor=r||(!g.menu&&g.phase!=='idle')?'pointer':'default';
  if(capture?.id==='slider'||capture?.id==='volume')capture.fn(e.clientX,e.clientY);
});
canvas.addEventListener('pointerup',e=>{
  if(!capture)return;
  const r=capture;capture=null;g.down='';
  if(r.id==='volume'){Score.blip();draw();return}
  if(!queued&&r.id!=='slider'&&at(e.clientX,e.clientY)?.id===r.id){
    if(!['spin','mute','speed','confirm','plus','minus','close','vol','volicon','volpanel'].includes(r.id))cue('click');
    r.fn(e.clientX,e.clientY);
  }
  draw();
});
canvas.addEventListener('pointercancel',()=>{capture=null;g.down=''});
canvas.addEventListener('contextmenu',e=>e.preventDefault());
window.__SC.game={state:()=>!g.ready||g.menu||g.volOpen||g.error||g.phase==='splash'||g.auto?'blocked':g.phase==='intro'&&!queued?'wait':g.phase==='total'&&!queued?(g.elapsed<tplan.land?'busy':'wait'):queued||g.rgsWait||g.phase!=='idle'||feature()||Number.isFinite(nextAt)?'busy':'idle',spin:()=>freshSpace(),disabled:()=>!!(g.flags.disabledSpacebar||(g.flags.disabledSlamstop&&g.phase!=='idle'))};
let spaceDown=false,needsPaint=false;
const isSpace=e=>e.code==='Space'||e.key===' '||e.key==='Spacebar';
document.addEventListener('keyup',e=>{if(isSpace(e))spaceDown=false});
addEventListener('blur',()=>{spaceDown=false});
document.addEventListener('keydown',e=>{
  if(isSpace(e)){
    if(e.isComposing||e.target?.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(e.target?.tagName))return;
    e.preventDefault();
    if(!g.ready||e.repeat||spaceDown||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
    spaceDown=true;
    if(g.menu||g.volOpen||g.error||g.flags.disabledSpacebar||document.hidden)return;
    // Retire stale pointer-down targets. State changes synchronously, but the
    // renderer only needs to paint the latest state once on the next frame.
    capture=null;g.down='';Score.unlock();freshSpace();needsPaint=true;
    return;
  }
  if(e.repeat||!g.ready)return;
  if(g.volOpen&&['ArrowUp','ArrowRight','ArrowDown','ArrowLeft'].includes(e.key)){e.preventDefault();Score.unlock();g.setVol(g.vol+(e.key==='ArrowUp'||e.key==='ArrowRight'?.05:-.05));Score.blip();draw();return}
  if(['Enter','Escape'].includes(e.key)){e.preventDefault();
    if(g.error){if(!g.fatal)action('dismiss');draw();return}
    if(e.key!=='Escape'&&g.flags.disabledSpacebar)return;
    Score.unlock();
    if(e.key==='Escape'){if(g.volOpen)g.volOpen=false;else if(g.menu)action('close');else if(g.auto)action('auto',0)}
    else if(!g.menu&&!g.volOpen)proceed();draw()}
});
addEventListener('resize',resize);
// A lost 2D context (GPU reset, a phone evicting a background tab) blanks every cached offscreen canvas. On restore rebuild them all and redraw.
function restoreContext(){
  Reels.reset();Slab.reset();
  resize();
}
canvas.addEventListener('contextlost',e=>{e.preventDefault();g.ctxLost=true});
canvas.addEventListener('contextrestored',()=>{g.ctxLost=false;restoreContext()});

document.addEventListener('pointerdown',e=>{if(e.pointerType)g.touch=e.pointerType!=='mouse'},true);
document.addEventListener('visibilitychange',()=>{spaceDown=false;previous=performance.now()});
// Engine: balance, currency, bet levels and flags from authenticate; a replay is one fixed round.
function engineInit(){
  g.flags=RGS.flags;
  if(REPLAY){
    const r=RGS.replayRound;g.bets=[r.bet];g.bet=r.bet;g.balance=0;g.phase='idle';
    // A replay never starts by itself: it waits on a start card for PLAY (button, Space or Enter). st: ready, run, done.
    g.replay={label:r.label,bet:r.bet,mult:r.mult,cost:r.cost,mode:r.mode,win:null,x:null,st:'ready',idleAt:0};
    return;
  }
  g.bets=RGS.levels;g.bet=g.bets[Math.max(0,RGS.defaultLevel)];g.balance=startBalance=RGS.balance;
  if(g.flags.disabledTurbo)g.speed=0;else if(g.flags.disabledSuperTurbo&&g.speed>1)g.speed=1;
  g.resume=RGS.takeResume();
}
addEventListener('hl:shown',()=>{
  if(g.phase==='splash')phase('splash');
});
async function warm(){
  await Promise.all(Object.values(g.img).map(im=>im.decode?.()));
  const phase=g.phase;
  try{g.phase='idle';draw()}finally{g.phase=phase;g.hits.length=0}
}

async function boot(){
  Score.mute(g.muted);Score.volume(g.vol);
  const auth=RGS.authenticate().then(engineInit).catch(e=>{g.balance=0;rgsError(e);g.fatal=true;g.error=String(g.error).replace(/(Please try again soon|Wait a moment and try again)\./i,'Reload the game in a moment.')});
  await FryAssets.load(f=>window.HLoader?.prog(f));
  if(auth)await auth;
  resize();
  if(!g.error)try{await warm()}catch(e){console.warn('warm-up skipped',e)}
  g.ready=true;

  draw();previous=g.bootAt=performance.now();requestAnimationFrame(raf);
  window.HLoader?.done();
}
boot().catch(err=>{g.ready=false;console.error(err);window.HLoader?.fail('COULD NOT LOAD THE KITCHEN')});
})();
