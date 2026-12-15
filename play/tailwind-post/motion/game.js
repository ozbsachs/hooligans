/* TAILWIND POST - rendering, input, state machine. Canvas 2D, no libraries. */
(function () {
'use strict';
const CFG = window.CFG, M = window.MATH, P = CFG.palette, NAMES = CFG.names;
Object.assign(NAMES,{game:'TAILWIND POST',bonus:'NIGHT MAIL',hidden:'LOCKED HOLD',ante:'PRIORITY DISPATCH'});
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
const fmt = n => n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

/* ------------------------------------------------------------------ assets */
const MISSING = [];
const IMG = {};            // key -> drawable (canvas scaled down) or null

const symKeys = [];
CFG.symbols.forEach(s => { symKeys.push('symbols/' + s, 'symbols/' + s + '_body', 'symbols/' + s + '_detail'); });
const ASSET_LIST = [].concat(symKeys,
  ['bg/bg_land', 'bg/bg_port', 'bg/bg_bonus_land', 'bg/bg_bonus_port', 'bg/bg_hidden_land', 'bg/bg_hidden_port', 'ui/reel_frame'],
  ['mascot/idle', 'mascot/win', 'mascot/anticipation', 'mascot/bigwin', 'mascot/mascot_body', 'mascot/mascot_head', 'mascot/mascot_tail', 'mascot/mascot_scarf'],
  ['ui/reel_bg', 'ui/logo_plate', 'ui/panel', 'ui/frame_corner_tl', 'ui/frame_edge_top', 'ui/frame_edge_left'],
  ['ui/kit/_blank-square', 'ui/kit/buyh', 'ui/kit/icon_turbo', 'ui/kit/icon_auto', 'ui/kit/icon_minus', 'ui/kit/icon_plus', 'ui/kit/icon_menu', 'ui/kit/icon_sound', 'ui/kit/icon_ante_on', 'ui/kit/icon_ante_off', 'ui/kit/icon_buyh'],
  ['feature/splash_1', 'feature/splash_2', 'feature/splash_3', 'feature/bonus_intro', 'feature/bonus_outro', 'feature/hidden_reveal', 'feature/buy_card'],
  ['feature/fx/coin', 'feature/fx/spark', 'feature/fx/star', 'feature/fx/cloud_puff', 'feature/fx/paper_scrap']);

function loadImg(key) {
  return new Promise(res => {
    const im = new Image();
    im.onload = () => {
      
      let out = im;
      // pre-shrink big sprites in steps so they stay crisp when drawn small
      if (key.startsWith('symbols/') || key.startsWith('ui/kit/') || key.startsWith('mascot/')) {
        const maxS = key.startsWith('mascot/') ? 1024 : 256;
        if (im.width > maxS) {
          const c = document.createElement('canvas'); c.width = maxS; c.height = Math.round(im.height * maxS / im.width);
          const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(im, 0, 0, c.width, c.height); out = c;
        }
      }
      IMG[key] = out; res();
    };
    im.onerror = () => { IMG[key] = null; MISSING.push(key); res(); };
    im.src = 'assets/' + key + '.png';
  });
}
const I = k => IMG[k] || null;
const PIV = {};   // detail pivots (normalised)
const SIL = {};   // silhouettes
function post() {
  CFG.symbols.forEach(s => {
    const d = I('symbols/' + s + '_detail'); let p = { cx: 0.5, cy: 0.5, top: 0.3 };
    if (d) try {
      const c = document.createElement('canvas'); c.width = d.width; c.height = d.height; const x = c.getContext('2d'); x.drawImage(d, 0, 0);
      const a = x.getImageData(0, 0, c.width, c.height).data; let x0 = 1e9, y0 = 1e9, x1 = -1, y1 = -1;
      for (let y = 0; y < c.height; y++) for (let xx = 0; xx < c.width; xx++) if (a[(y * c.width + xx) * 4 + 3] > 40) { if (xx < x0) x0 = xx; if (xx > x1) x1 = xx; if (y < y0) y0 = y; if (y > y1) y1 = y; }
      if (x1 >= 0) p = { cx: (x0 + x1) / 2 / c.width, cy: (y0 + y1) / 2 / c.height, top: y0 / c.height + 0.02 };
    } catch (e) {}
    PIV[s] = p;
  });
  const h = I('symbols/hidden');
  if (h) { const c = document.createElement('canvas'); c.width = h.width; c.height = h.height; const x = c.getContext('2d'); x.drawImage(h, 0, 0); x.globalCompositeOperation = 'source-in'; x.fillStyle = '#070a14'; x.fillRect(0, 0, c.width, c.height); SIL.hidden = c; }
}

/* ------------------------------------------------------------------ canvas / layout */
let W, H, DPR, orient = 'land', SW = 1920, SH = 1080, SC = 1, OX = 0, OY = 0, L = null;
function resize() {
  DPR = Math.min(window.devicePixelRatio || 1, 3, 2700/innerHeight, 3200/innerWidth);
  W = window.innerWidth; H = window.innerHeight;
  while (W * DPR > 3400) DPR *= 0.85;
  canvas.width = Math.round(W * DPR); canvas.height = Math.round(H * DPR);
  orient = W >= H ? 'land' : 'port';
  [SW, SH] = orient === 'land' ? CFG.stage.land : CFG.stage.port;
  SC = Math.min(W / SW, H / SH); OX = (W - SW * SC) / 2; OY = (H - SH * SC) / 2;
  L = makeLayout(orient);
  window.__layout = L;
}
function box(cx, cy, w, h) { return { x: cx - w / 2, y: cy - h / 2, w, h, cx, cy }; }
function makeLayout(o) {
  const l = { o, SW, SH, btn: {}, hud: {}, rects: {} };
  const cell = o === 'land' ? 156 : 180;
  const T = o === 'land' ? 54 : 48;
  const wellW = cell * 5, wellH = cell * 4;
  const wcx = SW / 2;                                    // exact horizontal centre
  const wcy = o === 'land' ? SH / 2 : 330 + wellH / 2;   // vertical centre in landscape, upper-middle in portrait
  l.cell = cell; l.T = T;
  l.well = box(wcx, wcy, wellW, wellH);
  l.frame = box(wcx, wcy, wellW * 1400/1200, wellH * 1150/960);
  const b = (id, cx, cy, s) => { l.btn[id] = { id, cx, cy, s }; l.rects['btn:' + id] = box(cx, cy, s, s); };
  const hud = (id, cx, cy, w, h) => { l.hud[id] = box(cx, cy, w, h); l.rects['hud:' + id] = l.hud[id]; };
  if (o === 'land') {
    l.logo = box(wcx, 88, 616, 150);
    l.mascot = { cx: 1642, feetY: 835, size: 532 };
    b('menu', 62, 62, 70); b('sound', 144, 62, 70);
    b('buy', 112, 985, 124);
    hud('bal', 355, 985, 290, 78); hud('win', 665, 985, 290, 78); hud('bet', 975, 985, 290, 78);
    b('minus', 1180, 985, 76); b('plus', 1264, 985, 76); b('ante', 1362, 985, 86);
    b('turbo', 1478, 985, 84); b('auto', 1572, 985, 84);
    b('spin', 1782, 975, 160);
    l.fsA = box(343, 358, 251, 90); l.fsB = box(343, 470, 251, 90);
  } else {
    l.logo = box(wcx, 138, 570, 181);
    l.mascot = { cx: 853, feetY: 1723, size: 470 };
    b('menu', 1025, 60, 88); b('sound', 924, 60, 88);
    hud('bal', 205, 1201, 320, 105); hud('bet', 540, 1201, 320, 105); hud('win', 875, 1201, 320, 105);
    b('ante', 161, 1388, 139); b('minus', 356, 1388, 129); b('plus', 513, 1388, 129);
    b('buy', 87, 1700, 133);
    b('auto', 225, 1700, 110); b('turbo', 350, 1700, 110);
    b('spin', 540, 1700, 230);
    l.fsA = box(122, 96, 208, 74); l.fsB = box(122, 191, 208, 74);
  }
  l.rects.well = l.well; l.rects.frame = l.frame; l.rects.logo = l.logo;
  const m = l.mascot; const mh = m.size * 0.95; l.rects.mascot = { x: m.cx - m.size * 0.4, y: m.feetY - mh, w: m.size * 0.8, h: mh };
  return l;
}

/* ------------------------------------------------------------------ text */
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
function wrap(s, maxW, size) {
  ctx.save(); ctx.font = size + 'px ' + FONT; const words = s.split(' '); const lines = []; let cur = '';
  for (const w of words) { const t = cur ? cur + ' ' + w : w; if (ctx.measureText(t).width > maxW && cur) { lines.push(cur); cur = w; } else cur = t; }
  if (cur) lines.push(cur); ctx.restore(); return lines;
}
function para(s, x, y, maxW, size, lh, o) {
  o = o || {}; const lines = wrap(s, maxW, size);
  lines.forEach((ln, i) => txt(ln, x, y + i * lh, size, Object.assign({ ow: 0.14, shadow: 0.05, fill: ['#ffffff', '#e8efff'] }, o)));
  return lines.length * lh;
}
function rr(x, y, w, h, r) { ctx.beginPath(); ctx.roundRect ? ctx.roundRect(x, y, w, h, r) : ctx.rect(x, y, w, h); }

/* ------------------------------------------------------------------ state */
const G = {
  balance: CFG.startBalance, betIdx: CFG.defaultBet, ante: false, speed: 'normal', sound: true,
  rng: M.makeRng(Q.get('seed') != null ? +Q.get('seed') : undefined),
  busy: false, spinning: false, mode: 'base', bgKey: 'base', bgPrev: null, bgT: 0,
  winShown: 0, winTarget: 0, roll: null, pres: null, popAmt: 0, popUntil: 0, popT: 0,
  grid: null, anticReel: -1, antic: [], landed: 0, auto: 0, autoLeft: 0, stopOnFeature: true,
  pose: 'idle', poseUntil: 0, fsInfo: null, sticky: [], toast: null, overlay: null, menu: null, banner: null,
  shake: 0, flash: 0, force: Q.get('force') || null, splash: true, splashScroll: 0, dimWell: 0,
  mult: 1, multPop: 0, particles: [], timers: [], tag: ''
};
window.__game = G;
const curBet = () => CFG.bets[G.betIdx];
const spinCost = () => curBet() * (G.ante ? CFG.anteCost : 1);
const TM = () => CFG.timings[G.speed];

/* timers (frame-driven so they follow the same clock as drawing) */
function wait(ms) { return new Promise(res => G.timers.push({ t: NOW + ms, res })); }
function runTimers() { for (let i = G.timers.length - 1; i >= 0; i--) if (G.timers[i].t <= NOW) { const r = G.timers[i].res; G.timers.splice(i, 1); r(); } }
function toast(s) { G.toast = { s, until: NOW + 1800, t0: NOW }; }

// The engine commits results once. The presentation only consumes the committed grids.
const TP=window.TP;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches || Q.get('reduce')==='1';
const speed=()=>G.speed==='super'?4:G.speed==='turbo'?2:1;
const sat=x=>clamp(x,0,1);
const smooth=x=>sat(x)**2*(3-2*sat(x));
const strings=g=>g.map(col=>col.map(i=>CFG.symbols[i]));
const initial=[['h1','l1','h3','l2'],['l3','h4','l4','h2'],['h5','wild','l2','l5'],['l4','h3','scatter','h1'],['h2','l3','h5','l1']];
Object.assign(G,{phase:'idle',bootAt:0,ready:false,newSticky:[],reels:[],shown:initial,prev:initial,poseAt:0,
  sound:Q.get('mute')!=='1',stamps:[],route:0,level:0,tease:null});
const noCells=[];
function pose(id) {
  if(G.pose!==id){G.pose=id;G.poseAt=NOW;}
}
let scene=null;
const elapsed=()=>scene?(NOW-scene.start)*scene.rate:0;
function play(phase,duration,props={},rate=speed()){
  if(phase==='intro')G.lastPlate=null;
  if(scene)throw Error('Unclosed presentation '+scene.phase+' before '+phase);
  G.phase=phase;
  return new Promise(resolve=>{
    scene={phase,start:NOW,duration,rate,resolve,...props};
    if(phase==='win')G.pres=scene;
  });
}
function complete(){
  const old=scene;scene=null;G.phase='idle';old.resolve();
}
function skipAward(){
  if(scene?.phase!=='win')return;
  const target=scene.skipped?scene.duration:Math.max(scene.end,scene.duration-400);
  scene.start=NOW-Math.max(target,elapsed())/scene.rate;
  scene.skipped=true;
}
function spinReels(grid,visible=grid){
  G.pres=null;G.prev=G.shown;G.shown=strings(visible);G.grid=grid;
  G.spinning=true;G.slammed=false;G.landed=0;G.anticReel=-1;
  G.newSticky=[];
  if(G.mode==='hidden')grid.forEach((col,c)=>col.forEach((id,r)=>{
    if(id===M.IDX.wild&&!G.sticky.some(([x,y])=>c===x&&r===y))G.newSticky.push([c,r]);
  }));
  const fast=G.speed==='super';
  let sc=0,stop=fast?510:1050;
  G.reels=visible.map((col,c)=>{
    const anticStart=!fast&&sc===2?stop:null;
    if(c&&!fast)stop+=180+(anticStart==null?0:900);
    sc+=col.filter(i=>i===M.IDX.scatter).length;
    return {start:fast?0:c*80,stop,bounce:140,squash:200,overshoot:.07,anticStart};
  });
  G.tease=!fast&&!reduce&&sc===2&&G.mode==='base'?M.adjacent(grid):null;
  pose('idle');
  return play('spin',stop+(G.tease?720:200));
}
function slam(){
  if(!G.spinning||G.slammed)return;
  G.slammed=true;G.tease=null;
  const t=elapsed();
  for(const r of G.reels)TP.slam(r,t);
  scene.duration=Math.max(...G.reels.map(r=>r.stop+Math.max(r.squash,r.bounce)));
}
async function presentSpin(ev,bet,mult,addBalance,accumBase=0){
  const total=ev.total;
  if(total<=0){G.winShown=accumBase;return 0;}
  const x=total/bet;
  const tier=ev.capped||x>=CFG.maxWinX?'max':x>=CFG.epicWinX?'epic':x>=CFG.megaWinX?'mega':x>=CFG.bigWinX?'big':x>=CFG.popWinX?'nice':'small';
  const grand=tier!=='small'&&tier!=='nice';
  const end={small:350,nice:1000,big:2050,mega:2350,epic:2630,max:3100}[tier];
  G.lastWinT=NOW;
  pose(grand?'bigwin':'win');
  await play('win',grand?end+1550:tier==='nice'?1750:1200,{
    tier,amount:total,base:accumBase,begin:grand?450:tier==='nice'?400:0,end,
    wins:ev.wins,scatterCells:ev.scatterWin?ev.scatterCells:noCells
  });
  G.winShown=accumBase+total;
  if(addBalance)G.balance+=total;
  return total;
}
function triggerCells(reason){
  const list=[];
  G.shown.forEach((col,c)=>col.forEach((id,r)=>{
    if(reason==='symbol'?id==='hidden':id==='scatter'||(reason==='wilds'&&id==='wild'))list.push([c,r]);
  }));
  return list;
}
function wipe(fn,reverse=false){return play('wipe',750,{fn,reverse,swapped:false},1);}
function leaveSplash(){if(!scene&&G.splash)wipe(()=>{G.splash=false;});}
async function feature(hidden,bet,reason){
  const baseX=G.winShown/bet;
  if(baseX>=CFG.maxWinX)return;
  const cfg=hidden?CFG.hiddenBonus:CFG.freeSpins;
  G.pres=null;pose('win');
  await play('trigger',1380,{triggerCells:triggerCells(reason)});
  if(hidden)await play('reveal',2450,{},1);
  pose('idle');
  await play('intro',Infinity,{hidden,spins:cfg.spins},1);
  const st=hidden?M.hiddenStart(baseX):M.fsStart(baseX);
  await wipe(()=>{
    G.mode=hidden?'hidden':'fs';G.bgKey=hidden?'hidden':'bonus';
    G.fsInfo=st;G.route=0;G.level=0;G.winShown=0;G.tease=null;
    G.fsSpinNo=1;G.sticky=[];G.newSticky=[];G.stamps=[];G.displaySpins=cfg.spins;
  });
  while(st.left>0&&!st.capped){
    G.fsSpinNo=st.done+1;
    const carry=st.total;
    const r=hidden?M.hiddenStep(st,G.rng,bet):M.fsStep(st,G.rng,bet);
    if(!hidden)G.stamps=[];
    await spinReels(r.grid,r.beforeDrop||r.grid);
    if(hidden){
      const prior=G.stamps;
      G.sticky=st.sticky.slice();G.newSticky=[];G.stamps=r.stamps;
      if(G.stamps.length)await play('interest',720,{prior});
    }else{
      const drops=r.drops.slice().sort((a,b)=>b.col-a.col);
      const after=strings(r.grid);
      await play('drop',1120+220*(drops.length-1),{drops,after});
      G.shown=after;G.stamps=r.stamps;G.route=st.collected;G.level=st.level;
    }
    await presentSpin(r.ev,bet,1,false,carry);
    if(r.retrig&&!st.capped){
      G.displaySpins+=r.retrig;
      pose('win');await play('retrigger',1550,{extra:r.retrig});pose('idle');
    }
    await wait(TM().gapFS);
  }
  G.pres=null;pose('bigwin');
  await play('outro',Infinity,{amount:st.total},1);
  G.balance+=st.total;
  await wipe(()=>{
    G.winShown=st.total;G.mode='base';G.bgKey='base';G.fsInfo=null;G.route=G.level=0;
    G.stamps=[];G.sticky=[];G.newSticky=[];pose('idle');
  },true);
}
function advance(){
  if(G.splash){leaveSplash();return;}
  if(!scene)return;
  const t=elapsed();
  switch(scene.phase){
    case 'spin':slam();break;
    case 'win':skipAward();break;
    case 'reveal':if(t>650)scene.duration=t;break;
    case 'interest':case 'drop':if(t>160)scene.start=NOW-(scene.duration-90)/scene.rate;break;
    case 'trigger':case 'retrigger':if(t>200)scene.duration=t;break;
    case 'intro':if(t>380)scene.duration=t;break;
    case 'outro':if(t<1750)scene.start=NOW-1750;else scene.duration=t;break;
  }
}
function updateScene(){
  if(!scene)return;
  const t=elapsed(),s=scene;
  if(s.phase==='spin'){
    G.landed=G.reels.filter(r=>t>=r.stop).length;
    G.anticReel=G.reels.findIndex(r=>r.anticStart!=null&&t>=r.anticStart&&t<r.stop);
    const high=G.reels.some((r,i)=>t>=r.stop&&t<r.stop+375&&G.shown[i].some(id=>/^h[1-5]$/.test(id)));
    pose(G.anticReel>=0?'anticipation':high?'grin':'idle');
    if(t>=s.duration){G.spinning=false;G.anticReel=-1;pose('idle');}
  }else if(s.phase==='drop'){
    const n=s.drops.filter((d,i)=>t>=580+i*220).length;
    for(let j=0;j<n;j++){const d=s.drops[j];G.shown[d.col][d.row]='wild';}
    G.stamps=s.drops.slice(0,n);
  }else if(s.phase==='win'){
    const k=sat((t-s.begin)/(s.end-s.begin));
    s.count=s.amount*(1-(1-k)**2);
    G.winShown=s.base+s.count;
    if(t>=s.duration)pose('idle');
  }else if(s.phase==='outro'){
    s.count=s.amount*easeOut(t/1600);
  }else if(s.phase==='wipe'&&t>=350&&!s.swapped){
    s.swapped=true;G.lastPlate=null;s.fn();s.start=NOW-350;return;
  }
  if(t>=s.duration){
    if(s.phase==='intro'||s.phase==='outro'||s.phase==='reveal')G.lastPlate=s;
    complete();
  }
}
function frameInfo(){
  const m=L.mascot;
  const hold=G.lastPlate&&(!scene||scene.phase==='wipe'&&!scene.swapped);
  const s=hold?G.lastPlate:scene||G.pres;
  return {
    ctx,now:NOW,W:SW,H:SH,port:orient==='port',mode:G.mode,
    host:{x:m.cx-m.size*.5,y:m.feetY-m.size*977/1024,size:m.size},
    pose:G.pose,poseTime:NOW-G.poseAt,
    board:{x:L.well.x,y:L.well.y,cell:L.cell},grid:G.shown,prev:G.prev,
    spins:s?.spins,isHidden:!!s?.hidden,phase:s?.phase||'idle',t:s?(NOW-s.start)*s.rate:0,duration:s?.duration||0,
    reels:G.reels,sticky:G.sticky,newSticky:G.newSticky,stamps:G.stamps,drops:s?.drops||noCells,prior:s?.prior||noCells,tease:G.tease,
    wins:s?.wins||noCells,scatterCells:s?.scatterCells||noCells,triggerCells:s?.triggerCells||noCells,
    amount:s?.amount||0,count:s?.count||0,tier:s?.tier||'small',extra:s?.extra||0,end:s?.end||0,
    sound:G.sound,splash:G.splash,rate:s?.rate||speed(),reduce,img:I,draw:drawImg,money:fmt,
    text:(str,x,y,sz,maxW,o={})=>txt(str,x,y,sz,{maxW,fill:[o.top||'#fff7d4',o.bottom||'#ffb635'],ow:typeof o.outline==='number'?o.outline:.102,outline:o.stroke||'#291c35'})
  };
}

function forceKind() { const f = G.force; G.force = null; return f; }
async function baseSpin(opts) {
  opts = opts || {};
  if (G.busy) return;
  const bet = curBet(); const cost = opts.buy ? bet * CFG.buyCost : spinCost();
  if (G.balance < cost - 1e-9) { toast('INSUFFICIENT BALANCE'); G.auto = 0; return; }
  G.busy = true; G.pres = null; G.popUntil = 0; G.banner = null;
  G.balance -= cost; G.winShown = 0;
  let grid = null;
  if (opts.buy) grid = M.buyGrid(G.rng);
  else { const f = forceKind(); if (f) grid = M.forced(G.rng, f, G.ante); }
  if (!grid) grid = M.genGrid(G.rng, 'base', G.ante, null);
  await spinReels(grid);
  const ev = M.evalGrid(grid, bet, 1);
  await presentSpin(ev, bet, 1, true);
  
  if (ev.hiddenTrigger) { if (G.auto && G.stopOnFeature) G.auto = 0; await feature(true,bet,ev.hiddenTrigger); }
  else if (ev.bonus) { if (G.auto && G.stopOnFeature) G.auto = 0; await feature(false,bet); }
  G.busy = false;
  if (G.auto > 0) { G.auto--; if (G.auto > 0) { await wait(TM().gapAuto); if (G.auto > 0 && !G.busy) baseSpin(); } }
}
function openBuy() {
  if (G.busy) return;
  if (G.ante) { toast('TURN OFF ' + NAMES.ante + ' TO BUY'); return; }
  G.menu = { type: 'buy', t0: NOW };
}
async function confirmBuy() {
  G.menu = null;
  const bet = curBet(); const cost = bet * CFG.buyCost;
  if (G.balance < cost) { toast('INSUFFICIENT BALANCE'); return; }
  await baseSpin({ buy: true });
}

/* ------------------------------------------------------------------ input */
const hits = [], mhits = [];
function hit(arr, x, y, w, h, fn, tag) { arr.push({ x, y, w, h, fn, tag }); }
function pointerStage(e) { const r = canvas.getBoundingClientRect(); return [((e.clientX - r.left) - OX) / SC, ((e.clientY - r.top) - OY) / SC]; }
let drag = null;
canvas.addEventListener('pointerdown', e => { const [x, y] = pointerStage(e); drag = { x, y, sy: G.splashScroll, moved: false, id: e.pointerId }; try { canvas.setPointerCapture(e.pointerId); } catch (_) {} });
canvas.addEventListener('pointermove', e => {
  if (!drag) return; const [x, y] = pointerStage(e);
  if (Math.abs(y - drag.y) > 8) drag.moved = true;
  if (G.splash && orient === 'port' && drag.moved) G.splashScroll = clamp(drag.sy + (y - drag.y), -(splashMax()), 0);
});
canvas.addEventListener('pointerup', e => { if (!drag) return; const d = drag; drag = null; if (d.moved && G.splash) return; const [x, y] = pointerStage(e); onTap(x, y); });
canvas.addEventListener('wheel', e => { if (G.splash && orient === 'port') G.splashScroll = clamp(G.splashScroll - e.deltaY, -splashMax(), 0); }, { passive: true });
function splashMax() { return Math.max(0, 3 * 660 - 1440); }

function onTap(x,y){
  if(scene&&scene.phase!=='spin'){advance();return;}
  const list=G.splash||G.menu?mhits:hits;
  for(let i=list.length-1;i>=0;i--){
    const h=list[i];
    if(x>=h.x&&x<=h.x+h.w&&y>=h.y&&y<=h.y+h.h){h.fn();return;}
  }
  if(G.menu){if(G.menu.type!=='menu')G.menu=null;return;}
  const r=L.frame;
  if(!G.splash&&x>=r.x&&x<=r.x+r.w&&y>=r.y&&y<=r.y+r.h)advance();
}
function pressSpin(){
  if(!G.ready||G.menu)return;
  if(scene||G.splash){advance();return;}
  if(!G.busy&&!G.auto)baseSpin();
}
window.addEventListener('keydown',e=>{
  if(!G.ready||e.repeat)return;
  if(e.code==='Space'||e.code==='Enter'){
    e.preventDefault(); if(G.menu){G.menu=null;return;}pressSpin();
  }else if(e.code==='Escape'){
    if(G.menu)G.menu=null;else if(G.splash)leaveSplash();else if(G.auto)G.auto=0;
  }
});
function drawSymbol(id,x,y,size){drawImg('symbols/'+id,x-size/2,y-size/2,size,size);}
function setBet(d) { if (G.busy) return; G.betIdx = clamp(G.betIdx + d, 0, CFG.bets.length - 1); }

/* ------------------------------------------------------------------ drawing helpers */
function drawImg(k, x, y, w, h, a) { const im = I(k); if (!im) return false; if (a != null) { ctx.save(); ctx.globalAlpha *= a; ctx.drawImage(im, x, y, w, h); ctx.restore(); } else ctx.drawImage(im, x, y, w, h); return true; }
function slab(cx, cy, s, o) {
  o = o || {};
  const im = I(o.img || 'ui/kit/_blank-square');
  ctx.save(); if (o.alpha != null) ctx.globalAlpha *= o.alpha;
  const press = o.press ? 0.94 : 1; ctx.translate(cx, cy); ctx.scale(press, press);
  if (im) ctx.drawImage(im, -s / 2, -s / 2, s, s); else { ctx.fillStyle = P.teal; rr(-s / 2, -s / 2, s, s, s * 0.15); ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = P.outline; ctx.stroke(); }
  ctx.restore();
}
function icon(key, cx, cy, s, a) { const im = I(key); if (!im) return; ctx.save(); if (a != null) ctx.globalAlpha *= a; ctx.drawImage(im, cx - s / 2, cy - s / 2, s, s); ctx.restore(); }
function ring(cx, cy, s, color, w) { ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = w; ctx.shadowColor = color; ctx.shadowBlur = 18; rr(cx - s / 2 - 2, cy - s / 2 - 2, s + 4, s + 4, s * 0.18); ctx.stroke(); ctx.restore(); }
function spinIcon(cx, cy, s, rot) {
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(rot);
  const R = s * 0.27, lw = s * 0.115;
  const a0 = -Math.PI * 0.30, a1 = a0 + TAU * 0.80;      // clockwise arc from a0 to a1
  const ex = Math.cos(a1) * R, ey = Math.sin(a1) * R, tx = -Math.sin(a1), ty = Math.cos(a1), nx = Math.cos(a1), ny = Math.sin(a1);
  const hl = s * 0.19, hw = s * 0.15;
  const tip = [ex + tx * hl, ey + ty * hl], b1 = [ex + nx * hw, ey + ny * hw], b2 = [ex - nx * hw, ey - ny * hw];
  const draw = (col, grow) => {
    ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.lineWidth = lw + grow; ctx.beginPath(); ctx.arc(0, 0, R, a0, a1); ctx.stroke();
    ctx.lineWidth = grow; ctx.beginPath(); ctx.moveTo(tip[0], tip[1]); ctx.lineTo(b1[0], b1[1]); ctx.lineTo(b2[0], b2[1]); ctx.closePath(); if (grow) ctx.stroke(); ctx.fill();
  };
  draw(P.outline, s * 0.07);
  const g = ctx.createLinearGradient(0, -R, 0, R); g.addColorStop(0, '#ffe98a'); g.addColorStop(1, '#ff9f1c');
  draw(g, 0);
  ctx.restore();
}
function bolt(cx, cy, s, a) { icon('ui/kit/icon_turbo', cx, cy, s, a); }

function bgImage(key) {
  const sfx = orient === 'land' ? 'land' : 'port';
  const name = key === 'base' ? 'bg_' + sfx : 'bg_' + key + '_' + sfx;
  return I('bg/' + name) || I('bg/bg_' + sfx);
}
function drawBg() {
  const vx = -OX / SC, vy = -OY / SC, vw = W / SC, vh = H / SC;
  const one = (img, alpha) => {
    if (!img) return; const c = Math.max(vw / img.width, vh / img.height); const w = img.width * c, h = img.height * c;
    ctx.save(); ctx.globalAlpha *= alpha; ctx.drawImage(img, vx + (vw - w) / 2, vy + (vh - h) / 2, w, h); ctx.restore();
  };
  ctx.fillStyle = '#0b1626'; ctx.fillRect(vx, vy, vw, vh);
  const f = clamp((NOW - G.bgT) / 700, 0, 1);
  if (G.bgPrev && f < 1) { one(bgImage(G.bgPrev), 1); one(bgImage(G.bgKey), f); } else one(bgImage(G.bgKey), 1);
  // optional parallax layers
  if (orient === 'land' && G.bgKey === 'base') { ['far', 'near'].forEach((n, i) => { const im = I('bg/bg_land_' + n); if (im) { ctx.save(); ctx.translate(Math.sin(NOW / (4000 + i * 1500)) * (3 + i * 3), 0); const c = Math.max(vw / im.width, vh / im.height); ctx.drawImage(im, vx + (vw - im.width * c) / 2, vy + (vh - im.height * c) / 2, im.width * c, im.height * c); ctx.restore(); } }); }
  // vignette to keep UI readable
  const g = ctx.createRadialGradient(SW / 2, SH / 2, SH * 0.35, SW / 2, SH / 2, Math.max(SW, SH) * 0.75); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(5,8,20,0.45)');
  ctx.fillStyle = g; ctx.fillRect(vx, vy, vw, vh);
}
function btnHit(b, fn) { hit(hits, b.cx - b.s / 2, b.cy - b.s / 2, b.s, b.s, fn); }
function panelBox(x, y, w, h) {
  ctx.save(); const g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, '#16606c'); g.addColorStop(1, '#0d2c3a');
  rr(x, y, w, h, 36); ctx.fillStyle = g; ctx.fill(); ctx.lineWidth = 10; ctx.strokeStyle = P.outline; ctx.stroke();
  rr(x + 8, y + 8, w - 16, h - 16, 30); ctx.lineWidth = 6; ctx.strokeStyle = P.gold; ctx.stroke(); ctx.restore();
}
function wideBtn(x, y, w, h, label, fn, o) {
  o = o || {}; ctx.save();
  const g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, o.hot ? '#ffd45a' : '#2aa3a8'); g.addColorStop(1, o.hot ? '#e08a1e' : '#136069');
  rr(x, y, w, h, h * 0.28); ctx.fillStyle = g; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = P.outline; ctx.stroke(); ctx.restore();
  txt(label, x + w / 2, y + h / 2 + 2, h * 0.5, { maxW: w - 24, ow: 0.16 });
  hit(mhits, x, y, w, h, fn);
}
function dimAll(a) { ctx.save(); ctx.fillStyle = 'rgba(4,8,20,' + a + ')'; ctx.fillRect(-OX / SC, -OY / SC, W / SC, H / SC); ctx.restore(); }

