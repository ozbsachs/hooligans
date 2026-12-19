/* TAILWIND POST - rendering, input, state machine. Canvas 2D, no libraries. */
(function () {
'use strict';
const CFG = window.CFG, M = window.MATH, P = CFG.palette, NAMES = CFG.names;
Object.assign(NAMES,{game:'TAILWIND POST',bonus:'NIGHT MAIL',hidden:'LOCKED HOLD',ante:'ANTE'});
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
const fmt = n => window.STK && STK.live ? STK.fmt(n) : n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

/* ------------------------------------------------------------------ assets */
const MISSING = [];
const IMG = {};            // key -> drawable (canvas scaled down) or null

const symKeys = [];
CFG.symbols.forEach(s=>{
  symKeys.push('symbols/'+s);
  if(['h2','h3','h5','scatter','hidden'].includes(s))symKeys.push('symbols/'+s+'_body','symbols/'+s+'_detail');
});
const artSets=['base','night','hold'];
const layers=artSets.flatMap(name=>[
  ...['wide','tall'].flatMap(view=>['far','mid','near'].map(z=>'world/'+name+'-'+view+'-'+z)),
  'world/'+name+'-ship','world/'+name+'-cloud',
  ...Array.from({length:9},(_,i)=>'board/'+name+'-'+i)
]);
const staticArt = [].concat(
  ['board/badge','actor/keys','reels/acting','type/ornaments',
   'show/slab','show/courier','show/reserve','show/parcel','show/jackpot','show/cloudbank','show/crossing','show/depot'],
  ['mascot/mascot_body','mascot/mascot_head','mascot/mascot_tail','mascot/mascot_scarf'],
  ['_blank-square','buyh','icon_spin','icon_turbo','icon_auto','icon_minus','icon_plus','icon_menu','icon_sound','icon_ante_on','icon_ante_off'].map(id=>'ui/kit/'+id),
  ['feature/fx/coin','feature/fx/spark','feature/fx/star','feature/fx/cloud_puff','feature/fx/paper_scrap']);
const ASSET_LIST = [].concat(symKeys,layers,staticArt).map(key=>key==='world/night-wide-mid'?key+'-v2':key);
const TRACE=[];
function loadImg(key) {
  return new Promise(res => {
    const im = new Image();
    im.onload = () => {
      
      let out = im;
      // pre-shrink big sprites in steps so they stay crisp when drawn small
      if (key.startsWith('symbols/') || key.startsWith('ui/kit/') || key.startsWith('mascot/')) {
        const maxS = key.startsWith('mascot/') ? 1024 : key.startsWith('symbols/') ? 512 : 360;
        if (im.width > maxS) {
          const c = document.createElement('canvas'); c.width = maxS; c.height = Math.round(im.height * maxS / im.width);
          const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(im, 0, 0, c.width, c.height); out = c;
        }
      }
      // Subdue the distant hard metal in the copper room without softening the reels.
      if(/^world\/hold-.*-(mid|far)$/.test(key)){
        const c=document.createElement('canvas');
        c.width=Math.round(im.width*.60);c.height=Math.round(im.height*.60);
        const cx=c.getContext('2d');cx.imageSmoothingQuality='high';
        cx.drawImage(im,0,0,c.width,c.height);out=c;
      }
      IMG[key] = out; res();
    };
    im.onerror = () => { IMG[key] = null; MISSING.push(key); TRACE.push(key+" to fallback or omitted layer: WebP load error"); res(); };
    const file=key==='actor/keys'?'actor/keys-v2':key.replace(/^symbols\/(l[1-5])$/,'type/$1');
    im.src='assets/v3/'+file+'.webp';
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
  DPR = Math.min(Math.max(window.devicePixelRatio || 1,innerWidth<=500?2:1), 3, 2700/innerHeight, 3200/innerWidth);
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
  // Positions are in canvas units. Keep CSS-pixel minimums independent of DPR.
  const l={o,SW,SH,btn:{},hud:{},rects:{},seams:[]}, px=1/SC;
  const mx=SW/2, vw=SW, vh=SH, left=0, top=0;
  const bottom=top+vh, port=o==='port';
  const replay=Q.get('replay')==='true'||Q.get('replay')==='1';
  // The Stake paragraph is centered above the game. Reserve up to three
  // wrapped lines on short displays and four on phones when replay is active.
  const gutter=replay?Math.max(0,Math.min(vh*.245,(H<=500?54:W<560?145:98)*px)-OY*px):0;
  const y0=top+gutter, space=bottom-y0;
  const btn=(id,cx,cy,s)=>{
    l.btn[id]={id,cx,cy,s};l.rects['btn:'+id]=box(cx,cy,s,s);
  };
  function hud(id,cx,cy,w,h){
    l.hud[id]=box(cx,cy,w,h);l.rects['hud:'+id]=l.hud[id];
  }
  function board(y,k){
    l.frame=box(mx,y+460*k,1024*k,920*k);
    l.well=box(mx,y+470*k,920*k,736*k);
    l.plaque=box(mx,y+48*k,360*k,50*k);
    l.cell=184*k;l.T=52*k;
  }
  // v9 F2 D4: short landscape (a phone on its side, a tiny embed) gets a slim control bar so the reels get the height.
  const sh=!port&&H<420;l.short=sh;
  const minKey=(sh?17:32)*px;
  if(!port){
    const short=W<540;
    const barCss=sh?clamp(H*.2,42,64):0;
    const gap=sh?Math.max(2*px,6):Math.max(3*px,8);
    const barH=sh?barCss*px:Math.max(76*px,156);
    const panelH=sh?barH*.9:Math.max(76*px,134);
    const menuH=sh?barH*.46:Math.max(34*px,70);
    const buy=sh?barH*.78:Math.max(37*px,114);
    const spin=sh?barH:Math.max(52*px,156);
    const panelW=Math.min(vw-2*gap-buy-spin-menuH-3*gap,Math.max(short?252*px:342*px,536));
    const whole=panelW+buy+spin+menuH+3*gap;
    const x=mx-whole/2, y=bottom-Math.max(3*px,12)-barH/2;
    const barTop=y-barH/2;
    btn('buy',x+buy/2,y,buy);
    l.panel=box(x+buy+gap+panelW/2,y,panelW,panelH);
    btn('spin',x+whole-menuH-gap-spin/2,y,spin);
    btn('turbo',x+whole-menuH/2,y-(menuH+gap*.62)/2,menuH);
    btn('auto',x+whole-menuH/2,y+(menuH+gap*.62)/2,menuH);
    const border=Math.max(7,2*px), k=Math.min((barTop-y0-border*2)/920,vw*.546/1024);
    board((y0+barTop-920*k)/2,k);
    const wing=vw/2-l.frame.w/2, badgeW=Math.min(366,wing*.84);
    const ax=left+wing*.5, badgeH=badgeW*.526;
    l.logo=box(ax,y0+Math.max(24,space*.058)+badgeH/2,badgeW,badgeH);
    const headBottom=l.logo.y+badgeH, clear=barTop-headBottom;
    const countGap=Math.min(Math.max(11,3*px),clear*.056);
    const countW=Math.min(wing*.92,Math.max(badgeW*.79,96*px));
    const countH=Math.min(Math.max(106,41*px),(clear-3*countGap)/2);
    const firstGap=Math.min(Math.max(countGap,27),clear-2*(countH+countGap));
    l.fsA=box(ax,headBottom+firstGap+countH/2,countW,countH);
    l.fsB=box(ax,l.fsA.cy+countH+countGap,countW,countH);
    const inner=mx+l.frame.w/2, keyRight=x+whole;
    const raised=keyRight>inner-25*k;
    const edge=raised?inner-44*k:Math.max(inner-44*k,keyRight+5);
    const size=Math.min((mx+vw/2-edge-22)/.9,558,space*.56,barTop-y0-26);
    l.mascot={cx:edge+.392*size,feetY:raised?barTop-22:bottom-91,size};
  }else{
    // As in style A: one score slab, then H, spin, speed stack and courier.
    // v9 F2 D3: a tall phone is letterboxed top and bottom, so lay out on the whole visible height.
    const vTop=-OY*px, vBot=SH+OY*px;
    const topPad=replay?Math.min(vh*.245,(H<=500?54:W<560?145:98)*px):0;
    const py0=vTop+topPad, pspace=vBot-py0;
    const w=Math.min(vw*.933,1110), h=Math.max(76*px,210);
    const k=Math.min((pspace-h-38)/1600,(vw-22)/1024,1.16);
    // The ledge the courier stands on sits at .946 of the painted scene; this is where it falls when the art keeps its proportions.
    const cc=(1-.946)/.946, foot=(vBot+cc*vTop)/(1+cc);
    const belowHead=py0+920*k+25+h+18;
    const sMax=Math.min(700,vw*.64), sFit=hd=>(foot-belowHead-hd-40)/.96;
    const tall=Math.min(sMax,sFit(350))>=470;
    const header=tall?clamp(foot-(.96*sMax+40)-belowHead,350,470):(pspace-h-920*k)*.41;
    l.tall=tall;
    board(py0+header,k);
    const logoW=Math.min(vw*.445,header*(tall?1.5:1.57),500);
    l.logo=box(mx,tall?py0+header-158:py0+header/2,logoW,logoW*.526);
    const gapC=tall?16:18, countW=tall?Math.min(300,(vw-logoW-2*gapC-40)/2):Math.min(243,(vw-logoW)*.43);
    l.fsA=box(mx-logoW/2-gapC-countW/2,l.logo.cy,countW,tall?Math.min(Math.max(136,44*px),header*.6):Math.min(Math.max(112,41*px),header*.69));
    l.fsB=box(mx+logoW/2+gapC+countW/2,l.logo.cy,countW,l.fsA.h);
    l.panel=box(mx,l.frame.y+l.frame.h+25+h/2,w,h);
    const lower=l.panel.y+h, footH=vBot-lower;
    if(tall){
      // Big courier on the right, the controls stacked on the left, nothing under the reels left empty.
      const S=Math.min(sMax,sFit(header)), cx=vw-20-.5005*S;
      const envL=cx-.3985*S, availW=envL-14-22, ft=lower+18;
      const u=Math.min(1.05,availW/450,(foot-ft-12)/512);
      const x0=22+(availW-450*u)/2, top0=foot-8-512*u;
      btn('spin',x0+150*u,top0+150*u,300*u);
      btn('turbo',x0+386*u,top0+150*u-72*u,128*u);
      btn('auto',x0+386*u,top0+150*u+72*u,128*u);
      btn('buy',x0+150*u,top0+322*u+95*u,190*u);
      l.mascot={cx,feetY:foot,size:S};
    }else{
      const unit=Math.min(w/1000,(footH-28)/315);
      const y=lower+footH*.49;
      btn('buy',mx-387*unit,y,206*unit);
      btn('spin',mx-111*unit,y,274*unit);
      btn('turbo',mx+120*unit,y-71*unit,128*unit);
      btn('auto',mx+120*unit,y+71*unit,128*unit);
      l.mascot={cx:mx+345*unit,feetY:y+148*unit,size:360*unit};
    }
  }
  const p=l.panel, cut=p.w<314*px;
  const end=p.x+p.w, rim=p.h*.15, a=p.x+rim, b=end-rim;   // content stays inside the painted gold rim line
  const aux=Math.max(minKey,p.h*.38), ante=cut?Math.max(minKey,(sh?22:36)*px):Math.min(p.h*.74,p.w*.127);
  const spacer=p.h*.032;
  btn('menu',a+aux/2,p.cy-aux/2-spacer*.5,aux);
  btn('sound',a+aux/2,p.cy+aux/2+spacer*.5,aux);
  const start=a+aux+spacer;
  l.seams.push(start);
  l.compact=cut;
  l.labelSize=Math.max((sh?9.5:13.5)*px,p.h*.176);
  function slider(x1,x2,y,s){
    btn('minus',x1+s/2,y,s);btn('plus',x2-s/2,y,s);
    l.slider=box((x1+x2)/2,y,x2-x1-2*s,s);
    l.rects.slider=l.slider;
  }
  if(cut){
    const w=b-start, cy=p.cy-p.h*.21, h=p.h*.386;
    hud('bal',start+w*.19,cy,w*.38,h);
    hud('bet',start+w*.54,cy,w*.32,h);
    hud('win',start+w*.85,cy,w*.30,h);
    const y=p.cy+p.h*.213;
    btn('ante',b-ante/2,y,Math.max(minKey,ante*.89));
    slider(start,b-ante-spacer,y,minKey);
  }else{
    const anteX=b-ante-spacer, available=anteX-start;
    const step=Math.max(minKey,p.h*.26);
    const betW=Math.max(available*.368,step*3.34);
    const balW=(available-betW)*.583, winW=available-betW-balW;
    const bx=start+balW;
    l.seams.push(bx,bx+betW,anteX);
    const h=p.h*.81;
    hud('bal',start+balW/2,p.cy,balW,h);
    hud('bet',bx+betW/2,p.cy-p.h*.195,betW,p.h*.395);
    hud('win',anteX-winW/2,p.cy,winW,h);
    btn('ante',b-ante/2,p.cy,ante);
    slider(bx,bx+betW,p.cy+p.h*.216,step);
  }
  l.rects.well=l.well;l.rects.frame=l.frame;l.rects.logo=l.logo;
  // Envelope of all four full poses plus the scarf's animated tip.
  const m=l.mascot;
  const full=l.hostEnvelope=box(m.cx+.051*m.size,m.feetY-.48*m.size,.899*m.size,.96*m.size);
  // The brass rail is painted in front of the courier. Keep the exposed
  // portion in rects and the complete drawing bounds for pose-sweep QA.
  const cover=port?0:Math.max(0,l.frame.x+l.frame.w-full.x);
  l.rects.mascot=box(full.cx+cover/2,full.cy,full.w-cover,full.h);
  return l;
}
/* ------------------------------------------------------------------ text */
function txt(s, x, y, size, o) {
  o = o || {}; if (window.STK) s = STK.text(s);
  ctx.save();
  if(TP.letter(ctx,String(s),x,y,size,o)){ctx.restore();return;}
  let sz = size;
  ctx.font = sz + 'px ' + FONT;
  if (o.maxW) { const w = ctx.measureText(s).width; if (w > o.maxW) { sz = size * o.maxW / w; ctx.font = sz + 'px ' + FONT; } }
  ctx.textAlign = o.align || 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.miterLimit = 2;
  if (o.alpha != null) ctx.globalAlpha *= o.alpha;
  const ow = (o.ow != null ? o.ow : 0.2) * sz;
  const sh = (o.shadow != null ? o.shadow : 0.07) * sz;
  if (sh > 0) { ctx.strokeStyle = P.shadow; ctx.lineWidth = ow * 1.45; ctx.strokeText(s, x, y + sh); }
  ctx.strokeStyle = o.outline || P.outline; ctx.lineWidth = ow * 1.45; ctx.strokeText(s, x, y);
  const numeric=!o.plain&&/\d/.test(s)&&!/[a-z]{4,}/i.test(s)&&sz>=25;
  if(numeric){
    ctx.lineWidth=Math.max(1,sz*.051);ctx.strokeStyle='#9C4727';ctx.strokeText(s,x,y+sz*.035);
    ctx.lineWidth=sz*.027;ctx.strokeStyle='#FFF3CE';ctx.strokeText(s,x,y-sz*.012);
  }
  let fill = o.fill;
  if(numeric){
    const face=ctx.createLinearGradient(x,y-sz*.39,x,y+sz*.38);
    ['#fffaf0','#fff5c8','#ffe08c','#ffbe45','#ff9632'].forEach((c,i)=>face.addColorStop([0,.34,.53,.54,1][i],c));
    fill=face;
  }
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
  o = o || {}; if (window.STK) s = STK.text(s); const lines = wrap(s, maxW, size);
  lines.forEach((ln, i) => txt(ln, x, y + i * lh, size, Object.assign({ plain: true, ow: 0.14, shadow: 0.05, fill: ['#ffffff', '#e8efff'] }, o)));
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
  shake: 0, flash: 0, force: Q.get('force') || null, splash: true, dimWell: 0,
  mult: 1, multPop: 0, particles: [], timers: [], tag: ''
};
window.__game = G;
const curBet = () => CFG.bets[G.betIdx];
const spinCost = () => curBet() * (G.ante ? CFG.anteCost : 1);
const TM = () => CFG.timings[G.speed];

/* timers (frame-driven so they follow the same clock as drawing) */
function wait(ms) { return new Promise(res => G.timers.push({ t: NOW + ms, res })); }
function runTimers() { for (let i = G.timers.length - 1; i >= 0; i--) if (G.timers[i].t <= NOW) { const r = G.timers[i].res; G.timers.splice(i, 1); r(); } }
function toast(s) { if (window.STK) s = STK.text(s); G.toast = { s, until: NOW + 1800, t0: NOW }; }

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
  if(scene.skipped||elapsed()>=scene.end)return;
  const target=Math.max(scene.end,scene.duration-650*scene.rate);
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
  let sc=0,stop=fast?510:1050,teaseDelay=0;
  G.reels=visible.map((col,c)=>{
    const anticStart=!fast&&sc===2?stop:null;
    if(anticStart!=null&&!teaseDelay)teaseDelay=2030/(5-c);
    if(c)stop+=fast?28:anticStart==null?180:teaseDelay;
    sc+=col.filter(i=>i===M.IDX.scatter).length;
    return {start:fast?0:c*80,stop,bounce:140,squash:200,overshoot:.07,anticStart};
  });
  G.tease=!fast&&!reduce&&sc===2&&G.mode==='base'?(grid.__tease!==undefined?grid.__tease:M.adjacent(grid)):null;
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
  const x=total/bet, inFeature=G.mode!=='base';
  const capped=!!ev.capped||x>=CFG.maxWinX;
  let tier=capped?'max':x>=CFG.epicWinX?'epic':x>=CFG.megaWinX?'mega':x>=CFG.bigWinX?'big':x>=CFG.popWinX?'nice':'small';
  // Feature spins: a full takeover only from BIG up. Smaller wins read as "WIN $x" in the plaque.
  // v10 H1: inside a feature a full takeover only from MEGA up, and only when it outranks every takeover already shown this feature (the MAX WIN cap is untouched).
  let demoted=false;
  // v12 J1: a bought feature earns a full takeover only once the round total so far exceeds the price paid; below it the spin stays a plaque line.
  const buyLow=!!G.buyMode&&Object.hasOwn(M.buyModes,G.buyMode)&&!capped&&Math.round((accumBase+total)*100)/100<=Math.round(M.buyModes[G.buyMode]*bet*100)/100;
  const buyPeak=buyLow&&inFeature&&x>=CFG.bigWinX;   // v15: a big spin in a bought feature gets the compact NICE WIN plate, never a takeover, while the round is below its price
  if(buyPeak)tier='nice';
  else if(buyLow&&(tier==='big'||tier==='mega'||tier==='epic')){tier='small';demoted=true;}
  if(buyLow&&inFeature&&!buyPeak&&tier==='nice')tier='small';
  if(inFeature&&!capped&&!buyLow){
    if(G.featFor!==G.fsInfo){G.featFor=G.fsInfo;G.featTop=0;}
    const rk={mega:3,epic:4}[tier]||0;
    if(rk>G.featTop)G.featTop=rk;
    else{demoted=tier==='big'||tier==='mega'||tier==='epic';tier='small';}
  }
  const grand=tier!=='small'&&tier!=='nice';
  // MAX WIN: slow award clock so each tier step gets about 0.75 s, then a 2.5 s roll to the cap and a 3.5 s hold.
  const maxSlow=capped&&!reduce, mr=0.55;
  const end=maxSlow?2040+Math.round(2500*mr):{small:demoted?650:350,nice:1000,big:2050,mega:2350,epic:2630,max:3100}[tier];
  // The capped spin's banner shows the capped ROUND total, never the last spin's own win.
  const cap=Math.round(CFG.maxWinX*bet*100)/100;
  const amount=capped?Math.max(total,cap):total;
  const dur=maxSlow?end+Math.round(3500*mr)+220:grand?end+1550:tier==='nice'?1750:demoted?1500:inFeature?700:1200;   // v12 J1: a plain feature-spin win holds 0.7 s, not 1.2 s, once the lines have drawn
  // Feature banners play faster so none holds the screen for more than about 2.2 s (the MAX WIN banner is exempt).
  const rate=maxSlow?mr:inFeature&&grand?Math.max(speed(),dur/2200):speed();
  // Count-up keyframes: the banner rank can never sit below the tier the shown amount belongs to.
  const thr=[0,CFG.popWinX,CFG.bigWinX,CFG.megaWinX,CFG.epicWinX,CFG.maxWinX];
  const target={nice:1,big:2,mega:3,epic:4,max:5}[tier]||0;
  let pts=null;
  if(target&&maxSlow){
    // The banner counts the ROUND total from where it stood before this spin up to the cap.
    // v9 D1: the spin's own win lines already played in their own scene; the banner now counts the round up from 0 through every tier.
    // v12 J1: the banner starts at once (lead 0) at the round total from before this spin and climbs through every tier above it, one step each ~430 ms, to the cap.
    const b0=Math.min(accumBase,amount);
    pts=[[0,b0]];
    let last=b0,n=0;
    for(const r of [2,3,4])if(thr[r]*bet>b0+.004){n++;pts.push([n*430,thr[r]*bet]);last=thr[r]*bet;}
    pts.push([(n+1)*430,last+(amount-last)*.3]);
    pts.push([end,amount]);
  }else if(target){
    pts=[[0,capped?Math.min(accumBase,amount):0]];
    if(reduce)pts.push([400,amount]);
    else for(let r=1;r<=target;r++)pts.push([400+(r>1?[0,0,380,790,1210,1640][r]:0),Math.min(amount,thr[r]*bet)]);
    pts.push([Math.max(end,pts[pts.length-1][0]+200),amount]);
  }
  G.lastWinT=NOW;
  // v9 D1: a capped spin first plays its OWN win lines at its own amount (HUD WIN counts the spin's win), then the MAX WIN banner.
  if(capped){
    pose('win');G.bannerAmt=-1;
    // v12 J1: the plaque shows this spin's own win while HUD WIN holds the round total from before the spin (holdHud); no pause before the banner.
    await play('win',reduce?800:1100,{
      tier:'small',amount:total,base:accumBase,begin:0,end:reduce?200:800,pts:null,capped:false,holdHud:true,
      wins:ev.wins,scatterCells:ev.scatterWin?ev.scatterCells:noCells
    },speed());
    G.winShown=accumBase;
  }
  pose(grand?'bigwin':'win');
  const sp={
    tier,amount,base:accumBase,begin:grand?450:tier==='nice'?400:0,end,pts,capped,lead:maxSlow?0:400,
    wins:capped?noCells:ev.wins,scatterCells:capped?noCells:ev.scatterWin?ev.scatterCells:noCells
  };
  // v8 D4: knots that map scene time to the banner clock so the rank (label) follows the amount shown.
  if(target&&!reduce){
    const cuts=[0,0,380,790,1210,1640],L0=sp.lead;sp.warp=[];
    for(let r=1;r<=target;r++){
      let tc=dur;
      for(let q=0;q<=dur;q+=4)if(winCount(sp,q)>=Math.min(thr[r]*bet,amount)-.004){tc=q;break;}
      sp.warp.push([Math.max(L0,tc),L0+cuts[r]]);
    }
    // entering above NICE: start 130 ms into that rank so the previous-rank ghost of the rank-up spring is not drawn
    for(let i=sp.warp.length-1;i>0;i--)if(sp.warp[i][0]<=L0){sp.warp[i][1]+=130;break;}
  }
  G.bannerAmt=target&&!(inFeature&&tier==='small')?amount:-1;
  await play('win',dur,sp,rate);
  G.winShown=capped?amount:Math.round((accumBase+total)*100)/100;
  if(addBalance)G.balance+=total;
  return total;
}
function winCount(s,t){
  const p=s.pts;
  if(!p){const k=sat((t-s.begin)/(s.end-s.begin));return s.amount*(1-(1-k)**2);}
  if(t<=0)return p[0][1];
  for(let i=1;i<p.length;i++){
    if(t<=p[i][0]){
      const u=sat((t-p[i-1][0])/(p[i][0]-p[i-1][0]));
      return lerp(p[i-1][1],p[i][1],i===p.length-1?1-(1-u)**2:u);
    }
  }
  return s.amount;
}
function triggerCells(reason){
  const list=[];
  G.shown.forEach((col,c)=>col.forEach((id,r)=>{
    // symbol: the 3 locked parcels (reels 1, 3, 5); wilds: the wilds on reels 2-4 plus the tickets; five / Night Mail: the tickets.
    if(reason==='symbol'?id==='hidden':id==='scatter'||(reason==='wilds'&&id==='wild'&&c>=1&&c<=3))list.push([c,r]);
  }));
  return list;
}
function wipe(fn,reverse=false){return play('wipe',750,{fn,reverse,swapped:false},1);}
function leaveSplash(){if(!scene&&G.splash)wipe(()=>{G.splash=false;});}
async function feature(hidden,bet,reason,src){
  const baseWin=G.winShown, baseX=baseWin/bet;
  if(baseX>=CFG.maxWinX){G.balance+=baseWin;return;}   // v9 D2: the trigger-spin win is credited with the round, not before the feature
  const cfg=hidden?CFG.hiddenBonus:CFG.freeSpins;
  G.pres=null;pose('bonus');
  await play('trigger',1380,{triggerCells:triggerCells(reason),reason:hidden?reason:null});
  if(hidden)await play('reveal',2450,{},1);
  pose('bonus');
  const baseShown=G.shown.map(c=>c.slice());G.bannerAmt=-1;   // v8 D4: the round's own trigger-spin grid, restored when the base game returns
  await play('intro',Infinity,{hidden,spins:cfg.spins},1);
  const st=src?src.start(baseX):hidden?M.hiddenStart(baseX):M.fsStart(baseX);
  if(!hidden&&G.buyMode==='SUPER'&&!(window.STK&&STK.live))M.upgradeRoute(st);
  await wipe(()=>{
    G.mode=hidden?'hidden':'fs';G.bgKey=hidden?'hidden':'bonus';
    G.fsInfo=st;G.route=st.collected||0;G.level=st.level||0;G.winShown=baseWin;G.tease=null;
    G.fsSpinNo=1;G.sticky=[];G.newSticky=[];G.stamps=[];G.displaySpins=cfg.spins;
    // v8 D4: the math locks nothing before spin 1 (hold starts with an empty lock list), so the trigger wilds, tickets and parcels are not carried onto the first Locked Hold board.
    if(hidden)G.shown=G.shown.map((col,c)=>col.map((id,r)=>id==='wild'||id==='scatter'||id==='hidden'?'l'+(1+(c*2+r*3)%5):id));
  });
  if(!hidden&&isSuper()){G.superOpen=NOW;mood({sup:true,sting:mood().sting+1,chips:G.route});if(!reduce)await wait(1700);}   // v9 F3 D6: Super's head-start beat before spin 1
  while(st.left>0&&!st.capped){
    G.fsSpinNo=st.done+1;
    if(!hidden)mood({tens:Math.max(0,4-(G.displaySpins-st.done)),chips:G.route});   // v9 F3 D5: the last three spins lean forward
    const carry=baseWin+st.total;   // the HUD WIN is the whole round, trigger-spin win included
    const r=src?src.step(st):hidden?M.hiddenStep(st,G.rng,bet):M.fsStep(st,G.rng,bet);
    if(!hidden)G.stamps=[];
    await spinReels(r.grid,r.beforeDrop||r.grid);
    if(hidden){
      const prior=G.stamps;
      G.sticky=st.sticky.slice();G.newSticky=[];G.stamps=r.stamps;
      if(G.stamps.length)await play('interest',820+Math.min(800,90*(G.stamps.length-1)),{prior});
    }else{
      const drops=r.drops.slice().sort((a,b)=>b.col-a.col);
      const after=strings(r.grid);
      // v12 J1: every beat (stamp landing 580 ms + 220 ms apart, meter token, route upgrade) is kept; the tail after the last landing is 400 ms, not 540, and the scene clock runs 1.2x
      await play('drop',980+220*(drops.length-1),{drops,after},speed()*1.2);
      const prevChips=G.route;
      G.shown=after;G.stamps=r.stamps;G.route=st.collected;G.level=st.level;
      // v9 F3 D5: a visible beat each time stamps count toward the next 3/6/9 tier
      G.stampBeat={t0:NOW,from:prevChips,to:st.collected,tier:Math.floor(st.collected/3)>Math.floor(prevChips/3)};
      if(G.stampBeat.tier)mood({beat:mood().beat+1,beatTier:Math.floor(st.collected/3)});
      mood({chips:st.collected});
    }
    await presentSpin(r.ev,bet,1,false,carry);
    if(r.retrig&&!st.capped){
      G.displaySpins+=r.retrig;
      pose('win');await play('retrigger',1750,{extra:r.retrig,minStamp:[2,3,5,10][Math.min(3,st.level||0)]});pose('idle');
    }
    await wait(Math.min(TM().gapFS,G.speed==='normal'?300:G.speed==='turbo'?180:100));   // v12 J1: no idle board between free spins (was 700 ms at normal speed)
  }
  G.pres=null;
  // TOTAL WIN = the full round payout (trigger-spin win + feature), the same figure the HUD ends on.
  const cap0=Math.round(CFG.maxWinX*bet*100)/100;
  const roundTotal=st.capped?cap0:Math.min(cap0,Math.round((baseWin+st.total)*100)/100);
  const cost=(G.buyMode&&M.buyModes[G.buyMode]?M.buyModes[G.buyMode]:G.ante?CFG.anteCost:1)*bet;
  const noCount=st.capped||Math.abs((G.bannerAmt||0)-roundTotal)<.005;   // v8 D4: no second count-up after a banner that already showed the total
  // v12 J1: a round that paid less than its price (the buy price, or the spin cost for a natural trigger) gets a calm TOTAL WIN: no fountain, no shower, the mascot not cheering.
  const calm=roundTotal+.005<cost;
  pose(calm?'idle':'bigwin');
  await play('outro',Infinity,{amount:roundTotal,roundX:roundTotal/bet,cost,noCount,calm},1);
  G.balance+=baseWin+st.total;   // v9 D2: trigger-spin win + feature, credited once at round end
  await wipe(()=>{
    G.winShown=roundTotal;G.mode='base';G.bgKey='base';G.fsInfo=null;G.route=G.level=0;
    G.stamps=[];G.sticky=[];G.newSticky=[];pose('idle');
    G.prev=G.shown=baseShown;G.grid=baseShown;   // v8 D4: base game shows its own grid, not the feature's last one
  },true);
}
function advance(){
  if(G.splash){leaveSplash();return;}
  if(!scene)return;
  const t=elapsed();
  switch(scene.phase){
    case 'spin':if(!(window.STKF&&STKF('disabledSlamstop')))slam();break;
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
    s.count=winCount(s,t);
    G.winShown=s.holdHud?s.base:s.capped?s.count:s.base+s.count;   // v12 J1: the capped banner's HUD WIN is the banner's own count
    if(t>=s.duration)pose('idle');
  }else if(s.phase==='outro'){
    s.count=s.noCount?s.amount:s.amount*easeOut(t/1600);
    if(t>=7000&&!s.auto){s.auto=true;s.duration=t;}   // the total card continues by itself after 7 s
  }else if(s.phase==='wipe'&&t>=350&&!s.swapped){
    s.swapped=true;G.lastPlate=null;s.fn();s.start=NOW-350;return;
  }
  if(s.phase==='intro'&&t>=7000&&!s.auto){s.auto=true;s.duration=t;}   // the intro card continues by itself after 7 s
  if(t>=s.duration){
    // The awaiting code resumes after this frame is drawn: commit the drop result now so the
    // stamp counter and tray never fall back to the old value for one frame.
    if(s.phase==='drop'&&G.fsInfo){G.shown=s.after;G.route=G.fsInfo.collected;G.level=G.fsInfo.level;}
    if(s.phase==='intro'||s.phase==='outro'||s.phase==='reveal')G.lastPlate=s;
    complete();
  }
}
function frameInfo(){
  const m=L.mascot;
  const hold=G.lastPlate&&(!scene||scene.phase==='wipe'&&!scene.swapped);
  const s=hold?G.lastPlate:scene||G.pres;
  return {
    ctx,now:NOW,presentation,pressMetal,plate,airlift:true,W:SW,H:SH,port:orient==='port',mode:G.mode,
    host:{x:m.cx-m.size*.5,y:m.feetY-m.size*977/1024,size:m.size},
    pose:G.pose,poseTime:NOW-G.poseAt,
    board:{x:L.well.x,y:L.well.y,cell:L.cell},grid:G.shown,prev:G.prev,
    spins:s?.spins,isHidden:!!s?.hidden,phase:s?.phase||'idle',t:s?(NOW-s.start)*s.rate:0,duration:s?.duration||0,
    reels:G.reels,sticky:G.sticky,newSticky:G.newSticky,stamps:G.stamps,drops:s?.drops||noCells,prior:s?.prior||noCells,tease:G.tease,
    wins:s?.wins||noCells,scatterCells:s?.scatterCells||noCells,triggerCells:s?.triggerCells||noCells,
    amount:s?.amount||0,count:s?.count||0,tier:s?.tier||'small',extra:s?.extra||0,minStamp:s?.minStamp||0,end:s?.end||0,lead:s?.lead,calm:!!s?.calm,
    sound:G.sound,splash:G.splash,rate:s?.rate||speed(),reduce,img:I,draw:drawImg,money:fmt,
    text:(str,x,y,sz,maxW,o={})=>txt(str,x,y,sz,{maxW,fill:[o.top||'#fff7d4',o.bottom||'#ffb635'],ow:typeof o.outline==='number'?o.outline:.102,outline:o.stroke||'#291c35'})
  };
}

function forceKind() { const f = G.force; G.force = null; return f; }
async function baseSpin(opts) {
  opts = opts || {};
  if (G.busy) return;
  if (window.STK && STK.live) return stakeSpin(opts);
  const buyMode=opts.buy?(opts.mode||'BONUS'):null;
  if(buyMode&&!Object.hasOwn(M.buyModes,buyMode))return;
  G.buyMode=buyMode;
  const bet = curBet(); const cost = opts.buy ? bet * M.buyModes[buyMode] : spinCost();
  if (G.balance < cost - 1e-9) { toast('INSUFFICIENT BALANCE'); G.auto = 0; return; }
  G.busy = true; G.pres = null; G.popUntil = 0; G.banner = null;
  G.balance -= cost; G.winShown = 0;
  let grid = null;
  if (opts.buy) grid = M.buyGrid(G.rng,buyMode);
  else { const f = forceKind(); if (f) grid = M.forced(G.rng, f, G.ante); }
  if (!grid) grid = M.genGrid(G.rng, 'base', G.ante, null);
  await spinReels(grid);
  const ev = M.evalGrid(grid, bet, 1);
  await presentSpin(ev, bet, 1, !(ev.hiddenTrigger||ev.bonus));   // v9 D2: a trigger spin's win waits for the round end
  
  if (ev.hiddenTrigger) { if (G.auto && G.stopOnFeature) G.auto = 0; await feature(true,bet,ev.hiddenTrigger); }
  else if (ev.bonus) { if (G.auto && G.stopOnFeature) G.auto = 0; await feature(false,bet); }
  G.busy = false;
  if (G.auto > 0) { G.auto--; if (G.auto > 0) { await wait(TM().gapAuto); if (G.auto > 0 && !G.busy) baseSpin(); } }
}
// ---- Stake Engine: one round from the RGS (stake/js/stake.js turns its book into the grid, ev and feature steps above)
async function stakeSpin(opts){
  if(G.busy)return;
  const resume=opts.resume||null,buy=!!opts.buy&&!G.ante,buyMode=buy?(opts.mode||'BONUS'):null;
  if(buy&&!Object.hasOwn(M.buyModes,buyMode))return;
  let bet=curBet();
  const mode=resume?resume.mode:buy?buyMode:G.ante?'ANTE':'BASE';
  const cost=buy?bet*M.buyModes[buyMode]:spinCost();
  if(!resume&&!STK.replay&&G.balance<cost-1e-9){G.auto=0;STK.error({code:'ERR_IPB'});return;}
  G.busy=true;G.pres=null;G.popUntil=0;G.banner=null;G.winShown=0;
  const t0=performance.now();
  let BK;
  try{BK=resume||await STK.play(mode,Math.round(bet*1e6));}
  catch(e){G.busy=false;G.auto=0;STK.error(e);return;}
  bet=BK.bet;G.balance=BK.balanceBefore;G.buyMode=Object.hasOwn(M.buyModes,BK.mode)?BK.mode:null;
  try{
    await spinReels(BK.grid);
    const ev=BK.ev;
    await presentSpin(ev,bet,1,!(ev.hiddenTrigger||ev.bonus));
    if(ev.hiddenTrigger){if(G.auto&&G.stopOnFeature)G.auto=0;await feature(true,bet,ev.hiddenTrigger,BK.src);}
    else if(ev.bonus){if(G.auto&&G.stopOnFeature)G.auto=0;await feature(false,bet,undefined,BK.src);}
  }catch(e){G.auto=0;STK.error({code:'ERR_BOOK'});}
  try{const b=await STK.finish(BK,t0,G.balance);if(b!=null)G.balance=b;}catch(e){G.auto=0;STK.error(e);}
  G.busy=false;G.rounds=(G.rounds||0)+1;
  if(G.auto>0){G.auto--;if(G.auto>0){await wait(TM().gapAuto);if(G.auto>0&&!G.busy)baseSpin();}}
}
function openBuy() {
  if (window.STKF&&(STKF('disabledBuyFeature')||STKF('replayLock'))) return;
  if (G.busy) return;
  if (G.ante) { toast('TURN OFF ' + NAMES.ante + ' TO BUY'); return; }
  G.menu = { type: 'buy', t0: NOW };
}
async function confirmBuy(mode='BONUS') {
  if(G.busy||G.ante||!Object.hasOwn(M.buyModes,mode))return;
  if(G.balance+1e-9<curBet()*M.buyModes[mode]){toast('INSUFFICIENT BALANCE');return;}
  // A live legacy adapter knows only BONUS. Never let an unported route send the wrong order.
  if(window.STK&&STK.live&&mode!=='BONUS'&&!window.__STAKE_GAME__?.modes?.some(m=>m.name===mode)){
    toast('ROUTE UNAVAILABLE');return;
  }
  G.buyMode=mode;
  G.menu=null;
  await baseSpin({buy:true,mode});
}

/* ------------------------------------------------------------------ input */
const hits = [], mhits = [];
function hit(arr, x, y, w, h, fn, tag) { arr.push({ x, y, w, h, fn, tag }); }
function pointerStage(e) { const r = canvas.getBoundingClientRect(); return [((e.clientX - r.left) - OX) / SC, ((e.clientY - r.top) - OY) / SC]; }
let drag = null;
function tpBetLocked() {
  return G.busy || G.auto>0 || G.splash || G.menu || !G.ready ||
    !!scene || Q.get('replay')==='true' || Q.get('replay')==='1';
}
function tpSlide(x) {
  if(tpBetLocked())return;
  const t=L.slider, f=clamp((x-t.x)/t.w,0,1);
  // Use the session's actual levels. Never interpolate a new price.
  setBet(Math.round(f*(CFG.bets.length-1))-G.betIdx);
}
canvas.addEventListener('pointerdown', e => {
  if(drag)return;
  const [x,y]=pointerStage(e), t=L.slider;
  const slide=!tpBetLocked() && x>t.x && x<t.x+t.w && Math.abs(y-t.cy)<t.h/2;
  drag={x,y,moved:false,id:e.pointerId,slide};
  try{canvas.setPointerCapture(e.pointerId);}catch(_){}
  if(slide)tpSlide(x);
});
canvas.addEventListener('pointermove', e => {
  if(!drag||drag.id!==e.pointerId)return;
  const [x,y]=pointerStage(e);
  if(drag.slide){tpSlide(x);return;}
  if(Math.abs(y-drag.y)>8)drag.moved=true;
});
canvas.addEventListener('pointerup', e => {
  if(!drag||drag.id!==e.pointerId)return;
  const d=drag;drag=null;
  const [x,y]=pointerStage(e);
  if(d.slide){tpSlide(x);return;}
  if(d.moved&&G.splash)return;
  onTap(x,y);
});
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
function drawSymbol(id,x,y,size){
  TP.idleSymbol(frameInfo(),id,x,y,size,CFG.symbols.indexOf(id)+6);
}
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
function bolt(cx, cy, s, a) { icon('ui/kit/icon_turbo', cx, cy, s, a); }

// Approved registered paintings. Dock and feet share one baseline, including replay.
const skyKey = key => key==='hidden'?'hold':key==='bonus'?'night':'base';
// Skyport hardware, in the native registration of the approved v3 paintings.
// No new image requests. Layer extraction is done once per painted variant.
const trimCache=new WeakMap();
function material(width,height){
  const el=document.createElement('canvas');el.width=width;el.height=height;return el;
}
function crestLayers(im){
  if(trimCache.has(im))return trimCache.get(im);
  const rail=material(1536,304),g=rail.getContext('2d');
  const wing=material(254,174),v=wing.getContext('2d');
  const silhouette=new Path2D('M145 26L357 39L372 150L384 166L385 172H294L247 151L263 142L206 115L223 105L179 77Z');
  v.save();v.translate(-140,-16);v.clip(silhouette);v.drawImage(im,0,0,1536,304);v.restore();
  g.drawImage(im,0,0,1536,304);
  // Reinstate the constant rail behind each moving feather from its bare end.
  for(const side of [1,-1]){
    g.save();if(side<0){g.translate(1536,0);g.scale(-1,1)}
    g.clip(new Path2D('M100 18H352L361 78L370 147L391 174H100Z'));
    g.clearRect(99,12,300,168);
    g.drawImage(im,34,0,42,182,98,0,300,182);g.restore();
  }
  const pack={rail,wing};trimCache.set(im,pack);return pack;
}
function impulse(age,duration){
  // Short take-up, checked return and a smaller counterstroke. Zero at both joins.
  if(age<0||age>=duration)return 0;
  const u=age/duration;
  return Math.sin(2.45*Math.PI*u)*(1-u)**2*1.5;
}
function brake(lane){
  if(reduce||scene?.phase!=='spin'||!G.reels[lane])return 0;
  return impulse(elapsed()-G.reels[lane].stop,375);
}
function railPart(theme,i,x,y,w,h){
  const im=I('board/'+theme+'-'+i);if(!im)return;
  const t=NOW-G.bootAt;
  ctx.save();ctx.translate(x,y);
  if(i===1){
    const {rail,wing}=crestLayers(im);
    ctx.scale(w/1536,h/304);ctx.drawImage(rail,0,0);
    for(const side of [1,-1]){
      ctx.save();
      if(side<0){ctx.translate(1536,0);ctx.scale(-1,1)}
      const delay=side<0?96:0;
      const lift=0;   // v14: the frame moves only with the reels and wins
      const catchUp=brake(side===1?0:4);
      const event=scene?.phase==='win'||scene?.phase==='trigger'?impulse(elapsed()-delay,940):0;
      ctx.translate(364,110);ctx.rotate(.105*lift-.082*catchUp+.142*event);
      ctx.drawImage(wing,-224,-94);ctx.restore();
    }
  }else{
    // Two collars ride a fixed rail. Stretch only the clear lengths of metal
    // between collars. Top and bottom corners stay registered to the board.
    const left=i===3;
    const a=(left?1:-1)*(10*brake(left?0:4));
    const b=(left?-1:1)*(8*brake(left?1:3));
    const from=[0,308,464,812,965,1244],to=[0,308+a,464+a,812+b,965+b,1244];
    const pad=Math.min(2,.62*1244/(h*SC*DPR));
    for(let j=0;j<5;j++){
      const extra=j===4?0:pad;
      ctx.drawImage(im,0,from[j],256,from[j+1]-from[j]+extra,0,h*to[j]/1244,w,h*(to[j+1]-to[j]+extra)/1244);
    }
  }
  ctx.restore();
}
function catchTurn(lane,row){
  if(reduce)return 0;
  const age=(NOW-G.bootAt+9350-lane*488-row*184)%9817;
  return .29*impulse(age,963)+.61*brake(lane-1);
}
// The old cloud bank and freight ship are on their own tracks. Above them,
// a thinner pair of wind shears are cut from the same sky's cloud asset.
function cirrus(theme,t,x,y,w,h,portrait=false){
  if(reduce)return;
  const im=I('world/'+theme+'-cloud');if(!im)return;
  const night=theme==='night',red=theme==='hold';
  const a=red?2.4:night?1.33:0;
  ctx.save();
  for(let j=0;j<2;j++){
    const s=(portrait?.51:.32)*w*(j?.68:1);
    const bow=Math.sin(t/(j?5180:6670)+a+2*j);
    const mid=(j?.844:.071)+.113*Math.sin(t/(j?11500:8920)+a+j*.57);
    const yy=y+h*((portrait?.086:.277)+(j?-.091:.016)+.014*bow);
    ctx.globalAlpha=(night?.30:red?.24:.225)*(j?.81:1);
    ctx.drawImage(im,x+w*mid-s*.5,yy,s,s*(.068+.009*bow));
  }
  ctx.restore();
}
// Register the depot's own distant ship to its sky, behind the arch. The
// displacement is maximal at the envelope and falls to zero before the masonry.
function backdrop(im,x,y,w,h,t,depot){
  ctx.drawImage(im,x,y,w,h);
  if(reduce)return;
  if(!depot){cirrus(im===I('show/crossing')?'night':'base',t,x,y,w,h,h>w);return}
  const d=31*Math.sin(t/2880+.42)+8*Math.sin(t/1190);
  ctx.save();ctx.translate(x,y);ctx.scale(w/1672,h/941);
  const u=[121,214,356,402],v=[121,214+d,356+d,402];
  for(let i=0;i<3;i++){
    ctx.drawImage(im,u[i],428,u[i+1]-u[i]+1,80,v[i],428,v[i+1]-v[i]+1,80);
  }
  ctx.restore();
}
// An air-mail tag caught on the dock edge. The top stays pinned while the
// loose corner folds over in a gust. Keep the boot contact patch clear.
function dockTag(t,foot,x,y,w,h,phone){
  const paper=I('feature/fx/paper_scrap');
  const span=Math.min((phone?.054:.031)*w,(y+h-foot)*.68);
  if(!paper||span<8||reduce)return;
  const a=impulse((t+1770)%6770,2360), b=Math.sin(t/750+.4);
  ctx.save();ctx.translate(x+w*(phone?.947:.946),foot+span*.24);
  ctx.globalAlpha*=.71;ctx.rotate(.098);
  ctx.transform(1,-.075,.06+.29*a+.038*b,.74-.2*a,0,0);
  ctx.drawImage(paper,-span*.44,-span*.18,span,span);ctx.restore();
}
// An envelope protrudes behind the parcel bows. The outer edge is always
// occluded by the original gifts. Cache only the small letter and its backing.
let letterKit;
function chestLetter(image){
  if(letterKit)return letterKit;
  const page=material(354,268),g=page.getContext('2d');
  const envelope=new Path2D('M430 392L445 236Q447 224 459 220L727 151Q753 144 754 166L737 337Q712 354 666 362Q612 350 579 393L510 396Z');
  g.translate(-414,-140);g.clip(envelope);g.drawImage(image,0,0,1152,976);
  const mask=new Path2D('M420 136H764L759 323Q705 321 692 365Q625 345 585 385Q522 345 442 391L422 317Z');
  return letterKit={page,mask};
}
TP.chest=function(c,im,cx,cy,width,t){
  const height=width*im.height/im.width;
  c.save();c.translate(cx-width/2,cy-height/2);c.scale(width/1152,height/976);
  c.drawImage(im,0,0,1152,976);
  if(!reduce){
    const {page,mask}=chestLetter(im);
    const age=(t+128)%3539;
    const open=smooth(age/358)*(1-smooth((age-1230)/637));
    const k=impulse(age,836);
    c.save();c.clip(mask);
    c.fillStyle='#08333c';c.fill(new Path2D('M436 382L442 218L726 148L756 151L746 339L700 370L580 403Z'));
    c.translate(567,399-30*open-16*k);c.rotate(.07*open+.056*k+.015*Math.sin(t/513));
    c.drawImage(page,-153,-259);c.restore();
  }
  c.restore();
};


function drawBg(theme=skyKey(G.bgKey), hostDock=true) {
  const w=W/SC,h=H/SC,x=(SW-w)/2,y=(SH-h)/2,phone=orient==='port';
  const family='world/'+theme+'-', key=family+(phone?'tall-':'wide-');
  const t=reduce?0:Math.max(0,NOW-G.bootAt);
  const foot=hostDock?L.mascot.feetY:y+h*(phone?.943:.916);
  const ground=phone?.946:W<960?.911:.916;
  const sceneH=(foot-y)/ground;
  function layer(suffix){
    const img=I(key+suffix+(key==='world/night-wide-'&&suffix==='mid'?'-v2':''));
    if(!img)return;
    const sy=img.height*ground;
    ctx.drawImage(img,0,0,img.width,sy,x,y,w,foot-y+.55/(SC*DPR));
    ctx.drawImage(img,0,sy,img.width,img.height-sy,x,foot,w,y+h-foot);
  }
  layer('far');
  cirrus(theme,t,x,y,w,sceneH,phone);
  function prop(id,cx,cy,wide){
    const im=I(family+id); if(!im)return;
    const width=wide*w, height=width*im.height/im.width;
    ctx.drawImage(im,x+cx*w-width/2,y+cy*sceneH-height/2,width,height);
  }
  const freight=hostDock&&!phone&&theme!=='base';
  prop('cloud',.14+.055*Math.sin(t*TAU/41000),phone?.18:freight?.582:.48,phone?.48:.39);
  prop('ship',(phone?.14:freight?.164:.115)+(freight?.019:.031)*Math.sin(t*TAU/31700),
    (phone?.135:freight?.525:.38)+.006*Math.sin(t*TAU/7500),phone?.22:freight?.097:.14);
  TP.porch(ctx,I,{x,y,w,h,sceneH,phone,theme,t,ground,foot,sc:SC*DPR,m:hostDock&&!G.splash?L.mascot:null});
  dockTag(t,foot,x,y,w,h,phone);
  if(theme==='hold'){
    ctx.fillStyle='rgba(91,44,65,.46)';ctx.fillRect(x,y,w,h);
  }
}
function drawBoard(theme){
  const {x,y,w,h}=L.frame, scale=Math.min(w/1024,h/920);
  const dx=[0,128*scale,w-128*scale,w],dy=[0,152*scale,h-146*scale,h];
  const overlap=.72/(DPR*SC);
  ctx.save();ctx.translate(x,y);
  ctx.fillStyle='rgba(29,13,41,.41)';rr(w*.012,h*.065,w*.98,h*.933,52*scale);ctx.fill();
  for(let i=0;i<9;i++){
    const col=i%3,row=i/3|0;
    const wide=dx[col+1]-dx[col]+(col===2?0:overlap),high=dy[row+1]-dy[row]+(row===2?0:overlap);
    if(!reduce&&(i===1||i===3||i===5))railPart(theme,i,dx[col],dy[row],wide,high);
    else drawImg('board/'+theme+'-'+i,dx[col],dy[row],wide,high);
  }
  ctx.restore();
}
function cutPath(x,y,w,h,d){
  ctx.beginPath();ctx.moveTo(x+d,y);ctx.lineTo(x+w-d,y);ctx.lineTo(x+w,y+d);
  ctx.lineTo(x+w,y+h-d);ctx.lineTo(x+w-d,y+h);ctx.lineTo(x+d,y+h);
  ctx.lineTo(x,y+h-d);ctx.lineTo(x,y+d);ctx.closePath();
}
// Fixed cap insets keep the cast studs circular on every aspect ratio.
// A runner rides the existing brass lip. Its tail folds as it reaches the stop.
// Local coordinates make the clock stable through zoom, entrance and tap.
function railCatch(x,y,w,h,d,index){
  return;   // v14: UI never idles (Oz 12-18), so no travelling clip on the gold trim
  if(reduce||d<4)return;
  const axle=Math.abs(Math.round(x+w*.5))+index*1451;
  const seed=Math.abs((x+w*.5)*11+(y+h*.5)*7+index*1451);
  const time=(NOW+seed)%(4290+axle%1217), t=time/1450;
  const out=smooth((t-.04)/.39), home=smooth((t-.54)/.42), q=out-home;
  const span=Math.min(d*4.8,(w-2*d)*.58), radius=Math.min(d*.195,7.8);
  const sign=axle%2?1:-1, rx=d*1.13+span*q;
  ctx.save();ctx.translate(x+(sign>0?rx:w-rx),y+d*.635);ctx.scale(sign*radius,radius);
  ctx.fillStyle='#312438';ctx.beginPath();ctx.moveTo(-1.35,-.85);ctx.lineTo(.72,-.85);
  ctx.lineTo(1.56,0);ctx.lineTo(.72,.85);ctx.lineTo(-1.35,.85);ctx.closePath();ctx.fill();
  ctx.fillStyle='#C8732B';ctx.fillRect(-1.05,-.55,1.74,1.12);
  ctx.fillStyle='#FFDB78';ctx.fillRect(-1.05,-.55,1.74,.58);
  ctx.translate(-.51,-.04);ctx.rotate(-.16-.48*tpPulse(time-45,660)+.32*tpPulse(time-815,581));
  ctx.fillStyle='#FFF1BF';ctx.fillRect(-.97,-.19,1.16,.38);
  ctx.restore();
}

// Most of each cycle is at rest. An initial pull is followed by a short recoil.
function keyKick(period,delay,len){
  return 0;   // v14: UI never idles (Oz 12-18); buttons move only when pressed or changed
  const t=((NOW-G.bootAt+period-delay)%period)/len;
  return smooth(t/.37)-1.18*smooth((t-.37)/.40)+.18*smooth((t-.77)/.23);
}
function clockworkKey(id,s){
  const part=(im,u,v,w,h,dx=0,dy=0,sw=w,sh=h)=>{
    ctx.drawImage(im,im.width*u,im.height*v,im.width*w,im.height*h,
      s*(u-.5+dx),s*(v-.5+dy),s*sw,s*sh);
  };
  const im=I('ui/kit/icon_'+id);
  switch(id){
    case 'spin':{
      // The arrow winds against a pawl before springing forward.
      const turn=keyKick(4890,1290,1120), take=keyKick(4890,1080,420);
      ctx.rotate(.395*turn-.105*take);return false;
    }
    case 'buy':return true;   // the BUY key is a parcel and a label, drawn in button()
    case 'menu':{
      const a=keyKick(8420,480,600),b=keyKick(8420,601,590),c=keyKick(8420,722,580);
      if(!(a||b||c))return false;
      ctx.scale(1.04,1.04);
      part(im,0,0,1,.403,.067*a);part(im,0,.403,1,.179,-.056*b);
      part(im,0,.582,1,.418,.067*c);return true;
    }
    case 'sound':{
      const near=keyKick(5920,3030,562),far=keyKick(5920,3150,620);
      if(!(near||far))return false;
      ctx.save();ctx.scale(.94,.94);if(!G.sound)ctx.globalAlpha*=.42;
      part(im,0,0,.547,1);
      part(im,.547,0,.453,1,.019*near,-.057*far,.453+.039*far,1+.114*far);
      ctx.restore();
      if(!G.sound){
        ctx.strokeStyle=P.red;ctx.lineWidth=s*.093;ctx.lineCap='round';
        ctx.beginPath();ctx.moveTo(-s*.27,s*.27);ctx.lineTo(s*.27,-s*.27);ctx.stroke();
      }return true;
    }
    case 'plus':case 'minus':{
      const q=id==='minus'?keyKick(8170,4950,616):keyKick(8170,5250,688);
      if(!q)return false;
      ctx.scale(.96,.96);
      const b=.06*q;
      // Telescoping arms on either side of a stationary centre.
      part(im,0,0,.413,1,-b,0,.413+b,1);
      part(im,.413,0,.174,1);part(im,.587,0,.413,1,0,0,.413+b,1);
      return true;
    }
    case 'auto':{
      if(G.auto)return false;
      const a=keyKick(7040,3750,868),b=keyKick(7040,3850,842);
      if(!(a||b))return false;
      ctx.scale(.94,.94);
      ctx.save();ctx.rotate(.34*a);part(im,0,0,1,.479);ctx.restore();
      ctx.rotate(.34*b);part(im,0,.479,1,.521);return true;
    }
    case 'turbo':{
      const twin=G.speed==='super';
      const a=keyKick(6370,1790,632),b=twin?keyKick(6370,1920,632):0;
      if(!(a||b)||tpAge('speed',G.speed)<255)return false;
      const boltAt=(x,k)=>{
        ctx.save();ctx.translate(x*s,0);const scale=twin?.74:.99;
        ctx.scale(scale,scale);if(G.speed==='normal')ctx.globalAlpha*=.54;
        part(im,0,0,1,.487);part(im,0,.487,1,.513,0,-.004,1,.517+.089*k);ctx.restore();
      };
      if(twin){boltAt(-.16,a);boltAt(.16,b)}else boltAt(0,a);
      return true;
    }
    case 'ante':{
      const q=keyKick(5590,197,712);
      if(!q||tpAge('toggle',G.ante)<215)return false;
      const cy=s*.176,y=L.compact?s*.174:s*.188;
      txt(G.ante?'ANTE ON':'ANTE',0,-cy,L.labelSize,{ow:.12,fill:G.ante?'#9EFFCF':'#FFC85C',maxW:s*.84});
      const slide=I('ui/kit/icon_ante_'+(G.ante?'on':'off')), u=G.ante?.271:.549;
      ctx.translate(0,y);ctx.scale(.91,.91);part(slide,0,0,1,1);
      // Only the two chevrons rise. The toggle remains on its actual side.
      ctx.fillStyle='#10283A';ctx.fillRect(s*(u-.5),-s*.102,s*.18,s*.2);
      part(slide,u,.404,.18,.184,0,-q*.022);return true;
    }
  }
  return false;
}

function animateSeal(){
  // Keep the offline silhouette. Its lock swings inside the dark cast shape.
  const a=SIL.hidden;
  if(a.width!==192)a.width=a.height=192;
  const g=a.getContext('2d');
  g.save();g.globalCompositeOperation='source-over';g.clearRect(0,0,192,192);
  TP.idleSymbol({...frameInfo(),ctx:g},'hidden',96,96,192,15);
  g.globalCompositeOperation='source-atop';g.fillStyle='rgba(7,10,20,.89)';
  g.fillRect(0,0,192,192);g.restore();
}
function carryLine(i,rows,x,y,w,h){
  return;   // v14: UI never idles
  if(reduce)return;
  // Trace one paid path at a time. Nothing on the illustrated line disappears.
  const t=((NOW-G.menu.t0-460+10500-i*525)%10500)/870;
  if(t<0||t>=1)return;
  const u=4*smooth(t),a=Math.min(3,Math.floor(u)),p=u-a;
  ctx.save();ctx.translate(x+(u+.5)*w/5,y+(.5+lerp(rows[a],rows[a+1],p))*h/4);
  const r=w*.052*Math.min(1,t*8,(1-t)*8);
  ctx.fillStyle='#35213B';ctx.beginPath();ctx.arc(0,0,r*1.16,0,TAU);ctx.fill();
  ctx.fillStyle='#EF663B';ctx.beginPath();ctx.arc(0,0,r*.92,0,TAU);ctx.fill();
  ctx.fillStyle='#FFF1C5';ctx.beginPath();ctx.arc(-r*.19,-r*.22,r*.51,0,TAU);ctx.fill();
  ctx.restore();
}

function plate(x,y,w,h,hot=false,index=0){
  const im=I('show/slab'); if(!im)return;
  const d=Math.min(w*.215,h*.24,52), seam=.5/(DPR*SC);
  const a=[0,im.width*.165,im.width*.835,im.width],b=[0,im.height*.245,im.height*.755,im.height];
  const X=[x,x+d,x+w-d,x+w],Y=[y,y+d,y+h-d,y+h];
  for(let i=0;i<3;i++)for(let j=0;j<3;j++)ctx.drawImage(im,
    a[i],b[j],a[i+1]-a[i],b[j+1]-b[j],X[i],Y[j],X[i+1]-X[i]+(i===2?0:seam),Y[j+1]-Y[j]+(j===2?0:seam));
  if(hot){
    ctx.save();cutPath(x+d*.71,y+d*.71,w-1.42*d,h-1.42*d,d*.23);
    ctx.fillStyle='rgba(12,175,162,.24)';ctx.fill();ctx.restore();
  }
  railCatch(x,y,w,h,d,index);
}
function pressMetal(x,y,w,h,t,hot=false){plate(x,y,w,h,hot);}

function btnHit(b, fn) { hit(hits, b.cx - b.s / 2, b.cy - b.s / 2, b.s, b.s, fn); }
function panelBox(x,y,w,h){
  const t=Math.min(19,w*.026,h*.029);
  pressMetal(x,y,w,h,t);
}
function wideBtn(x,y,w,h,label,fn,o){
  pressMetal(x,y,w,h,Math.min(h*.113,w*.084),!!o?.hot);
  txt(label,x+w/2,y+h*.506,h*.488,{maxW:w*.86,ow:.136,fill:o?.hot?'#FFF8E5':'#FFE4A4'});
  hit(mhits,x,y,w,h,fn);
}
function dimAll(a) { ctx.save(); ctx.fillStyle = 'rgba(4,8,20,' + a + ')'; ctx.fillRect(-OX / SC, -OY / SC, W / SC, H / SC); ctx.restore(); }

const SPLASH=()=>[
  {ph:'drop',t:'NIGHT MAIL',d:'Parcel Drop: 3+ tickets start 10 free spins. Wild stamps add on a line.',s:'3+ tickets start 10 free spins.'},
  {ph:'express',t:'ANTE 3×',d:'Ante (Priority Dispatch): a 3× bet doubles your Night Mail chance.',s:'A 3× bet doubles Night Mail chance.'},
  {ph:'vault',t:'LOCKED HOLD',d:'Interest: locked wilds gain +1× each spin. Win up to 5,000×.',s:'Locked wilds gain +1× each spin.'}
];
function framedSky(key,x,y,w,h,drift=0){
  const im=I(key);if(!im)return;
  const k=Math.max(w/im.width,h/im.height)*1.09;
  backdrop(im,x+(w-im.width*k)*(.5+.12*drift),y+(h-im.height*k)*.5,im.width*k,im.height*k,reduce?0:NOW-G.bootAt,key==='show/depot');
}
function actorAt(f,id,x,feet,size,expression,t){
  ctx.save();ctx.translate(x,feet);ctx.fillStyle='rgba(31,18,39,.42)';ctx.beginPath();
  ctx.ellipse(-.073*size,0,size*.276,size*.038,0,0,TAU);ctx.fill();ctx.restore();
  TP.host({...f,hostId:id,pose:expression,poseTime:t,host:{x:x-size*.5,y:feet-size*977/1024,size}});
}
function cardFace(item,x,y,w,h){
  const u=w*.056,t=reduce?0:NOW-G.bootAt;
  plate(x,y,w,h);
  ctx.save();cutPath(x+u,y+u,w-2*u,h-2*u,.025*w);ctx.clip();
  ctx.translate(x,y);const f=frameInfo();
  if(item.ph==='drop'){
    framedSky('show/crossing',0,0,w,h,.55);
    courier(w*.47,h*(.231+.022*Math.sin(t/540)),w*.75,t,-.124);
    actorAt(f,'postcard',w*.6,h*1.186,w*.98,'bonus',t);
    const q=(t%2480)/2480;
    hero('parcel',w*(.195+.055*Math.sin(q*5)),h*(.44+.68*q),w*.29,.5*Math.sin(6*q));
  }else if(item.ph==='express'){
    framedSky('world/base-tall-far',0,0,w,h,-.5);
    hero('cloudbank',.22*w+.045*w*Math.sin(t/880),.86*h,1.4*w);
    courier(w*(.5+.035*Math.sin(t/748)),h*(.398+.036*Math.cos(t/532)),w*.89,t,-.24+.037*Math.sin(t/590));
    for(let j=0;j<3;j++){
      const q=(j/3+t/2750)%1;
      ctx.save();ctx.translate((1.2-1.4*q)*w,h*(.69+.06*Math.sin(6.28*q)));ctx.rotate(-.22+.39*Math.cos(q*6.28));
      TP.ornament(ctx,I('type/ornaments'),'letter',0,0,w*.28);ctx.restore();
    }
  }else{
    framedSky('show/depot',0,0,w,h,.42);
    safe(w*.5,h*.35,w*.716,t);
    hero('jackpot',w*.5,h*.698,w*.8);
    treasure(t,w*.51,h*.56,w*.62,6);
  }
  ctx.restore();
}
const routes=[
  {mode:'BONUS',name:'NIGHT MAIL',line:'10 FREE SPINS · 1–3 WILDS EACH SPIN',sky:'crossing'},
  {mode:'SUPER',name:'SUPER NIGHT MAIL',line:'10 FREE SPINS · 3 STAMPS AT 3× · 2–3 WILDS EACH SPIN',sky:'crossing'},
  {mode:'HOLD',name:'LOCKED HOLD',line:'8 FREE SPINS · WILDS LOCK AND GROW',sky:'depot'}
];
function routeImage(opt,x,y,w,h,t){
  ctx.save();cutPath(x,y,w,h,Math.min(w,h)*.06);ctx.clip();
  framedSky('show/'+opt.sky,x,y,w,h,Math.sin(t/1700));
  ctx.translate(x+w*.5,y+h*.5);
  const k=Math.min(w,h*1.56);
  if(opt.mode==='BONUS'){
    courier(0,-h*.02+Math.sin(t/515)*.038*h,.88*k,t,-.114);
  }else if(opt.mode==='SUPER'){
    courier(-k*.195,-h*.16+Math.sin(t/637)*h*.045,k*.66,t,-.19);
    courier(k*.116,h*.11+Math.sin(t/501+.9)*h*.05,k*.745,t+711,-.14);
    hero('parcel',-k*.31,h*.24+h*.054*Math.sin(t/364),k*.266,.2);
  }else{
    safe(0,0,Math.min(w,h)*.92,t);
    hero('parcel',w*.235,h*.248,k*.348,.12*Math.cos(t/415));
  }
  ctx.restore();
}
function drawBuy(f){
  const m=G.menu, age=reduce?4000:NOW-m.t0, t=reduce?0:age;
  const port=f.port, mid=SW/2, choice=routes.find(o=>o.mode===m.choice);
  const vt=H/SC, vw=W/SC, w0=mid-vw/2,h0=(SH-vt)/2;
  ctx.save();
  if(!reduce&&m.depart){
    const k=smooth((NOW-m.depart)/230);
    ctx.globalAlpha*=1-k;ctx.translate(0,SH*k*.085);
  }
  skyScene({...f,t},false,false);
  const room=port?258:144;
  actorAt(f,'clerk',port?919:choice?1722:1796,port?296:1030,port?277:choice?362:225,'grin',t);
  const heading=choice?choice.name:'CHOOSE A ROUTE';
  const titleX=port?438:mid;
  txt(heading,titleX,port?106:84,port?89:94,{maxW:port?740:1270});
  caption('BET  '+fmt(curBet())+'    •    '+ceilingText,titleX,port?205:182,port?44:38,port?712:1100);
  const options=choice?[choice]:routes;
  const exit=(fn)=>{if(m.depart)return;if(reduce){fn();return;}m.depart=NOW;
    wait(230).then(()=>{if(G.menu===m)fn();});};
  const addHit=(x,y,w,h,fn,label)=>{
    if(age>275&&!m.depart)hit(mhits,x,y,w,h,fn,label);
  };
  const action=(x,y,w,h,label,fn,enabled=true)=>{
    ctx.save();if(!enabled)ctx.globalAlpha*=.54;
    plate(x,y,w,h,enabled&&label!=='CANCEL'&&label!=='BACK');
    txt(label,x+w*.5,y+h*.51,h*.51,{maxW:w*.78});ctx.restore();
    addHit(x,y,w,h,enabled?fn:()=>toast('INSUFFICIENT BALANCE'),label);
  };
  for(const [i,opt] of options.entries()){
    const price=M.buyModes[opt.mode],cost=curBet()*price;
    const enough=cost<=G.balance+1e-9;
    const horizontal=port&&!choice;
    const w=choice?(port?912:806):port?964:474,h=choice?(port?1240:696):port?441:649;
    const cx=choice||port?mid:mid+(i-1)*504,x=cx-w/2,y=choice?(port?318:237):port?319+i*466:237;
    const k=reduce?1:easeOutBack((age-i*52)/395);
    ctx.save();ctx.translate(0,(1-k)*room);ctx.globalAlpha*=reduce?1:easeOut((age-i*52)/250);
    plate(x,y,w,h);const pad=35;
    const ix=x+pad,iy=y+pad,iw=horizontal?w*.34:w-2*pad,ih=horizontal?h-2*pad:h*(choice?.49:.413);
    routeImage(opt,ix,iy,iw,ih,t+i*228);
    const tx=horizontal?x+w*.67:cx,tw=horizontal?w*.523:w*.823;
    const label=choice?opt.line:opt.name;
    txt(label,tx,y+h*(choice?.61:horizontal?.197:.532),choice?(port?53:41):horizontal?65:52,{maxW:tw});
    const line=choice?(opt.mode==='HOLD'?'Held wilds gain +1× per later spin. Minimum 30×.':opt.mode==='SUPER'?'Starts at 3×. Reach the 10× minimum by spin 3.':'Every 3 stamps adds 2 spins and boosts the minimum.'):opt.line;
    if(choice)caption(line,tx,y+h*.69,port?39:30,tw,'#fff2d4');
    else{
      // v12 J2: two readable lines instead of one line squeezed to ~9 px
      const cut=line.lastIndexOf(' · '),fs=port?39:30;
      caption(line.slice(0,cut),tx,y+h*(horizontal?.325:.612),fs,tw,'#fff2d4');
      caption(line.slice(cut+3),tx,y+h*(horizontal?.415:.68),fs,tw,'#fff2d4');
    }
    txt(price+'×  •  '+fmt(cost),tx,y+h*(choice?.817:horizontal?.535:.757),port?61:49,{maxW:tw,ow:.109});
    if(!choice){
      const choose=()=>{m.choice=opt.mode;m.t0=NOW;};
      const aw=horizontal?tw*.81:w*.76,ah=horizontal?103:87;
      action(tx-aw/2,y+h*(horizontal?.671:.818),aw,ah,'SELECT',choose,enough);
      addHit(ix,iy,iw,ih,enough?choose:()=>toast('INSUFFICIENT BALANCE'),opt.mode);
    }else caption('BALANCE  '+fmt(G.balance),cx,y+h*.915,port?42:31,tw);
    ctx.restore();
  }
  const bh=port?133:105,by=port?1750:935;
  if(choice){
    const bw=port?419:382;
    action(mid-bw-15,by,bw,bh,'BACK',()=>{m.choice=null;m.t0=NOW;});
    action(mid+15,by,bw,bh,'BUY',()=>exit(()=>confirmBuy(choice.mode)),curBet()*M.buyModes[choice.mode]<=G.balance+1e-9);
  }else action(mid-191,by,382,bh,'CANCEL',()=>exit(()=>{G.menu=null;}));
  ctx.restore();
}

function drawAuto() {
  dimAll(0.7);
  const w = orient === 'land' ? 760 : 900, h = 620, x = SW / 2 - w / 2, y = SH / 2 - h / 2;
  panelBox(x, y, w, h);
  txt('AUTOPLAY', SW / 2, y + 80, 80, { ow: 0.18 });
  CFG.autoplayCounts.forEach((n, i) => { const bw = (w - 120 - 3 * 20) / 4; wideBtn(x + 60 + i * (bw + 20), y + 160, bw, 110, String(n), () => { G.menu = null; if (window.STK && STK.live) { STK.confirmAuto(n, spinCost()).then(ok => { if (ok && !G.busy) { G.auto = n; baseSpin(); } }); return; } G.auto = n; baseSpin(); }, { hot: true }); });
  wideBtn(x + 60, y + 310, w - 120, 90, 'STOP ON FEATURE: ' + (G.stopOnFeature ? 'ON' : 'OFF'), () => { G.stopOnFeature = !G.stopOnFeature; });
  wideBtn(x + w / 2 - 150, y + 450, 300, 90, 'CLOSE', () => { G.menu = null; });
}
// v9 F2 D9: the FEATURES tab as four art cards (route art and the ante key from the game's own assets), copy sized to fill each card.
function featureCards(x,y,w,h,brief){
  const T=NAMES,t=reduce?0:NOW-G.bootAt;
  const cards=[
    {art:{mode:'BONUS',sky:'crossing'},title:T.bonus+'  •  PARCEL DROP',
     body:brief?'3+ tickets: 10 free spins, 1–3 wilds a spin. At 3, 6 and 9 stamps: +2 spins and a higher minimum stamp (2×, 3×, 5×, 10×).'
       :'3+ tickets start 10 free spins. '+CFG.freeSpins.rule+' Stamp tiers are 2×, 3×, 5× and 10×. Three upgrades maximum.'},
    {art:'ante',title:brief?T.ante+' '+CFG.anteCost+'×':T.ante+' (PRIORITY DISPATCH) '+CFG.anteCost+'×',
     body:brief?'Bet '+CFG.anteCost+'× per spin. Night Mail is more likely. Bonus buy is unavailable while on.'
       :'Turn on to bet '+CFG.anteCost+'× per spin. Night Mail is more likely. Bonus buy is unavailable while on.'},
    {art:{mode:'SUPER',sky:'crossing'},title:'BONUS BUY',
     body:brief?'Night Mail 100×. Super Night Mail 300×: 3 stamps at 3×. Locked Hold 505×: 8 free spins.'
       :'Night Mail 100×: 10 free spins, 1–3 wilds each spin. Super Night Mail 300×: 10 free spins, 3 stamps at 3×, 2–3 wilds each spin. Locked Hold 505×: 8 free spins, wilds lock and grow.'},
    {art:{mode:'HOLD',sky:'depot'},title:T.hidden+'  •  INTEREST',
     body:brief?'Starts on 3 locked parcels, wilds on reels 2–4 with 2 tickets, or 5 tickets. 8 spins. Locked wilds gain +1× each spin. Pays 30× minimum.'
       :'Starts on 3 locked parcels (reels 1, 3, 5), or wilds on reels 2, 3 and 4 with 2 tickets, or 5 tickets. 8 free spins. '+CFG.hiddenBonus.rule+' The round ends at 5,000× including all features.'}
  ];
  const cols=w>=h*1.25?2:1, rows=Math.ceil(cards.length/cols), gx=brief?12:24, gy=brief?10:20;
  const cwid=(w-(cols-1)*gx)/cols, chei=(h-(rows-1)*gy)/rows, pad=Math.max(8,chei*.07);
  const ah=chei-2*pad, aw=Math.min(ah*(cols===1?1:1.08),cwid*(brief?.3:.38)), tw=cwid-aw-pad*3.5, room=chei-2*pad;
  const lhOf=f=>f*1.22, fitsAt=(f,c)=>f*1.55+wrap(c.body,tw,f).length*lhOf(f)<=room;
  // One copy size for all four cards: the largest that fits the fullest card.
  let fs=brief?26:Math.min(38,chei*.1);
  while(fs>(brief?15:19)&&!cards.every(c=>fitsAt(fs,c)))fs--;
  cards.forEach((c,i)=>{
    const cx=x+(i%cols)*(cwid+gx), cy=y+Math.floor(i/cols)*(chei+gy);
    ctx.save();ctx.fillStyle='rgba(4,26,38,.5)';rr(cx,cy,cwid,chei,Math.min(18,chei*.08));ctx.fill();ctx.restore();
    const ax=cx+pad, ay=cy+pad;
    if(c.art==='ante'){
      ctx.save();cutPath(ax,ay,aw,ah,Math.min(aw,ah)*.06);ctx.clip();
      framedSky('show/crossing',ax,ay,aw,ah,0);
      icon('ui/kit/icon_ante_on',ax+aw/2,ay+ah/2,Math.min(aw,ah)*.96);
      ctx.restore();
    }else routeImage(c.art,ax,ay,aw,ah,t+i*228);
    const tx=ax+aw+pad*1.5, lines=wrap(c.body,tw,fs);
    const ft=Math.min(fs*1.5,chei*.17), block=ft*1.15+lines.length*lhOf(fs), top=cy+(chei-block)/2;
    txt(c.title,tx,top+ft*.55,ft,{align:'left',ow:.16,maxW:tw});
    para(c.body,tx,top+ft*1.15+lhOf(fs)*.5,tw,fs,lhOf(fs),{align:'left'});
  });
}
// v9 F2 D4: the menu laid out for a short landscape screen. Content is drawn in a zoomed space so the smallest
// text stays near 9 css px; the frame stays at stage scale and the touch zones are mapped back afterwards.
function drawMenuShort() {
  dimAll(0.82);
  const m=G.menu, bx=22, by=16, bw=SW-44, bh=SH-32;
  panelBox(bx,by,bw,bh);
  const z=Math.max(1,11/(27*SC)), ix=bx+44, iy=by+36, vw=(bw-88)/z, vh=(bh-72)/z;
  const n0=mhits.length, live=!!(window.STK&&STK.live);
  ctx.save();ctx.translate(ix,iy);ctx.scale(z,z);
  const tabs=live?['PAYTABLE','FEATURES','PAYLINES','GAME INFO']:['PAYTABLE','FEATURES','PAYLINES'];
  const th=46, xw=54, gap=8, tw=(vw-xw-gap*(tabs.length+1)+gap)/tabs.length;
  tabs.forEach((t,i)=>wideBtn(i*(tw+gap),0,tw,th,t,()=>{if(i===3)STK.openRules();else m.tab=i;},{hot:m.tab===i}));
  wideBtn(vw-xw,0,xw,th,'X',()=>{G.menu=null;});
  const cy0=th+12, chh=vh-cy0, bet=curBet(), lb=bet/CFG.lines;
  if(m.tab===0){
    const foot=2*25+6, cols=5, rows=3, cwid=vw/cols, chei=(chh-foot)/rows;
    const ids=['h1','h2','h3','h4','h5','l1','l2','l3','l4','l5','wild','scatter','hidden'];
    ids.forEach((id,i)=>{
      const c=i%cols, r=Math.floor(i/cols), x=c*cwid, y=cy0+r*chei, wide=id==='hidden'?2:1;
      // v11 H2 D3: pays and captions about 10 css px where the cell allows (symbol a little smaller, text gets the room).
      const ss=Math.min(chei*.74,cwid*.34), tx=x+ss+8, tw2=cwid*wide-ss-10, fs=Math.min(40,(chei-6)/4-4,cwid*.15);
      drawSymbol(id,x+ss/2+4,y+chei*.5,ss*1.08,{});
      const nl=(id==='wild'||id==='scatter')?4:3, ty=y+chei*.5-nl*(fs+4)/2+(fs+4)/2;
      const line=(s,n,f,col)=>txt(s,tx,ty+n*(fs+4),f,{align:'left',ow:.14,shadow:.04,maxW:tw2,fill:col||['#fff','#cfe']});
      if(id==='hidden'){line('LOCKED PARCEL',0,fs);line('3 ON REELS 1, 3, 5',1,fs*.82,[P.labelBet,P.labelBet]);line('STARTS '+NAMES.hidden,2,fs*.82,[P.labelBet,P.labelBet]);}
      else if(id==='scatter'){[5,4,3].forEach((n,j)=>line(n+'  '+fmt(CFG.scatterPays[n]*bet),j,fs));line('ANYWHERE',3,fs*.82,[P.labelBet,P.labelBet]);}
      else{const pays=id==='wild'?CFG.pays[CFG.wildPaysAs]:CFG.pays[id];[2,1,0].forEach((j,n)=>line((j+3)+'  '+fmt(pays[j]*lb),n,fs));if(id==='wild')line('SUBSTITUTES',3,fs*.82,[P.labelBet,P.labelBet]);}
    });
    caption('20 AIRSHIPS PAY 5,000x   •   ROUND LIMIT 5,000x',vw/2,vh-44,24,vw*.96,P.gold);
    txt('PAYS SHOWN FOR CURRENT BET '+fmt(bet)+'. WILD SUBSTITUTES FOR ALL BUT SCATTER AND LOCKED PARCEL.',vw/2,vh-14,22,{ow:.12,shadow:.03,maxW:vw*.98,fill:['#cfe9ff','#8fb4d8']});
  }else if(m.tab===1){
    featureCards(0,cy0,vw,chh,true);
  }else{
    const cols=7, rows=Math.ceil(CFG.lines/cols), cwid=vw/cols, chei=chh/rows;
    CFG.paylines.forEach((pl,i)=>{
      const c=i%cols, r=Math.floor(i/cols), gw=Math.min(cwid*.78,chei*.74*5/4), gh=gw*4/5, x=c*cwid+(cwid-gw)/2, y=cy0+r*chei+(chei-gh)/2+10;
      ctx.save();ctx.fillStyle='rgba(0,0,0,0.35)';rr(x,y,gw,gh,5);ctx.fill();
      ctx.strokeStyle='rgba(255,255,255,0.15)';ctx.lineWidth=1;
      for(let k=1;k<5;k++){ctx.beginPath();ctx.moveTo(x+k*gw/5,y);ctx.lineTo(x+k*gw/5,y+gh);ctx.stroke();}
      for(let k=1;k<4;k++){ctx.beginPath();ctx.moveTo(x,y+k*gh/4);ctx.lineTo(x+gw,y+k*gh/4);ctx.stroke();}
      ctx.beginPath();pl.forEach((row,q)=>{const px_=x+(q+.5)*gw/5,py_=y+(row+.5)*gh/4;q?ctx.lineTo(px_,py_):ctx.moveTo(px_,py_);});
      ctx.lineJoin='round';ctx.strokeStyle=P.gold;ctx.lineWidth=Math.max(2.5,gw/26);ctx.stroke();
      ctx.fillStyle='#fff';pl.forEach((row,q)=>{ctx.beginPath();ctx.arc(x+(q+.5)*gw/5,y+(row+.5)*gh/4,gw/38+1.5,0,TAU);ctx.fill();});
      carryLine(i,pl,x,y,gw,gh);
      ctx.restore();txt(String(i+1),x+gw/2,y-10,21,{ow:.14,shadow:.03});
    });
  }
  ctx.restore();
  for(let i=n0;i<mhits.length;i++){const h=mhits[i];h.x=ix+h.x*z;h.y=iy+h.y*z;h.w*=z;h.h*=z;}
}
// v11 H2 D3: phone paytable. Two columns, pays about 12 css px, the Locked Parcel on its own full-width row.
// Same text as the wide paytable; the footer is laid out from the bottom so nothing leaves the panel.
function payPhone(x0,y0,w,h,E,bet,lb){
  const ids=['h1','h2','h3','h4','h5','l1','l2','l3','l4','l5','wild','scatter','hidden'];
  const t1='Night Mail: 1–3 wilds each spin. Stamps add on a line. Three stamps raise the minimum and add two spins, up to three times.';
  const t2='Locked Hold starts on 3 locked parcels (reels 1, 3, 5), wilds on reels 2–4 with 2 tickets, or 5 tickets. Locked wilds gain +1× each later spin.';
  const cw2=w-40, lhF=34, n1=E-96, n2=E-62;
  const L1=wrap(t1,cw2,30).length, L2=wrap(t2,cw2,30).length;
  const p2=n1-40-(L2-1)*lhF, p1=p2-42-(L1-1)*lhF, gb=p1-118-10;
  caption('20 AIRSHIPS PAY 5,000x',SW/2,p1-92,44,w,P.gold);
  caption('ROUND LIMIT 5,000x',SW/2,p1-50,36,w,P.gold);
  para(t1,SW/2,p1,cw2,30,lhF);
  para(t2,SW/2,p2,cw2,30,lhF);
  txt('PAYS SHOWN FOR CURRENT BET '+fmt(bet)+'.',SW/2,n1,28,{ow:.12,shadow:.03,maxW:w-110,fill:['#cfe9ff','#8fb4d8']});
  txt('WILD SUBSTITUTES FOR ALL BUT SCATTER AND LOCKED PARCEL.',SW/2,n2,28,{ow:.12,shadow:.03,maxW:w-110,fill:['#cfe9ff','#8fb4d8']});
  const rows=7, rowH=(gb-y0)/rows, gx=24, cwid=(w-gx)/2;
  const fs=Math.min(38,(rowH-12)/4.8), lh=fs*1.26;
  ids.forEach((id,i)=>{
    const wide=id==='hidden', c=wide?0:i%2, r=wide?6:Math.floor(i/2);
    const x=x0+c*(cwid+gx), cy=y0+r*rowH+rowH/2, cell=wide?w:cwid;
    const ss=Math.min(rowH*.7,cwid*.34), tx=x+ss+16, tw=cell-ss-22;
    drawSymbol(id,x+ss/2+6,cy,ss*1.08,{});
    const n=(id==='wild'||id==='scatter')?4:3, ty=cy-n*lh/2+lh/2;
    const line=(s,k,f,col)=>txt(s,tx,ty+k*lh,f,{align:'left',ow:.14,shadow:.04,maxW:tw,fill:col||['#fff','#cfe']});
    if(id==='hidden'){
      line('LOCKED PARCEL',0,fs);
      line('3 ON REELS 1, 3, 5',1,fs*.86,[P.labelBet,P.labelBet]);
      line('STARTS '+NAMES.hidden,2,fs*.86,[P.labelBet,P.labelBet]);
    }else if(id==='scatter'){
      [5,4,3].forEach((q,j)=>line(q+'  '+fmt(CFG.scatterPays[q]*bet),j,fs));
      line('ANYWHERE',3,fs*.86,[P.labelBet,P.labelBet]);
    }else{
      const pays=id==='wild'?CFG.pays[CFG.wildPaysAs]:CFG.pays[id];
      [2,1,0].forEach((j,k)=>line((j+3)+'  '+fmt(pays[j]*lb),k,fs));
      if(id==='wild')line('SUBSTITUTES',3,fs*.86,[P.labelBet,P.labelBet]);
    }
  });
}
function drawMenu() {
  if(L.short){drawMenuShort();return;}
  dimAll(0.82);
  // v11 H2 D3: on a phone the menu panel uses the whole visible height (the stage is letterboxed) so the paytable can be set larger.
  const phone = orient === 'port' && W < 600, vTop = -OY / SC, vSpan = H / SC;
  const m = G.menu, bx = 70, by = phone ? vTop + 56 : orient === 'land' ? 50 : 90, bw = SW - 140, bh = phone ? vSpan - 112 : SH - (orient === 'land' ? 100 : 180);
  panelBox(bx, by, bw, bh);
  const tabs = (window.STK && STK.live ? ['PAYTABLE', 'FEATURES', 'PAYLINES', 'GAME INFO'] : ['PAYTABLE  •  WIN UP TO 5,000x', 'FEATURES', 'PAYLINES']); const tw = (bw - 200 - 10 * (tabs.length - 3)) / tabs.length;
  tabs.forEach((t, i) => wideBtn(bx + 40 + i * (tw + 10), by + 30, tw, 80, t, () => { if (i === 3) STK.openRules(); else m.tab = i; }, { hot: m.tab === i }));
  wideBtn(bx + bw - 130, by + 30, 90, 80, 'X', () => { G.menu = null; });
  const cx0 = bx + 40, cy0 = by + 140, cw = bw - 80, chh = bh - 180;
  const bet = curBet(), lb = bet / CFG.lines;
  if (m.tab === 0 && phone) {
    payPhone(cx0, cy0, cw, chh, by + bh, bet, lb);
  } else if (m.tab === 0) {
    // The Engine adapter replaces the local mystery row with the visible parcel.
    if(!window.STK?.live&&SIL.hidden&&!reduce)animateSeal();
    const ids = ['h1', 'h2', 'h3', 'h4', 'h5', 'l1', 'l2', 'l3', 'l4', 'l5', 'wild', 'scatter', 'hidden'];
    const cols = orient === 'land' ? 5 : 3, rows = Math.ceil(ids.length / cols); const cwid = cw / cols, chei = (chh-(orient==="land"?119:345)) / rows;
    if(orient==='port'){
      caption('20 AIRSHIPS PAY 5,000x',SW/2,by+bh-380,44,cw,P.gold);
      caption('ROUND LIMIT 5,000x',SW/2,by+bh-336,36,cw,P.gold);
      para('Night Mail: 1–3 wilds each spin. Stamps add on a line. Three stamps raise the minimum and add two spins, up to three times.',SW/2,by+bh-288,cw-40,29,32);
      para('Locked Hold starts on 3 locked parcels (reels 1, 3, 5), wilds on reels 2–4 with 2 tickets, or 5 tickets. Locked wilds gain +1× each later spin.',SW/2,by+bh-190,cw-40,27,31);
    }else{
    caption('20 AIRSHIPS PAY 5,000x   •   ROUND LIMIT 5,000x',SW/2,by+bh-176,30,cw,P.gold);
    caption('Night Mail: 1–3 wilds each spin. Stamps add on a line. Every 3 stamps upgrades the route and adds 2 spins, up to 3 times.',SW/2,by+bh-138,27,cw);
    caption('Locked Hold starts on 3 locked parcels (reels 1, 3, 5), wilds on reels 2–4 with 2 tickets, or 5 tickets. Locked wilds earn +1× each later spin.',SW/2,by+bh-102,27,cw);
    }
    ids.forEach((id, i) => {
      const c = i % cols, r = Math.floor(i / cols), x = cx0 + c * cwid, y = cy0 + r * chei;
      const ss = Math.min(chei * 0.62, cwid * 0.42);
      if (id === 'hidden') { drawSymbol('hidden', x + 12 + ss / 2, y + chei * 0.08 + ss / 2, ss * 1.1, {}); const fs = Math.min(30, chei * 0.14), lx = x + 12 + ss + 14, ty = y + chei * 0.12, lw = cwid - ss - 34; txt('LOCKED PARCEL', lx, ty, fs, { align: 'left', ow: 0.14, shadow: 0.04, maxW: lw, fill: ['#fff', '#cfe'] }); txt('3 ON REELS 1, 3, 5', lx, ty + fs + 8, fs * 0.8, { align: 'left', ow: 0.14, maxW: lw, fill: [P.labelBet, P.labelBet] }); txt('STARTS ' + NAMES.hidden, lx, ty + 2 * (fs + 8), fs * 0.8, { align: 'left', ow: 0.14, maxW: lw, fill: [P.labelBet, P.labelBet] }); return; }
      drawSymbol(id, x + 12 + ss / 2, y + chei * 0.08 + ss / 2, ss * 1.1, {});
      const fs = Math.min(30, chei * 0.14); let ty = y + chei * 0.12;
      if (id === 'scatter') { [5, 4, 3].forEach((n, j) => txt(n + '  ' + fmt(CFG.scatterPays[n] * bet), x + 12 + ss + 14, ty + j * (fs + 8), fs, { align: 'left', ow: 0.14, shadow: 0.04, maxW: cwid - ss - 36, fill: ['#fff', '#cfe'] })); txt('ANYWHERE', x + 12 + ss + 14, ty + 3 * (fs + 8), fs * 0.8, { align: 'left', ow: 0.14, maxW: cwid - ss - 36, fill: [P.labelBet, P.labelBet] }); }
      else { const pays = id === 'wild' ? CFG.pays[CFG.wildPaysAs] : CFG.pays[id]; [2, 1, 0].forEach((j, n) => txt((j + 3) + '  ' + fmt(pays[j] * lb), x + 12 + ss + 14, ty + n * (fs + 8), fs, { align: 'left', ow: 0.14, shadow: 0.04, maxW: cwid - ss - 36, fill: ['#fff', '#cfe'] })); if (id === 'wild') txt('SUBSTITUTES', x + 12 + ss + 14, ty + 3 * (fs + 8), fs * 0.8, { align: 'left', ow: 0.14, maxW: cwid - ss - 36, fill: [P.labelBet, P.labelBet] }); }
    });
    // Footer sits inside the painted rim (the rim line is about 40 units above the panel edge).
    if (orient === 'port') {
      txt('PAYS SHOWN FOR CURRENT BET ' + fmt(bet) + '.', SW / 2, by + bh - 92, 24, { ow: 0.12, shadow: 0.03, maxW: bw - 150, fill: ['#cfe9ff', '#8fb4d8'] });
      txt('WILD SUBSTITUTES FOR ALL BUT SCATTER AND LOCKED PARCEL.', SW / 2, by + bh - 62, 24, { ow: 0.12, shadow: 0.03, maxW: bw - 150, fill: ['#cfe9ff', '#8fb4d8'] });
    } else txt('PAYS SHOWN FOR CURRENT BET ' + fmt(bet) + '. WILD SUBSTITUTES FOR ALL BUT SCATTER AND LOCKED PARCEL.', SW / 2, by + bh - 62, 22, { ow: 0.12, shadow: 0.03, maxW: bw - 170, fill: ['#cfe9ff', '#8fb4d8'] });
  } else if (m.tab === 1) {
    featureCards(cx0, cy0 - 4, cw, chh + 4, false);
  } else {
    const cols = orient === 'land' ? 5 : 4, rows = Math.ceil(CFG.lines / cols); const cwid = cw / cols, chei = chh / rows;
    CFG.paylines.forEach((pl, i) => {
      const c = i % cols, r = Math.floor(i / cols); const gw = Math.min(cwid * 0.7, chei * 0.9 * 5 / 4), gh = gw * 4 / 5; const x = cx0 + c * cwid + (cwid - gw) / 2, y = cy0 + r * chei + (chei - gh) / 2 + 8;
      ctx.save(); ctx.fillStyle = 'rgba(0,0,0,0.35)'; rr(x, y, gw, gh, 6); ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.15)'; ctx.lineWidth = 1; for (let k = 1; k < 5; k++) { ctx.beginPath(); ctx.moveTo(x + k * gw / 5, y); ctx.lineTo(x + k * gw / 5, y + gh); ctx.stroke(); } for (let k = 1; k < 4; k++) { ctx.beginPath(); ctx.moveTo(x, y + k * gh / 4); ctx.lineTo(x + gw, y + k * gh / 4); ctx.stroke(); }
      ctx.beginPath(); pl.forEach((row, rr_) => { const px = x + (rr_ + 0.5) * gw / 5, py = y + (row + 0.5) * gh / 4; rr_ ? ctx.lineTo(px, py) : ctx.moveTo(px, py); });
      ctx.lineJoin = 'round'; ctx.strokeStyle = P.gold; ctx.lineWidth = Math.max(3, gw / 28); ctx.stroke();
      ctx.fillStyle = '#fff'; pl.forEach((row, rr_) => { ctx.beginPath(); ctx.arc(x + (rr_ + 0.5) * gw / 5, y + (row + 0.5) * gh / 4, gw / 40 + 2, 0, TAU); ctx.fill(); });
      carryLine(i,pl,x,y,gw,gh);
      ctx.restore(); txt(String(i + 1), x + gw / 2, y - 12, 20, { ow: 0.14, shadow: 0.03 });
    });
  }
}
function drawToast() {
  const t = G.toast; if (!t || NOW > t.until) return;
  const a = clamp(Math.min((NOW - t.t0) / 150, (t.until - NOW) / 300), 0, 1);
  const p=L.plaque;
  pressMetal(p.x-5,p.y-4,p.w+10,p.h+8,5);
  txt(t.s,p.cx,p.cy,p.h*.66,{alpha:a,maxW:p.w*.95});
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
function tpPanel(r){pressMetal(r.x,r.y,r.w,r.h,Math.min(10,r.h*.115));}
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
    // The panel keys keep their full touch area, but the drawn icon sits inside the painted rim.
    if(id==='menu'||id==='sound'){ctx.translate(0,(id==='menu'?1:-1)*L.panel.h*.035);ctx.scale(.7,.7);}
    const framed=id==='spin'||id==='turbo'||id==='auto'||id==='buy';
    if(framed){
      slab(0,0,s,{});
      if(border)ring(0,0,s*.91,border,s*.048);
    }
    if(id==='buy'){
      // A parcel over a plain BUY label, so the key names itself.
      const bob=0;
      hero('parcel',0,-s*.13+bob,s*.46,0);
      txt('BUY',0,s*.27,s*.3,{maxW:s*.68,ow:.13});
    }
    // The icon has its own joint. Keep its housing, touch area and stop transition fixed.
    if(!blocked&&!G.busy&&!disabled&&!held&&!reduce&&(id!=='spin'||turn>395)){
      if(!clockworkKey(id,s))face(s);
    }else face(s);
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
      ctx.save();ctx.rotate((spinning?1:-1)*stop*TAU*.48);
      icon('ui/kit/icon_spin',0,0,s*scale);ctx.restore();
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
  button('turbo',()=>{if(window.STKF&&STKF('disabledTurbo'))return;G.speed=G.speed==='normal'?'turbo':G.speed==='turbo'&&!(window.STKF&&STKF('disabledSuperTurbo'))?'super':'normal';},s=>{
    const pop=tpPulse(tpAge('speed',G.speed),245);
    if (G.speed==='super') {
      bolt(-s*.16,s*.075*pop,s*.74,1);bolt(s*.16,-s*.075*pop,s*.74,1);
    } else bolt(0,-s*.06*pop,s*.99,G.speed==='turbo'?1:.54);
  },!!(window.STKF&&STKF('disabledTurbo')),G.speed==='normal'?null:G.speed==='turbo'?P.gold:P.red);
  button('auto',()=>{if(G.auto>0) G.auto=0; else if(!G.busy&&!(window.STKF&&(STKF('disabledAutoplay')||STKF('replayLock')))) G.menu={type:'auto',t0:NOW};},s=>{
    const pop=tpPulse(tpAge('auto',G.auto),220);
    if(G.auto>0) txt(String(G.auto),0,0,s*(.45+.055*pop),{maxW:s*.72,ow:.13});
    else icon('ui/kit/icon_auto',0,0,s*.94);
  },(G.busy && !(G.auto>0))||!!(window.STKF&&(STKF('disabledAutoplay')||STKF('replayLock'))),G.auto>0 ? P.gold : null);
  for(const id of ['minus','plus']) {
    const d=id==='plus'?1:-1;
    button(id,()=>setBet(d),s=>icon('ui/kit/icon_'+id,0,0,s*.96),
      tpBetLocked() || G.betIdx+d<0 || G.betIdx+d>=CFG.bets.length);
  }
  button('ante',()=>{if(!G.busy&&!(window.STKF&&STKF('replayLock'))){G.ante=!G.ante;if(window.STK&&STK.live)toast(G.ante?NAMES.ante+' ON: '+fmt(spinCost())+' PER SPIN':NAMES.ante+' OFF: '+fmt(spinCost())+' PER SPIN');}},s=>{
    const age=tpAge('toggle',G.ante);
    const amount=G.ante?easeOut(age/200):1-easeOut(age/200);
    const sw=s*.91, cy=s*.176;
    const y=L.compact?s*.174:s*.188;
    txt(G.ante?'ANTE ON':'ANTE',0,-cy,L.labelSize,{ow:.12,fill:G.ante?'#9EFFCF':'#FFC85C',maxW:s*.84});
    if(age>=200)icon('ui/kit/icon_ante_'+(G.ante?'on':'off'),0,y,sw);
    else {
      ctx.fillStyle=P.outline;rr(-sw*.332,y-sw*.17,sw*.664,sw*.34,sw*.17);ctx.fill();
      ctx.fillStyle=P.tealDark;rr(-sw*.30,y-sw*.14,sw*.60,sw*.28,sw*.14);ctx.fill();
      const x=lerp(-.158,.158,amount)*sw;
      ctx.fillStyle=amount>.5?P.gold:P.labelBalance;
      ctx.beginPath();ctx.arc(x,y,sw*.13,0,TAU);ctx.fill();
      ctx.fillStyle=P.cream;ctx.beginPath();ctx.arc(x-sw*.038,y-sw*.04,sw*.049,0,TAU);ctx.fill();
    }
  },G.busy||!!(window.STKF&&STKF('replayLock')),G.ante?P.gold:null);
  button('buy',openBuy,()=>{},G.ante||G.busy||!!(window.STKF&&(STKF('disabledBuyFeature')||STKF('replayLock'))));
  button('menu',()=>{if(!G.busy)G.menu={type:'menu',tab:0,t0:NOW};},s=>icon('ui/kit/icon_menu',0,0,s*1.04),G.busy);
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


function tpScoreSlab(p){
  const h=p.h;
  ctx.save();ctx.translate(p.x,p.y);
  plate(0,0,p.w,p.h);
  for(const sx of L.seams){
    const x=sx-p.x;
    ctx.fillStyle='#092637';ctx.fillRect(x,h*.18,h*.015,h*.62);
    ctx.fillStyle='#306071';ctx.fillRect(x+h*.015,h*.19,h*.011,h*.61);
  }
  ctx.restore();
}
function tpBetTrack(){
  const r=L.slider, t=G.betIdx/Math.max(1,CFG.bets.length-1);
  const x=r.x+t*r.w, y=r.cy, radius=Math.min(r.h*.238,r.w*.141);
  ctx.save();if(tpBetLocked())ctx.globalAlpha*=.49;
  ctx.lineCap='round';ctx.strokeStyle='#081B30';ctx.lineWidth=radius*1.19;
  ctx.beginPath();ctx.moveTo(r.x,y);ctx.lineTo(r.x+r.w,y);ctx.stroke();
  ctx.lineWidth=radius*.61;ctx.strokeStyle='#F8AC38';
  ctx.beginPath();ctx.moveTo(r.x,y);ctx.lineTo(x,y);ctx.stroke();
  const disc=(cx,cy,d,color)=>{
    ctx.beginPath();ctx.arc(cx,cy,d,0,TAU);ctx.fillStyle=color;ctx.fill();
  };
  disc(x,y,radius*1.14,P.outline);
  disc(x,y,radius*.91,'#DF762C');
  disc(x,y-radius*.13,radius*.78,'#FFDB75');
  disc(x-radius*.26,y-radius*.36,radius*.27,'#FFF4C9');
  if(!reduce&&!tpBetLocked()){
    // The brass wheel winds over its axle. Never move the chosen bet.
    const q=keyKick(6930,4310,780);
    ctx.translate(x,y);ctx.rotate(-.54+q*1.72);
    ctx.strokeStyle='#934225';ctx.lineWidth=radius*.21;
    ctx.beginPath();ctx.moveTo(-radius*.32,0);ctx.lineTo(radius*.48,0);ctx.stroke();
  }
  ctx.restore();
}
function drawHud(){
  tpScoreSlab(L.panel);
  const rollAge=tpAge('roll',G.phase==='win');
  const winPop=tpPulse(rollAge,G.phase==='win'?245:320);
  for(const [id,label,col,val] of [
    ['bal','BALANCE','#FFC85C',G.balance],
    ['bet','BET','#FFC85C',spinCost()],
    ['win','WIN','#FFC85C',G.winShown]
  ]){
    const r=L.hud[id], win=id==='win'&&val>0, h=r.h;
    const pop=id==='win'?(win?winPop:0):tpPulse(tpAge('hud:'+id,val),245);
    const compact=L.compact||id==='bet';
    const sz=Math.max((L.short?11.5:14)/SC,L.panel.h*(compact?.213:.226))*(1+.068*pop);
    const above=compact?.251:.18;
    // Labels stay clear of the painted gold rim: the BET label sits lower and a little smaller.
    const pp=L.panel;
    let ly=r.cy-h*above, dv=0, ls=L.labelSize;
    if(L.short&&L.compact){
      // v11 H2 D2: a thin bar has no room to stack label over value. Label at the left of its cell, value at the right, one row.
      const frac={bal:.4,bet:.3,win:.27}[id], pad=r.w*.045, rowY=pp.cy-pp.h*.2;
      txt(label,r.x+pad,rowY,ls,{align:'left',fill:col,ow:.115,shadow:.035,maxW:r.w*frac});
      txt((id==='bal'&&window.STK&&STK.live?STK.fmtBal:fmt)(val),r.x+r.w-pad,rowY,sz,{align:'right',
        fill:win?['#FFF8CE','#FFBC3A']:'#FFF9E4',ow:.12,shadow:.052,maxW:r.w*(1-frac-.14)});
      continue;
    }
    if(L.compact)ly+=pp.h*.035;
    else if(id==='bet'){ly=pp.cy-pp.h*.246;dv=pp.h*.046;ls*=.8;}
    txt(label,r.cx,ly,ls,{fill:col,ow:.115,shadow:.035,maxW:r.w*.95});
    txt((id==='bal'&&window.STK&&STK.live?STK.fmtBal:fmt)(val),r.cx,r.cy+h*.166+dv+(L.compact?h*.117:id==='bet'?h*.11:0),sz,{
      fill:win?['#FFF8CE','#FFBC3A']:'#FFF9E4',ow:.12,shadow:.052,maxW:r.w*.928});
  }
  tpBetTrack();
}
function drawSplash() {
  const elapsed=reduce?1e9:Math.max(0,NOW-(G.bootAt??0));
  // Fit the visible canvas, including the extra width on near-square windows.
  // Keep everything in stage coordinates so button hits use the same transform.
  const vw=W/SC, vh=H/SC, top=(SH-vh)/2, mid=SW/2;
  const pitch=Math.min(vw*.32,vh*.46);
  const narrow=clamp((1.4-vw/vh)/.7,0,1);
  // v11 H2 D2: captions never drop below ~8.4 css px, titles ~10.5 (tiny embeds use the short copy).
  const tiny=SC<.3;
  const title=Math.max(pitch*(.085+.049*narrow),10.5/SC), body=Math.max(pitch*(.059+.054*narrow),8.4/SC);
  const leading=body*1.2, copyW=pitch*.91;
  const logo=Math.min(vw*.177,vh*.131), studio=Math.max(Math.min(pitch*.135,vh*.034),9/SC);
  const headH=logo*1.12+studio, h=Math.min(vh*.093,pitch*.43), w=h*4.1;
  const cards=SPLASH().map((it,i)=>{
    const titles=[it.t], lines=wrap(tiny&&it.s?it.s:it.d,copyW,body);
    // Avoid an isolated final word on the smaller cards.
    if(lines.length>2 && !lines.at(-1).includes(' ')){
      const words=lines.at(-2).split(' ');
      const tail=words.at(-1)+' '+lines.at(-1);
      if(words.length>2 && wrap(tail,copyW,body).length===1){
        lines.splice(-2,2,words.slice(0,-1).join(' '),tail);
      }
    }
    const drop=0;   // v11 H2 D7: all three cards share one top and one title line
    const copyH=pitch*.062+titles.length*title*1.05+lines.length*leading;
    return {it,titles,lines,drop,copyH};
  });
  const maxCopy=Math.max(...cards.map(c=>c.drop+c.copyH));
  const artH=Math.min(pitch*.92*4/3,vh*.435,vh*.875-headH-h-maxCopy);
  const artW=artH*.75;
  const space=vh-headH-h-artH-maxCopy;
  const headY=top+space*.25, rowY=headY+headH+space*.24;
  const x=mid-w/2, y=top+vh-space*.22-h;
  ctx.save();
  // Leave the open sky visible. Give small white type contrast over the dock.
  const shade=ctx.createLinearGradient(0,rowY+artH*.82,0,rowY+artH+maxCopy);
  shade.addColorStop(0,'rgba(4,8,20,0)');
  shade.addColorStop(.6,'rgba(4,8,20,.65)');
  shade.addColorStop(1,'rgba(4,8,20,.77)');
  ctx.fillStyle=shade;
  ctx.fillRect(mid-vw/2,top,vw,vh);
  const intro=easeOutBack(elapsed/470);
  const badgeH=logo*1.24, badgeW=badgeH*1.89;
  TP.badge(ctx,I('board/badge'),mid-badgeW/2,headY-logo*.212+logo*.06*(1-intro),badgeW,badgeH,0,easeOut(elapsed/210));
  txt(NAMES.studio,mid,headY+headH-studio*.5,studio,
      {ow:.16,fill:['#e3fffa','#65d4cf'],alpha:easeOut(elapsed/340)});
  cards.forEach(({it,titles,lines,drop},i)=>{
    const t=elapsed-60-i*105, settle=easeOutBack(t/525);
    const drift=0;
    ctx.save();
    ctx.globalAlpha*=easeOut(t/285);
    ctx.translate(mid+(i-1)*pitch,rowY+drop+drift+(1-settle)*pitch*.12);
    ctx.scale(.9+.1*settle,.9+.1*settle);
    cardFace(it,-artW/2,0,artW,artH);
    let pen=artH+pitch*.037;
    for(const line of titles) {
      txt(line,0,pen+title*.525,title,{maxW:copyW,ow:.134});
      pen+=title*1.05;
    }
    pen+=pitch*.025;
    for(const line of lines) {
      txt(line,0,pen+leading*.5,body,{maxW:copyW,ow:.12,shadow:.045,fill:'#fff'});
      pen+=leading;
    }
    ctx.restore();
  });
  const held=tpDown(mid,y+h/2,w,h);
  const bounce=reduce?0:.02*tpPulse(elapsed-540,325);
  ctx.translate(mid,y+h/2);
  ctx.scale(held?.948:1+bounce,held?.948:1+bounce);
  ctx.translate(-mid,-y-h/2);
  wideBtn(x,y,w,h,'CONTINUE',leaveSplash,{hot:true});
  ctx.restore();
}

// Registered to the reel well, never to a particular device resolution.
const ceilingText='WIN UP TO 5,000x';
function caption(text,x,y,size,width,color=P.cream,alpha){
  txt(text,x,y,size,{maxW:width,fill:color,ow:.115,shadow:.055,alpha});
}
function medal(x,y,r,filled,label,focus=false,gold=false){
  ctx.save();ctx.translate(x,y);
  ctx.lineWidth=4;
  for(const [s,c] of [[1,P.outline],[.88,filled?(gold?'#fff0a6':P.gold):'#5c9399'],[.7,filled?(focus?'#c3432b':gold?'#e58a20':'#9d481e'):'#103247']]){
    ctx.fillStyle=c;ctx.beginPath();ctx.arc(0,0,r*s,0,TAU);ctx.fill();
  }
  if(label)caption(label,0,0,r*.97,1.48*r);
  else if(filled)drawImg('feature/fx/star',-r*.63,-r*.63,1.26*r,1.26*r);
  ctx.restore();
}
function route(f){
  const night=G.mode==='fs',r=L.logo,w=r.w,h=r.h;
  const plaque=L.plaque;
  const winText=f.phase==='win'&&f.count>0&&f.tier==='small'&&!scene?.holdHud?'WIN  '+fmt(f.count):null;
  if(!G.fsInfo){
    TP.badge(ctx,I('board/badge'),r.x,r.y,r.w,r.h,0,1);
    if(winText)caption(winText,plaque.cx,plaque.cy,plaque.h*.84,plaque.w*.94);
    else if(f.phase==='trigger'){
      // Say why the round started. A natural Locked Hold names its trigger.
      const why={wilds:'WILDS + 2 TICKETS · LOCKED HOLD',five:'5 TICKETS · LOCKED HOLD',symbol:'LOCKED PARCELS · LOCKED HOLD'}[scene?.reason];
      caption(why||'SPECIAL DELIVERY',plaque.cx,plaque.cy,plaque.h*(why?.66:.75),plaque.w*.94);
    }
    else if(!G.menu){
      // Idle: never blank. Two lines trade places slowly (about 4 s each); the fades overlap, so at least one line is always drawn.
      const lines=['WIN UP TO 5,000×','3 TICKETS START NIGHT MAIL'];
      // v14: the line changes once per spin, never on a timer.
      caption(lines[(G.rounds||0)%2],plaque.cx,plaque.cy,plaque.h*.72,plaque.w*.93);
    }
    return;
  }
  pressMetal(r.x,r.y,r.w,r.h,Math.min(h*.074,16));
  // One name per feature: the plaque always names the round (or shows the spin's small win).
  const superRound=G.buyMode==='SUPER'||!!G.fsInfo.superRoute;
  const planeName=night?superRound?'SUPER NIGHT MAIL':'NIGHT MAIL':'LOCKED HOLD';
  if(winText)caption(winText,plaque.cx,plaque.cy,plaque.h*.84,plaque.w*.94);
  else if(night&&superRound){
    // SUPER badge on the plaque: a brass-red ribbon at the left, the mode name beside it.
    superRibbon(plaque.cx-plaque.w*.285,plaque.cy,plaque.w*.34,plaque.h*.7,plaque.h*.56);
    caption('NIGHT MAIL',plaque.cx+plaque.w*.17,plaque.cy,plaque.h*.74,plaque.w*.5);
  }
  else caption(planeName,plaque.cx,plaque.cy,plaque.h*.79,plaque.w*.93);
  const chips=G.route+(f.phase==='drop'?f.drops.filter((d,i)=>f.t>=845+i*220).length:0);
  if(night){
    const start=r.cx-w*.344,dx=w*.086;
    caption('STAMPS  '+Math.min(9,chips)+' / 9',r.cx,r.cy-h*.135,h*.235,w*.78);
    ctx.lineWidth=6;ctx.lineCap='round';ctx.strokeStyle='#1a2037';ctx.beginPath();ctx.moveTo(start,r.cy+h*.158);ctx.lineTo(start+8*dx,r.cy+h*.158);ctx.stroke();
    ctx.strokeStyle=P.gold;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(start,r.cy+h*.158);ctx.lineTo(start+Math.max(0,Math.min(8,chips-1))*dx,r.cy+h*.158);ctx.stroke();
    {
      // v9 F3 D5: the meter fills and flashes along the length that was just earned
      const sb=G.stampBeat,age=sb?NOW-sb.t0:9e9;
      if(!reduce&&sb&&age<800&&sb.to>sb.from){
        const e0=Math.max(0,sb.from-1),e1=Math.min(8,sb.to-1),k=1-age/800;
        ctx.save();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=.9*k;ctx.strokeStyle='#fff3c0';ctx.lineWidth=7;
        ctx.beginPath();ctx.moveTo(start+e0*dx,r.cy+h*.158);ctx.lineTo(start+(e0+(e1-e0)*easeOut(age/300))*dx,r.cy+h*.158);ctx.stroke();ctx.restore();
      }
    }
    for(let i=0;i<9;i++){
      const gate=(i+1)%3===0;
      // The next socket indexes in place. Filled stamps seat in sequence
      // at the actual parcel contact. Never move an awarded value to a new slot.
      const idle=0;
      const seat=reduce||f.phase!=='drop'||i<G.route?0:impulse(f.t-845-(i-G.route)*220,365);
      // v9 F3 D5/D6: progress beat. Stamps just counted pop in sequence and the tier gate they reach
      // flashes; one stamp short of a gate, that gate's socket throbs; Super's head-start stamps ping in.
      let beatK=0;
      const sb=G.stampBeat,age=sb?NOW-sb.t0:9e9;
      if(!reduce&&sb&&age<1100){
        if(i>=sb.from&&i<sb.to)beatK=.34*impulse(age-(i-sb.from)*130,420);
        if(sb.tier&&gate&&i===Math.floor(sb.to/3)*3-1)beatK+=.5*impulse(age-120,620);
      }
      const near=!reduce&&gate&&chips%3===2&&chips<9&&i===Math.floor(chips/3)*3+2;
      const throb=near?.2*(.5+.5*Math.sin(NOW/130)):0;
      const sup=isSuper();
      let ping=0;if(!reduce&&sup&&G.superOpen&&i<3){const sa=NOW-G.superOpen-300-i*260;ping=.4*impulse(sa,480);}
      const press=1+.22*seat+.117*idle+beatK+throb+ping;
      medal(start+dx*i,r.cy+h*.158,dx*(gate?.472:.315)*press,chips>i,gate?['3×','5×','10×'][Math.floor(i/3)]:'',gate,sup&&chips>i);
    }
  }else{
    caption('WILDS LOCK AND GROW',r.cx,r.cy-h*.146,h*.26,w*.8);
    caption('+1× PER SPIN',r.cx,r.cy+h*.18,h*.196,w*.6,'#a4faf1');
    if(!reduce)for(const sign of [-1,1]){
      const step=(f.phase==='interest'?impulse(f.t-155,490):0);
      ctx.save();ctx.translate(r.cx+sign*w*.367,r.cy+h*.18);
      ctx.rotate(sign*step*1.14);
      const d=Math.min(w*.058,h*.126);
      ctx.drawImage(I('feature/fx/coin'),-d*.5,-d*.5,d,d);ctx.restore();
    }
  }
  const a=L.fsA,b=L.fsB;
  function read(r,k,v,ink){
    tpPanel(r);
    if(r.h*SC<31){
      caption((k==='MIN STAMP'?'MIN':k==='WILDS HELD'?'HELD':k)+'  '+v,r.cx,r.cy,Math.min(13.5/SC,r.h*.72),r.w*.91,ink);
      return;
    }
    caption(k,r.cx,r.cy-r.h*.203,Math.min(r.h*.33,Math.max(13.5/SC,r.h*.257)),r.w*.74,ink);
    caption(v,r.cx,r.cy+r.h*.17,r.h*.385,r.w*.84);
  }
  {
    // v9 F3 D5: over the last three spins the SPIN counter turns hot and throbs, harder each spin
    const tn=night&&!reduce?mood().tens:0;
    ctx.save();
    if(tn){const p=1+(.03+.025*tn)*(.5+.5*Math.sin(NOW/(260-50*tn)));ctx.translate(a.cx,a.cy);ctx.scale(p,p);ctx.translate(-a.cx,-a.cy);}
    read(a,'SPIN',G.fsSpinNo+' / '+G.displaySpins,night&&mood().tens?'#ff9a5c':P.gold);
    ctx.restore();
  }
  if(night&&orient!=='port'){   // portrait: the HUD WIN already shows this total and the header has no room
    // v9 F3 D5: running round total, under the counters, ticking up as each spin pays
    const tgt=G.winShown||0;
    if(G.rtV==null||tgt<G.rtV-.005)G.rtV=tgt;
    else if(tgt>G.rtV+.004){G.rtV+=(tgt-G.rtV)*Math.min(1,(NOW-(G.rtAt||NOW))/160+.04);G.rtBump=NOW;}
    G.rtAt=NOW;
    const bump=reduce?0:impulse(NOW-(G.rtBump||0),380)*.5;
    const rx=f.port?L.logo.cx:b.cx,ry=f.port?L.logo.y+L.logo.h*1.12:b.y+b.h*1.62,rs=Math.min(b.h*.36,f.port?26:40);
    ctx.save();ctx.translate(rx,ry);ctx.scale(1+bump,1+bump);
    if(f.port)caption('ROUND  '+fmt(G.rtV),0,0,Math.max(rs,24),L.logo.w*.5);
    else{
      // v12 J2: its own small Carved Slab backing, so passing airships never run behind the figures
      const ph=Math.min(b.h*.86,rs*2.5),pw=b.w;
      ctx.scale(1/(1+bump),1/(1+bump));
      pressMetal(-pw/2,-rs*1.32,pw,ph,Math.min(ph*.074,10));
      caption('ROUND TOTAL',0,-rs*.66,rs*.56,pw*.82,P.labelBalance);
      ctx.scale(1+bump*.3,1+bump*.3);
      caption(fmt(G.rtV),0,rs*.3,rs*.9,pw*.78);
    }
    ctx.restore();
  }
  if(night&&isSuper()&&G.superOpen&&!reduce){
    // v9 F3 D6: Super's head start, said out loud over the board before spin 1
    const age=NOW-G.superOpen,k=sat(age/260)*(1-sat((age-1450)/250));
    if(k>0){
      ctx.save();ctx.globalAlpha=k;
      const cx=L.well.x+L.well.w/2,cy=L.well.y+L.well.h*.46,sc=.88+.12*easeOutBack(age/360);
      ctx.fillStyle='rgba(14,6,34,.62)';ctx.fillRect(L.well.x,cy-L.well.h*.22,L.well.w,L.well.h*.44);
      ctx.translate(cx,cy);ctx.scale(sc,sc);
      superRibbon(0,-L.well.h*.115,L.well.w*.5,L.well.h*.12,L.well.h*.098);
      caption('HEAD START',0,L.well.h*.035,L.well.h*.14,L.well.w*.86);
      caption('3 STAMPS IN  ·  MIN 3×',0,L.well.h*.135,L.well.h*.075,L.well.w*.86,'#ffd36a');
      ctx.restore();
    }
  }
  if(night&&isSuper()&&G.superOpen&&NOW-G.superOpen<500&&!reduce){ctx.save();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=.35*(1-(NOW-G.superOpen)/500);ctx.fillStyle='#b9a4ff';ctx.fillRect(-OX/SC,-OY/SC,W/SC,H/SC);ctx.restore();}
  // Locked Hold counts every wild on the board once it has landed, even before the lock list updates.
  let held=G.sticky.length;
  if(!night&&!G.spinning){
    const seen=new Set(G.sticky.map(([c,r])=>c+','+r));
    G.shown.forEach((col,c)=>col.forEach((id,rw)=>{if(id==='wild')seen.add(c+','+rw);}));
    held=seen.size;
  }
  read(b,night?'MIN STAMP':'WILDS HELD',night?CFG.freeSpins.tiers[G.level]+'×':String(held),P.labelBalance);
}
function hero(id,cx,cy,width,angle=0){
  const im=I('show/'+id);if(!im)return;
  if(id==='jackpot')return TP.chest(ctx,im,cx,cy,width,NOW-G.bootAt);
  const height=width*im.height/im.width;
  ctx.save();ctx.translate(cx,cy);ctx.rotate(angle);
  ctx.drawImage(im,-width/2,-height/2,width,height);ctx.restore();
}
function courier(cx,cy,w,t,angle=0,facing=1){
  const im=I('show/courier');if(!im)return;
  ctx.save();ctx.translate(cx,cy);ctx.rotate(angle);ctx.scale(facing*w/1536,w/1536);
  ctx.translate(-768,-512);
  // The sling rotates on a different key from the airship. Hide its join behind the brass eye.
  const swing=reduce?0:.14*Math.sin(t/402-.76)+.046*Math.sin(t/226);
  ctx.save();ctx.translate(762,715);ctx.rotate(swing);ctx.translate(-762,-715);
  ctx.drawImage(im,568,714,400,310,568,714,400,310);ctx.restore();
  ctx.drawImage(im,0,0,1536,716,0,0,1536,716);
  TP.propeller(ctx,170,425,344,reduce?.34:t/68,.36);
  ctx.restore();
}
TP.airlift=courier;
function safe(cx,cy,w,t,opening=0){
  const im=I('show/reserve');if(!im)return;
  ctx.save();ctx.translate(cx,cy);
  ctx.translate(-w*.5,0);ctx.scale(Math.cos(opening*1.54),1);ctx.translate(w*.5,0);
  ctx.drawImage(im,-w/2,-w/2,w,w);
  ctx.beginPath();ctx.arc(0,0,w*.388,0,TAU);ctx.clip();
  ctx.rotate(reduce?0:(smooth((t%4600-120)/990)+smooth((t%4600-2480)/835))*Math.PI*.5);
  ctx.drawImage(im,-w/2,-w/2,w,w);ctx.restore();
}
// v12 J1: where the delivery airship is at q (0..1 across the drop). The hull (sprite content reaches .29 x width above its centre once banked)
// always keeps a margin under the top edge of the visible canvas, so the whole ship shows at every aspect; it still skims the top of the board.
function shipTrack(q,port,big){
  const size=(big?port?680:840:port?245:280)*(.91+.16*Math.sin(Math.PI*q));
  const ww=W/SC, x=-OX/SC+ww+size*.6-(ww+1.2*size)*q;
  if(big)return {size,x,y:SH*(.2+.22*Math.sin(Math.PI*q))};
  const top=(SH-H/SC)/2, margin=Math.max(14,12/SC), bob=10;
  const y=Math.max(L.frame.y+39-(port?.2*size:0),top+margin+.29*size+bob)+Math.sin(q*TAU)*bob;   // portrait: ride higher so the hull is not hidden by the board top
  return {size,x,y};
}
function flyShip(f,q,big){
  if(reduce)return;
  const {size,x,y}=shipTrack(q,f.port,big);
  ctx.save();
  for(let i=0;i<6;i++){
    const u=(q*5+i/6)%1,s=size*(.1+.11*u);
    ctx.globalAlpha=(1-u)*.66;
    drawImg('feature/fx/cloud_puff',x+size*(.25+.72*u),y+size*(.08+.08*Math.sin(i*3.4))-s*.5,s,s);
  }
  ctx.restore();courier(x,y,size,f.t,big?-.2*Math.cos(q*Math.PI):.05,-1);
}

// Trigger flyby. Drawn right after the sky (behind the mascot, board and HUD), so the tickets that
// won are never covered. A smaller ship on a drifting arc: it banks with its climb, swells as it
// passes, bobs, and casts a soft shadow on the dock below.
function flyBehind(f){
  if(reduce)return;
  const q=sat(f.t/1380),port=f.port,kit=vaultParts();
  const ww=W/SC,size=(port?330:430)*(.86+.2*Math.sin(Math.PI*q));
  const e=q*(.9+.1*q);
  const x=-OX/SC+ww+size*.55-(ww+1.1*size)*e;
  const arc=SH*(port?.025:.075),bob=Math.sin(q*TAU*1.5)*13;
  const y=SH*(port?.085:.2)+arc*Math.sin(Math.PI*q)+bob;
  const vy=arc*Math.PI*Math.cos(Math.PI*q)+13*TAU*1.5*Math.cos(q*TAU*1.5);
  const bank=clamp(-vy*.0011,-.13,.13);
  if(kit){
    const sw=size*.8,sy=(L.mascot?L.mascot.feetY:SH*.9);
    ctx.save();ctx.globalAlpha=.34;ctx.drawImage(kit.shade,x-sw*.45,sy-sw*.05,sw,sw*.2);ctx.restore();
  }
  ctx.save();
  for(let i=0;i<6;i++){
    const u=(q*5+i/6)%1,s=size*(.1+.11*u);
    ctx.globalAlpha=(1-u)*.6;
    drawImg('feature/fx/cloud_puff',x+size*(.25+.72*u),y+size*(.08+.08*Math.sin(i*3.4))-s*.5,s,s);
  }
  ctx.restore();courier(x,y,size,f.t,bank,-1);
}
function stampFX(f){
  const u=L.cell, x=L.well.x,y=L.well.y;
  const ship=f.phase==='drop';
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
      const release=(impact-485)/f.duration,sh=shipTrack(release,f.port,false),ss=sh.size;
      const sx=sh.x;
      const sy=sh.y+.18*ss;   // v12 J1: the parcel leaves the hull wherever the ship now flies
      if(q>0&&q<1){
        ctx.save();ctx.translate(lerp(sx,tx,smooth(q)),lerp(sy,ty,q*q)-48*Math.sin(q*Math.PI));
        const size=u*(.43+.54*q);ctx.rotate((1-q)*-.63);hero('parcel',0,0,size);
        medal(size*.21,-size*.23,size*.21,true,d.mult+'×',true);ctx.restore();
      }
      const a=sat((f.t-impact)/340);
      {
        // v9 F3 D5: landing punch. The stamp's own art swells once, additively, and two dust puffs kick
        // off the cell floor; Super hits harder and tints the punch violet-white.
        const pq=sat((f.t-impact)/300),sup=isSuper();
        if(pq>0&&pq<1){
          const im=I('symbols/wild'),s=u*(1.04+(sup?.5:.3)*easeOut(pq));
          ctx.save();ctx.beginPath();ctx.rect(x,y,5*u,4*u);ctx.clip();ctx.globalCompositeOperation='lighter';
          ctx.globalAlpha=(sup?.6:.42)*(1-pq)*(1-pq);
          if(im)ctx.drawImage(im,tx-s/2,ty-s/2,s,s);
          ctx.globalAlpha=.5*(1-pq);
          for(const side of [-1,1]){const ps=u*(.16+.3*pq);drawImg('feature/fx/cloud_puff',tx+side*u*(.3+.34*pq)-ps/2,ty+u*.42-ps*(.6+.4*pq),ps,ps);}
          ctx.restore();
        }
      }
      if(a>0&&a<1){
        for(let j=0;j<9;j++){
          const angle=j*TAU/9,s=u*.22*(1-a),rad=u*(.18+.58*easeOut(a));
          drawImg(j%2?'feature/fx/star':'feature/fx/paper_scrap',tx+Math.cos(angle)*rad-s/2,ty+Math.sin(angle)*rad-s/2,s,s);
        }
        if(G.route+i<9){
          const p=smooth(a*1.28);
          medal(lerp(tx,L.logo.cx+L.logo.w*((G.route+i)*.086-.344),p),
            lerp(ty,L.logo.cy+L.logo.h*.158,p)-Math.sin(p*Math.PI)*94,24-p*9,true,'');
        }
      }
    });
  }
  if(f.phase==='interest'&&!reduce){
    // Interest coins fly first and the multiplier plates draw over them; the coins start under the
    // '+1x PER SPIN' panel instead of on it, so neither a plate nor that panel is ever covered.
    const none=()=>{};
    TP.stampValues({...f,plate:none,text:none,img:k=>k==='feature/fx/coin'?f.img(k):null},L.logo.cx,L.logo.y+L.logo.h*1.04);
    TP.stampValues({...f,img:k=>k==='feature/fx/coin'?null:f.img(k)},L.logo.cx,L.logo.cy);
  }else TP.stampValues(f,L.logo.cx,L.logo.cy);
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

// Two interleaved banks of painted clouds cover the visible canvas at the scene cut.
function shutter(f){
  const t=f.t,u=t<350?smooth(t/350):1-smooth((t-350)/400);
  if(reduce){dimAll(u);return;}
  const w=W/SC,h=H/SC,dir=scene.reverse?-1:1;
  ctx.save();ctx.translate(SW/2,SH/2);ctx.scale(dir,1);
  const rw=Math.max(w*.94,h*1.28);
  for(let i=0;i<3;i++){
    const sign=i===1?-1:1;
    const dx=sign*(1-u)*(rw+w)*.72;
    for(const side of [-1,1]){
      ctx.save();ctx.translate(dx+side*.263*w,(i-1)*h*.37);ctx.scale(side,i===0?-1:1);
      hero('cloudbank',0,0,rw);ctx.restore();
    }
  }
  courier((t/750-.5)*w*1.9,-h*.09*Math.sin(Math.PI*t/750),Math.min(.78*w,.91*h),t,-.14);
  ctx.restore();
}
function treasure(t,x,y,span,n){
  if(reduce)return;
  for(let i=0;i<n;i++){
    const q=(t/(1240+123*(i%4))+i*.617)%1;
    const a=2*q-1,d=span*(.092+.033*Math.sin(i))*Math.sin(Math.PI*q)**.36;
    ctx.save();ctx.translate(x+span*(.67*Math.sin(i*9.8)*q),y-span*(1-a*a)*(.34+.25*Math.cos(i*.83)));
    ctx.rotate(q*6+i);ctx.scale(.25+.75*Math.abs(Math.cos(9*q)),1);
    drawImg('feature/fx/coin',-d/2,-d/2,d,d);ctx.restore();
  }
}
function flight(t,hold,finish){
  if(reduce)return;
  const w=W/SC,h=H/SC,cx=SW/2,cy=SH/2;
  ctx.save();ctx.translate(cx,cy);
  // Two bands of mail with opposing depth and independent flight times.
  for(let i=0;i<32;i++){
    const q=(t/(3600+213*(i%8))+i*.618034)%1,near=i%4===0;
    const phase=i*3.26+q*6.283;
    const x=(q-.5)*w*1.23,y=h*(.41*Math.sin(i*97.7)+.138*Math.sin(phase));
    const k=Math.min(w,h)*(near?.095:.054)*(.96+.21*Math.cos(phase));
    ctx.save();ctx.translate(x,y);
    ctx.globalAlpha*=Math.min(1,Math.abs(x/w)*3.3+Math.abs(y/h)*1.1)**1.7*(near?.92:.73);
    ctx.rotate(Math.sin(phase*1.3)*.73+(hold?1.1:0));ctx.scale(1,.32+.68*Math.abs(Math.cos(phase)));
    if(finish&&i%2===0)drawImg('feature/fx/coin',-k/2,-k/2,k,k);
    else if(i%4===1)hero('parcel',0,0,k*1.32);
    else TP.ornament(ctx,I('type/ornaments'),'letter',0,0,k);
    ctx.restore();
  }
  ctx.restore();
}
function skyScene(f,hold,finish){
  const t=reduce?0:f.t,w=W/SC,h=H/SC,m=SW/2,mid=SH/2;
  const im=I(finish?'world/base-wide-far':hold?'show/depot':'show/crossing');
  const scale=Math.max(w/im.width,h/im.height)*(1.11+.035*Math.cos(t/1260));
  const iw=im.width*scale,ih=im.height*scale;
  backdrop(im,m-iw/2+w*.032*Math.sin(t/1320),mid-ih/2+h*.026*Math.sin(t/1130),iw,ih,t,hold&&!finish);
  if(!hold||finish){
    ctx.save();   // v15: solid clouds, no outlines showing through each other
    hero('cloudbank',m-w*.35+w*.075*Math.sin(t/1470),mid+h*.52,w*.81);
    hero('cloudbank',m+w*.4-w*.064*Math.sin(t/1780),mid+h*.56,w*.74);
    ctx.restore();
  }
  dimAll(finish?.32:hold?.24:.13);
  const radiance=ctx.createRadialGradient(m,mid,0,m,mid,w*.55);
  radiance.addColorStop(0,hold?'#ffab3d66':'#48e4ff59');radiance.addColorStop(1,'rgba(23,13,40,0)');
  ctx.save();ctx.globalCompositeOperation='screen';ctx.globalAlpha*=.67+.33*Math.sin(t/490);
  ctx.fillStyle=radiance;ctx.fillRect(m-w/2,mid-h/2,w,h);ctx.restore();
  flight(t,hold,finish&&!f.calm);   // v12 J1: no coins in the air on a calm TOTAL WIN
}
function presentation(hidden,finish=false){
  const f=frameInfo(), t=reduce?0:f.t, port=f.port;
  const k=reduce?1:easeOutBack(t/560);
  skyScene(f,hidden,finish);
  // Portrait outro: the chest takes the top, the mascot stands on the cloud deck below the card.
  const tall=finish&&port;
  const x=tall?SW*.5:port?SW*.265:SW*.14, y=tall?SH*.15:port?SH*.21:SH*.598;
  const size=tall?452:port?504:510;
  actorAt(f,'guest',tall?SW*.72:port?SW*.755:SW*.86,tall?SH*.968:port?SH*.324:SH*.876,size,finish?f.calm?'idle':'bigwin':'bonus',t);
  if(finish){
    const w=tall?420:port?421:447;
    hero('jackpot',x,y+(1-k)*260,w*k);
    if(!f.calm)treasure(t,x,y-w*.09,w*.79,14);
  }else if(hidden){
    safe(x,y+(1-k)*190,(port?419:422)*k,t);
    treasure(t,x,y+152,335,7);
  }else{
    courier(x+(k-1)*621+16*Math.sin(t/754),y-42+32*Math.cos(t/490),port?493:501,t,-.16+.067*Math.sin(t/690));
  }
}
// Brass-red ribbon with a swallowtail on each end; used for the SUPER badge. Canvas only.
function superRibbon(cx,cy,w,h,size){
  const tail=h*.3;
  ctx.save();ctx.translate(cx,cy);
  ctx.beginPath();
  ctx.moveTo(-w/2,-h/2);ctx.lineTo(w/2,-h/2);ctx.lineTo(w/2-tail,0);ctx.lineTo(w/2,h/2);ctx.lineTo(-w/2,h/2);ctx.lineTo(-w/2+tail,0);ctx.closePath();
  const g=ctx.createLinearGradient(0,-h/2,0,h/2);g.addColorStop(0,'#f0613f');g.addColorStop(.55,'#c4302f');g.addColorStop(1,'#7e1a2a');
  ctx.fillStyle=g;ctx.fill();
  ctx.lineJoin='round';ctx.lineWidth=Math.max(3,h*.16);ctx.strokeStyle='#291c35';ctx.stroke();
  ctx.lineWidth=Math.max(2,h*.07);ctx.strokeStyle='#e5b250';ctx.stroke();
  txt('SUPER',0,h*.02,size,{ow:.12,maxW:w-2*tail-h*.2,fill:['#fff7d4','#ffd36a']});
  ctx.restore();
}
function promptCue(y,t){
  const w=orient==='port'?649:545;
  ctx.save();ctx.translate(SW*.5,y);
  const s=reduce?1:easeOutBack((t-330)/304);
  ctx.scale(s,s);
  plate(-w/2,-61,w,122,true);
  txt('TAP TO CONTINUE',0,0,54,{ow:.1,maxW:w*.8});
  ctx.restore();
}
function boarding(f){
  const hidden=f.isHidden,port=f.port,superMail=G.buyMode==='SUPER'&&!hidden,t=reduce?10000:f.t;
  presentation(hidden);
  const mid=SW*.5, y=SH*(port?.433:.294), max=SW*(port?.905:.556);
  const head=hidden?NAMES.hidden:superMail?'NIGHT MAIL':NAMES.bonus;   // SUPER is the ribbon above it
  const text=hidden?'Held wilds gain +1× each later spin.':superMail?'STAMPS START AT 3×':'Collect 3 stamps to upgrade and add 2 spins.';
  const k=reduce?1:easeOutBack(t/433);
  const breath=0;   // v14: no idle motion on titles or panels
  ctx.save();ctx.translate(mid,y);
  ctx.scale(k*(1+breath),k*(1+breath));
  txt(head,0,0,port?151:172,{ow:.12,maxW:max});
  ctx.restore();
  if(superMail){
    // SUPER badge: a brass-red ribbon over the title, and the 3 stamps it starts with.
    const q=reduce?1:Math.max(0,easeOutBack((t-120)/420)), rh=port?74:66, rw=port?420:380, ry=y-(port?170:160);
    ctx.save();ctx.translate(mid,ry);ctx.scale(q,q);superRibbon(0,0,rw,rh,rh*.92);ctx.restore();
    const mr=port?24:22;
    ctx.save();ctx.globalAlpha*=sat(q);
    
    ctx.restore();
  }
  const a=reduce?1:easeOutBack((t-183)/462);
  ctx.save();ctx.translate(mid,y+(port?244:203));ctx.scale(a,a);
  const w=port?897:830,h=port?211:177;
  plate(-w/2,-h/2,w,h);
  txt(f.spins+' FREE SPINS',0,0,port?110:92,{maxW:w*.833});
  if(!reduce&&t>700&&t<4300){   // v14: one pass only
    // A soft glint drifts across the plate (a clipped gradient band, nothing cached).
    const gx=((t-700)%3600)/3600*(w+h)-w/2-h*.5;
    ctx.save();ctx.beginPath();ctx.rect(-w/2+14,-h/2+14,w-28,h-28);ctx.clip();
    ctx.globalCompositeOperation='lighter';ctx.transform(1,0,-.5,1,0,0);
    const gl=ctx.createLinearGradient(gx-h*.3,0,gx+h*.3,0);
    gl.addColorStop(0,'rgba(255,240,190,0)');gl.addColorStop(.5,'rgba(255,240,190,.22)');gl.addColorStop(1,'rgba(255,240,190,0)');
    ctx.fillStyle=gl;ctx.fillRect(gx-h*.3,-h/2,h*.6,h);ctx.restore();
  }
  ctx.restore();
  if(t>300){
    ctx.save();ctx.globalAlpha*=easeOut((t-300)/310);
    // v9 D8: both lines sit on a dark under-plate and are set larger, so they read clearly against the sky.
    {
      const py=y+(port?431:351)-(port?50:44), ph=(port?538:435)-(port?431:351)+(port?50:44)+(port?58:48), pw=port?max:max*.8;
      ctx.save();ctx.fillStyle='rgba(26,14,42,.74)';ctx.beginPath();
      if(ctx.roundRect)ctx.roundRect(mid-pw/2,py,pw,ph,26);else ctx.rect(mid-pw/2,py,pw,ph);
      ctx.fill();ctx.restore();
    }
    caption(text,mid,y+(port?431:351),port?54:50,max*.94);
    caption(ceilingText,mid,y+(port?538:435),port?76:64,max*.9);
    ctx.restore();
    promptCue(SH*(port?.841:.852),t);
  }
}
// Locked Hold reveal (about 1.8 s): the wheel winds and spins, the door swings out on its
// left hinge (perspective strips, darkening as it turns), warm light spills from the opening,
// then the chest hops out and lands on a ground shadow with a small bounce. Built once, cached.
let vaultKit;
function vaultParts(){
  if(vaultKit)return vaultKit;
  const door=I('show/reserve');if(!door)return null;
  const dark=material(576,580),g=dark.getContext('2d');
  g.drawImage(door,0,0,576,580);g.globalCompositeOperation='source-atop';
  g.fillStyle='rgba(20,7,28,.86)';g.fillRect(0,0,576,580);
  const glow=material(256,256),h=glow.getContext('2d'),r=h.createRadialGradient(128,128,0,128,128,128);
  r.addColorStop(0,'rgba(255,246,200,1)');r.addColorStop(.26,'rgba(255,196,86,.74)');
  r.addColorStop(.6,'rgba(255,124,44,.24)');r.addColorStop(1,'rgba(255,100,40,0)');
  h.fillStyle=r;h.fillRect(0,0,256,256);
  const shade=material(128,128),s=shade.getContext('2d'),q=s.createRadialGradient(64,64,0,64,64,64);
  q.addColorStop(0,'rgba(16,6,26,.82)');q.addColorStop(.55,'rgba(16,6,26,.42)');q.addColorStop(1,'rgba(16,6,26,0)');
  s.fillStyle=q;s.fillRect(0,0,128,128);
  return vaultKit={dark,glow,shade};
}
function vaultDoor(cx,cy,w,theta,wheel,kit){
  const im=I('show/reserve');if(!im)return;
  if(theta<.002){
    ctx.save();ctx.translate(cx,cy);ctx.drawImage(im,-w/2,-w/2,w,w);
    ctx.beginPath();ctx.arc(0,0,w*.388,0,TAU);ctx.clip();ctx.rotate(wheel);
    ctx.drawImage(im,-w/2,-w/2,w,w);ctx.restore();return;
  }
  // Rotate about the left hinge with perspective: the free edge swings toward the viewer.
  const N=36,c=Math.cos(theta),s=Math.sin(theta),D=w*3.4,iw=im.width,ih=im.height,dk=kit.dark;
  const px=u=>1/(1-u*w*s/D);
  ctx.save();
  for(let i=0;i<N;i++){
    const u0=i/N,u1=(i+1)/N,um=(u0+u1)/2,p=px(um),hh=w*p;
    const x0=cx+(-w/2+u0*w*c)*px(u0),x1=cx+(-w/2+u1*w*c)*px(u1);
    ctx.drawImage(im,iw*u0,0,iw/N+.5,ih,x0,cy-hh/2,x1-x0+.7,hh);
    const a=Math.min(.9,s*(.16+.7*um));
    if(a>.02){ctx.globalAlpha=a;ctx.drawImage(dk,dk.width*u0,0,dk.width/N+.5,dk.height,x0,cy-hh/2,x1-x0+.7,hh);ctx.globalAlpha=1;}
  }
  ctx.restore();
}
function vault(f){
  const T=reduce?1900:f.t,port=f.port,cx=SW*.5,cy=SH*(port?.5:.465),ground=SH*.905;
  const kit=vaultParts(),w=(port?620:560)*easeOutBack(T/554);
  // door: wind back, one full turn, clunk, then swing
  const wind=smooth((T-330)/130),spinQ=smooth((T-460)/420);
  const wheel=reduce?0:-.3*wind+(TAU+.3)*spinQ;
  const jolt=reduce?0:impulse(T-900,200)*.5;
  const theta=reduce?1.3:1.3*smooth((T-920)/520);
  const lit=sat(theta/.45),surge=reduce?0:impulse(T-920,640);
  ctx.save();ctx.globalAlpha*=reduce?1:easeOut(T/235);
  // camera push: slow creep plus a surge as the door unlocks (scenery only; the mascot stays put)
  const push=1+.03*smooth(T/1800)+.028*smooth((T-850)/420)+.012*surge;
  ctx.save();ctx.translate(cx,cy);ctx.scale(push,push);ctx.translate(-cx,-cy);
  skyScene(f,true,false);
  if(kit){
    // floor spill from the opening
    if(lit>0){
      ctx.save();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=.42*lit;
      ctx.drawImage(kit.glow,cx-w*1.05,ground-w*.2,w*2.1,w*.4);ctx.restore();
    }
    // bezel, interior and light
    ctx.save();ctx.translate(cx,cy+(jolt?jolt*3:0));
    ctx.lineWidth=w*.07;ctx.strokeStyle='#2c1630';ctx.beginPath();ctx.arc(0,0,w*.535,0,TAU);ctx.stroke();
    ctx.lineWidth=w*.032;ctx.strokeStyle='#b97a1e';ctx.beginPath();ctx.arc(0,0,w*.535,0,TAU);ctx.stroke();
    ctx.lineWidth=w*.01;ctx.strokeStyle='#ffd06a';ctx.beginPath();ctx.arc(0,0,w*.545,Math.PI*1.05,Math.PI*1.7);ctx.stroke();
    if(theta>.002){
      const g=ctx.createRadialGradient(0,0,w*.05,0,0,w*.5);
      g.addColorStop(0,'#3a1c1c');g.addColorStop(1,'#0c0610');
      ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,w*.5,0,TAU);ctx.fill();
      ctx.save();ctx.beginPath();ctx.arc(0,0,w*.5,0,TAU);ctx.clip();
      ctx.globalCompositeOperation='lighter';ctx.globalAlpha=lit*(reduce?.62:.56+.06*Math.sin(T/70));
      ctx.drawImage(kit.glow,-w*.8,-w*.8,w*1.6,w*1.6);
      // tunnel depth: the walls of the vault fall off into shadow
      ctx.globalCompositeOperation='source-over';ctx.globalAlpha=lit;
      const wall=ctx.createRadialGradient(0,0,w*.18,0,0,w*.5);
      wall.addColorStop(0,'rgba(12,5,16,0)');wall.addColorStop(.62,'rgba(12,5,16,.28)');wall.addColorStop(1,'rgba(12,5,16,.82)');
      ctx.fillStyle=wall;ctx.fillRect(-w*.5,-w*.5,w,w);ctx.restore();
      // spill over the rim, brightest at the instant it cracks
      ctx.save();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=lit*.2*(1+.8*surge);
      ctx.drawImage(kit.glow,-w*1.15,-w*1.15,w*2.3,w*2.3);ctx.restore();
    }
    ctx.restore();
    vaultDoor(cx+(jolt?jolt*2:0),cy+(jolt?jolt*3:0),w*(1+.016*jolt),theta,wheel,kit);
    // chest hops out of the vault, lands on its shadow and bounces once or twice
    const cw=w*(port?.68:.74),ch=cw*976/1152,q=(T-1230)/400,chx=cx-(port?SW*.07:0);
    if(q>0){
      const u=(T-1630)/300,land=q>=1;
      const air=land?Math.abs(Math.sin(sat(u)*TAU*1.0))*(1-sat(u))**2*ch*.13:0;
      const yb0=cy+ch*.2;
      const arc=land?0:Math.sin(Math.PI*q)*ch*.62;
      const base=land?ground-air:lerp(yb0,ground,q*q*(3-2*q))-arc;
      const sc=land?1:.45+.55*easeOut(q);
      const hit=land?sat(1-(T-1630)/140):0;
      const sx=sc*(1+.085*hit-(land?0:.035*Math.sin(Math.PI*q))),sy=sc*(1-.11*hit+(land?0:.045*Math.sin(Math.PI*q)));
      const gap=Math.max(0,ground-base);
      const sw=cw*.98*sc/(1+gap/(ch*1.4));
      ctx.save();ctx.globalAlpha=sat(q*2.4)*(.92-.3*sat(gap/ch));
      ctx.drawImage(kit.shade,chx-sw/2,ground-sw*.1,sw,sw*.2);ctx.restore();
      ctx.save();ctx.globalAlpha*=sat(q*5);ctx.translate(chx,base);ctx.scale(sx,sy);
      hero('jackpot',0,-ch/2,cw);
      if(land)treasure(T,0,-ch*.55,cw*1.1,17);
      ctx.restore();
    }
  }
  ctx.restore();
  actorAt(f,'gate',port?SW*.801:SW*.842,SH*.929,port?403:628,'bonus',T);
  ctx.save();ctx.translate(cx,SH*(port?.207:.159));
  const p=easeOutBack((T-136)/371);ctx.scale(p,p);
  txt(NAMES.hidden,0,0,151,{maxW:SW*(port?.86:.6)});ctx.restore();ctx.restore();
}

