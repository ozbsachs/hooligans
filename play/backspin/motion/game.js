/* BACKSPIN - rendering, input, state machine. Canvas 2D, no libraries. */
(function () {
'use strict';
const CFG = window.CFG, M = window.MATH, P = CFG.palette, NAMES = CFG.names;
const Q = new URLSearchParams(location.search);
const DEBUG = Q.get('debug') === '1';
const canvas = document.getElementById('c');
const ctx = canvas.getContext('2d');
const FONT = CFG.font.family;
const TAU = Math.PI * 2;
let NOW = performance.now();
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const easeOut = t => 1 - Math.pow(1 - clamp(t, 0, 1), 3);
const easeOutBack = t => { t = clamp(t, 0, 1); const c = 1.70158; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); };
const fmt = n => n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 4 });

/* ------------------------------------------------------------------ assets */
const MISSING = [];
const IMG = {};            // key -> drawable (canvas scaled down) or null

const symKeys = [];
CFG.symbols.forEach(s => { symKeys.push('symbols/' + s, 'symbols/' + s + '_body', 'symbols/' + s + '_detail'); });
const TP=window.TP,A=TP.audio,reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const assets=[...symKeys,...TP.hostAssets,
 ...['','bonus_','hidden_'].flatMap(t=>['land','port'].map(p=>'bg/bg_'+t+p)),
 ...['idle','anticipation','win','bigwin'].map(t=>'mascot/'+t),
 'ui/reel_frame','ui/reel_bg','ui/logo_plate','ui/panel','lettering/backspin',
 ...['auto','ante_on','ante_off','menu','minus','plus','spin','buyh','turbo','turbo-2','sound','_blank-square'].map(t=>'ui/kit/'+t),
 ...['bonus_intro','bonus_outro','hidden_reveal','buy_card','splash_1','splash_2','splash_3','fx/coin','fx/paper_scrap','fx/star','fx/spark','fx/cloud_puff'].map(t=>'feature/'+t)];
window.BS_ASSETS=assets;
function loadImg(key) {
  return new Promise(res => {
    const im = new Image();
    im.onload = () => {
      
      let out = im;
      // pre-shrink big sprites in steps so they stay crisp when drawn small
      if (key.startsWith('symbols/') || key.startsWith('ui/kit/') || key.startsWith('mascot/')) {
        const maxS = key.startsWith('mascot/') ? 1024 : 384;
        if (im.width > maxS) {
          const c = document.createElement('canvas'); c.width = maxS; c.height = Math.round(im.height * maxS / im.width);
          const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(im, 0, 0, c.width, c.height); out = c;
        }
      }
      IMG[key] = out; res();
    };
    im.onerror = () => { IMG[key] = null; MISSING.push(key); res(); };
    im.src = window.BACKSPIN_ART?.[key] || 'assets/' + key + '.png';
  });
}
const I = k => IMG[k] || null;
let W, H, DPR, orient = 'land', SW = 1920, SH = 1080, SC = 1, OX = 0, OY = 0, L = null;
function resize() {
  G.pointer=null;
  DPR = Math.min(window.devicePixelRatio || 1, 3, 2700/innerHeight, 3200/innerWidth);
  W = window.innerWidth; H = window.innerHeight;
  while (W * DPR > 3400) DPR *= 0.85;
  canvas.width = Math.round(W * DPR); canvas.height = Math.round(H * DPR);
  orient = W >= H ? 'land' : 'port';
  [SW, SH] = orient === 'land' ? CFG.stage.land : CFG.stage.port;
  SC = Math.min(W / SW, H / SH); OX = (W - SW * SC) / 2; OY = (H - SH * SC) / 2;
  L = TP.layout(SW,SH,box);
  window.__layout = L;
}
function box(cx, cy, w, h) { return { x: cx - w / 2, y: cy - h / 2, w, h, cx, cy }; }
function txt(s, x, y, size, o) {
  o = o || {};
  ctx.save();
  let sz = size;
  ctx.font = sz + 'px ' + FONT;
  if (o.maxW) { const w = ctx.measureText(s).width; if (w > o.maxW) { sz = size * o.maxW / w; ctx.font = sz + 'px ' + FONT; } }
  ctx.textAlign = o.align || 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.miterLimit = 2;
  if (o.alpha != null) ctx.globalAlpha *= o.alpha;
  const ow = (o.ow != null ? o.ow : 0.2) * sz;
  const sh = (o.shadow != null ? o.shadow : 0.07) * sz;
  if (sh > 0) { ctx.strokeStyle = P.shadow; ctx.lineWidth = ow * 1.45; ctx.strokeText(s, x, y + sh); }
  ctx.strokeStyle = o.outline || P.outline; ctx.lineWidth = ow * 1.45; ctx.strokeText(s, x, y);
  let fill = o.fill;
  if (!fill) fill = [P.textTop, P.textBottom];
  if (Array.isArray(fill)) { const g = ctx.createLinearGradient(0, y - sz * 0.5, 0, y + sz * 0.5); g.addColorStop(0.1, fill[0]); g.addColorStop(0.9, fill[1]); fill = g; }
  ctx.fillStyle = fill; ctx.fillText(s, x, y);
  ctx.restore();
}