const SPLASH=()=>[
  {k:'feature/splash_1',ph:'scatter',t:'PARCEL DROP',d:'3 tickets start Night Mail. Parcel wilds add their stamps on each line.'},
  {k:'feature/splash_2',ph:'wild',t:NAMES.ante,d:'Bet 25% more for a better chance at Night Mail.'},
  {k:'feature/splash_3',ph:'hidden',t:'INTEREST',d:'In Locked Hold, wilds stay and earn +1× on every later spin.'}
];
function cardFace(item, x, y, w, h) {
  const im = I(item.k);
  if (im) { ctx.drawImage(im, x, y, w, h); return; }
  const g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, '#1f8f95'); g.addColorStop(1, '#0d2c3a');
  ctx.save(); rr(x, y, w, h, 24); ctx.fillStyle = g; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = P.gold; ctx.stroke(); ctx.restore();
  if (item.ph === 'hidden' && SIL.hidden) ctx.drawImage(SIL.hidden, x + w * 0.1, y + h * 0.15, w * 0.8, w * 0.8); else drawSymbol(item.ph, x + w / 2, y + h * 0.45, w * 0.8, {});
}
function drawBuy() {
  dimAll(0.75);
  const ch = orient === 'land' ? 880 : 1000, cw = ch * 0.75;
  const cx = SW / 2, cy = SH / 2 - 20;
  const im = I('feature/buy_card');
  if (im) ctx.drawImage(im, cx - cw / 2, cy - ch / 2, cw, ch); else panelBox(cx - cw / 2, cy - ch / 2, cw, ch);
  const u = ch / 960;
  para('BUY ' + NAMES.bonus, cx, cy - ch * 0.18, cw * 0.78, 62 * u, 66 * u, { fill: null });
  caption(ceilingText,cx,cy-ch*.088,36*u,cw*.79,P.gold);
  txt(fmt(curBet() * CFG.buyCost), cx, cy + ch * 0.02, 96 * u, { maxW: cw * 0.8, ow: 0.2 });
  txt(CFG.buyCost + 'x BET', cx, cy + ch * 0.12, 40 * u, { ow: 0.16, fill: ['#fff', '#cfe9ff'] });
  const bw = cw * 0.4, bh = 84 * u;
  wideBtn(cx - bw - 10, cy + ch * 0.27, bw, bh, 'BUY', () => confirmBuy(), { hot: true });
  wideBtn(cx + 10, cy + ch * 0.27, bw, bh, 'CANCEL', () => { G.menu = null; });
}
function drawAuto() {
  dimAll(0.7);
  const w = orient === 'land' ? 760 : 900, h = 620, x = SW / 2 - w / 2, y = SH / 2 - h / 2;
  panelBox(x, y, w, h);
  txt('AUTOPLAY', SW / 2, y + 80, 80, { ow: 0.18 });
  CFG.autoplayCounts.forEach((n, i) => { const bw = (w - 120 - 3 * 20) / 4; wideBtn(x + 60 + i * (bw + 20), y + 160, bw, 110, String(n), () => { G.menu = null; G.auto = n; baseSpin(); }, { hot: true }); });
  wideBtn(x + 60, y + 310, w - 120, 90, 'STOP ON FEATURE: ' + (G.stopOnFeature ? 'ON' : 'OFF'), () => { G.stopOnFeature = !G.stopOnFeature; });
  wideBtn(x + w / 2 - 150, y + 450, 300, 90, 'CLOSE', () => { G.menu = null; });
}
function drawMenu() {
  dimAll(0.82);
  const m = G.menu, bx = 70, by = orient === 'land' ? 50 : 90, bw = SW - 140, bh = SH - (orient === 'land' ? 100 : 180);
  panelBox(bx, by, bw, bh);
  const tabs = ['PAYTABLE  •  WIN UP TO 5,000x', 'FEATURES', 'PAYLINES']; const tw = (bw - 200) / 3;
  tabs.forEach((t, i) => wideBtn(bx + 40 + i * (tw + 10), by + 30, tw, 80, t, () => { m.tab = i; }, { hot: m.tab === i }));
  wideBtn(bx + bw - 130, by + 30, 90, 80, 'X', () => { G.menu = null; });
  const cx0 = bx + 40, cy0 = by + 140, cw = bw - 80, chh = bh - 180;
  const bet = curBet(), lb = bet / CFG.lines;
  if (m.tab === 0) {
    const ids = ['h1', 'h2', 'h3', 'h4', 'h5', 'l1', 'l2', 'l3', 'l4', 'l5', 'wild', 'scatter', 'hidden'];
    const cols = orient === 'land' ? 5 : 3, rows = Math.ceil(ids.length / cols); const cwid = cw / cols, chei = (chh-(orient==="land"?119:302)) / rows;
    if(orient==='port'){
      caption('20 AIRSHIPS PAY 5,000x',SW/2,by+bh-305,44,cw,P.gold);
      para('Parcel Drop: wild stamps add on a line. Three stamps raise the minimum and add two spins, up to three times.',SW/2,by+bh-246,cw-7,31,36);
      para('Interest: locked wilds gain +1× each later spin. Their values add on a line.',SW/2,by+bh-119,cw-7,31,36);
    }else{
    caption('20 AIRSHIPS PAY 5,000x   •   ROUND LIMIT 5,000x',SW/2,by+bh-154,30,cw,P.gold);
    caption('Parcel Drop: 1–3 wilds per spin. Stamps add on a line. Every 3 stamps upgrades the route and adds 2 spins, up to 3 times.',SW/2,by+bh-109,28,cw);
    caption('Interest: locked wilds start at 1× and earn +1× each later spin. Their values add on a line.',SW/2,by+bh-68,28,cw);
    }
    ids.forEach((id, i) => {
      const c = i % cols, r = Math.floor(i / cols), x = cx0 + c * cwid, y = cy0 + r * chei;
      const ss = Math.min(chei * 0.62, cwid * 0.42);
      if (id === 'hidden') { if (SIL.hidden) ctx.drawImage(SIL.hidden, x + 12, y + chei * 0.08, ss, ss); txt('???', x + cwid * 0.68, y + chei * 0.45, ss * 0.5, {}); return; }
      drawSymbol(id, x + 12 + ss / 2, y + chei * 0.08 + ss / 2, ss * 1.1, {});
      const fs = Math.min(30, chei * 0.14); let ty = y + chei * 0.12;
      if (id === 'scatter') { [5, 4, 3].forEach((n, j) => txt(n + '  ' + fmt(CFG.scatterPays[n] * bet), x + 12 + ss + 14, ty + j * (fs + 8), fs, { align: 'left', ow: 0.14, shadow: 0.04, fill: ['#fff', '#cfe'] })); txt('ANYWHERE', x + 12 + ss + 14, ty + 3 * (fs + 8), fs * 0.8, { align: 'left', ow: 0.14, fill: [P.labelBet, P.labelBet] }); }
      else { const pays = id === 'wild' ? CFG.pays[CFG.wildPaysAs] : CFG.pays[id]; [2, 1, 0].forEach((j, n) => txt((j + 3) + '  ' + fmt(pays[j] * lb), x + 12 + ss + 14, ty + n * (fs + 8), fs, { align: 'left', ow: 0.14, shadow: 0.04, fill: ['#fff', '#cfe'] })); if (id === 'wild') txt('SUBSTITUTES', x + 12 + ss + 14, ty + 3 * (fs + 8), fs * 0.8, { align: 'left', ow: 0.14, fill: [P.labelBet, P.labelBet] }); }
    });
    txt('PAYS SHOWN FOR CURRENT BET ' + fmt(bet) + '. WILD SUBSTITUTES FOR ALL BUT SCATTER AND ???.', SW / 2, by + bh - 24, 24, { ow: 0.12, shadow: 0.03, maxW: bw - 60, fill: ['#cfe9ff', '#8fb4d8'] });
  } else if (m.tab === 1) {
    const blocks = [
      [NAMES.bonus+'  •  PARCEL DROP', '3+ tickets start 10 spins. '+CFG.freeSpins.rule+' Stamp tiers are 2×, 3×, 5× and 10×. Three upgrades maximum.'],
      [NAMES.ante, 'Turn on to bet ' + CFG.anteCost + 'x per spin. Night Mail is more likely. Bonus buy is unavailable while on.'],
      ['BONUS BUY', 'Pay ' + CFG.buyCost + 'x your bet to trigger ' + NAMES.bonus + ' straight away.'],
      [NAMES.hidden+'  •  INTEREST', 'Eight spins. '+CFG.hiddenBonus.rule+' The round ends at 5,000x including all features.']
    ];
    let y = cy0 + 30; const fs = orient === 'land' ? 28 : 28;
    blocks.forEach(b => { txt(b[0], cx0 + 10, y, 44, { align: 'left', ow: 0.16 }); y += 54; y += para(b[1], cx0 + 10, y, cw - 40, fs, fs + 8, { align: 'left' }) + 36; });
  } else {
    const cols = orient === 'land' ? 5 : 4, rows = Math.ceil(CFG.lines / cols); const cwid = cw / cols, chei = chh / rows;
    CFG.paylines.forEach((pl, i) => {
      const c = i % cols, r = Math.floor(i / cols); const gw = Math.min(cwid * 0.7, chei * 0.9 * 5 / 4), gh = gw * 4 / 5; const x = cx0 + c * cwid + (cwid - gw) / 2, y = cy0 + r * chei + (chei - gh) / 2 + 8;
      ctx.save(); ctx.fillStyle = 'rgba(0,0,0,0.35)'; rr(x, y, gw, gh, 6); ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.15)'; ctx.lineWidth = 1; for (let k = 1; k < 5; k++) { ctx.beginPath(); ctx.moveTo(x + k * gw / 5, y); ctx.lineTo(x + k * gw / 5, y + gh); ctx.stroke(); } for (let k = 1; k < 4; k++) { ctx.beginPath(); ctx.moveTo(x, y + k * gh / 4); ctx.lineTo(x + gw, y + k * gh / 4); ctx.stroke(); }
      ctx.beginPath(); pl.forEach((row, rr_) => { const px = x + (rr_ + 0.5) * gw / 5, py = y + (row + 0.5) * gh / 4; rr_ ? ctx.lineTo(px, py) : ctx.moveTo(px, py); });
      ctx.lineJoin = 'round'; ctx.strokeStyle = P.gold; ctx.lineWidth = Math.max(3, gw / 28); ctx.stroke();
      ctx.fillStyle = '#fff'; pl.forEach((row, rr_) => { ctx.beginPath(); ctx.arc(x + (rr_ + 0.5) * gw / 5, y + (row + 0.5) * gh / 4, gw / 40 + 2, 0, TAU); ctx.fill(); });
      ctx.restore(); txt(String(i + 1), x + gw / 2, y - 12, 20, { ow: 0.14, shadow: 0.03 });
    });
  }
}
function drawToast() {
  const t = G.toast; if (!t || NOW > t.until) return;
  const a = clamp(Math.min((NOW - t.t0) / 150, (t.until - NOW) / 300), 0, 1);
  const y = L.well.y + L.well.h * 0.5;
  ctx.save(); ctx.globalAlpha *= a; ctx.font = '44px ' + FONT; const w = ctx.measureText(t.s).width + 80; rr(L.well.cx - w / 2, y - 44, w, 88, 24); ctx.fillStyle = 'rgba(20,10,30,0.92)'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = P.gold; ctx.stroke(); ctx.restore();
  txt(t.s, L.well.cx, y + 2, 44, { alpha: a });
}
function drawDebug() {
  ctx.save(); ctx.lineWidth = 2; ctx.font = '16px monospace'; ctx.textBaseline = 'top';
  ctx.strokeStyle = '#00ffff'; ctx.strokeRect(0, 0, SW, SH);
  Object.keys(L.rects).forEach(k => { const r = L.rects[k]; ctx.strokeStyle = k.startsWith('btn') ? '#ff55ff' : k.startsWith('hud') ? '#55ff55' : '#ffff00'; ctx.strokeRect(r.x, r.y, r.w, r.h); ctx.fillStyle = ctx.strokeStyle; ctx.fillText(k, r.x + 3, r.y + 3); });
  ctx.strokeStyle = '#ff0000'; ctx.beginPath(); ctx.moveTo(SW / 2, 0); ctx.lineTo(SW / 2, SH); ctx.moveTo(0, SH / 2); ctx.lineTo(SW, SH / 2); ctx.stroke();
  [L.fsA, L.fsB].forEach(r => { ctx.strokeStyle = '#ff9900'; ctx.strokeRect(r.x, r.y, r.w, r.h); });
  ctx.restore();
}