// ---- mode looks. Super Night Mail is known by G.buyMode==='SUPER' while the night scene is up
// (stake.js books for SUPER carry no other flag in the front end). Locked Hold escalates with
// the spin number and the sum of the locked multipliers.
const isSuper=()=>G.buyMode==='SUPER'&&G.bgKey==='bonus'&&G.mode==='fs';
// v9 F3: cue state shared with sound.js (Super flag, last-three-spins tension, one-shot counters).
function mood(o){const m=TP.mood||(TP.mood={sup:false,tens:0,beat:0,beatTier:0,sting:0,chips:0});if(o)Object.assign(m,o);return m;}
// Stamp landings knock the board down a few pixels; Super lands heavier.
function thump(f){
  if(reduce||f.phase!=='drop')return 0;
  const amp=isSuper()?8:4;let dy=0;
  f.drops.forEach((d,i)=>{const q=(f.t-580-i*220)/230;if(q>0&&q<1)dy+=amp*Math.sin(q*Math.PI*2.6)*(1-q)*(1-q);});
  return dy;
}
// Lightning, behind the board: a flash over the whole sky and a jagged bolt into each landing cell.
function stormStrikes(f){
  if(reduce||f.phase!=='drop')return;
  const u=L.cell,top=-OY/SC;
  f.drops.forEach((d,i)=>{
    const q=(f.t-580-i*220)/380;if(q<=0||q>=1)return;
    const tx=L.well.x+u*(d.col+.5),ty=L.well.y+u*(d.row+.5);
    const flick=q<.32?1-q/.32:q>.42&&q<.62?.45*(1-(q-.42)/.2):0;
    if(flick<=0)return;
    ctx.save();ctx.globalCompositeOperation='lighter';
    ctx.globalAlpha=.2*flick;ctx.fillStyle='#a58cff';ctx.fillRect(-OX/SC,top,W/SC,H/SC);
    ctx.globalAlpha=flick;ctx.lineJoin='round';ctx.lineCap='round';
    const seg=7,pts=[[tx+(d.col-2)*u*.25,top]];
    for(let k=1;k<seg;k++){const v=k/seg,j=Math.sin((d.col*7+d.row*3+i)*12.9+k*78.2)*u*.34*(1-v*.4);pts.push([lerp(pts[0][0],tx,v)+j,lerp(top,ty,v)]);}
    pts.push([tx,ty]);
    for(const [wd,col] of [[u*.14,'#7a5cff'],[u*.045,'#ffffff']]){
      ctx.lineWidth=wd;ctx.strokeStyle=col;ctx.beginPath();pts.forEach((p,k)=>k?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.stroke();
    }
    ctx.restore();
  });
}
function holdHeat(){
  if(G.mode!=='hidden'||G.bgKey!=='hidden')return 0;
  let sum=0;for(const d of G.stamps||noCells)sum+=d.mult||0;
  return clamp(.5*clamp(((G.fsSpinNo||1)-1)/7,0,1)+.5*(1-Math.exp(-sum/26)),0,1);
}
let modeKit;
function modeParts(){
  if(modeKit)return modeKit;
  const rib=material(256,64),g=rib.getContext('2d');
  const v=g.createLinearGradient(0,0,0,64);
  v.addColorStop(0,'rgba(255,90,170,0)');v.addColorStop(.38,'rgba(255,90,170,.85)');
  v.addColorStop(.62,'rgba(150,80,255,.6)');v.addColorStop(1,'rgba(110,60,255,0)');
  g.fillStyle=v;g.fillRect(0,0,256,64);
  g.globalCompositeOperation='destination-in';
  const h=g.createLinearGradient(0,0,256,0);
  h.addColorStop(0,'rgba(0,0,0,0)');h.addColorStop(.2,'#000');h.addColorStop(.8,'#000');h.addColorStop(1,'rgba(0,0,0,0)');
  g.fillStyle=h;g.fillRect(0,0,256,64);
  const moon=material(256,256),m=moon.getContext('2d'),r=m.createRadialGradient(128,128,0,128,128,128);
  r.addColorStop(0,'rgba(255,170,220,.95)');r.addColorStop(.22,'rgba(235,90,170,.55)');
  r.addColorStop(.6,'rgba(120,40,160,.2)');r.addColorStop(1,'rgba(80,20,140,0)');
  m.fillStyle=r;m.fillRect(0,0,256,256);
  // v9 F3 D6: a dark storm-cloud copy of the painted cloud bank and a searchlight beam, both built once.
  let storm=null;const cb=I('show/cloudbank');
  if(cb){storm=material(cb.width,cb.height);const q=storm.getContext('2d');q.drawImage(cb,0,0);q.globalCompositeOperation='source-atop';q.fillStyle='rgba(26,12,52,.8)';q.fillRect(0,0,cb.width,cb.height);}
  const beam=material(64,256),b=beam.getContext('2d'),bg=b.createLinearGradient(0,0,0,256);
  bg.addColorStop(0,'rgba(255,236,190,.0)');bg.addColorStop(.12,'rgba(255,236,190,.5)');bg.addColorStop(1,'rgba(255,236,190,0)');
  b.fillStyle=bg;b.beginPath();b.moveTo(26,0);b.lineTo(38,0);b.lineTo(64,256);b.lineTo(0,256);b.closePath();b.fill();
  return modeKit={rib,moon,storm,beam};
}
// Brass-red board frame for Super: tinted copies of the night board pieces, built once.
function boardTheme(){
  const th=skyKey(G.bgKey);
  if(th!=='night'||!isSuper())return th;
  if(!IMG['board/super-0']){
    for(let i=0;i<9;i++){
      const im=I('board/night-'+i);if(!im)return th;
      const c=material(im.width,im.height),g=c.getContext('2d');
      g.drawImage(im,0,0);g.globalCompositeOperation='source-atop';
      g.fillStyle='rgba(168,26,50,.34)';g.fillRect(0,0,c.width,c.height);
      IMG['board/super-'+i]=c;
    }
  }
  return 'super';
}
// Scenery grade, drawn straight after the sky so the board, mascot and HUD sit on top of it.
function modeGrade(f){
  const w=W/SC,h=H/SC,x=-OX/SC,y=-OY/SC,t=reduce?0:NOW-G.bootAt,kit=modeParts();
  {const sp=isSuper();if(TP.mood||sp){const m=mood();if(m.sup!==sp)m.sup=sp;if(G.mode!=='fs'&&m.tens)m.tens=0;}}
  if(isSuper()&&kit){
    ctx.save();
    ctx.globalCompositeOperation='multiply';
    const g=ctx.createLinearGradient(0,y,0,y+h);
    g.addColorStop(0,'#c9609f');g.addColorStop(.55,'#d890b4');g.addColorStop(1,'#e8b0b8');
    ctx.fillStyle=g;ctx.fillRect(x,y,w,h);
    ctx.globalCompositeOperation='lighter';
    // moon glow, large and low-contrast, behind the board
    const mx=SW*(f.port?.74:.8),my=SH*(f.port?.1:.16),ms=Math.min(w,h)*.9;
    ctx.globalAlpha=.55+(reduce?0:.07*Math.sin(t/1700));
    ctx.drawImage(kit.moon,mx-ms/2,my-ms/2,ms,ms);
    // aurora ribbon: slices of one cached band, each displaced on a slow wave
    ctx.globalAlpha=.36;
    const n=24,sw=w/n,base=SH*(f.port?.075:.13),amp=SH*.03,rh=SH*(f.port?.11:.15);
    for(let i=0;i<n;i++){
      const ph=i*.5+t/1500,dy=amp*Math.sin(ph)+amp*.5*Math.sin(i*.21-t/2400);
      const hh=rh*(.8+.35*Math.sin(i*.33+t/1900));
      ctx.drawImage(kit.rib,i*(256/n),0,256/n+1,64,x+i*sw,base+dy,sw+1,hh);
    }
    ctx.restore();
    // v9 F3 D6: Super's own sky. Two searchlights sweep up from the rooftops, dark storm banks drift
    // across the top, and every stamp landing brings a lightning strike (behind the board).
    if(kit.beam){
      ctx.save();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=.32;
      const bl=Math.min(w,h)*.95;
      for(const side of [0,1]){
        ctx.save();ctx.translate(x+w*(side?.9:.12),y+h*.78);
        ctx.rotate((side?.22:-.3)+(reduce?0:Math.sin(t/(2300+side*700)+side*2)*.34));
        ctx.drawImage(kit.beam,-bl*.12,-bl,bl*.24,bl);ctx.restore();
      }
      ctx.restore();
    }
    if(kit.storm){
      ctx.save();ctx.globalAlpha=.75;
      const sw=w*.95,sh=sw*kit.storm.height/kit.storm.width;
      ctx.drawImage(kit.storm,x-sw*.1+(reduce?0:Math.sin(t/4100)*w*.05),y-sh*.34,sw,sh);
      ctx.drawImage(kit.storm,x+w*.35+(reduce?0:Math.sin(t/3300+1)*w*.05),y-sh*.3,sw,sh);
      ctx.restore();
    }
    stormStrikes(f);
    return;
  }
  const heat=holdHeat();
  if(heat>0){
    const k=I('show/depot')&&vaultParts();
    if(!k)return;
    // the room warms: a copper light behind the board that grows with every spin and multiplier
    ctx.save();ctx.globalCompositeOperation='lighter';
    const pulse=reduce?1:.9+.1*Math.sin(t/(900-380*heat));
    ctx.globalAlpha=(.07+.42*heat)*pulse;
    const ge=Math.max(w,h)*.9,cx=L.frame.cx,cy=L.frame.cy;
    ctx.drawImage(k.glow,cx-ge/2,cy-ge/2,ge,ge);
    ctx.restore();
  }
}
// The reel bed itself catches the light, under the symbols.
function warmBoard(){
  const heat=holdHeat();if(heat<=0)return;
  const k=vaultParts();if(!k)return;
  const {x,y,w,h}=L.well,t=reduce?0:NOW-G.bootAt;
  ctx.save();ctx.globalCompositeOperation='lighter';
  ctx.globalAlpha=(.04+.36*heat)*(reduce?1:.92+.08*Math.sin(t/(820-300*heat)));
  ctx.drawImage(k.glow,x-w*.12,y-h*.2,w*1.24,h*1.4);
  ctx.restore();
}
// Locked wilds breathe through their own art: an additive copy of the wild, a touch larger and
// brighter the higher its multiplier, pulsing faster as it grows. No boxes, no rings.
function lockedPulse(f){
  if(G.mode!=='hidden'||!G.stamps||!G.stamps.length)return;
  const im=I('symbols/wild');if(!im)return;
  const u=L.cell,t=reduce?0:NOW-G.bootAt;
  ctx.save();ctx.beginPath();ctx.rect(L.well.x,L.well.y,5*u,4*u);ctx.clip();
  ctx.globalCompositeOperation='lighter';
  for(const d of G.stamps){
    if(G.phase==='interest'&&scene&&scene.prior&&!scene.prior.some(p=>p.col===d.col&&p.row===d.row))continue;
    const m=d.mult||1,grow=sat((m-1)/9);
    const rate=.0042+.0011*Math.min(m,10)+(reduce?0:0);
    const beat=reduce?.5:.5+.5*Math.sin(t*rate+d.col*1.7+d.row*2.3);
    const cx=L.well.x+(d.col+.5)*u,cy=L.well.y+(d.row+.5)*u;
    const s=u*1.11*(1+(.012+.03*grow)*beat);
    ctx.globalAlpha=.04+(.10+.30*grow)*beat;
    ctx.drawImage(im,cx-s/2,cy-s/2,s,s);
  }
  ctx.restore();
}
function drawWell(f){
  const b=L.well;
  drawBoard(boardTheme());warmBoard();
  // Narrow shadowed seams in the reel bed, inset markers where rows meet.
  const u=L.cell;
  for(let i=1;i<5;i++){
    ctx.save();ctx.translate(b.x+u*i,b.y);ctx.scale(u,u);
    ctx.fillStyle='#131629';ctx.fillRect(-.017,0,.034,4);
    ctx.fillStyle='#4b4c67';ctx.fillRect(.004,0,.010,4);
    for(let row=1;row<4;row++){
      ctx.save();ctx.translate(0,row);ctx.rotate(catchTurn(i,row));
      ctx.beginPath();ctx.moveTo(0,-.089);ctx.lineTo(.048,0);ctx.lineTo(0,.089);ctx.lineTo(-.048,0);ctx.closePath();
      ctx.fillStyle='#14162d';ctx.fill();ctx.strokeStyle='#49516a';ctx.lineWidth=.009;ctx.stroke();
      ctx.fillStyle='#b48964';ctx.beginPath();ctx.arc(0,0,.017,0,TAU);ctx.fill();
      for(const sign of [-1,1]){
        ctx.save();ctx.scale(1,sign);
        ctx.beginPath();ctx.moveTo(-.034,.095);ctx.lineTo(0,.153);ctx.lineTo(.034,.095);
        ctx.strokeStyle='#585672';ctx.lineWidth=.014;ctx.stroke();ctx.restore();
      }
      ctx.restore();
    }
    ctx.restore();
  }
  TP.reels(f);lockedPulse(f);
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
}
// The tier line under TOTAL WIN comes from the ROUND total over the bet, and only when the round
// paid at least what it cost (a bought round that returned less than its price gets no tier name).
// v8 D4: the banner rank (label) is read from a warped clock so it always equals the tier of the amount shown.
function awardsW(f){
  const s=f.phase==='win'&&scene&&scene.phase==='win'?scene:null,k=s&&s.warp;
  const L0=f.lead==null?400:f.lead;   // v12 J1: the capped banner has no lead-in
  if(!k||!k.length||f.t<L0){TP.awards(f);return;}
  const wt=t=>{
    if(t<L0)return t;
    let j=-1;for(let i=0;i<k.length;i++)if(k[i][0]<=t)j=i;
    if(j<0)return t;
    const a=k[j],b=k[j+1];
    return b?a[1]+(b[1]-a[1])*(t-a[0])/(b[0]-a[0]):a[1]+(t-a[0]);
  };
  const g=Object.assign({},f,{t:wt(f.t),end:wt(f.end),duration:wt(f.duration)});
  const e=f.t-L0,c=f.ctx;
  c.save();
  if(wt(L0)-L0>60&&e<330){   // entering at a rank above NICE: a short scale-in instead of the rank-up springs
    const q=easeOut(e/330),bx=f.board.x+2.5*f.board.cell,by=f.board.y+2*f.board.cell;
    c.globalAlpha*=sat(e/90);c.translate(bx,by);c.scale(.6+.4*q,.6+.4*q);c.translate(-bx,-by);
  }
  TP.awards(g);c.restore();
}
function totalTag(f){
  if(f.phase!=='outro')return;
  const s=scene&&scene.phase==='outro'?scene:G.lastPlate&&G.lastPlate.phase==='outro'?G.lastPlate:null;
  if(!s||s.roundX==null||s.amount+1e-9<s.cost)return;
  const x=s.roundX;
  const name=x>=CFG.maxWinX?'MAX WIN':x>=CFG.epicWinX?'EPIC WIN':x>=CFG.megaWinX?'MEGA WIN':x>=CFG.bigWinX?'BIG WIN':x>=CFG.popWinX?'NICE WIN':null;
  if(!name)return;
  const width=SW*(f.port?.86:.53), z=Math.min(width/920,SH/1080);
  const a=reduce?1:easeOut((f.t-700)/300);
  if(a<=0)return;
  txt(name,SW/2,SH*(f.port?.603:.262),62*z,{maxW:width*.5,alpha:a});
}
function renderMotion(f){
  if(!G.splash&&!G.menu&&!DEBUG&&scene?.phase!=='wipe'&&
     ((f.phase==='intro'&&f.t>=180)||(f.phase==='outro'&&f.t>=160)||(f.phase==='reveal'&&f.t>=235))){
    ctx.save();
    if(f.phase==='intro')boarding(f);
    else if(f.phase==='reveal')vault(f);
    else{awardsW(f);totalTag(f);}
    ctx.restore();drawToast();return;
  }
  drawBg(skyKey(G.bgKey),!G.splash);

  // The splash uses the painted world underneath the HUD and reels.
  if(G.splash){
    drawSplash();
    if(scene?.phase==='wipe')shutter({...f,t:elapsed()});
    return;
  }
  modeGrade(f);
  if(f.phase==='trigger')flyBehind(f);
  // The parcel airship passes behind the STAMPS panel, plaque and board, never across them.
  if(f.phase==='drop')flyShip(f,sat(f.t/f.duration),false);
  const m=L.mascot;
  ctx.save();ctx.translate(m.cx-.083*m.size,m.feetY);
  ctx.fillStyle='#21112888';ctx.beginPath();ctx.ellipse(0,-1,m.size*.277,m.size*.035,0,0,TAU);ctx.fill();
  ctx.restore();
  TP.host(f);
  {const th=thump(f);if(th){ctx.save();ctx.translate(0,th);}drawWell(f);route(f);if(th)ctx.restore();}drawHud();drawButtons();stampFX(f);   // v9 F3: stamps land with weight
  
  // v8: the trigger tickets celebrate themselves in reels.js; the flat white spark stamp is gone.
  if(f.phase==='reveal')vault(f);
  if(f.phase==='intro'){
    ctx.save();ctx.globalAlpha=reduce||f.isHidden?1:sat(f.t/180);boarding(f);ctx.restore();
  }
  ctx.save();
  if(f.phase==='outro'){ctx.globalAlpha=reduce?1:sat(f.t/160);dimAll(.76);}
  awardsW(f);totalTag(f);ctx.restore();
  if(G.menu){
    const k=reduce?1:easeOutBack((NOW-G.menu.t0)/265);
    ctx.save();ctx.translate(SW/2,SH/2);ctx.scale(.88+.12*k,.88+.12*k);ctx.translate(-SW/2,-SH/2);
    if(G.menu.type==='menu')drawMenu();else if(G.menu.type==='buy')drawBuy(f);else drawAuto();
    ctx.restore();
  }
  drawToast();
  if(scene?.phase==='wipe')shutter({...f,t:elapsed()});
  if(DEBUG)drawDebug();
}
function frame(t){
  NOW=t;runTimers();updateScene();
  hits.length=0;mhits.length=0;
  ctx.setTransform(DPR,0,0,DPR,0,0);
  ctx.imageSmoothingQuality='medium';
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
window.__game.buy=(mode='BONUS')=>confirmBuy(mode);
G.missing=MISSING;G.artTrace=TRACE;
async function boot(){
  resize();window.addEventListener('resize',resize);
  const bar=document.querySelector('progress');
  let n=0;
  await Promise.all([document.fonts.load("48px 'Lilita One'").catch(()=>{})].concat(ASSET_LIST.map(async k=>{
    await loadImg(k);if(bar)bar.value=++n/ASSET_LIST.length;if(window.HLoader)HLoader.prog(.9*n/ASSET_LIST.length);
  })));
  post();
  if(window.STK&&STK.live){try{await STK.init(G);STK.inited=true;}catch(e){const b=document.querySelector('#load progress');if(b)b.remove();if(window.HLoader)HLoader.hide();STK.error(e);return;}}
  TP.prepareReels(I);
  G.missingCount=MISSING.length;
  document.getElementById('load')?.remove();
  if(Q.get('nosplash')==='1')G.splash=false;
  G.bootAt=NOW=performance.now();G.ready=true;
  requestAnimationFrame(frame);
  const afterIdent=fn=>{if(window.HLoader&&HLoader.up())addEventListener('hld:shown',()=>fn(),{once:true});else fn();};
  if(window.HLoader&&HLoader.up()){HLoader.done();afterIdent(()=>{G.bootAt=performance.now();});}
  afterIdent(()=>{if(window.STK&&STK.pending){const BK=STK.pending;STK.pending=null;G.splash=false;toast('FINISHING YOUR LAST ROUND');baseSpin({resume:BK});}});
}
let pointerDown=false;
canvas.addEventListener('pointerdown',()=>{pointerDown=true;});
window.addEventListener('pointerup',()=>{pointerDown=false;});
window.addEventListener('pointercancel',()=>{pointerDown=false;drag=null;});
boot();
})();