// Recording is resolved once. All clocks below are presentation-only.
const sat=x=>clamp(x,0,1),times={normal:1,turbo:.55,super:.29},tiers=['','nice','big','mega','epic','max'];
const initial=[['l1','h2','l4','scatter'],['h3','l3','h1','l2'],['l2','scatter','l5','h2'],['h1','h4','wild','l4'],['l3','l1','h5','l5']];
const G=window.__game={ready:false,demo:true,phase:'loading',balance:CFG.startBalance,betIdx:CFG.defaultBet,ante:false,speed:'normal',
 sound:Q.get('mute')!=='1',busy:false,mode:'base',menu:null,tab:0,auto:0,shown:initial,prev:initial,win:0,pose:'idle',poseAt:0,
 force:Q.get('force'),rng:M.makeRng(Q.has('seed')?Number(Q.get('seed')):undefined),last:null,missing:MISSING,bank:[],tapes:[],hits:[],reels:[],step:null,debug:DEBUG};
let timeline=[],scene={},stamp=0,dt=0,hits=[],deposit=0,autoAt=0,autoPending=false;
const money=n=>Math.round(n*1e4)/1e4,bet=()=>CFG.bets[G.betIdx];
function cue(name,n){if(G.sound)A.cue(name,n)}
function pose(p){if(G.pose!==p){G.pose=p;G.poseAt=NOW}}
function hint(s){G.hint=s;G.hintUntil=NOW+1620}
function phase(name,duration,meta={}){timeline.push({name,duration,...meta})}
function place(b,steps){
 const scale=times[G.speed],bonus=b.feature;
 for(let i=0;i<steps.length;i++){
   const s=steps[i],prev=steps[i-1],base=!i,drop=s.kind==='drop'||s.kind==='flip',tape=s.kind==='tape';
   const info={s,i,prev};let before=s.before||s.grid;
   if(s.kind==='floor'){
     // A guaranteed minimum is a distinct final credit, never an extra spin.
     phase('floor',Math.max(880,1600*scale),info);G.accPlan=money(G.accPlan+s.x);continue
   }
   if(drop)phase('wind',Math.max(500,1050*scale),info);
   let sc=0,end=(base?970:720)*scale;
   const reels=before.map((col,c)=>{
     let anticStart=null,tease5=false;
     if(c){
       if(sc===4&&c===4){
         // Triggered by the four landed records alone, regardless of the last result.
         tease5=true;anticStart=end+30*scale;end+=Math.max(680,1950*scale)
       }else if(sc===2&&G.speed!=='super'){anticStart=end+50*scale;end+=800*scale}
       end+=(G.speed==='super'?19:165*scale);
     }
     sc+=col.filter(sym=>sym==='scatter').length;
     return {start:55*c*scale,stop:end,bounce:148*scale,squash:180*scale,overshoot:.062,anticStart,tease5}
   });
   phase('spin',end+180*scale,{...info,reels});
   if(s.scratch!=null)phase('scratch',Math.max(370,850*scale),info);
   if(drop)phase('return',Math.max(530,1160*scale),info);
   if(drop)phase('needle',Math.max(570,1360*scale),info);
   if(tape&&s.tapes.length>prev.tapes.length)phase('lock',Math.max(280,610*scale),info);
   if(s.kind==='record'&&s.stamped?.length)phase('stamp',Math.max(550,1050*scale),info);
   if(s.kind==='record'&&bonus!=='press'){
     const record=s.bank.flatMap((row,c)=>row>=0&&prev.bank[c]<0?[[c,row]]:[]);
     if(record.length)phase('capture',Math.max(370,810*scale),{...info,record});
   }
   if(s.x>0){
     const rank=G.accPlan+s.x>=4999.999?5:s.x>=100?4:s.x>=50?3:s.x>=20?2:s.x>=5?1:0;
     phase('lines',Math.max(340,Math.min(2550,570+340*s.wins.length)*scale),{...info,rank});
     if(rank>0&&(base||rank>=2||drop||tape))phase('award',rank===5&&bonus==='press'?3900:Math.max(1140,(1440+rank*470)*Math.max(.49,scale)),{...info,rank});
     G.accPlan=money(G.accPlan+s.x)
   }else if(!base&&!drop)phase('rest',270*scale,info);
   if(base&&bonus&&steps.length>1){
     phase('trigger',Math.max(520,1270*scale),info);
     phase('intro',bonus==='press'?3200:Math.max(1200,2350*scale),info);
   }
 }
 if(bonus&&steps.length>1)phase('outro',bonus==='press'?3600:Math.max(1500,3200*scale),{s:steps.at(-1),rank:0});
 phase('settle',0);
}
function start(mode='base',preview=null,replay=null){
 if(G.busy||!G.ready)return;
 let force=replay||Object.hasOwn(CFG.buyCosts,mode)?null:preview||G.force;
 G.force=null;
 if(!['nice','big','bigwin','mega','epic','max','scratch','bonus','hidden','double','anticipation','press','pressmax','floor'].includes(force))force=null;
 let stake=replay?.stake??bet(),test=!!(force||replay);
 const cost=money(stake*(CFG.buyCosts[mode]??(mode==='boost'?CFG.anteCost:1)));
 if(!test&&G.balance+1e-8<cost){G.auto=0;autoPending=false;hint('LOW BALANCE  •  REFILL IN MENU');return}
 const book=replay?.book||M.round(force?M.makeRng((Q.has('seed')?+Q.get('seed'):Math.floor(Math.random()*1e8))):G.rng,mode,force);
 if(!test){G.last={book,stake,mode};G.balance=money(G.balance-cost)}
 if(book.feature||test)G.auto=0;
 Object.assign(G,{book,stake,busy:true,preview:replay?'REPLAY':force?'PREVIEW':'',viewMode:mode,win:0,baseline:0,accPlan:0,mode:'base',bank:[],stamps:[],tapes:[],step:null,hint:'',menu:null});
 deposit=test?0:money(book.total*stake);autoPending=false;timeline=[];place(book,book.steps);advance()
}
function advance(){
 scene=timeline.shift()||{name:'idle',duration:Infinity};stamp=NOW;dt=0;
 const {name:n,s,prev,reels,i,rank}=scene;
 G.phase=n;G.spinning=n==='spin';G.anticReel=-1;G.tier=tiers[rank]||'';
 if(s){G.step=s;G.stepNo=i??G.stepNo}
 pose('idle');
 if(n==='spin'){
   G.prev=G.shown;G.shown=s.before||s.grid;G.reels=reels;G.landed=0;G.slammed=false;G.sticky=prev?.tapes?.map(t=>[t.c,t.r])||[];
   G.tapes=s.tapes||[];G.left=prev?.left??0;cue('spin');
 }else if(n==='scratch'){
   G.prev=s.before;G.shown=s.grid;cue('scratch',scene.duration)
 }else if(n==='wind'){cue(s.kind==='flip'?'flip':'scratch',scene.duration);pose('anticipation')}
 else if(n==='return'){cue('drop');pose('win')}
 else if(n==='needle'){G.shown=s.grid;pose('win');cue('record',4)}
 else if(n==='capture'){pose('grin');cue('record',scene.record[0][0])}
 else if(n==='stamp'){pose('win');cue('stamp',scene.duration)}
 else if(n==='floor'){G.baseline=G.win;cue('record',4)}
 else if(n==='lock'){pose('win');cue('tape',scene.duration)}
 else if(n==='lines'){G.baseline=G.win;G.shown=s.grid;pose(rank>1?'bigwin':'win');cue('win',0)}
 else if(n==='award'){pose(rank>1?'bigwin':'win');if(rank===5&&G.mode==='press')cue('pressMax');else cue('win',rank)}
 else if(n==='trigger'){pose('win');cue('bonus')}
 else if(n==='intro'){G.mode=G.book.feature;G.bank=s.bank||[];G.left=s.left;G.stamps=s.stamps||[];A.mode(G.mode);cue(G.mode==='press'?'pressIntro':'drop')}
 else if(n==='outro'){G.win=money(G.stake*G.book.total);cue(G.mode==='press'?'pressTotal':'total');pose('bigwin')}
 else if(n==='settle'){
   const was=G.mode;G.mode='base';A.mode('base');G.busy=false;
   G.balance=money(G.balance+deposit);deposit=0;G.win=money(G.book.total*G.stake);
   G.bank=[];G.stamps=[];G.sticky=[];G.tapes=[];G.left=0;G.step=null;
   if(was!=='base')G.shown=G.book.steps[0].grid;
   if(G.preview)hint(G.preview+'  •  BALANCE UNCHANGED');
   G.preview='';G.phase='idle';scene={name:'idle',duration:Infinity};
   if(G.auto>0){autoAt=NOW+410*times[G.speed];autoPending=true}
 }
}
function complete(){
 const s=scene.s;
 if(G.phase==='spin'){
   if(!s.before)G.shown=s.grid;
   G.left=s.left??0;G.anticReel=-1;G.landed=5;G.spinning=false;
 }else if(G.phase==='stamp')G.stamps=s.stamps.slice();
 else if(G.phase==='lines'||G.phase==='floor')G.win=money(G.baseline+s.x*G.stake);
 else if(G.phase==='capture')G.bank=s.bank;
 else if(G.phase==='return')G.shown=s.grid;
 advance()
}
function update(){
 dt=NOW-stamp;
 if(!G.busy){if(autoPending&&NOW>=autoAt&&G.auto>0&&!G.menu){G.auto--;start(G.ante?'boost':'base')}return}
 const n=G.phase;
 if(n==='spin'){
   let r=G.reels,i=r.findIndex(q=>q.anticStart!=null&&dt>=q.anticStart&&dt<q.stop);
   if(i!==G.anticReel&&i>=0){
     if(r[i].tease5)cue('tease5',Math.max(1,r[i].stop-dt));else cue('anticipation',i)
   }
   G.anticReel=i;
   for(let j=0;j<5;j++){
     if(dt<r[j].stop)break;
     if(G.landed<=j){cue('stop',j);G.landed=j+1}
   }
   // Hold the anticipation gesture across reel gaps. A stop alone never changes Echo.
   if(i>=0)pose('anticipation');
 }
 if(n==='lines'||n==='floor')G.win=money(G.baseline+G.step.x*G.stake*sat(dt/(scene.duration*.79)));
 if(['award','outro'].includes(n)&&dt<scene.duration*.74&&dt-(scene.tick||0)>78){cue('tick',Math.floor(dt/95)%5);scene.tick=dt}
 if(dt>=scene.duration)complete()
}
function slam(){
 if(G.slammed)return;G.slammed=true;cue('cancel');
 for(const r of G.reels)TP.slam(r,dt);
 scene.duration=Math.max(...G.reels.map(r=>r.stop+Math.max(r.squash,r.bounce)));
}
function stopAuto(){G.auto=0;autoPending=false;hint('AUTO OFF')}
function pressSpin(){
 if(!G.ready||G.menu)return;
 if(G.splash){G.splash=false;stamp=NOW;G.cardFocus=null;cue('logo');return}
 if(G.busy){
   if(G.phase==='spin')slam();
   else if(['award','outro'].includes(G.phase)&&dt<scene.duration*.75){if(G.mode==='press')cue('cancel');stamp=NOW-scene.duration*.76}
   else if(dt>80){if(G.mode==='press')cue('cancel');complete()}
   return
 }
 if(G.auto>0||autoPending){stopAuto();return}
 start(G.ante?'boost':'base')
}
function action(id,v){
 if(id==='sound'){G.sound=!G.sound;A.mute(!G.sound);if(G.sound){A.unlock();cue('click')}return}
 if(id==='spin')return pressSpin();
 if(id==='auto'&&(G.auto>0||autoPending)){stopAuto();return}
 if(G.busy||G.splash)return;
 if(autoPending){if(id==='menu'||id==='rules')stopAuto();else return}
 cue('click');
 if(id==='close'){G.menu=null;G.offer=null;G.shopIdx=null;G.cardFocus=null;return}
 if(id==='turbo'){G.speed=({normal:'turbo',turbo:'super',super:'normal'})[G.speed];hint(({normal:'NORMAL',turbo:'TURBO',super:'SUPER TURBO'})[G.speed]);return}
 if(id==='minus'||id==='plus'){G.betIdx=clamp(G.betIdx+(id==='plus'?1:-1),0,CFG.bets.length-1);return}
 if(id==='ante'){G.ante=!G.ante;hint(G.ante?'BOOST ON  •  2× COST':'BOOST OFF');return}
 if(id==='reset'){G.balance=CFG.startBalance;G.menu=null;hint('DEMO BALANCE REFILLED');return}
 if(id==='shop-bet'&&G.menu==='buy'){
   G.shopIdx=clamp(G.shopIdx+v,0,CFG.bets.length-1);return
 }
 if(id==='offer'&&G.menu==='buy'){
   if(v==null||Object.hasOwn(CFG.buyCosts,v)){G.offer=v;G.cardFocus=null}
   return
 }
 if(id==='buy'&&v===true){
   const mode=G.offer;
   if(G.menu!=='buy'||!Object.hasOwn(CFG.buyCosts,mode)||G.balance+1e-8<money(CFG.bets[G.shopIdx]*CFG.buyCosts[mode]))return;
   G.betIdx=G.shopIdx;G.menu=null;G.shopIdx=null;G.offer=null;G.cardFocus=null;start(mode);return
 }
 if(id==='auto'&&Number.isInteger(v)&&v>0){G.menu=null;G.auto=v-1;start(G.ante?'boost':'base');return}
 if(id==='replay'&&G.last){G.menu=null;start(G.last.mode,null,G.last);return}
 if(id==='showcase'){G.menu=null;start('base',v);return}
 if(id==='buy'){G.offer=null;G.shopIdx=G.betIdx;G.cardFocus=null;G.hint='';}
 if(['menu','rules','buy','auto'].includes(id)){G.auto=0;autoPending=false;G.tab=0;G.menu=id==='menu'?'rules':id}
}
function hit(name,cx,cy,w,h,fn){hits.push({name,cx,cy,w,h,fn})}
function text(s,x,y,size,w,o={}){
 txt(String(s),x,y,size,{maxW:w,fill:[o.top||'#fff7da',o.bottom||o.top||P.gold],outline:o.stroke||P.outline,ow:.105,shadow:.042})
}
function draw(key,x,y,w,h){if(I(key))ctx.drawImage(I(key),x,y,w,h)}
function drawFrame(t){
 NOW=t;update();hits=[];ctx.setTransform(DPR,0,0,DPR,0,0);
 ctx.save();ctx.translate(OX,OY);ctx.scale(SC,SC);
 const s=G.step,mode=G.mode;
 const f={ctx,W:SW,H:SH,port:orient==='port',L,G,I,img:I,now:t,t:dt,scene,phase:G.phase,pose:G.pose,poseAt:G.poseAt,
   hit,action,text,draw,reduce,mode,host:L.mascot,board:L.well,prev:G.prev,grid:G.shown,reels:G.reels,
   money:fmt,stake:G.stake||bet(),tier:G.tier,bet:bet(),cost:money(bet()*(G.ante?2:1)),sticky:G.sticky,tapes:G.tapes,wins:s?.wins||[],
   triggerCells:[],viewW:W/SC,viewH:H/SC};
 if(G.phase==='trigger')G.shown.forEach((a,c)=>a.forEach((v,r)=>{if(v===(G.book.feature==='hidden'?'hidden':'scatter'))f.triggerCells.push([c,r])}));
 if(G.splash)TP.splash(f);else TP.scene(f);
 if(G.menu){hits=[];TP.menu(f)}
 if(G.hintUntil>NOW&&!G.menu&&G.hint){let w=Math.min(800,SW*.92),x=SW/2,y=SH*.43;ctx.fillStyle='#130c2cf0';rr(x-w/2,y-58,w,116,30);ctx.fill();text(G.hint,x,y,51,w*.92)}
 if(DEBUG){ctx.strokeStyle='#62ffdb';ctx.lineWidth=2;for(const r of Object.values(L.rects))ctx.strokeRect(r.x,r.y,r.w,r.h)}
 ctx.restore();G.visual={duration:scene.duration,phase:G.phase,t:dt,tier:G.tier,pose:G.pose,stamp:t,cost:performance.now()-t};
 G.hits=hits.map(({fn,...h})=>h);requestAnimationFrame(drawFrame)
}
function rr(x,y,w,h,r){ctx.beginPath();ctx.roundRect(x,y,w,h,r)}
function unlock(){if(G.sound)A.unlock()}
function tap(e){
 e.preventDefault();if(e.pointerType==='touch')leave();unlock();if(!G.ready)return;
 const x=(e.clientX-OX)/SC,y=(e.clientY-OY)/SC;
 if(G.splash){pressSpin();return}
 const target=hits.slice().reverse().find(b=>Math.abs(x-b.cx)<=b.w*.5&&Math.abs(y-b.cy)<=b.h*.5);
 if(target){target.fn();hits=[];return}
 if(G.busy&&!G.menu)pressSpin()
}
canvas.addEventListener('pointerdown',tap);
function leave(){G.pointer=null;canvas.style.cursor='default'}
canvas.addEventListener('pointermove',e=>{
 if(e.pointerType==='touch'){leave();return}
 const x=(e.clientX-OX)/SC,y=(e.clientY-OY)/SC;G.pointer={x,y};
 canvas.style.cursor=G.splash||hits.some(b=>Math.abs(x-b.cx)<=b.w/2&&Math.abs(y-b.cy)<=b.h/2)?'pointer':'default'
});
for(const type of ['pointerleave','pointercancel'])canvas.addEventListener(type,leave);
window.addEventListener('blur',leave);
document.addEventListener('visibilitychange',leave);
window.addEventListener('keydown',e=>{
 if(e.repeat||e.ctrlKey||e.altKey||e.metaKey)return;
 if(e.code==='Space'||e.key==='Enter'){e.preventDefault();unlock();pressSpin()}
 if(e.key==='Escape'){if(G.offer)action('offer',null);else if(G.menu)action('close');else if(G.auto)stopAuto()}
 if(e.key==='m'||e.key==='M')action('sound')
});
Object.assign(G,{spin:pressSpin,skipSplash(){G.splash=false},setForce(k){G.force=k},openMenu(){action('menu')},buy(){action('buy')},action});
async function boot(){
 resize();window.addEventListener('resize',resize);A.mute(!G.sound);
 const bar=document.querySelector('progress');let n=0;
 await Promise.all([document.fonts.load("48px 'Lilita One'"),...assets.map(async k=>{await loadImg(k);bar.value=++n/assets.length})]);
 if(MISSING.length){document.querySelector('#load').textContent='Missing art: '+MISSING.join(', ');console.error('Missing art',MISSING);return}
 document.getElementById('load').remove();G.splash=Q.get('nosplash')!=='1';G.bootAt=stamp=NOW=performance.now();G.ready=true;G.phase='idle';requestAnimationFrame(drawFrame)
}
boot();
})();