// Local motion clocks observe the rendered values only. Input zones never scale.
const tpTracks = Object.create(null);
function tpAge(name, value) {
  let track = tpTracks[name];
  if (!track) track = tpTracks[name] = {value, at: -1e9};
  if (track.value !== value) { track.value = value; track.at = NOW; }
  return reduce ? 1e9 : Math.max(0, NOW - track.at);
}
function tpDown(x,y,w,h) {
  return pointerDown && drag && !drag.moved && Math.abs(drag.x-x)<w/2 && Math.abs(drag.y-y)<h/2;
}
function tpPanel(r, key='ui/panel') {
  if (!drawImg(key,r.x,r.y,r.w,r.h)) {
    ctx.fillStyle=P.tealDark; rr(r.x,r.y,r.w,r.h,r.h*.14); ctx.fill();
  }
}
function tpPulse(ms, duration) { return ms>=0 && ms<duration ? Math.sin(Math.PI * ms / duration) : 0; }
function drawButtons() {
  const blocked=G.splash || G.menu || scene && scene.phase!=='spin';
  function button(id, fn, face, disabled=false, border=null) {
    const b=L.btn[id], s=b.s;
    const held=!!(!blocked && !disabled && tpDown(b.cx,b.cy,s,s));
    const age=tpAge('key:'+id,held);
    const release=tpAge('tap:'+id,tpTracks['tapValue:'+id] || 0);
    const depth=held ? 1 : reduce ? 0 : 1-easeOut(Math.min(age,release)/155);
    const k=1-.082*depth+.027*tpPulse(Math.min(age,release)-38,180);
    ctx.save();
    ctx.translate(b.cx,b.cy+depth*s*.034);
    ctx.scale(k,k);
    if (disabled) ctx.globalAlpha*=.49;
    slab(0,0,s,id==='buy' ? {img:'ui/kit/buyh'} : {});
    if (border) ring(0,0,s*.91,border,s*.048);
    face(s);
    ctx.restore();
    btnHit(b,()=>{if(!disabled){tpTracks['tapValue:'+id]=NOW;fn();}});
  }
  const spinning=!!G.spinning;
  const turn=tpAge('spinning',spinning);
  button('spin',pressSpin,s=>{
    const progress=clamp(turn/(spinning?175:210),0,1);
    const stop=spinning ? easeOut(progress) : 1-easeOut(progress);
    if (stop<1) {
      const scale=(1-stop)*(1+.055*tpPulse(turn-50,235));
      spinIcon(0,0,s*scale,(spinning?1:-1)*stop*TAU*.48);
    }
    if (stop>0) {
      ctx.save();
      ctx.rotate((stop-1)*.85);
      const side=s*.416*stop;
      rr(-side/2,-side/2,side,side,side*.17);
      const g=ctx.createLinearGradient(0,-side/2,0,side/2);
      g.addColorStop(0,'#fff0a8');g.addColorStop(.22,'#ffbe44');g.addColorStop(1,'#e85c25');
      ctx.fillStyle=g; ctx.fill(); ctx.strokeStyle=P.outline; ctx.lineWidth=side*.10; ctx.stroke();
      ctx.restore();
    }
  });
  button('turbo',()=>{G.speed=G.speed==='normal'?'turbo':G.speed==='turbo'?'super':'normal';},s=>{
    const pop=tpPulse(tpAge('speed',G.speed),245);
    if (G.speed==='super') {
      bolt(-s*.16,s*.075*pop,s*.74,1);bolt(s*.16,-s*.075*pop,s*.74,1);
    } else bolt(0,-s*.06*pop,s*.99,G.speed==='turbo'?1:.54);
  },false,G.speed==='normal'?null:G.speed==='turbo'?P.gold:P.red);
  button('auto',()=>{if(G.auto>0) G.auto=0; else if(!G.busy) G.menu={type:'auto',t0:NOW};},s=>{
    const pop=tpPulse(tpAge('auto',G.auto),220);
    if(G.auto>0) txt(String(G.auto),0,0,s*(.45+.055*pop),{maxW:s*.72,ow:.13});
    else icon('ui/kit/icon_auto',0,0,s*.94);
  },G.busy && !(G.auto>0),G.auto>0 ? P.gold : null);
  for(const id of ['minus','plus']) {
    const d=id==='plus'?1:-1;
    button(id,()=>setBet(d),s=>icon('ui/kit/icon_'+id,0,0,s*.96),
      G.busy || G.betIdx+d<0 || G.betIdx+d>=CFG.bets.length);
  }
  button('ante',()=>{if(!G.busy) G.ante=!G.ante;},s=>{
    const age=tpAge('toggle',G.ante);
    const amount=G.ante?easeOut(age/200):1-easeOut(age/200);
    if (age>=200) icon('ui/kit/icon_ante_'+(G.ante?'on':'off'),0,-s*.09,s*1.04);
    else {
      ctx.fillStyle=P.outline; rr(-s*.332,-s*.26,s*.664,s*.34,s*.17);ctx.fill();
      ctx.fillStyle=P.tealDark; rr(-s*.30,-s*.23,s*.60,s*.28,s*.14);ctx.fill();
      const x=lerp(-.158,.158,amount)*s;
      ctx.fillStyle=amount>.5?P.gold:P.labelBalance;
      ctx.beginPath();ctx.arc(x,-s*.09,s*.13,0,TAU);ctx.fill();
      ctx.fillStyle=P.cream;ctx.beginPath();ctx.arc(x-s*.038,-s*.13,s*.049,0,TAU);ctx.fill();
    }
    txt(G.ante?'ON':'ANTE',0,s*.207,s*.22,{ow:.16,fill:G.ante?P.gold:P.cream});
  },G.busy,G.ante?P.gold:null);
  button('buy',openBuy,()=>{},G.ante||G.busy);
  // The maximum badge is also a paytable target.
  const mobile=orient==='port';
  const badge=mobile?box(953,171,221,73):box(151,146,263,61);
  tpPanel(badge);
  caption(ceilingText,badge.cx,badge.cy,badge.h*.335,badge.w*.85,P.gold);
  hit(hits,badge.x,badge.y,badge.w,badge.h,()=>{if(!G.busy)G.menu={type:'menu',tab:0,t0:NOW};});
  button('menu',()=>{if(!G.busy)G.menu={type:'menu',tab:0,t0:NOW};},s=>icon('ui/kit/icon_menu',0,0,s*.9));
  button('sound',toggleSound,s=>{
    const k=easeOut(tpAge('sound',G.sound)/165);
    icon('ui/kit/icon_sound',0,0,s*.94,G.sound?1:.42);
    const v=G.sound?1-k:k;
    if(v>0) {
      ctx.strokeStyle=P.red;ctx.lineWidth=s*.093;ctx.lineCap='round';ctx.beginPath();
      ctx.moveTo(-s*.27,s*.27);ctx.lineTo(s*(v-.5)*.54,-s*(v-.5)*.54);ctx.stroke();
    }
  });
}

function drawHud() {
  const rollAge=tpAge('roll',G.phase==='win');
  const winPop=tpPulse(rollAge,G.phase==='win'?245:320);
  for(const [id,label,col,val] of [
    ['bal','BALANCE',P.labelBalance,G.balance],
    ['bet','BET',P.labelBet,spinCost()],
    ['win','WIN',P.labelWin,G.winShown]
  ]) {
    const r=L.hud[id], win=id==='win' && val>0, h=r.h;
    const pop=id==='win'?(win?winPop:0):tpPulse(tpAge('hud:'+id,val),245);
    ctx.save();
    tpPanel(r);
    txt(label,r.cx,r.cy-h*.195,h*.295,{fill:col,ow:.145,shadow:.05});
    txt(fmt(val),r.cx,r.cy+h*.166,h*(.454+.051*pop),{
      fill:win?['#fff8ce','#ffbc3a']:['#ffffff','#cdeeed'],ow:.123,shadow:.052,maxW:r.w*.756});
    ctx.restore();
  }
}

function drawSplash() {
  const port=orient==='port', elapsed=reduce?1e9:Math.max(0,NOW-(G.bootAt??0));
  const items=SPLASH();
  dimAll(.81);
  ctx.save();
  const intro=easeOutBack(elapsed/470);
  txt(NAMES.game,SW*.5,111+(1-intro)*25,port?104:125,{ow:.13,shadow:.076,maxW:SW*.87,alpha:easeOut(elapsed/210)});
  txt(NAMES.studio,SW*.5,207,port?37:33,{ow:.13,fill:['#e3fffa','#65d4cf'],alpha:easeOut(elapsed/340)});
  ctx.save();
  if(port) {ctx.beginPath();ctx.rect(0,260,SW,1440);ctx.clip();}
  items.forEach((it,i)=>{
    const t=elapsed-60-i*105;
    const settle=easeOutBack(t/525);
    const cx=port?SW*.5:SW*.5+(i-1)*458;
    const cy=port?590+G.splashScroll+i*660:500;
    const tilt=port?.026:(i-1)*.072;
    const drift=reduce?0:Math.sin(NOW*TAU/4600-i*.73)*3;
    ctx.save();
    ctx.globalAlpha*=easeOut(t/285);
    ctx.translate(cx,cy+drift+(1-settle)*75);
    ctx.rotate((1-settle)*tilt);
    ctx.scale(.90+.10*settle,.90+.10*settle);
    if(port) {
      rr(-492,-301,984,602,38);
      ctx.fillStyle='rgba(12,45,61,.96)';ctx.fill();ctx.lineWidth=5;ctx.strokeStyle='#26727a';ctx.stroke();
      cardFace(it,-471,-280,420,560);
      const lines=wrap(it.d,433,41);
      const baseline=-lines.length*26;
      txt(it.t,212,baseline-56,55,{maxW:445,ow:.115});
      para(it.d,212,baseline+43,433,41,52);
    } else {
      cardFace(it,-180,-240,360,480);
      txt(it.t,0,282,40,{maxW:409,ow:.134});
      para(it.d,0,328,429,26,31);
    }
    ctx.restore();
  });
  ctx.restore();
  if(port && splashMax()>0) {
    const k=-G.splashScroll/splashMax(), h=1440*1440/(1440+splashMax());
    ctx.fillStyle='#143946';rr(SW-29,260,10,1440,5);ctx.fill();
    ctx.fillStyle='#78cfcb';rr(SW-29,260+(1440-h)*k,10,h,5);ctx.fill();
  }
  const w=port?460:440, h=port?100:92, x=(SW-w)/2, y=SH-(port?190:130);
  const held=tpDown(SW/2,y+h/2,w,h);
  const bounce=reduce?0:.02*tpPulse(elapsed-540,325);
  ctx.translate(SW/2,y+h/2);
  ctx.scale(held?.948:1+bounce,held?.948:1+bounce);
  ctx.translate(-SW/2,-y-h/2);
  wideBtn(x,y,w,h,'CONTINUE',leaveSplash,{hot:true});
  ctx.restore();
}

// Registered to the reel well, never to a particular device resolution.
const ceilingText='WIN UP TO 5,000x';
function caption(text,x,y,size,width,color=P.cream){
  txt(text,x,y,size,{maxW:width,fill:color,ow:.115,shadow:.055});
}
function medal(x,y,r,filled,label,focus=false){
  ctx.save();ctx.translate(x,y);
  ctx.lineWidth=4;
  for(const [s,c] of [[1,P.outline],[.88,filled?P.gold:'#5c9399'],[.7,filled?(focus?'#c3432b':'#9d481e'):'#103247']]){
    ctx.fillStyle=c;ctx.beginPath();ctx.arc(0,0,r*s,0,TAU);ctx.fill();
  }
  if(label)caption(label,0,0,r*.97,1.48*r);
  else if(filled)drawImg('feature/fx/star',-r*.63,-r*.63,1.26*r,1.26*r);
  ctx.restore();
}
function route(f){
  const night=G.mode==='fs',r=L.logo,w=r.w,h=r.h;
  tpPanel(r,'ui/logo_plate');
  if(!G.fsInfo){
    const bob=reduce?0:Math.sin(f.now*TAU/4600)*1.5;
    txt(NAMES.game,r.cx,r.cy-.122*h+bob,h*.356,{ow:.13,maxW:w*.81});
    caption(ceilingText,r.cx,r.cy+h*.18,h*.192,w*.72,'#97f9ee');
    return;
  }
  const chips=G.route+(f.phase==='drop'?f.drops.filter((d,i)=>f.t>=845+i*220).length:0);
  if(night){
    const start=r.cx-w*.323,dx=w*.0808;
    caption('NIGHT MAIL   •   PARCEL DROP',r.cx,r.cy-h*.188,h*.204,w*.8);
    ctx.lineWidth=6;ctx.lineCap='round';ctx.strokeStyle='#1a2037';ctx.beginPath();ctx.moveTo(start,r.cy+h*.107);ctx.lineTo(start+8*dx,r.cy+h*.107);ctx.stroke();
    ctx.strokeStyle=P.gold;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(start,r.cy+h*.107);ctx.lineTo(start+Math.max(0,Math.min(8,chips-1))*dx,r.cy+h*.107);ctx.stroke();
    for(let i=0;i<9;i++){
      const gate=(i+1)%3===0;
      medal(start+dx*i,r.cy+h*.107,dx*(gate?.472:.315),chips>i,gate?['3×','5×','10×'][Math.floor(i/3)]:'',gate);
    }
  }else{
    caption('LOCKED HOLD',r.cx,r.cy-h*.125,h*.318,w*.78);
    caption('INTEREST    +1 PER SPIN',r.cx,r.cy+h*.18,h*.196,w*.78,'#a4faf1');
  }
  const a=L.fsA,b=L.fsB;
  function read(r,k,v,ink){
    tpPanel(r);caption(k,r.cx,r.cy-r.h*.192,r.h*.257,r.w*.77,ink);
    caption(v,r.cx,r.cy+r.h*.153,r.h*.4,r.w*.75);
  }
  read(a,'SPIN',G.fsSpinNo+' / '+G.displaySpins,P.gold);
  read(b,night?'MIN STAMP':'WILDS HELD',night?CFG.freeSpins.tiers[G.level]+'×':String(G.sticky.length),P.labelBalance);
}
function flyShip(f,q,big){
  if(reduce)return;
  const size=(big?f.port?525:740:f.port?245:280)*(.91+.16*Math.sin(Math.PI*q));
  const left=-OX/SC,ww=W/SC;
  const x=left+ww+size*.6-(ww+1.2*size)*q;
  const y=big?SH*(.2+.24*Math.sin(Math.PI*q)):L.frame.y+39+Math.sin(q*TAU)*23;
  ctx.save();ctx.translate(x,y);ctx.rotate(big?-.2*Math.cos(q*Math.PI):.05);
  for(let i=0;i<6;i++){
    const u=(q*5+i/6)%1,s=size*(.1+.11*u);
    ctx.globalAlpha=(1-u)*.66;
    drawImg('feature/fx/cloud_puff',size*(.25+.72*u),size*(.08+.08*Math.sin(i*3.4))-s*.5,s,s);
  }
  ctx.globalAlpha=1;drawImg('symbols/h1',-size/2,-size/2,size,size);ctx.restore();
  return [x,y+size*.18];
}
function stampFX(f){
  const u=L.cell, x=L.well.x,y=L.well.y;
  const ship=f.phase==='drop';
  if(f.phase==='trigger')flyShip(f,sat(f.t/1380),true);
  if(ship)flyShip(f,sat(f.t/f.duration),false);
  if(f.phase==='spin'&&f.tease&&!G.slammed){
    const q=sat((f.t-G.reels[4].stop)/700);
    const edge=f.tease.side==='top'?1:-1;
    const px=x+(f.tease.col+.5)*u,py=y+(edge===1?0:4*u);
    if(q>0&&q<1){
      ctx.save();ctx.beginPath();ctx.rect(x,y,5*u,4*u);ctx.clip();
      const k=reduce?0:smooth(q/.32)*(1-smooth((q-.61)/.39));
      drawImg('symbols/scatter',px-u*.46,py+edge*u*(-.45+.37*k)-u*.46,u*.92,u*.92);
      ctx.restore();
    }
  }
  if(ship&&!reduce){
    f.drops.forEach((d,i)=>{
      const impact=580+i*220,q=sat((f.t-impact+485)/485);
      const tx=x+u*(d.col+.5),ty=y+u*(d.row+.5);
      const release=(impact-485)/f.duration,ss=(f.port?245:280)*(.91+.16*Math.sin(Math.PI*release));
      const sx=-OX/SC+W/SC+ss*.6-(W/SC+1.2*ss)*release;
      const sy=L.frame.y+39+Math.sin(release*TAU)*23+.18*ss;
      if(q>0&&q<1){
        ctx.save();ctx.translate(lerp(sx,tx,smooth(q)),lerp(sy,ty,q*q)-48*Math.sin(q*Math.PI));
        const size=u*(.43+.54*q);ctx.rotate((1-q)*-.63);drawImg('symbols/h5',-size/2,-size/2,size,size);
        medal(size*.21,-size*.23,size*.21,true,d.mult+'×',true);ctx.restore();
      }
      const a=sat((f.t-impact)/340);
      if(a>0&&a<1){
        for(let j=0;j<9;j++){
          const angle=j*TAU/9,s=u*.22*(1-a),rad=u*(.18+.58*easeOut(a));
          drawImg(j%2?'feature/fx/star':'feature/fx/paper_scrap',tx+Math.cos(angle)*rad-s/2,ty+Math.sin(angle)*rad-s/2,s,s);
        }
        if(G.route+i<9){
          const p=smooth(a*1.28);
          medal(lerp(tx,L.logo.cx+L.logo.w*((G.route+i)*.0808-.323),p),
            lerp(ty,L.logo.cy+L.logo.h*.107,p)-Math.sin(p*Math.PI)*94,24-p*9,true,'');
        }
      }
    });
  }
  for(const [index,d] of f.stamps.entries()){
    const cx=x+(d.col+.5)*u,cy=y+(d.row+.5)*u;
    const old=f.phase==='interest'&&f.prior.find(a=>a.col===d.col&&a.row===d.row);
    const lag=old?f.t-180-index*13:ship?f.t-580-index*220:9999;
    const k=reduce?0:Math.sin(sat(lag/340)*Math.PI);
    const mult=old&&lag<0?old.mult:d.mult;
    if(old&&!reduce&&lag<460){
      const a=sat((lag+180)/610),s=u*.32*Math.sin(a*Math.PI);
      drawImg('feature/fx/coin',cx+u*.26-s/2,cy-u*(.11+.38*a)-s/2,s,s);
      txt('+1',cx-u*.23,cy-u*(.17+.25*a),u*.21,{alpha:Math.sin(a*Math.PI),ow:.115});
    }
    ctx.save();ctx.translate(cx,cy+u*.275);ctx.scale(1+.18*k,1+.18*k);
    ctx.fillStyle='#281930';rr(-u*.283,-u*.13,u*.566,u*.26,u*.102);ctx.fill();
    ctx.fillStyle=mult>=5?'#ae3225':'#125460';rr(-u*.261,-u*.108,u*.522,u*.216,u*.08);ctx.fill();
    ctx.strokeStyle='#ffba32';ctx.lineWidth=u*.019;ctx.stroke();
    caption(mult+'×',0,0,u*.205,u*.45,'#fff1be');ctx.restore();
  }
}
function unlockSound(){if(G.sound)TP.audio.unlock();}
canvas.addEventListener('pointerdown',unlockSound);
window.addEventListener('keydown',unlockSound);
function toggleSound(){
  if(Q.get('mute')==='1')return;
  G.sound=!G.sound;
  TP.audio.mute(!G.sound);
  if(G.sound)TP.audio.unlock();
}

// Airmail envelope shutter. At 350 ms the paper covers even the letterbox.
function shutter(f){
  const t=f.t, u=t<350?smooth(t/350):1-smooth((t-350)/400);
  if(reduce){dimAll(u);return;}
  const ww=W/SC,hh=H/SC,span=ww+hh*.18+160;
  ctx.save();ctx.translate(SW/2,SH/2);
  ctx.scale(scene.reverse?-1:1,1);
  ctx.translate((t<350?-1:1)*(1-u)*span,0);
  ctx.transform(1,0,-.14,1,0,0);
  ctx.fillStyle='#fff0c2';ctx.fillRect(-span/2,-hh/2,span,hh);
  for(const sign of [-1,1]){
    ctx.save();ctx.scale(sign,1);
    ctx.translate(span/2-44,0);
    ctx.fillStyle='#291c35';ctx.fillRect(-6,-hh/2,52,hh);
    ctx.fillStyle='#ffe7b0';ctx.fillRect(0,-hh/2,36,hh);
    for(let k=-Math.ceil(hh/120)-1;k<=Math.ceil(hh/120);k++){
      ctx.fillStyle=k%2?'#12606a':'#e85432';
      ctx.beginPath();ctx.moveTo(0,k*60);ctx.lineTo(36,k*60+17);ctx.lineTo(36,k*60+61);ctx.lineTo(0,k*60+44);ctx.fill();
    }
    ctx.restore();
  }
  ctx.transform(1,0,.14,1,0,0);
  ctx.beginPath();ctx.moveTo(-span*.55,-hh*.58);ctx.lineTo(0,55);ctx.lineTo(span*.55,-hh*.58);
  ctx.lineWidth=18;ctx.strokeStyle='#d99b57';ctx.stroke();ctx.fillStyle='#ffdf99';ctx.fill();
  ctx.rotate(-.14+.24*(t/750));
  drawImg('symbols/h5',-175,-155,350,350);ctx.restore();
}
function promptCue(y,t){
  const w=orient==='port'?540:490;
  ctx.save();ctx.translate(SW/2,y);
  drawImg('ui/panel',-w/2,-54,w,108);
  txt('TAP TO CONTINUE',0,0,44,{ow:.1});
  if(!reduce)for(const k of [-1,1])drawImg('feature/fx/spark',k*(w/2+27)-16,-16+5*Math.sin(t/180),32,32);
  ctx.restore();
}
function fullScene(key){
  const im=I(key);
  if(!im)return;
  const width=W/SC,height=H/SC;
  const scale=Math.max(width/im.width,height/im.height);
  const w=im.width*scale,h=im.height*scale;
  ctx.drawImage(im,(SW-w)/2,(SH-h)/2,w,h);
}
function boarding(f){
  const hidden=f.isHidden,port=f.port;
  const s=port?SW/1190:SW/1600;
  const u=reduce?1:easeOutBack(f.t/410);
  if(hidden){
    if(port)fullScene('bg/bg_hidden_port');
    else fullScene('feature/hidden_reveal');
    dimAll(.58*sat(f.t/250));
  }else if(port){
    fullScene('bg/bg_bonus_port');
    dimAll(.32);
  }else {
    dimAll(.86);
    drawImg('feature/bonus_intro',0,0,SW,SH);
  }
  ctx.save();
  ctx.translate(SW/2,port?SH*.46:SH/2);
  ctx.scale(s*u,s*u);
  if(hidden||port)drawImg('ui/logo_plate',-575,-199,1150,398);
  const motion=reduce?0:Math.sin(f.t/230);
  const size=(hidden||port?315:245)+7*motion;
  ctx.save();ctx.translate(0,hidden||port?-265:-238);ctx.rotate(.035*motion);
  drawImg(hidden?'symbols/hidden':'symbols/scatter',-size/2,-size/2,size,size);
  ctx.restore();
  txt(hidden?NAMES.hidden:NAMES.bonus,0,-87,55,{ow:.1,maxW:790,fill:['#c7fffa','#65d4cf']});
  txt(f.spins+' FREE SPINS',0,0,112,{maxW:886,ow:.105});
  caption(hidden?'Locked wilds earn +1× each spin they stay.':'1–3 parcel wilds per spin. Stamps add on a line.',0,82,40,837);
  caption(ceilingText,0,hidden||port?239:163,49,674,P.gold);
  ctx.restore();
  if(f.t>360)promptCue(port?SH*.72:SH*.877,f.t);
}
function vault(f){
  const t=f.t,k=reduce?1:easeOutBack((t-235)/640);
  dimAll(.92*sat(t/300));
  if(t<235)return;
  if(f.port){fullScene('bg/bg_hidden_port');dimAll(.46);}
  const scale=(.60+.40*k)*(f.port?SW/1240:SW/1600);
  ctx.save();ctx.translate(SW/2,SH*.5);ctx.scale(scale,scale);
  drawImg('feature/hidden_reveal',-800,-450,1600,900);
  if(t>=490){
    const pop=reduce?1:easeOutBack((t-490)/390);
    ctx.save();ctx.translate(0,-270);ctx.scale(pop,pop);
    txt(NAMES.hidden,0,0,136,{ow:.115,maxW:1090});ctx.restore();
  }
  if(!reduce)for(let n=0;n<32;n++){
    const q=sat((t-360-n*19)/1230),angle=n*2.4;
    const x=Math.cos(angle)*630*q,y=110-Math.sin(angle)*345*q-540*q*(1-q);
    const w=Math.sin(q*Math.PI)*60;
    drawImg('feature/fx/'+(n%3?'star':'coin'),x-w/2,y-w/2,w,w);
  }
  ctx.restore();
  if(!reduce){ctx.fillStyle='rgba(255,248,221,'+(.81*(1-sat((t-235)/210)))+')';ctx.fillRect(-OX/SC,-OY/SC,W/SC,H/SC);}
}
function drawWell(f){
  const b=L.well;
  ctx.fillStyle='#102638';ctx.fillRect(b.x-2,b.y-2,b.w+4,b.h+4);
  drawImg('ui/reel_bg',b.x,b.y,b.w,b.h);
  for(let i=0;i<5;i++){
    const x=b.x+i*L.cell;
    if(i%2){ctx.fillStyle='#000a1b32';ctx.fillRect(x,b.y,L.cell,b.h);}
    if(i){ctx.fillStyle='#6edcd922';ctx.fillRect(x,b.y,2,b.h);}
  }
  TP.reels(f);
  if(f.phase==='spin'&&!reduce){
    for(let i=0;i<5;i++){
      const elapsed=f.t-f.reels[i].stop;
      if(elapsed<0||elapsed>200)continue;
      const q=elapsed/200;
      ctx.save();ctx.globalAlpha=.58*(1-q);
      for(const side of [-1,1]){
        const s=L.cell*(.11+.23*q);
        const x=b.x+(i+.5+side*(.13+q*.24))*L.cell;
        drawImg('feature/fx/cloud_puff',x-s/2,b.y+b.h-s*(.68+.38*q),s,s);
      }
      ctx.restore();
    }
  }
  drawImg('ui/reel_frame',L.frame.x,L.frame.y,L.frame.w,L.frame.h);
  // Trim covers meet the exact aperture when the border width changes with aspect.
}
function renderMotion(f){
  drawBg();
  TP.ambient(f);
  // The mobile crop can lose the original walkway. Anchor the host
  // to a separate dock extension, independent of the background's aspect.
  const m=L.mascot;
  ctx.save();
  ctx.translate(m.cx-.082*m.size,m.feetY);
  if(f.port){
    const wood=(points,fill,stroke='#291c35',line=6)=>{
      ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));
      ctx.closePath();ctx.fillStyle=fill;ctx.fill();ctx.lineJoin='round';ctx.strokeStyle=stroke;ctx.lineWidth=line;ctx.stroke();
    };
    const right=SW/2+W/SC/2-m.cx+.082*m.size+65;
    wood([[-124,49],[right,45],[right,105],[12,86]],'#523038');
    wood([[-146,14],[right,14],[right,68],[-146,68]],'#995435');
    wood([[-146,14],[-90,-44],[right,-44],[right,14]],'#dc8b50');
    for(let k=0;k<4;k++){
      const x=-68+k*110;
      ctx.beginPath();ctx.moveTo(x,64);ctx.lineTo(x,17);ctx.lineTo(x+49,-41);
      ctx.strokeStyle='#663334';ctx.lineWidth=5;ctx.stroke();
    }
    for(const x of [-119,144]){
      wood([[x-19,11],[x+19,11],[x+19,72],[x-19,72]],'#12606a');
      ctx.beginPath();ctx.arc(x,40,10,0,TAU);ctx.fillStyle='#ffb635';ctx.fill();ctx.stroke();
    }
  }
  ctx.fillStyle='#21112899';ctx.beginPath();ctx.ellipse(0,-4,m.size*.27,m.size*.039,0,0,TAU);ctx.fill();
  ctx.restore();
  TP.host(f);
  drawWell(f);route(f);drawHud();drawButtons();stampFX(f);
  if(f.phase==='trigger'){
    const cells=f.triggerCells;
    if(!reduce)for(const [x,y] of cells){
      const q=easeOut(sat(f.t/820)), size=L.cell*(.6+q*.46);
      ctx.save();ctx.globalAlpha=Math.sin(q*Math.PI);
      const cx=L.well.x+(x+.5)*L.cell,cy=L.well.y+(y+.5)*L.cell;
      drawImg('feature/fx/spark',cx-size/2,cy-size/2,size,size);ctx.restore();
    }
  }
  if(f.phase==='reveal')vault(f);
  if(f.phase==='intro'){
    ctx.save();ctx.globalAlpha=reduce||f.isHidden?1:sat(f.t/180);boarding(f);ctx.restore();
  }
  ctx.save();
  if(f.phase==='outro'){ctx.globalAlpha=reduce?1:sat(f.t/160);dimAll(.76);}
  TP.awards(f);ctx.restore();
  drawToast();
  if(G.menu){
    const k=reduce?1:easeOutBack((NOW-G.menu.t0)/265);
    ctx.save();ctx.translate(SW/2,SH/2);ctx.scale(.88+.12*k,.88+.12*k);ctx.translate(-SW/2,-SH/2);
    if(G.menu.type==='menu')drawMenu();else if(G.menu.type==='buy')drawBuy();else drawAuto();
    ctx.restore();
  }
  if(G.splash)drawSplash();
  if(scene?.phase==='wipe')shutter({...f,t:elapsed()});
  if(DEBUG)drawDebug();
}
function frame(t){
  NOW=t;runTimers();updateScene();
  hits.length=0;mhits.length=0;
  ctx.setTransform(DPR,0,0,DPR,0,0);
  ctx.save();ctx.translate(OX,OY);ctx.scale(SC,SC);
  const f=frameInfo();
  if(!reduce&&f.phase==='reveal'&&f.t<300)ctx.translate(6*Math.cos(f.t*.17),6*Math.sin(f.t*.11));
  if(!reduce&&f.phase==='win'&&['mega','epic','max'].includes(f.tier)){
    const shock=dt=>dt<0?0:1-sat(dt/225);
    const amp=Math.max(shock(f.t-505),shock(f.t-f.end))*(f.tier==='max'?12:7);
    ctx.translate(amp*Math.cos(f.t*.12),amp*Math.sin(f.t*.18));
  }
  TP.audio.frame(f);
  renderMotion(f);
  ctx.restore();
  G.visual={phase:f.phase,t:f.t,tier:f.tier,count:f.count,pose:f.pose,stamp:t,cost:performance.now()-t};
  requestAnimationFrame(frame);
}
window.__game.spin=pressSpin;
window.__game.skipSplash=()=>{if(!scene)G.splash=false;};
window.__game.setForce=k=>{G.force=k;};
window.__game.openMenu=()=>{if(!G.busy)G.menu={type:'menu',tab:0,t0:NOW};};
window.__game.buy=()=>{if(!G.ante&&!G.busy){G.menu=null;return baseSpin({buy:true});}};
G.missing=MISSING;
async function boot(){
  resize();window.addEventListener('resize',resize);
  const bar=document.querySelector('progress');
  let n=0;
  await Promise.all([document.fonts.load("48px 'Lilita One'").catch(()=>{})].concat(ASSET_LIST.map(async k=>{
    await loadImg(k);if(bar)bar.value=++n/ASSET_LIST.length;
  })));
  post();
  if(MISSING.length)console.warn('Missing images',MISSING);
  document.getElementById('load')?.remove();
  if(Q.get('nosplash')==='1')G.splash=false;
  G.bootAt=NOW=performance.now();G.ready=true;
  requestAnimationFrame(frame);
}
let pointerDown=false;
canvas.addEventListener('pointerdown',()=>{pointerDown=true;});
window.addEventListener('pointerup',()=>{pointerDown=false;});
window.addEventListener('pointercancel',()=>{pointerDown=false;drag=null;});
boot();
})();

