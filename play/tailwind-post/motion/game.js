/* TAILWIND POST - rendering, input, state machine. Canvas 2D, no libraries. */
(function () {
'use strict';
const CFG = window.CFG, M = window.MATH, P = CFG.palette, NAMES = CFG.names;
Object.assign(NAMES,{game:'TAILWIND POST',bonus:'NIGHT MAIL',hidden:'LOCKED HOLD',ante:'ANTE'});
const Q = new URLSearchParams(location.search);
const CP=[3,6,9],ST=CP[0],SU=1,ADD='Stamps add on a line.',NM1='Night Mail: 1–3 wilds each spin.';



const canvas = document.getElementById('c');
let ctx = canvas.getContext('2d',{alpha:false});
const FONT = CFG.font.family;
const TAU = Math.PI * 2;
let NOW = performance.now();
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const easeOut = t => 1 - Math.pow(1 - clamp(t, 0, 1), 3);
const easeOutBack = t => { t = clamp(t, 0, 1); const c = 1.70158; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); };
const fmt=STK.fmt;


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
   'show/slab','show/courier','show/reserve','show/parcel','show/jackpot','show/cloudbank','show/crossing','show/super','show/depot'],
  ['mascot/mascot_body','mascot/mascot_head','mascot/mascot_tail','mascot/mascot_scarf'],
  ['_blank-square','buyh','icon_spin','icon_turbo','icon_auto','icon_minus','icon_plus','icon_menu','icon_sound','icon_ante_on','icon_ante_off'].map(id=>'ui/kit/'+id),
  ['feature/fx/coin','feature/fx/spark','feature/fx/star','feature/fx/cloud_puff','feature/fx/paper_scrap','feature/fx/parachute']);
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
  tpPaints.clear();
  DPR = Math.min(Math.max(window.devicePixelRatio || 1,innerWidth<=500?2:1), 3, 2700/innerHeight, 3200/innerWidth);
  W = window.innerWidth; H = window.innerHeight;
  while (W * DPR > 3400) DPR *= 0.85;
  while (W * H * DPR * DPR > 2.4e6 && DPR > 1) DPR = Math.max(1, DPR * 0.92);   // seller pass perf: cap the canvas near 1080p worth of pixels (a 2x display was rasterising 5M+ every frame)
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
  const minKey=(sh?clamp(H*.077,19,30):32)*px;
  if(!port){
    const short=W<540;
    const barCss=sh?clamp(H*.205,48,78):0;
    const gap=sh?Math.max(2*px,6):Math.max(3*px,8);
    const barH=sh?barCss*px:Math.max(76*px,156);
    const panelH=sh?barH*.96:Math.max(76*px,134);
    const menuH=sh?barH*.475:Math.max(34*px,70);
    const buy=sh?barH*.78:Math.max(37*px,114);
    const spin=sh?barH:Math.max(52*px,156);
    const panelW=Math.min(vw-2*gap-buy-spin-menuH-3*gap,Math.max(short?284*px:(sh?Math.min(422,W*.60):342)*px,536));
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
  const aux=Math.max(minKey,p.h*.41), ante=cut?Math.max(minKey,(sh?30:39)*px):Math.min(p.h*.74,p.w*.135);
  const spacer=p.h*.032;
  btn('menu',a+aux/2,p.cy-aux/2-spacer*.5,aux);
  btn('sound',a+aux/2,p.cy+aux/2+spacer*.5,aux);
  const start=a+aux+spacer;
  l.seams.push(start);
  l.compact=cut;
  l.labelSize=Math.max((sh?10.75:13.5)*px,p.h*.176);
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
function txt(s, x, y, size, o) { s=STK.text(s);
  o = o || {};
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
    ctx.lineWidth=Math.max(1,sz*.051);ctx.strokeStyle=o.dark||'#9C4727';ctx.strokeText(s,x,y+sz*.035);
    ctx.lineWidth=sz*.027;ctx.strokeStyle=o.hi||'#FFF3CE';ctx.strokeText(s,x,y-sz*.012);
  }
  let fill = o.fill;
  if(numeric){
    const face=ctx.createLinearGradient(x,y-sz*.39,x,y+sz*.38);
    (o.face||['#fffaf0','#fff5c8','#ffe08c','#ffbe45','#ff9632']).forEach((c,i)=>face.addColorStop([0,.34,.53,.54,1][i],c));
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
function para(s, x, y, maxW, size, lh, o) { s=STK.text(s);
  o = o || {}; const lines = wrap(s, maxW, size);
  lines.forEach((ln, i) => txt(ln, x, y + i * lh, size, Object.assign({ plain: true, ow: 0.14, shadow: 0.05, fill: ['#ffffff', '#e8efff'] }, o)));
  return lines.length * lh;
}
function rr(x, y, w, h, r) { ctx.beginPath(); ctx.roundRect ? ctx.roundRect(x, y, w, h, r) : ctx.rect(x, y, w, h); }

/* ------------------------------------------------------------------ state */
const G = {
  balance: 0, betIdx: 0, ante: false, speed: 'normal', sound: true,

  busy: false, spinning: false, mode: 'base', bgKey: 'base', bgPrev: null, bgT: 0,
  winShown: 0, winTarget: 0, roll: null, pres: null, popAmt: 0, popUntil: 0, popT: 0,
  grid: null, anticReel: -1, antic: [], landed: 0, auto: 0, autoLeft: 0, stopOnFeature: true,
  pose: 'idle', poseUntil: 0, fsInfo: null, sticky: [], toast: null, overlay: null, menu: null, banner: null,
  shake: 0, flash: 0, coins: [], punchAt: -1e9, punchAmp: 0, flashAt: -1e9, shakeAt: -1e9, splash: true, dimWell: 0,
  mult: 1, multPop: 0, particles: [], timers: [], tag: ''
};
window.__game = G;
window.__SC.game={state:()=>!G.ready||G.blocked||G.splash||G.menu||G.volOpen||STK.modalOpen()||HLoader.up()?'blocked':scene&&(scene.phase==='intro'||(scene.phase==='outro'&&elapsed()>=scene.end))?'wait':G.busy||scene||G.auto>0||STK.pending?'busy':'idle',spin:()=>{if(!tpBetLocked())pressSpin();},disabled:()=>!!(STKF('disabledSpacebar')||STKF('disabledSlamstop')&&G.busy)};
const curBet=()=>G.roundBet??CFG.bets[G.betIdx];
const spinCost = () => curBet() * (G.ante ? CFG.anteCost : 1);
const TM = () => CFG.timings[G.speed];

/* timers (frame-driven so they follow the same clock as drawing) */
function wait(ms) { return new Promise(res => G.timers.push({ t: NOW + ms, res })); }
function runTimers() { for (let i = G.timers.length - 1; i >= 0; i--) if (G.timers[i].t <= NOW) { const r = G.timers[i].res; G.timers.splice(i, 1); r(); } }
function toast(s) { G.toast = { s:STK.text(s), until: NOW + 1800, t0: NOW }; }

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
  window.__SC.beat('phase '+phase);
  if(phase==='intro')G.lastPlate=null;
  if(scene)throw Error('Unclosed presentation '+scene.phase+' before '+phase);
  G.phase=phase;
  return new Promise(resolve=>{
    scene={phase,start:NOW,duration,rate,resolve,...props};
    if(phase==='win')G.pres=scene;
  });
}
function complete(){
  if(TP.mix&&scene&&scene.phase!=='trigger')TP.mix.trigDuck(1,.45);
  if(scene&&scene.phase==='drop'&&TP.mix){TP.mix.loop('jackpot',false);TP.mix.trigDuck(1,.4);}
  if(TP.mix){TP.mix.loop('coin',false);TP.mix.loop('jackpot',false);TP.mix.trigDuck(1,.4);}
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
  G.snapSpin=false;G.quickWin=0;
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
  G.tease=!fast&&!reduce&&sc===2&&G.mode==='base'?grid.__tease||null:null;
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
function countCurve(u,entry,exit){
  if(u<=0)return {progress:0,speed:entry};
  if(u>=1)return {progress:1,speed:exit};
  const up=.18,down=.22,gain=.33;
  const base=(1-up*.5*entry-down*.5*exit-gain*(1-down)*.5)/(1-(up+down)*.5);
  const integral=x=>x<=0?0:x>=1?x-.5:x*x*x*(1-.5*x);
  const blend=x=>x<=0?0:x>=1?1:x*x*(3-2*x);
  const a=u/up,b=(u-1+down)/down,rise=base-entry,brake=base+gain-exit;
  return {progress:entry*u+.5*gain*u*u+rise*up*integral(a)-brake*down*integral(b),
    speed:entry+gain*u+rise*blend(a)-brake*blend(b)};
}
function postPlan(amount,bet,total,inFeature,calm,reduce,CFG){
  const units=Math.round(amount*1e6), gates=[0,CFG.popWinX,CFG.bigWinX,CFG.megaWinX,CFG.epicWinX,CFG.specialWinX,CFG.stampWinX,CFG.maxWinX].map(v=>Math.round(v*bet*1e6));
  const rank=gates.filter(v=>v<=units).length-1,x=amount/bet;
  let cstart=reduce?0:total?300:rank?225:95;
  const stages=[],jumps=[],tempo=total?1:inFeature?.67:1;
  let t=cstart,v=0;
  const spans=[1640,2270,2040,1880,1800,1750,2110];
  const add=(to,ms,r)=>{
    const len=Math.max(1,Math.round(ms));stages.push({from:v,to,t,dt:len,rank:r});t+=len;v=to;
    if(r&&!calm)jumps.push({v:v/1e6,t,tier:true,rank:r});
  };
  if(reduce||calm||!rank){
    add(units,reduce?310:total?3000:Math.round((x<1?420:x<3?760:1440)*tempo),rank);
  }else{
    for(let r=1;r<=rank;r++)add(gates[r],spans[r-1]*tempo,r);
    if(units>v){
      const f=(units-v)/(gates[rank+1]-v);
      // Very small remainders share the final strike and never get a second long section.
      add(units,Math.max(1,Math.min(1,Math.sqrt(f)*1.52)*1850*tempo),0);
    }
    const min=total?3300:inFeature?1550:2430;
    if(t<min){
      const q=(min-cstart)/(t-cstart);
      t=cstart;for(const z of stages){z.t=t;z.dt=Math.round(z.dt*q);t+=z.dt;}
      for(const j of jumps){const z=stages[j.rank-1];j.t=z.t+z.dt;}
    }
  }
  const end=t,lead=jumps.length?jumps[0].t:end;
  return {stages,jumps,end,cstart,lead,rank,band:calm?0:rank?rank+2:x<1?0:x<3?1:2};
}
function postFrame(s,t){
  const seg=s.stages.find(z=>t<z.t+z.dt);
  if(!seg||s.skipped){
    s.postSpeed=0;s.postRank=s.calm?0:s.rank;s.postAge=Math.max(0,t-s.end);s.postSealing=true;
    return s.amount;
  }
  const i=s.stages.indexOf(seg),last=i===s.stages.length-1;
  const v=countCurve((t-seg.t)/seg.dt,i?.63:.25,last?.52:.72);
  s.postSpeed=v.speed;s.postRank=s.calm?0:i;s.postAge=t-seg.t;s.postSealing=false;
  const n=seg.from+(seg.to-seg.from)*v.progress;
  const quantum=STK.countStep(s.amount);return Math.floor(Math.max(0,Math.min(seg.to-1,Math.floor(n+1e-8)))/quantum)*quantum/1e6;
}
async function presentSpin(ev,bet,mult,addBalance,accumBase=0){
 const total=ev.total;
 if(total<=0){G.winShown=accumBase;return 0;}
 const capped=!!ev.capped||total/bet>=CFG.maxWinX,fs=G.mode!=='base';
 const amount=total;
 const plan=postPlan(amount,bet,false,fs,false,reduce,CFG);
 const tier=['small','nice','big','mega','epic','special','stamp','max'][plan.rank];
 const rate=speed(), TL=TP.lineTimeline(ev.wins||noCells,rate,reduce);
 const linger=reduce?620:capped?2850:plan.rank?fs?1150:1510:fs?460:660;
 const dur=Math.max(plan.end+Math.max(linger,rate*(plan.rank?560:220)),TL.span+100);
 G.lastWinT=NOW;pose(plan.rank>=2?'bigwin':'win');
 G.bannerAmt=plan.rank?amount:-1;
 if(!G.snapSpin)await play('win',dur,{tier,amount,base:accumBase,...plan,capped,bet,spinTotal:total,
   wins:ev.wins||noCells,scatterCells:ev.scatterWin?ev.scatterCells:noCells},rate);
 G.winShown=Math.round((accumBase+total)*1e6)/1e6;
 if(G.snapSpin){G.quickWin=amount;pose('idle');}

 return total;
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
  let paidSpins=Number(baseWin>0);
  if(baseX>=CFG.maxWinX)return;
  const cfg=hidden?CFG.hiddenBonus:CFG.freeSpins;
  G.quickWin=0;G.pres=null;pose('bonus');
  G.evStep=0;
  await play('trigger',reduce?1380:3300,{triggerCells:triggerCells(reason),reason:hidden?reason:null,name:hidden?'LOCKED HOLD':(G.buyMode==='SUPER'?'SUPER NIGHT MAIL':'NIGHT MAIL')});
  if(hidden)await play('reveal',2450,{},1);
  pose('bonus');
  const baseShown=G.shown.map(c=>c.slice());G.bannerAmt=-1;   // v8 D4: the round's own trigger-spin grid, restored when the base game returns
  await play('intro',Infinity,{hidden,spins:cfg.spins},1);
  const st=src.start(baseX);

  await wipe(()=>{
    G.mode=hidden?'hidden':'fs';G.bgKey=hidden?'hidden':'bonus';
    G.fsInfo=st;G.route=st.collected||0;G.level=st.level||0;G.winShown=baseWin;G.tease=null;
    G.fsSpinNo=1;G.sticky=[];G.newSticky=[];G.stamps=[];G.displaySpins=cfg.spins;G.airPrev=false;
    // v8 D4: the math locks nothing before spin 1 (hold starts with an empty lock list), so the trigger wilds, tickets and parcels are not carried onto the first Locked Hold board.
    if(hidden)G.shown=G.shown.map((col,c)=>col.map((id,r)=>id==='wild'||id==='scatter'||id==='hidden'?'l'+(1+(c*2+r*3)%5):id));
  });
  if(!hidden&&isSuper()){G.superOpen=NOW;mood({sup:true,sting:mood().sting+1,chips:Math.floor(G.route/SU)});if(!reduce)await wait(1700);}   // v9 F3 D6: Super's head-start beat before spin 1
  while(st.left>0&&!st.capped){
    G.fsSpinNo=st.done+1;
    if(!hidden)mood({tens:Math.max(0,4-(G.displaySpins-st.done)),chips:Math.floor(G.route/SU)});   // v9 F3 D5: the last three spins lean forward
    const carry=baseWin+st.total;   // the HUD WIN is the whole round, trigger-spin win included
    const r=src.step(st);
    if(!hidden)G.stamps=[];
    await spinReels(r.grid,r.beforeDrop||r.grid);
    if(hidden){
      const prior=G.stamps;
      G.sticky=st.sticky.slice();G.newSticky=[];G.stamps=r.stamps;
      if(!G.snapSpin&&G.stamps.length)await play('interest',820+Math.min(800,90*(G.stamps.length-1)),{prior});
    }else{
      const drops=(r.drops||[]).slice().sort((a,b)=>b.col-a.col);   // seller pass: an empty drops list means no ship and no scene
      const after=strings(r.grid);
      // airTimeline supplies the same contact times to parcels, reels, sound and the route meter.
      const airFull=!G.airPrev;G.airPrev=drops.length>0;   // the big low pass only when the ship arrives: first drop of the round or after a dry spin
      await airScene(drops,after,airFull);
      const prevChips=G.route;
      G.shown=after;G.stamps=r.stamps;G.route=st.collected;G.level=st.level;
      // v9 F3 D5: a visible beat each time stamps count toward the next 3/6/9 tier
      G.stampBeat={t0:NOW,from:Math.floor(prevChips/SU),to:Math.floor(st.collected/SU),tier:Math.floor(st.collected/ST)>Math.floor(prevChips/ST)};
      if(G.stampBeat.tier)mood({beat:mood().beat+1,beatTier:Math.floor(st.collected/ST)});
      mood({chips:Math.floor(st.collected/SU)});
    }
    await presentSpin(r.ev,bet,1,false,carry);
    if(r.ev.total>0)paidSpins++;
    if(r.retrig&&!st.capped){
      G.pres=null;
      G.displaySpins+=r.retrig;
      pose('win');await play('retrigger',1750,{extra:r.retrig,minStamp:[2,3,5,10][Math.min(3,st.level||0)]});pose('idle');
    }
    await freeSpinPause(G.snapSpin?0:Math.min(TM().gapFS,G.speed==='normal'?300:G.speed==='turbo'?180:100));   // v12 J1: no idle board between free spins (was 700 ms at normal speed)
  }
  G.pres=null;
  // TOTAL WIN = the full round payout (trigger-spin win + feature), the same figure the HUD ends on.
  const roundTotal=src.total;

  const cost=(G.buyMode&&M.buyModes[G.buyMode]?M.buyModes[G.buyMode]:G.ante?CFG.anteCost:1)*bet;
  // A Locked Hold floor can make the summary a genuinely new amount.
  const noCount=st.capped||roundTotal<=0||(paidSpins===1&&!st.topUp);
  const calm=roundTotal+1e-9<cost;
  pose(calm?'idle':'bigwin');
  const plan=postPlan(roundTotal,bet,true,true,calm,reduce,CFG);
  if(noCount)Object.assign(plan,{end:0,cstart:0,lead:0,jumps:[],stages:[]});
  await play('outro',Infinity,{...plan,amount:roundTotal,roundX:roundTotal/bet,bet,cost,noCount,calm,total:true,wins:noCells},1);

  await wipe(()=>{
    G.quickWin=0;G.winShown=roundTotal;G.mode='base';G.bgKey='base';G.fsInfo=null;G.route=G.level=0;
    G.stamps=[];G.sticky=[];G.newSticky=[];pose('idle');
    G.prev=G.shown=baseShown;G.grid=baseShown;   // v8 D4: base game shows its own grid, not the feature's last one
  },true);
}
let freeSpinGap=null;
function freeSpinPause(ms){
    return new Promise(resolve=>{
      const done=()=>{
        if(freeSpinGap!==done)return;
        freeSpinGap=null;
        const at=G.timers.indexOf(timer);
        if(at!==-1)G.timers.splice(at,1);
        resolve();
      };
      const timer={t:NOW+ms,res:done};
      freeSpinGap=done;G.timers.push(timer);
    });
  }
function fastSpace(){return false;
    if(G.splash||STKF('disabledSlamstop'))return false;
    if(!scene){
      if(freeSpinGap){freeSpinGap();return true;}
      return false;
    }
    if(!['spin','drop','interest','win'].includes(scene.phase))return false;
    const s=scene;
    G.snapSpin=true;
    G.spinning=false;G.slammed=true;G.landed=G.reels.length;G.anticReel=-1;
    G.tease=null;G.pres=null;G.coins.length=0;G.newSticky=[];
    G.punchAt=G.flashAt=G.whiteAt=G.shakeAt=-1e9;
    pose('idle');
    if(s.phase==='drop'){
      G.shown=s.after;
      if(G.fsInfo){G.route=G.fsInfo.collected;G.level=G.fsInfo.level;}
    }
    if(s.phase==='win'){s.count=s.amount;s.skipped=true;}
    TP.audio.cutSpin();
    complete();
    // A chest or ticket that has not yet reached its stop still gets one
    // landing cue. It retires immediately on the next spin.
    if(s.phase==='spin')ticketLandings(s,Infinity);
    return true;
  }
function advance(){
  if(G.splash){leaveSplash();return;}
  if(!scene||STKF('disabledSlamstop')&&['spin','interest','win','drop'].includes(scene.phase))return;
  if(scene.phase!=='intro'&&!(scene.phase==='outro'&&elapsed()>=scene.end)){window.__SC.slam();return;}
  const t=elapsed();
  switch(scene.phase){
    case 'spin':slam();break;
    case 'win':skipAward();break;
    case 'reveal':if(t>650)scene.duration=t;break;
    case 'interest':if(t>160)scene.start=NOW-(scene.duration-90)/scene.rate;break;
    case 'drop':
      if(t>120&&!scene.skippedAir){
        scene.skippedAir=true;G.shakeAt=-1e9;scene.start=NOW-(scene.duration+1)/scene.rate;
        if(TP.mix){TP.mix.loop('jackpot',false);TP.mix.trigDuck(1,.08);}
      }
      break;
    case 'trigger':case 'retrigger':if(t>200)scene.duration=t;break;
    case 'intro':if(t>380)scene.duration=t;break;
    case 'outro':if(t<scene.end){scene.skipped=true;scene.start=NOW-scene.end;}else if(scene.noCount||t>=Math.max(520,scene.end+330))scene.duration=t;break;
  }
}
// ---- seller pass bells director (BELLS.md s2-s3): sounds, punches, coin bursts and the board shake that go with a win. All sound is files via TP.mix.
const cue=(n,r,g)=>{window.__SC.beat('cue '+n);if(TP.mix)TP.mix.cue(n,r,g);};
const lad=i=>TP.mix?TP.mix.ladder(i):1;
function punch(amp,flash){G.punchAt=NOW;G.punchAmp=amp;if(flash)G.flashAt=NOW;}
function coinBurst(n,fromX,fromY){
  if(reduce)return;
  const to=L.hud.win;
  for(let i=0;i<n;i++)G.coins.push({t0:NOW+i*28,x0:fromX+(Math.random()-.5)*L.cell*.9,y0:fromY+(Math.random()-.5)*L.cell*.4,x1:to.cx+(Math.random()-.5)*to.w*.4,y1:to.cy,arc:60+Math.random()*90,ph:Math.random()*6.28});
}
function bellsWin(s,t){
  if(!s.bi){s.bi={seen:{},jump:0,land:false,start:false,impact:false,lastBell:-99,loop:false};}
  const b=s.bi,band=s.band||0,boardMid=[L.well.x+2.5*L.cell,L.well.y+3.2*L.cell];
  if(!reduce&&s.wins&&s.wins.length&&!s.holdHud){
    const TL=TP.lineTimeline(s.wins,s.rate,false);
    TL.lines.forEach((ln,i)=>{
      ln.times.forEach((tm,j)=>{
        const key=i+':'+j;
        if(t>=tm&&!b.seen[key]){
          b.seen[key]=1;
          if((s.bellSet||(s.bellSet=(()=>{let last=-1e9;const set=new Set();for(const[at,k]of TL.lines.flatMap((l,i)=>l.times.map((x,j)=>[x,i+':'+j])).sort((a,b)=>a[0]-b[0]))if((at-last)/(s.rate||1)>35){set.add(k);last=at}return set})())).has(key)&&!s.skipped){b.lastBell=NOW;cue('bell',lad(ln.D?j:0),TL.lines.length>3?.63:.79);}
        }
      });
      if(t>=ln.start+ln.D&&!b.seen['e'+i]){
        b.seen['e'+i]=1;
        if(!b.impact&&band>=2&&ln.D>0){b.impact=true;G.shakeAt=NOW;}
      }
    });
  }
  const cs=s.cstart||0, rate=s.rate||1;
  if(!b.start&&t>=cs&&!s.skipped){
    b.start=true;
    if(!s.calm&&band>=1&&TP.mix)TP.mix.trigDuck(band>=2?.62:.75,.08);
    if(!s.calm&&band<2)cue('smallWin',band===0?.93:1,.77);
    if(!s.calm&&band>=4&&rate<3.5&&t<s.end){TP.mix&&TP.mix.loop('coin',true);b.loop=true;}
  }
  if(t>=cs&&t<s.end&&!s.skipped&&!s.noCount&&TP.mix&&s.count!==b.lastAmount&&!(NOW<b.nextTick)){
    const vel=Math.max(.28,s.postSpeed||0);
    TP.mix.tick(.9+.28*vel+.056*s.postRank);
    b.lastAmount=s.count;b.nextTick=NOW+Math.max(48,96/(vel+.22))*(s.calm?1.75:1);
  }
  const js=s.jumps||[];
  let step=null;
  if(b.jump<js.length&&t>=js[b.jump].t)step=js[b.jump++];
  const landed=t>=s.end||s.skipped;
  const hit=!reduce&&step&&!s.skipped&&!landed&&(s.end-step.t)/rate>=360&&(rate<3.5||step.rank===s.rank);
  if(hit){
    punch(.15+.028*Math.min(4,step.rank),true);cue('champagne',.76+.045*step.rank,.73);
    cue('bell',lad(step.rank),.7);G.shakeAt=NOW;
    if(!s.total)coinBurst(4+Math.min(5,step.rank),boardMid[0],boardMid[1]);
  }
  if(!b.land&&landed){
    b.land=true;b.jump=js.length;
    if(b.loop&&TP.mix){TP.mix.loop('coin',false);b.loop=false;}
    if(s.calm){cue('bell',.94,.42);return;}
    punch(band===0?.1:band===1?.15:.24,band>0);
    if(band===0)cue('bell',lad(1),.46);
    else if(band===1)cue('bell',lad(2),.75);
    else{cue('cash',1,.73);cue('champagne',.69,.77);}
    if(!s.total&&!s.skipped)coinBurst(band<2?3:8,boardMid[0],boardMid[1]);
    if(band>=5&&!s.skipped)cue('cheer',1,.56);
    if(band>=3&&!reduce)G.shakeAt=NOW;
  }
}

function bellsTrigger(s,t){
  if(!s.duration||t>=s.duration||s.skipped)return;
  if(!s.bt){
    const tc=s.triggerCells||[];
    s.bt={tc,n:0,seat:deliverySeat(tc),beat:TP.deliveryTimes(tc)};
    if(!reduce&&TP.mix)TP.mix.trigDuck(.38,.1);
  }
  const b=s.bt,{first,step,slam}=b.beat;
  if(reduce)return; // sound.js already handles the shorter, static presentation
  const release=s.duration-260;
  if(t>=release){
    if(b.started&&!b.released&&TP.mix){
      TP.mix.loop('jackpot',false);TP.mix.trigDuck(1,.4);
    }
    b.released=true;return;
  }
  if(t<first)return;
  if(!b.started){
    b.started=true;
    if(TP.mix)TP.mix.loop('jackpot',true);
  }
  const prev=b.n;
  while(b.n<b.tc.length&&t>=first+b.n*step){
    const [c,r]=b.tc[b.n++];
    if(t-first-(b.n-1)*step<230){
      coinBurst(b.tc.length>5?3:6,L.well.x+(c+.5)*L.cell,L.well.y+(r+.5)*L.cell);
    }
  }
  if(b.n>prev&&t<slam)cue('bell',lad(b.n-1),1.05);
  if(t>=slam&&!b.slam){
    b.slam=true;s.slamAt=NOW;
    cue('depot',1,1.12);
    G.shakeAt=NOW;G.whiteAt=NOW;
  }
  if(t>=slam+380&&!b.cheer){
    b.cheer=true;cue('cheer',1,.8);
  }
}

function ticketLandings(s,t){
  const b=s.ticketStops||(s.ticketStops={mask:0,n:0,chests:0,last:-Infinity});
  const before=b.n,prior=b.chests;
  for(let c=0;c<G.reels.length;c++){
    if((b.mask&(1<<c))||t<G.reels[c].stop)continue;
    b.mask|=1<<c;
    for(const id of G.shown[c]){
      if(id==='scatter')b.n++;
      if(id==='hidden')b.chests++;
    }
  }
  // A locked parcel has its own voice, including a single arrival or a ticket on the same reel.
  // A slam that seats several reels in one frame only plays the highest new lock.
  if(b.chests!==prior){
    TP.mix?.landingDuck(.40);
    cue('chest',lad(Math.min(2,b.chests-1)),b.n===before?1.11:.94);
  }
  if(b.n===before||NOW-b.last<42)return;
  b.last=NOW;
  if(b.chests===prior)TP.mix?.landingDuck(.45);
  cue('bell',lad(Math.min(6,b.n-1)),Math.min(1.32,1.08+.10*(b.n-1)));
}

// Find a clear, centred interval on the board. A scattered five-ticket
// result can occupy all four rows, so looking only for an empty row fails.
function deliverySeat(tc){
  const rows=[0,0,0,0];
  for(const [c,r] of tc)rows[r]|=1<<c;
  let best=null,score=-1;
  for(const r of [1,2,0,3]){
    let start=0;
    for(let end=0;end<=5;end++){
      if(end!==5&&!(rows[r]&(1<<end)))continue;
      const width=end-start,cx=start+width*.5,rank=width-.1*Math.abs(cx-2.5);
      if(width>0&&rank>score){best={x:cx,y:r+.5,width};score=rank;}
      start=end+1;
    }
  }
  return best&&best.width>=2?best:{x:2.5,y:-.29,width:4,top:true};
}

// Airmail trim is drawn once at a fixed density. Live type stays in the
// game's own display face and is measured against the actual open space.
let dispatchTrim;
function mailRibbon(){
  if(dispatchTrim)return dispatchTrim;
  const c=document.createElement('canvas');c.width=1100;c.height=210;
  const g=c.getContext('2d');
  function paper(inset,fill){
    const a=inset,b=1100-a,d=210-a;
    g.beginPath();
    g.moveTo(a+27,a);g.lineTo(b-27,a);g.lineTo(b,a+27);
    g.lineTo(b,d-27);g.lineTo(b-27,d);g.lineTo(a+27,d);
    g.lineTo(a,d-27);g.lineTo(a,a+27);g.closePath();
    g.fillStyle=fill;g.fill();
  }
  paper(0,'#311936');paper(7,'#d48336');paper(12,'#fff0c7');
  g.save();g.clip();
  for(let i=-4;i<20;i++){
    const x=i*64;
    g.beginPath();g.moveTo(x,0);g.lineTo(x+41,0);g.lineTo(x+142,210);g.lineTo(x+101,210);
    g.fillStyle=(i&1)?'#ca3d2c':'#216385';g.fill();
  }
  g.restore();
  const enamel=g.createLinearGradient(0,20,0,190);
  enamel.addColorStop(0,'#376881');enamel.addColorStop(.55,'#223953');enamel.addColorStop(1,'#202038');
  paper(25,'#fff0c7');paper(31,'#462337');paper(37,enamel);
  return dispatchTrim=c;
}
function bonusSlamFX(f){
  if(f.phase!=='trigger'||!scene||!scene.bt)return;
  const b=scene.bt,age=f.t-b.beat.slam;
  if(!reduce&&(!b.slam||age<0))return;
  const seat=b.seat,u=L.cell,x=L.well.x+seat.x*u,y=L.well.y+seat.y*u;
  const w=(seat.width-.24)*u,h=u*(seat.top?.48:seat.width<3?.62:.8);
  const q=reduce?1:sat(age/255),hit=reduce?0:Math.sin(Math.PI*q*2.1)*(1-q);
  const fade=reduce?1:sat((scene.duration-f.t)/245);
  ctx.save();ctx.translate(x,y);ctx.globalAlpha*=fade;
  if(!reduce&&age<900){
    // Short red, blue and gold paper curls fly to either side of the seal.
    const t=age/900;
    ctx.save();ctx.globalAlpha*=1-t*t;
    for(let i=0;i<18;i++){
      const a=t*(4+i%6)+i*2.37,dir=i%2?1:-1;
      const px=dir*w*(.12+.019*(i%8)+t*.26),py=h*(t*t*2.1-t*(2.2+i%5*.38));
      ctx.fillStyle=['#ffd860','#e24b32','#77dceb','#ffefcb'][i%4];
      ctx.save();ctx.translate(px,py);ctx.rotate(a);
      ctx.fillRect(-u*.049,-u*.022,u*.098,u*.044*Math.cos(a));ctx.restore();
    }
    ctx.restore();
  }
  ctx.scale(1+.088*hit,1+.19*hit);
  ctx.drawImage(mailRibbon(),-w*.5,-h*.5,w,h);
  txt(scene.name,0,-.016*h,h*.69,{fill:['#fffbdf','#ffb737'],ow:.093,shadow:.052,maxW:w*.89});
  ctx.restore();
}
function bellsFX(f){
  if(!reduce){const wa=(NOW-(G.whiteAt||-1e9))/230;if(wa>=0&&wa<1){ctx.save();ctx.globalAlpha=.6*(1-wa)*(1-wa);ctx.fillStyle='#fff';ctx.fillRect(-OX/SC,-OY/SC,W/SC,H/SC);ctx.restore();}}
  bonusSlamFX(f);
  if(reduce)return;
  const to=L.hud.win,im=I('feature/fx/coin');
  if(G.coins.length&&im){
    for(let i=G.coins.length-1;i>=0;i--){
      const c=G.coins[i],a=(NOW-c.t0)/620;
      if(a>=1){G.coins.splice(i,1);continue;}
      if(a<0)continue;
      const e=a*a*(3-2*a),x=lerp(c.x0,c.x1,e),y=lerp(c.y0,c.y1,e)-Math.sin(a*Math.PI)*c.arc,sz=L.cell*.3*(1-.35*a);
      ctx.save();ctx.translate(x,y);ctx.rotate(c.ph+a*9);ctx.scale(Math.abs(Math.cos(a*16+c.ph)),1);
      ctx.globalAlpha=1-Math.max(0,a-.85)/.15;ctx.drawImage(im,-sz/2,-sz/2,sz,sz);ctx.restore();
    }
  }
  const fa=(NOW-(G.flashAt||-1e9))/200;
  if(fa>=0&&fa<1){
    ctx.save();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=.55*(1-fa);ctx.fillStyle='#fff3c8';
    ctx.beginPath();ctx.roundRect(to.x,to.y,to.w,to.h,to.h*.2);ctx.fill();ctx.restore();
  }
}
function punchScale(){
  const a=(NOW-(G.punchAt||-1e9))/300;
  return a>=0&&a<1?1+(G.punchAmp||0)*Math.sin(Math.PI*Math.min(1,a*1.3))*(1-a*.3):1;
}
// ---- AIRSHIP DROP. The result is already committed. Times below are presentation only.
function airTimeline(n,full=true){
  const fast=speed()>1,rate=G.speed==='super'?3:fast?2:1;
  const pass=full&&!fast&&!reduce?860:0;
  const top=reduce?0:pass?480:fast?290:350;
  const fall=reduce?0:fast?720:800,gap=reduce?175:240;
  const leave0=reduce?160:pass+top;
  const land=Array.from({length:n},(_,i)=>leave0+gap*i+fall);
  // Keep enough scene time for the last token to seat (+265) and the stamp recoil.
  return {pass,top,fall,gap,leave0,land,dur:land[n-1]+(reduce?320:400),rate,
    mode:reduce?'reduce':pass?'full':fast?'fast':'short'};
}
function airScene(drops,after,full=true){
  if(G.snapSpin||!drops||!drops.length){G.shown=after;return Promise.resolve();}
  // Keep the flight ordered right to left. Deliver deeper rows first within a
  // column so subsequent parcels never fall through a freshly seated wild.
  const order=drops.slice().sort((a,b)=>b.col-a.col||b.row-a.row);
  const tl=airTimeline(order.length,full);
  return play('drop',tl.dur,{drops:order,after,land:tl.land,tl},tl.rate);
}
function airShipPose(f,t=f.t){
  const tl=scene&&scene.tl;
  if(!tl||tl.mode==='reduce'||scene.skippedAir)return null;
  const u=L.cell,w=L.well,left=-OX/SC,ww=W/SC,top=-OY/SC;
  if(t<tl.pass){
    const p=sat(t/tl.pass),near=Math.sin(p*Math.PI);
    const size=Math.min(ww*.85,u*7.1)*(.79+.21*near);
    const x=lerp(left-size*.55,left+ww+size*.55,p+.042*Math.sin(p*TAU));
    const y=clamp(w.y+u*(1.44+.78*near-.34*p),top+.31*size,w.y+4.27*u-.37*size);
    return {x,y,size,face:1,bank:.10*Math.cos(p*Math.PI)-.025,alpha:1,pass:true};
  }
  const first=f.drops[0],last=f.drops[f.drops.length-1];
  const end=tl.leave0+(f.drops.length-1)*tl.gap;
  const p=sat((t-tl.pass)/tl.top),out=sat((t-end)/(tl.fall*.88));
  if(out>=1)return null;
  // Approach, traverse the target reels, then bank upwards to clear the drop.
  const size=u*(f.port?1.94:1.56);
  const startX=Math.min(left+ww-size*.5,w.x+u*(3.34+.77*(first.col-2)));
  const endX=w.x+u*(2.69+.69*(last.col-2));
  const span=Math.max(tl.gap,end-tl.leave0),v=(endX-startX)/span;
  const x=t<tl.leave0?startX+(left+ww+size*.56-startX)*(1-p)**2+v*tl.top*p*(p-1):
    startX+v*(t-tl.leave0)-(endX-left+size*.68)*out*out;
  const y=Math.max(top+.33*size,w.y-size*.38)+u*(.029*Math.sin(t/177)-.39*out*out);
  return {x,y,size,face:-1,bank:.08*(1-p)+.17*out+.018*Math.sin(t/190),alpha:1-smooth((out-.73)/.27)};
}
function airParcel(f,d,i,q){
  const u=L.cell,start=f.land[i]-scene.tl.fall,sh=airShipPose(f,start);
  // Match the airship's bank and the separately hinged sling in courier().
  const swing=.14*Math.sin(start/402-.76)+.046*Math.sin(start/226);
  const dx=sh.face*(-.004-.137*Math.sin(swing)),dy=.132+.137*Math.cos(swing);
  const sx=sh.x+sh.size*(dx*Math.cos(sh.bank)-dy*Math.sin(sh.bank));
  const sy=sh.y+sh.size*(dy*Math.cos(sh.bank)+dx*Math.sin(sh.bank));
  const tx=L.well.x+u*(d.col+.5),ty=L.well.y+u*(d.row+.5);
  const sign=i%2?-1:1,open=smooth((q-.055)/.225),release=sat((q-.79)/.21);
  const sway=sign*Math.sin(q*8.9-.7)*Math.sin(Math.PI*q);
  // Free fall into tension, drift under silk, then drop the last few inches.
  const descent=.78*q+.14*smooth(q/.32)+.08*release*release;
  const x=lerp(sx,tx,smooth(q/.90))+u*(.17*sway-.10*Math.sin(q*Math.PI))*(1-release);
  const y=lerp(sy,ty,descent)-u*.055*Math.sin(Math.PI*q)*open;
  const size=u*(.35+.29*easeOut(q*1.15)+.09*q*q);
  return {x,y,size,tilt:-.125*sway,sign,open,release,sway};
}
function airFX(f){
  if(f.phase!=='drop'||reduce||!scene||!scene.tl||scene.skippedAir)return;
  const tl=scene.tl,u=L.cell,ship=airShipPose(f),w=L.well;
  if(ship){
    const {size,x,y,face,bank,alpha}=ship;
    ctx.save();
    if(ship.pass){
      ctx.save();ctx.beginPath();ctx.rect(w.x,w.y,5*u,4*u);ctx.clip();
      ctx.fillStyle='#26173355';
      ctx.beginPath();ctx.ellipse(x-.32*u,y+size*.29,size*.46,size*.089,bank*.55,0,TAU);ctx.fill();
      ctx.restore();
    }
    for(let i=0;i<4;i++){
      const k=(f.t/525+i/4)%1,s=size*(.058+.119*k);
      ctx.globalAlpha=alpha*(1-k)*.52;
      drawImg('feature/fx/cloud_puff',x-face*size*(.38+.52*k)-s/2,
        y+size*(-.036+.045*Math.sin(i*3.4)-face*bank*.4)-s/2,s,s);
    }
    ctx.globalAlpha=alpha;courier(x,y,size,f.t,bank,face);ctx.restore();
  }
  const chute=I('feature/fx/parachute');
  // Paint later releases first so the parcel nearest impact stays readable.
  for(let i=f.drops.length-1;i>=0;i--){
    const d=f.drops[i],q=1+(f.t-f.land[i])/tl.fall;
    if(q<0||q>=1)continue;
    const {x,y,size,tilt,sign,open,release,sway}=airParcel(f,d,i,q);
    ctx.save();ctx.translate(x,y);ctx.rotate(tilt);
    if(chute&&open>0){
      ctx.save();
      // Pivot on the ring, not the top of the canopy. The parcel's central
      // knot sits .205 parcel widths above its centre. Cords stay attached.
      ctx.translate(sign*u*.43*release,-size*.205-u*.32*release);
      ctx.rotate(.29*sway+sign*.52*release);
      const cw=Math.min(.97*u,(y+OY/SC-size*.205)*.96*chute.width/chute.height);
      const ch=cw*chute.height/chute.width;
      ctx.globalAlpha*=open*(1-smooth(release));
      ctx.scale((.28+.72*open)*(1-.46*release),(.45+.55*open)*(1-.18*release));
      ctx.drawImage(chute,-cw*.50,-ch*.932,cw,ch);ctx.restore();
    }
    hero('parcel',0,0,size);
    if(d.mult>1)medal(size*.29,size*.12,size*.265,true,d.mult+'×',true,d.mult>=5);
    ctx.restore();
  }
}
function bellsDrop(s,t){
  if(!s.tl||s.skippedAir||reduce)return;
  const tl=s.tl;
  if(!s.bd){
    s.bd={n:0,loop:false,done:false};
    if(tl.pass&&t<tl.pass){
      if(TP.mix)TP.mix.trigDuck(.3,.12);
      cue('depot',.94,1);G.shakeAt=NOW;
    }
  }
  const b=s.bd,last=s.land[s.land.length-1];
  if(!b.loop&&t>=tl.leave0-180&&t<last&&tl.mode!=='fast'){
    b.loop=true;if(TP.mix)TP.mix.loop('jackpot',true);
  }
  // sound.js provides the physical impact on the same landing clock. No
  // coins fly to WIN here: a stamp alone has not awarded a cash amount.
  while(b.n<s.drops.length&&t>=s.land[b.n]){
    if(t-s.land[b.n]<tl.gap){
      const freeSpin=G.mode==='fs';
      if(freeSpin)TP.mix?.landingDuck(.55);
      cue('bell',lad(G.evStep||0),freeSpin?1.24:1);
      if(tl.mode!=='fast')G.shakeAt=NOW;
    }
    G.evStep=(G.evStep||0)+1;b.n++;
  }
  if(!b.done&&t>=last+60){
    b.done=true;
    if(b.loop&&TP.mix){TP.mix.loop('jackpot',false);TP.mix.trigDuck(1,.35);}
    if(s.drops.length>=4&&tl.mode!=='fast'&&t<last+280)cue('cheer',1);
  }
}
function updateScene(){
  if(!scene)return;
  const t=elapsed(),s=scene;
  if(s.phase==='reveal'&&t<s.duration){
    if(!reduce&&!s.unlocked&&t>=900&&t<1230){
      s.unlocked=true;TP.mix?.landingDuck(.55);cue('chest',.78,.8);
    }
    if(!s.chestLanded&&(reduce||t>=1630)){
      s.chestLanded=true;TP.mix?.landingDuck(.4);cue('chest',1.06,1.15);
    }
  }
  if(s.phase==='outro'&&!s.noCount&&!s.chestLanded&&!s.skipped&&t>=(reduce?0:222)){
    s.chestLanded=true;TP.mix?.landingDuck(.55);cue('chest',.94,s.calm?.63:.97);
  }
  if(s.phase==='spin'){
    G.landed=G.reels.filter(r=>t>=r.stop).length;
    ticketLandings(s,t);
    G.anticReel=G.reels.findIndex(r=>r.anticStart!=null&&t>=r.anticStart&&t<r.stop);
    const high=G.reels.some((r,i)=>t>=r.stop&&t<r.stop+375&&G.shown[i].some(id=>/^h[1-5]$/.test(id)));
    pose(G.anticReel>=0?'anticipation':high?'grin':'idle');
    if(t>=s.duration){G.spinning=false;G.anticReel=-1;pose('idle');}
  }else if(s.phase==='drop'){
    bellsDrop(s,t);
    const n=s.drops.filter((d,i)=>t>=s.land[i]).length;
    for(let j=0;j<n;j++){const d=s.drops[j];G.shown[d.col][d.row]='wild';}
    G.stamps=s.drops.slice(0,n).filter(d=>G.mode!=='base'||d.mult>1);
  }else if((s.phase==='retrigger'||s.phase==='interest')&&!reduce){
    // events inside a bonus (retrigger, multiplier step): bell-hit one step higher than the last event of the round, a flash and a board knock
    if(!s.ev){s.ev=true;cue('bell',lad(G.evStep||0),1);G.evStep=(G.evStep||0)+1;G.whiteAt=NOW;G.shakeAt=NOW;if(s.phase==='retrigger')cue('depot',1.125,.92);}
  }else if(s.phase==='trigger'){
    bellsTrigger(s,t);
  }else if(s.phase==='win'){
    s.count=postFrame(s,t);
    bellsWin(s,t);
    // The meter leads up to NICE. Once the plate takes over, hold that handoff value
    // until presentSpin posts the exact final amount. One continuous count, no restart.
    const meter=s.rank&&t>=s.lead?s.stages[0].to/1e6:s.count;
    G.winShown=Math.round((s.base+meter)*1e6)/1e6;
    if(t>=s.duration)pose('idle');
  }else if(s.phase==='outro'){
    s.count=postFrame(s,t);
    if(!s.noCount)bellsWin(s,t);
    if(t>=(s.noCount?1600:Math.max(5500,s.end+3000))&&!s.auto){s.auto=true;s.duration=t;}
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
// win rank 0 to 7 for a win of x times the bet (names live in awards.js)
function rankOfX(x){return x>=CFG.maxWinX?7:x>=CFG.stampWinX?6:x>=CFG.specialWinX?5:x>=CFG.epicWinX?4:x>=CFG.megaWinX?3:x>=CFG.bigWinX?2:x>=CFG.popWinX?1:0;}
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
    postRank:s?.postRank||0,postAge:s?.postAge||0,postSpeed:s?.postSpeed||0,postSealing:!!s?.postSealing,noCount:!!s?.noCount,cstart:s?.cstart||0,postHits:s?.jumps||noCells,bet:s?.bet||1,skipped:!!s?.skipped,totalRank:s?.phase==='outro'&&s.roundX!=null&&s.amount+1e-9>=s.cost?rankOfX(s.roundX):0,
    land:s?.land||[],amount:s?.amount||0,count:s?.count||0,tier:s?.tier||'small',extra:s?.extra||0,minStamp:s?.minStamp||0,end:s?.end||0,lead:s?.lead,band:s?.band||0,calm:!!s?.calm,
    sound:G.sound,splash:G.splash,rate:s?.rate||speed(),reduce,img:I,draw:drawImg,money:fmt,
    text:(str,x,y,sz,maxW,o={})=>txt(str,x,y,sz,{maxW,fill:[o.top||'#fff7d4',o.bottom||'#ffb635'],ow:typeof o.outline==='number'?o.outline:.102,outline:o.stroke||'#291c35',face:o.face,dark:o.dark,hi:o.hi})
  };
}

function startLocked(){return !G.ready||G.blocked||STK.pending||STK.modalOpen()||HLoader.up();}
function buyLocked(){return STK.replay||STKF("disabledBuyFeature");}
async function baseSpin(opts={}){
  if(G.busy||startLocked()||G.splash||G.menu||scene)return;
  const resume=opts.resume, buy=!!opts.buy, mode=resume?resume.mode:buy?opts.mode:G.ante?"ANTE":"BASE";
  if(!resume&&!STK.replay&&((buy&&(G.ante||G.auto||!Object.hasOwn(M.buyModes,mode)))||((buy||G.ante)&&buyLocked())))return;
  const unitBet=Math.round(curBet()*1e6);
  const cost=unitBet*(buy?M.buyModes[mode]:G.ante?CFG.anteCost:1);
  if(!resume&&!STK.replay&&Math.round(G.balance*1e6)<cost){G.auto=0;STK.error({code:"ERR_IPB"});return;}
  G.busy=true;G.pres=null;G.popUntil=0;G.banner=null;G.winShown=0;G.quickWin=0;G.stamps=[];
  const t0=performance.now();
  try{
    TP.audio.cutSpin();
    const BK=resume||await STK.play(mode,unitBet),bet=BK.bet,ev=BK.ev;
    G.roundBet=bet;G.balance=BK.balanceBefore;G.buyMode=Object.hasOwn(M.buyModes,BK.mode)?BK.mode:null;
    G.ante=BK.mode==="ANTE";
    if((ev.hiddenTrigger||ev.bonus)&&G.stopOnFeature)G.auto=0;
    await spinReels(BK.grid);
    await presentSpin(ev,bet,1,false);
    if(ev.hiddenTrigger||ev.bonus)await feature(!!ev.hiddenTrigger,bet,ev.hiddenTrigger,BK.src);
    G.balance=await STK.finish(BK,t0);G.rounds=(G.rounds||0)+1;
    if(resume&&(!CFG.bets.includes(bet)||buyLocked()))G.ante=false;
  }catch(e){
    G.auto=0;G.blocked=e.code!=="ERR_IPB";STK.error(e);
  }finally{G.roundBet=null;G.busy=false;}
  if(G.auto>0&&--G.auto>0){
    const series=G.autoSeries;await wait(TM().gapAuto);
    if(series!==G.autoSeries||G.auto<=0)return;
    if(document.hidden||G.busy||G.menu||startLocked())G.auto=0;else baseSpin();
  }
}
document.addEventListener("visibilitychange",()=>{if(document.hidden)G.auto=0;});
async function askAuto(n){
  if(startLocked()||G.busy||STK.replay||STKF("disabledAutoplay"))return;
  if(await STK.confirmAuto(n,spinCost())&&!document.hidden&&!G.busy&&!startLocked()){
    G.autoSeries=(G.autoSeries||0)+1;G.auto=n;baseSpin();
  }
}













































function openBuy() {
  if(startLocked()||G.busy||G.auto||buyLocked())return;
  if (G.ante) { toast('TURN OFF ' + NAMES.ante + ' TO BUY'); return; }
  G.menu = { type: 'buy', t0: NOW };
}
async function confirmBuy(mode='BONUS') {
  if(startLocked()||G.auto||buyLocked()||G.busy||G.ante||!Object.hasOwn(M.buyModes,mode))return;
  if(G.balance+1e-9<curBet()*M.buyModes[mode]){toast('INSUFFICIENT BALANCE');return;}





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
    !!scene || STK.replay || startLocked();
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
  if(G.volOpen){const r=volRect();if(x>=r.x&&x<=r.x+r.w&&y>=r.y&&y<=r.y+r.h){
    drag={x,y,moved:false,id:e.pointerId,vol:true,icon:y>r.icon.y-r.icon.r*1.4};
    try{canvas.setPointerCapture(e.pointerId);}catch(_){}
    if(!drag.icon)setVol(y);return;}}
  const slide=!G.volOpen&&!tpBetLocked() && x>t.x && x<t.x+t.w && Math.abs(y-t.cy)<t.h/2;
  drag={x,y,moved:false,id:e.pointerId,slide};
  try{canvas.setPointerCapture(e.pointerId);}catch(_){}
  if(slide)tpSlide(x);
});
canvas.addEventListener('pointermove', e => {
  if(!drag||drag.id!==e.pointerId)return;
  const [x,y]=pointerStage(e);
  if(drag.vol){if(!drag.icon)setVol(y);return;}
  if(drag.slide){tpSlide(x);return;}
  if(Math.hypot(x-drag.x,y-drag.y)*SC>9)drag.moved=true;
});
canvas.addEventListener('pointerup', e => {
  if(!drag||drag.id!==e.pointerId)return;
  const d=drag;drag=null;
  const [x,y]=pointerStage(e);
  if(d.vol){if(d.icon)muteToggle();else setVol(y);return;}
  if(d.slide){tpSlide(x);return;}
  if(d.moved)return;
  onTap(x,y);
});
function onTap(x,y){ if(startLocked())return;
  if(G.volOpen){const b=L.btn.sound;if(!(Math.abs(x-b.cx)<b.s/2&&Math.abs(y-b.cy)<b.s/2)){G.volOpen=false;return;}}
  if(scene&&scene.phase!=='spin'){
    const over=b=>Math.abs(x-b.cx)<b.s/2&&Math.abs(y-b.cy)<b.s/2;
    if(!G.splash&&over(L.btn.sound))toggleSound();
    else if(G.auto>0&&over(L.btn.auto)){G.auto=0;toast('AUTOPLAY STOPPED');}
    else advance();return;
  }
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
  if(startLocked()||G.menu)return;
  if(scene||G.splash){advance();return;}
  if(!G.busy&&!G.auto)baseSpin();
}
window.addEventListener('tailwind:replay',()=>{if(STK.replay&&!G.busy){unlockSound();pressSpin();}});
const tpHeldKeys=new Set();
let tpKeyQuietUntil=0;
function tpQuietKeys(){tpKeyQuietUntil=performance.now()+260;}
function tpResetKeys(){
  if(tpHeldKeys.size)tpQuietKeys();
  tpHeldKeys.clear();
  drag=null;pointerDown=false;
}
window.addEventListener('blur',tpResetKeys);
document.addEventListener('visibilitychange',tpResetKeys);
window.addEventListener('keyup',e=>{
  if(tpHeldKeys.delete(e.code))tpQuietKeys();
});
window.addEventListener('keydown',e=>{
  if(e.defaultPrevented||e.isComposing||e.ctrlKey||e.metaKey||e.altKey||
      e.target?.closest?.('input, textarea, select, button, a, [contenteditable="true"], [role="dialog"]'))return;
  const play=e.code==='Space'||e.code==='Enter';
  if(!play&&e.code!=='Escape')return;
  e.preventDefault();
  if(e.repeat||document.hidden||startLocked())return;
  if(play){
    if(tpHeldKeys.has(e.code))return;
    const chord=tpHeldKeys.size>0;
    const guard=e.code!=='Space'&&performance.now()<tpKeyQuietUntil;
    tpHeldKeys.add(e.code);
    tpQuietKeys();
    if(drag||chord)return;
    if(G.volOpen){G.volOpen=false;return;}
    if(G.menu){if(!G.menu.depart)G.menu=null;return;}
    if(e.code==='Space'&&fastSpace())return;
    if(scene||G.splash){advance();return;}
    if(!guard&&(!tpBetLocked()||STK.replay))pressSpin();
    return;
  }
  tpQuietKeys();
  if(G.volOpen)G.volOpen=false;
  else if(G.menu){if(!G.menu.depart)G.menu=null;}
  else if(G.splash)leaveSplash();
  else if(G.auto)G.auto=0;
});
function drawSymbol(id,x,y,size){
  TP.idleSymbol(frameInfo(),id,x,y,size,CFG.symbols.indexOf(id)+6);
}
function setBet(d) { if (tpBetLocked()) return; G.betIdx = clamp(G.betIdx + d, 0, CFG.bets.length - 1); }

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
  if(!depot){cirrus((im===I('show/crossing')||im===I('show/super'))?'night':'base',t,x,y,w,h,h>w);return}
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

  const royal=isSuper()&&theme==='night'&&I('show/super');
  tpPrepared('sky',(royal?'polar:':key)+':'+foot,x,y,w,h,()=>{
    if(!royal){layer('far');return;}
    const ratio=royal.width/royal.height;
    const iw=phone?w*1.52:Math.max(w,h*ratio),ih=phone?iw/ratio:Math.max(h,w/ratio);
    if(phone){layer('far');}
    ctx.drawImage(royal,phone?x+w-iw:x+(w-iw)*.5,phone?y:y+(h-ih)*.5,iw,ih);
    if(phone){
      const cb=I('show/cloudbank'),ch=w*.94*cb.height/cb.width;
      ctx.drawImage(cb,x-w*.26,y+ih-ch*.51,w*.94,ch);
      ctx.drawImage(cb,x+w*.41,y+ih-ch*.54,w*.94,ch);
    }
  });
  if(royal&&!reduce){
    for(let i=0;i<5;i++){
      const cx=x+w*[.14,.32,.94,.80,.055][i],cy=y+h*[.066,.135,.48,.09,.222][i];
      const k=(.5+.5*Math.cos(t*.003+i*2.4))**4,sz=SC?Math.min(w,h)*(.008+.022*k):10;
      ctx.save();ctx.globalAlpha=k*.86;drawImg('feature/fx/spark',cx-sz/2,cy-sz/2,sz,sz);ctx.restore();
    }
  }
  cirrus(theme,t,x,y,w,sceneH,phone);
  function prop(id,cx,cy,wide){
    const im=I(family+id); if(!im)return;
    const width=wide*w, height=width*im.height/im.width;
    ctx.drawImage(im,x+cx*w-width/2,y+cy*sceneH-height/2,width,height);
  }
  const freight=hostDock&&!phone&&theme!=='base';
  prop('cloud',.14+.055*Math.sin(t*TAU/41000),phone?.18:freight?.582:.48,phone?.48:.39);
  if(!royal)prop('ship',(phone?.14:freight?.164:.115)+(freight?.019:.031)*Math.sin(t*TAU/31700),
    (phone?.135:freight?.525:.38)+.006*Math.sin(t*TAU/7500),phone?.22:freight?.097:.14);
  TP.porch(ctx,I,{x,y,w,h,sceneH,phone,theme,t,ground,foot,sc:SC*DPR,m:hostDock&&!G.splash?L.mascot:null});
  dockTag(t,foot,x,y,w,h,phone);
  if(theme==='hold'){
    ctx.fillStyle='rgba(91,44,65,.46)';ctx.fillRect(x,y,w,h);
  }
}
// Prepared at physical-pixel resolution, including fractional placement. One
// entry per part, replaced on change. Never cache a moving transform, a
// partial alpha, or an additive pass. No change to DPR or the animation clock.
const tpPaints=new Map();
TP.porchPaint=(c,slot,key,x,y,w,h,paint)=>{
  if(c!==ctx)return paint(c);
  tpPrepared(slot,key,x,y,w,h,()=>paint(ctx));
};
function tpPrepared(slot,key,x,y,w,h,paint,settle=false){
  const out=ctx, m=out.getTransform();
  if(m.b||m.c||Math.abs(m.a-SC*DPR)>.0003||Math.abs(m.d-SC*DPR)>.0003||
     Math.abs(m.e-OX*DPR)>.001||Math.abs(m.f-OY*DPR)>.001||
     out.globalAlpha!==1||out.globalCompositeOperation!=='source-over')return paint();
  let entry=tpPaints.get(slot);
  if(!entry||entry.key!==key){
    entry={key};tpPaints.set(slot,entry);
    // Rolling totals render directly. Store text only when it has settled.
    if(settle)return paint();
  }
  if(!entry.im){
    const left=Math.floor(x*m.a+m.e)-2,top=Math.floor(y*m.d+m.f)-2;
    const width=Math.ceil((x+w)*m.a+m.e)-left+2,height=Math.ceil((y+h)*m.d+m.f)-top+2;
    if(width<1||height<1||width*height>2800000)return paint();
    const im=material(width,height), pen=im.getContext('2d');
    if(!pen)return paint();
    pen.setTransform(m.a,0,0,m.d,m.e-left,m.f-top);
    pen.imageSmoothingQuality=out.imageSmoothingQuality;
    try{ctx=pen;paint();}finally{ctx=out;}
    entry.im=im;entry.x=left;entry.y=top;
  }
  out.save();out.resetTransform();
  out.drawImage(entry.im,entry.x,entry.y);out.restore();
}
function tpPostmark(id,label,text,x,y,size,options){
  const paint=()=>txt(text,x,y,size,options);
  const align=options.align, w=options.maxW, pad=size*.48;
  const left=x-(align==='left'?0:align==='right'?w:w*.5);
  tpPrepared((label?'caption:':'amount:')+id,text+'|'+size,left-pad,y-size,w+pad*2,size*2,paint,!label);
}
function tpFramePaint(){
  const theme=boardTheme(), p=L.frame;
  // The top wings respond to trigger/win and the side rails respond to
  // braking. Keep the original rail painter live for the whole movement.
  if(!reduce&&((scene?.phase==='win'||scene?.phase==='trigger')&&elapsed()<1036||
      scene?.phase==='spin'&&(brake(0)||brake(1)||brake(3)||brake(4))))return drawBoard(theme);
  tpPrepared('rails',theme,p.x,p.y,p.w,p.h,()=>drawBoard(theme));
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

function plate(x,y,w,h,hot=false,index=0,tint=null){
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
  if(tint){   // seller pass: each win tier's own plate colour (interior wash plus a thin inner rim)
    ctx.save();cutPath(x+d*.71,y+d*.71,w-1.42*d,h-1.42*d,d*.23);
    ctx.globalAlpha*=.8;ctx.fillStyle=tint.c;ctx.fill();ctx.globalAlpha=.9;
    ctx.lineWidth=Math.max(2,d*.06);ctx.strokeStyle=tint.rim;ctx.stroke();ctx.restore();
  }
  railCatch(x,y,w,h,d,index);
}
function pressMetal(x,y,w,h,t,hot=false){plate(x,y,w,h,hot);}

function btnHit(b,fn){
  const d=b.s/2,r=Math.max(d,21/SC);
  let left=b.cx-d,right=b.cx+d,top=b.cy-d,bottom=b.cy+d;
  if(b.id==='menu'||b.id==='sound'){
    left=Math.max(L.panel.x,right-2*r);
    right=L.seams[0];
    if(b.id==='menu'){top=L.panel.cy-2*r;bottom=L.panel.cy;}
    else{top=L.panel.cy;bottom=L.panel.cy+2*r;}
  }else if(b.id==='turbo'||b.id==='auto'){
    const mid=(L.btn.turbo.cy+L.btn.auto.cy)/2;
    left=Math.max(L.btn.spin.cx+L.btn.spin.s/2,b.cx-r);
    right=b.cx+r;
    if(b.id==='turbo'){top=mid-2*r;bottom=mid;}
    else{top=mid;bottom=mid+2*r;}
    if(L.o==='port')top=Math.max(top,L.panel.y+L.panel.h);
  }else if(b.id==='minus'||b.id==='plus'){
    top=Math.max(L.panel.cy,b.cy-r);
    bottom=Math.max(bottom,L.panel.y+L.panel.h);
  }
  hit(hits,left,top,right-left,bottom-top,fn);
}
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
  {ph:'drop',t:'NIGHT MAIL',d:'Parcel Drop: 3 or 4 tickets start 10 free spins. '+'Wild stamps add on a line.',s:'3 or 4 tickets start 10 free spins.'},
  {ph:'express',t:'ANTE 3×',d:'Ante (Priority Dispatch): a 3× bet increases your Night Mail chance.',s:'A 3× bet increases Night Mail chance.'},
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
  {mode:'BONUS',name:'NIGHT MAIL',line:'10 FREE SPINS · '+'1–3 WILDS EACH SPIN',sky:'crossing'},
  {mode:'SUPER',name:'SUPER NIGHT MAIL',line:'10 FREE SPINS · '+ST+' STAMPS AT 3× · '+'2–3 WILDS EACH SPIN',sky:'crossing'},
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
    if(choice){
      const split=label.lastIndexOf(' · ');
      caption(label.slice(0,split),tx,y+h*.545,port?47:37,tw);
      caption(label.slice(split+3),tx,y+h*.601,port?47:37,tw);
    }else txt(label,tx,y+h*(horizontal?.197:.532),horizontal?65:52,{maxW:tw});
    const line=choice?(opt.mode==='HOLD'?'Held wilds gain +1× per later spin. Minimum 30×.':opt.mode==='SUPER'?'Starts at 3×. Reach the 10× minimum by spin 3.':'Every '+ST+' stamps adds 2 spins and boosts the minimum.'):opt.line;
    if(choice){
      const fs=port?41:34;
      const lines=wrap(line,tw,fs);
      lines.forEach((text,j)=>caption(text,tx,y+h*.695+(j-(lines.length-1)/2)*fs*1.09,fs,tw,'#fff2d4'));
    }
    else{
      // v12 J2: two readable lines instead of one line squeezed to ~9 px
      const cut=line.lastIndexOf(' · '),fs=port?39:30;
      caption(line.slice(0,cut),tx,y+h*(horizontal?.325:.612),fs,tw,'#fff2d4');
      caption(line.slice(cut+3),tx,y+h*(horizontal?.415:.68),fs,tw,'#fff2d4');
    }
    txt(price+'×  •  '+fmt(cost),tx,y+h*(choice?.817:horizontal?.535:.757),port?61:49,{maxW:tw,ow:.109});
    if(!choice){
      const choose=()=>{m.choice=opt.mode;m.t0=NOW;};
      const aw=horizontal?tw*.91:w*.84,ah=horizontal?118:106;
      action(tx-aw/2,y+h*(horizontal?.645:.806),aw,ah,'SELECT',choose,enough);
      addHit(ix,iy,iw,ih,enough?choose:()=>toast('INSUFFICIENT BALANCE'),opt.mode);
    }else caption('BALANCE  '+fmt(G.balance),cx,y+h*.915,port?42:31,tw);
    ctx.restore();
  }
  const bh=port?140:134,by=port?1741:919;
  if(choice){
    const bw=port?419:382;
    action(mid-bw-15,by,bw,bh,'BACK',()=>{m.choice=null;m.t0=NOW;});
    action(mid+15,by,bw,bh,'BUY',()=>exit(()=>confirmBuy(choice.mode)),curBet()*M.buyModes[choice.mode]<=G.balance+1e-9);
  }else action(mid-191,by,382,bh,'CANCEL',()=>exit(()=>{G.menu=null;}));
  ctx.restore();
}

function drawAuto() {
  dimAll(0.7);
  const width=orient==='land'?760:900;
  const z=Math.min((W-16)/width/SC,(H-12)/620/SC,Math.max(1,.46/SC));
  const x=SW*(1-z)/2,y=SH*(1-z)/2;
  tpMenuLayer(x,y,z,tpAutoPanel);
}
function tpAutoPanel(){
  const w = orient === 'land' ? 760 : 900, h = 620, x = SW / 2 - w / 2, y = SH / 2 - h / 2;
  panelBox(x, y, w, h);
  txt('AUTOPLAY', SW / 2, y + 80, 80, { ow: 0.18 });
  CFG.autoplayCounts.forEach((n, i) => { const bw = (w - 120 - 3 * 20) / 4; wideBtn(x + 60 + i * (bw + 20), y + 160, bw, 110, String(n), () => { G.menu = null; askAuto(n); }, { hot: true }); });
  wideBtn(x + 60, y + 310, w - 120, 90, 'STOP ON FEATURE: ' + (G.stopOnFeature ? 'ON' : 'OFF'), () => { G.stopOnFeature = !G.stopOnFeature; });
  wideBtn(x + w / 2 - 150, y + 450, 300, 90, 'CLOSE', () => { G.menu = null; });
}
// v9 F2 D9: the FEATURES tab as four art cards (route art and the ante key from the game's own assets), copy sized to fill each card.
function featureCards(x,y,w,h,brief,first=0,count=4){
  const T=NAMES,t=reduce?0:NOW-G.bootAt;
  const cards=[
    {art:{mode:'BONUS',sky:'crossing'},title:brief?T.bonus:T.bonus+'  •  PARCEL DROP',
     body:brief?'3 or 4 tickets start 10 free spins. '+NM1+' '+ADD+' At '+CP[0]+', '+CP[1]+' and '+CP[2]+' stamps: +2 spins and a higher minimum stamp (2×, 3×, 5×, 10×).'
       :'3 or 4 tickets start 10 free spins. '+CFG.freeSpins.rule+' Stamp tiers are 2×, 3×, 5× and 10×. Three upgrades maximum.'},
    {art:'ante',title:brief?T.ante+' '+CFG.anteCost+'×':T.ante+' (PRIORITY DISPATCH) '+CFG.anteCost+'×',
     body:brief?'Bet '+CFG.anteCost+'× per spin. Night Mail is more likely. Bonus buy is unavailable while on.'
       :'Turn on to bet '+CFG.anteCost+'× per spin. Night Mail is more likely. Bonus buy is unavailable while on.'},
    {art:{mode:'SUPER',sky:'super'},title:'BONUS BUY',
     body:brief?'Night Mail 100×. Super Night Mail 300×: '+ST+' stamps at 3×. Locked Hold 505×: 8 free spins.'
       :'Night Mail 100×: 10 free spins, '+'1–3 wilds each spin'+'. Super Night Mail 300×: 10 free spins, '+ST+' stamps at 3×, '+'2–3 wilds each spin'+'. Locked Hold 505×: 8 free spins, wilds lock and grow.'},
    {art:{mode:'HOLD',sky:'depot'},title:brief?T.hidden:T.hidden+'  •  INTEREST',
     body:brief?'3 locked parcels on reels 1, 3 and 5, or wilds on reels 2–4 with 2 tickets, or 5 tickets start 8 spins. Locked wilds gain +1× per later spin. Pays at least 30×.'
       :'Starts on 3 locked parcels (reels 1, 3, 5), or wilds on reels 2, 3 and 4 with 2 tickets, or 5 tickets. 8 free spins. '+CFG.hiddenBonus.rule+' The round ends at 5,000× including all features.'}
  ].slice(first,first+count);
  const cols=Math.min(cards.length,w>=h*1.25?2:1), rows=Math.ceil(cards.length/cols), gx=brief?12:24, gy=brief?10:20;
  const cwid=(w-(cols-1)*gx)/cols, chei=(h-(rows-1)*gy)/rows, pad=Math.max(8,chei*.07);
  const ah=chei-2*pad, aw=Math.min(ah*(cols===1?1:1.08),cwid*(brief?.3:.38)), tw=cwid-aw-pad*3.5, room=chei-2*pad;
  const lhOf=f=>f*1.22, fitsAt=(f,c)=>f*1.55+wrap(c.body,tw,f).length*lhOf(f)<=room;
  // One copy size for all four cards: the largest that fits the fullest card.
  let fs=brief?32:Math.min(38,chei*.1);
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
function tpMenuLayer(x,y,z,paint){
  const n=mhits.length;
  ctx.save();ctx.translate(x,y);ctx.scale(z,z);paint();ctx.restore();
  for(let i=n;i<mhits.length;i++){
    const h=mhits[i];h.x=x+h.x*z;h.y=y+h.y*z;h.w*=z;h.h*=z;
  }
}
function drawMenuShort(){
  dimAll(.82);
  const edge=clamp(Math.min(W,H)*.013,3,8),margin=edge+Math.min(14,SC*40);
  panelBox((edge-OX)/SC,(edge-OY)/SC,(W-2*edge)/SC,(H-2*edge)/SC);
  tpMenuLayer((margin-OX)/SC,(margin-OY)/SC,.5/SC,()=>tpPocketPages((W-2*margin)*2,(H-2*margin)*2));
}
function tpPocketPages(vw,vh){
  const m=G.menu,tabs=['PAYTABLE','FEATURES','PAYLINES'];
  if(window.STK?.live)tabs.push('INFO');
  const th=clamp(vh*.148,62,90),gap=8,xw=Math.max(70,th),tw=(vw-xw)/tabs.length-gap;
  tabs.forEach((t,i)=>wideBtn(i*(tw+gap),0,tw,th,t,()=>{
    if(i===3)STK.openRules();
    else{m.tab=i;m.page=0;}
  },{hot:m.tab===i}));
  wideBtn(vw-xw,0,xw,th,'X',()=>{G.menu=null;});
  const cy0=th+gap,chh=vh-cy0,bet=curBet(),lb=bet/CFG.lines;
  const pages=(labels)=>{
    const w=(vw+gap)/labels.length-gap;
    const page=clamp(m.page||0,0,labels.length-1);
    labels.forEach((label,i)=>wideBtn(i*(w+gap),vh-th,w,th,label,()=>{m.page=i;},{hot:page===i}));
    return page;
  };
  if(m.tab===0){
    const foot=94;
    const ids=['h1','h2','h3','h4','h5','l1','l2','l3','l4','l5','wild','scatter','hidden'];
    let cols=vw>=1040&&chh<vw?5:vw>=810?4:vw>=655&&chh<1050?3:2;
    let body=chh;
    const paged=(body-foot)/Math.ceil(ids.length/cols)<104;
    if(paged){
      const page=pages(['HIGH PAYS','LOW PAYS','SPECIALS']);
      ids.splice(0,page*5);ids.splice(5);
      body-=th+gap;
      cols=page===2?(body-foot>=214?2:3):vw>=770||body-foot<200?5:3;
    }
    const rows=Math.ceil(ids.length/cols),cw=vw/cols,rh=(body-foot)/rows;
    ids.forEach((id,i)=>{
      const c=i%cols,r=Math.floor(i/cols),x=c*cw,y=cy0+r*rh,cy=y+rh/2;
      const width=id==='hidden'?vw-x:cw;
      const n=id==='wild'||id==='scatter'?4:3;
      const stacked=paged&&width<296&&rh>122;
      const size=stacked?Math.min(rh*.31,width*.52):Math.min(rh*.77,cw*.36);
      const tx=stacked?x+width/2:x+size+11,room=stacked?width-14:width-size-18;
      const fs=stacked?Math.min(30,(rh-size-12)/(n*1.15)):Math.min(35,(rh-9)/4.7,cw*.135),lh=fs*1.15;
      const textMid=stacked?cy+size/2+2:cy;
      const line=(s,j,sub=false)=>txt(s,tx,textMid+(j-(n-1)/2)*lh,sub?fs*.89:fs,{
        align:stacked?'center':'left',maxW:room,ow:.12,shadow:.03,fill:sub?P.gold:'#FFF7DD',plain:true
      });
      ctx.fillStyle=(r+c)%2?'#051C286B':'#132C3A66';
      rr(x+2,y+2,width-4,rh-4,9);ctx.fill();
      drawSymbol(id,stacked?tx:x+size/2+5,stacked?y+size/2+4:cy,size);
      if(id==='hidden'){
        line('LOCKED PARCEL',0);line('3 ON REELS 1, 3, 5',1,true);line('STARTS '+NAMES.hidden,2,true);
      }else if(id==='scatter'){
        [5,4,3].forEach((v,j)=>line(v+'  '+fmt(CFG.scatterPays[v]*bet),j));line('ANYWHERE',3,true);
      }else{
        const pays=id==='wild'?CFG.pays[CFG.wildPaysAs]:CFG.pays[id];
        [2,1,0].forEach((v,j)=>line((v+3)+'  '+fmt(pays[v]*lb),j));
        if(id==='wild')line('SUBSTITUTES',3,true);
      }
    });
    const end=cy0+body;
    caption('20 AIRSHIPS PAY 5,000×   •   ROUND LIMIT 5,000×',vw/2,end-75,27,vw-16,P.gold);
    caption('PAYS AT CURRENT BET  '+fmt(bet),vw/2,end-45,25,vw-16);
    caption('WILD EXCLUDES SCATTER AND LOCKED PARCEL',vw/2,end-16,24,vw-16);
  }else if(m.tab===1){
    const per=vw*chh<590000?1:vw*chh<1280000?2:4;
    const labels=per===1?['NIGHT MAIL','ANTE','BUY','HOLD']:['NIGHT MAIL  /  ANTE','BUY  /  HOLD'];
    const page=per<4?pages(labels):0;
    featureCards(0,cy0,vw,chh-(per<4?th+gap:0),true,page*per,per);
  }else{
    const cols=vw>chh*1.6?7:vw>chh*.9?5:4,rows=Math.ceil(CFG.lines/cols),cwid=vw/cols,chei=chh/rows;
    CFG.paylines.forEach((pl,i)=>{
      const c=i%cols, r=Math.floor(i/cols), gw=Math.min(cwid*.84,(chei-30)*5/4), gh=gw*4/5, x=c*cwid+(cwid-gw)/2, y=cy0+r*chei+(chei-gh)/2+10;
      ctx.save();ctx.fillStyle='rgba(0,0,0,0.35)';rr(x,y,gw,gh,5);ctx.fill();
      ctx.strokeStyle='rgba(255,255,255,0.15)';ctx.lineWidth=1;
      for(let k=1;k<5;k++){ctx.beginPath();ctx.moveTo(x+k*gw/5,y);ctx.lineTo(x+k*gw/5,y+gh);ctx.stroke();}
      for(let k=1;k<4;k++){ctx.beginPath();ctx.moveTo(x,y+k*gh/4);ctx.lineTo(x+gw,y+k*gh/4);ctx.stroke();}
      ctx.beginPath();pl.forEach((row,q)=>{const px_=x+(q+.5)*gw/5,py_=y+(row+.5)*gh/4;q?ctx.lineTo(px_,py_):ctx.moveTo(px_,py_);});
      ctx.lineJoin='round';ctx.strokeStyle=P.gold;ctx.lineWidth=Math.max(2.5,gw/26);ctx.stroke();
      ctx.fillStyle='#fff';pl.forEach((row,q)=>{ctx.beginPath();ctx.arc(x+(q+.5)*gw/5,y+(row+.5)*gh/4,gw/38+1.5,0,TAU);ctx.fill();});
      carryLine(i,pl,x,y,gw,gh);
      ctx.restore();txt(String(i+1),x+gw/2,y-13,24,{ow:.14,shadow:.03});
    });
  }
}
function drawMenu() {
  if(W<640||H<535){drawMenuShort();return;}
  dimAll(.82);
  const m=G.menu,bx=70,by=orient==='land'?50:90,bw=SW-140,bh=SH-by*2;
  panelBox(bx, by, bw, bh);
  const tabs=['PAYTABLE','FEATURES','PAYLINES','GAME INFO']; const tw=(bw-210)/4;
  tabs.forEach((t, i) => wideBtn(bx + 40 + i * (tw + 10), by + 30, tw, 80, t, () => { if (i === 3) STK.openRules(); else m.tab = i; }, { hot: m.tab === i }));
  wideBtn(bx + bw - 130, by + 30, 90, 80, 'X', () => { G.menu = null; });
  const cx0 = bx + 40, cy0 = by + 140, cw = bw - 80, chh = bh - 180;
  const bet = curBet(), lb = bet / CFG.lines;
  if(m.tab===0){


    const ids = ['h1', 'h2', 'h3', 'h4', 'h5', 'l1', 'l2', 'l3', 'l4', 'l5', 'wild', 'scatter', 'hidden'];
    const cols = orient === 'land' ? 5 : 3, rows = Math.ceil(ids.length / cols); const cwid = cw / cols, chei = (chh-(orient==="land"?119:345)) / rows;
    if(orient==='port'){
      caption('20 AIRSHIPS PAY 5,000x',SW/2,by+bh-380,44,cw,P.gold);
      caption('ROUND LIMIT 5,000x',SW/2,by+bh-336,36,cw,P.gold);
      para(NM1+' '+ADD+' '+ST+' stamps raise the minimum and add two spins, up to three times.',SW/2,by+bh-288,cw-40,29,32);
      para('Locked Hold starts on 3 locked parcels (reels 1, 3, 5), wilds on reels 2–4 with 2 tickets, or 5 tickets. Locked wilds gain +1× each later spin.',SW/2,by+bh-190,cw-40,27,31);
    }else{
    caption('20 AIRSHIPS PAY 5,000x   •   ROUND LIMIT 5,000x',SW/2,by+bh-176,30,cw,P.gold);
    caption(NM1+' '+ADD+' Every '+ST+' stamps upgrades the route and adds 2 spins, up to 3 times.',SW/2,by+bh-138,27,cw);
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
    if(id==='menu'||id==='sound'){ctx.translate(0,(id==='menu'?1:-1)*L.panel.h*.035);ctx.scale(.82,.82);}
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
  button('turbo',()=>{G.speed=G.speed==='normal'?'turbo':G.speed==='turbo'&&!STKF('disabledSuperTurbo')?'super':'normal';toast('SPEED  '+G.speed.toUpperCase());},s=>{
    const pop=tpPulse(tpAge('speed',G.speed),245);
    if (G.speed==='super') {
      bolt(-s*.16,s*.075*pop,s*.74,1);bolt(s*.16,-s*.075*pop,s*.74,1);
    } else bolt(0,-s*.06*pop,s*.99,G.speed==='turbo'?1:.54);
  },STKF('disabledTurbo'),G.speed==='normal'?null:G.speed==='turbo'?P.gold:P.red);
  button('auto',()=>{if(G.auto>0) G.auto=0; else if(!G.busy) G.menu={type:'auto',t0:NOW};},s=>{
    const pop=tpPulse(tpAge('auto',G.auto),220);
    if(G.auto>0) txt(String(G.auto),0,0,s*(.45+.055*pop),{maxW:s*.72,ow:.13});
    else icon('ui/kit/icon_auto',0,0,s*.94);
  },STK.replay||STKF('disabledAutoplay')||G.busy && !(G.auto>0),G.auto>0 ? P.gold : null);
  for(const id of ['minus','plus']) {
    const d=id==='plus'?1:-1;
    button(id,()=>setBet(d),s=>icon('ui/kit/icon_'+id,0,0,s*.96),
      tpBetLocked() || G.betIdx+d<0 || G.betIdx+d>=CFG.bets.length);
  }
  button('ante',()=>{if(!G.auto&&!G.busy&&!buyLocked()){G.ante=!G.ante;toast((G.ante?'ANTE ON  ·  ':'ANTE OFF  ·  ')+fmt(spinCost())+' PER SPIN');}},s=>{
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
  },buyLocked()||G.auto>0||G.busy,G.ante?P.gold:null);
  button('buy',openBuy,()=>{},buyLocked()||G.auto>0||G.ante||G.busy);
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
  const p=L.panel;
  tpPrepared('score',0,p.x,p.y,p.w,p.h,()=>tpScoreSlab(p));
  const rollAge=tpAge('roll',G.phase==='win');
  const winPop=tpPulse(rollAge,G.phase==='win'?245:320);
  for(const [id,label,col,val] of [
    ['bal','BALANCE','#FFC85C',G.balance],
    ['bet',G.ante?'BET '+CFG.anteCost+'×':'BET','#FFC85C',spinCost()],
    ['win','WIN','#FFC85C',G.winShown]
  ]){
    const r=L.hud[id], win=id==='win'&&val>0, h=r.h;
    const pop=id==='win'?(win?winPop:0):tpPulse(tpAge('hud:'+id,val),245);
    const compact=L.compact||id==='bet';
    const sz=Math.max((L.short?11.5:14)/SC,L.panel.h*(compact?.213:.226))*(1+.068*pop)*(id==='win'?punchScale():1);
    const above=compact?.251:.18;
    // Labels stay clear of the painted gold rim: the BET label sits lower and a little smaller.
    const pp=L.panel;
    let ly=r.cy-h*above, dv=0, ls=L.labelSize;
    if(L.short&&L.compact){
      // v11 H2 D2: a thin bar has no room to stack label over value. Label at the left of its cell, value at the right, one row.
      const frac={bal:.4,bet:.3,win:.27}[id], pad=r.w*.045, rowY=pp.cy-pp.h*.2;
      tpPostmark(id,true,label,r.x+pad,rowY,ls,{align:'left',fill:col,ow:.115,shadow:.035,maxW:r.w*frac});
      tpPostmark(id,false,(id==='bal'&&window.STK&&STK.live?STK.fmtBal:fmt)(val),r.x+r.w-pad,rowY,sz,{align:'right',
        fill:win?['#FFF8CE','#FFBC3A']:'#FFF9E4',ow:.12,shadow:.052,maxW:r.w*(1-frac-.14)});
      continue;
    }
    if(L.compact)ly+=pp.h*.035;
    else if(id==='bet'){ly=pp.cy-pp.h*.246;dv=pp.h*.046;ls*=.86;}
    tpPostmark(id,true,label,r.cx,ly,ls,{fill:col,ow:.115,shadow:.035,maxW:r.w*.95});
    tpPostmark(id,false,fmt(val),r.cx,r.cy+h*.166+dv+(L.compact?h*.117:id==='bet'?h*.11:0),sz,{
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
  const winText=f.phase==='idle'&&G.quickWin>0?'WIN  '+fmt(G.quickWin):f.phase==='win'&&f.count>0&&(!f.postRank||f.tier==='small')?'WIN  '+fmt(f.count):null;
  if(!G.fsInfo){
    tpPrepared('badge',0,r.x-r.w*.05,r.y-r.h*.05,r.w*1.1,r.h*1.1,
      ()=>TP.badge(ctx,I('board/badge'),r.x,r.y,r.w,r.h,0,1));
    if(winText)caption(winText,plaque.cx,plaque.cy,plaque.h*.84,plaque.w*.94);
    else if(f.phase==='trigger'){
      // Say why the round started. A natural Locked Hold names its trigger.
      const why={wilds:'WILDS + 2 TICKETS · LOCKED HOLD',five:'5 TICKETS · LOCKED HOLD',symbol:'LOCKED PARCELS · LOCKED HOLD'}[scene?.reason];
      caption(why||'SPECIAL DELIVERY',plaque.cx,plaque.cy,plaque.h*(why?.66:.75),plaque.w*.94);
    }
    else if(!G.menu){
      // Idle: never blank. Two lines trade places slowly (about 4 s each); the fades overlap, so at least one line is always drawn.
      const lines=['WIN UP TO 5,000×','3 OR 4 TICKETS START NIGHT MAIL'];
      // v14: the line changes once per spin, never on a timer.
      const title=lines[(G.rounds||0)%2];
      tpPrepared('caption',title,plaque.cx-plaque.w*.55,plaque.cy-plaque.h,plaque.w*1.1,plaque.h*2,
        ()=>caption(title,plaque.cx,plaque.cy,plaque.h*.72,plaque.w*.93));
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
  const got=G.route+(f.phase==='drop'?f.drops.filter((d,i)=>f.t>=f.land[i]+265).length:0),chips=Math.floor(got/SU);
  if(night){
    const start=r.cx-w*.344,dx=w*.086;
    caption('STAMPS  '+Math.min(CP[2],got)+' / '+CP[2],r.cx,r.cy-h*.135,h*.235,w*.78);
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
      const di=(i+1)*SU-1-G.route,seat=reduce||f.phase!=='drop'||di<0||di>=f.land.length?0:impulse(f.t-f.land[di]-265,365);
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
    // The desktop summary shows completed spins only. The active win has its own counter.
    const tgt=scene?.phase==='win'?scene.base:G.winShown||0;
    G.rtV=tgt;
    G.rtAt=NOW;
    const bump=0;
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
      caption(ST+' STAMPS IN  ·  MIN 3×',0,L.well.h*.135,L.well.h*.075,L.well.w*.86,'#ffd36a');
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
  const q=sat(f.t/(f.duration||1380)),port=f.port,kit=vaultParts();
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
      const impact=f.land[i],tx=x+u*(d.col+.5),ty=y+u*(d.row+.5);   // seller pass: the parcel and parachute are drawn by airFX, under the HUD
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
        if(G.mode==='fs'&&G.fsInfo&&Math.floor((G.route+i)/SU)<9){
          const p=smooth(a*1.28);
          medal(lerp(tx,L.logo.cx+L.logo.w*(Math.floor((G.route+i)/SU)*.086-.344),p),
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
// One-click volume (round 3): the speaker key opens a slider popover above it. Drag or click the bar to set the level, click the speaker icon inside to mute, click away to close.
// The level is remembered. The popover only exists while open; it never animates at rest.
TP.vol=(()=>{try{const v=parseFloat(localStorage.getItem('tp-vol'));return isFinite(v)?clamp(v,0,1):.8;}catch(_){return .8;}})();
function volRect(){const b=L.btn.sound,s=b.s;const w=s*2.2,h=s*5.4,y0=b.cy-s*.5-h-s*.15;return {x:b.cx-w/2+s*.5,y:y0,w,h,track:{x:b.cx+s*.5,y0:y0+s*.7,y1:y0+h-s*1.5},icon:{x:b.cx+s*.5,y:y0+h-s*.7,r:s*.5}};}
function setVol(y){const r=volRect().track;TP.vol=clamp((r.y1-y)/(r.y1-r.y0),0,1);if(TP.vol>0&&!G.sound){G.sound=true;TP.audio.mute(false);}TP.audio.volume();try{localStorage.setItem('tp-vol',String(TP.vol));}catch(_){}}
function drawVolume(){
  if(!G.volOpen)return;
  const r=volRect(),t=r.track,v=G.sound?TP.vol:0,yv=lerp(t.y1,t.y0,v),s=L.btn.sound.s;
  ctx.save();
  pressMetal(r.x,r.y,r.w,r.h,Math.min(r.h*.03,8));
  ctx.lineCap='round';ctx.strokeStyle='#081B30';ctx.lineWidth=s*.42;ctx.beginPath();ctx.moveTo(t.x,t.y0);ctx.lineTo(t.x,t.y1);ctx.stroke();
  ctx.strokeStyle='#F8AC38';ctx.lineWidth=s*.22;ctx.beginPath();ctx.moveTo(t.x,t.y1);ctx.lineTo(t.x,yv);ctx.stroke();
  ctx.beginPath();ctx.arc(t.x,yv,s*.42,0,TAU);ctx.fillStyle=P.outline;ctx.fill();
  ctx.beginPath();ctx.arc(t.x,yv,s*.34,0,TAU);ctx.fillStyle='#FFDB75';ctx.fill();
  ctx.translate(r.icon.x,r.icon.y);icon('ui/kit/icon_sound',0,0,s*.9,G.sound&&TP.vol>0?1:.42);
  if(!G.sound||TP.vol===0){ctx.strokeStyle=P.red;ctx.lineWidth=s*.06;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-s*.16,s*.16);ctx.lineTo(s*.16,-s*.16);ctx.stroke();}
  ctx.restore();
}
function toggleSound(){
  if(Q.get('mute')==='1')return;
  G.volOpen=!G.volOpen;if(G.sound)TP.audio.unlock();
}
function muteToggle(){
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
  const im=I(G.buyMode==='SUPER'&&!hold?'show/super':finish?'world/base-wide-far':hold?'show/depot':'show/crossing');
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
  const size=tall?434:port?504:510;
  if(tall)hero('cloudbank',SW*.70,SH*1.048,SW*.92);
  actorAt(f,'guest',tall?SW*.72:port?SW*.755:SW*.86,tall?SH*.994:port?SH*.324:SH*.876,size,finish?f.calm?'idle':'bigwin':'bonus',t);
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
  const text=hidden?'Held wilds gain +1× each later spin.':superMail?'STAMPS START AT 3×':'Collect '+ST+' stamps to upgrade and add 2 spins.';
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
  f.drops.forEach((d,i)=>{const q=(f.t-f.land[i])/230;if(q>0&&q<1)dy+=amp*Math.sin(q*Math.PI*2.6)*(1-q)*(1-q);});
  return dy;
}
// Lightning, behind the board: a flash over the whole sky and a jagged bolt into each landing cell.
function stormStrikes(f){
  if(reduce||f.phase!=='drop')return;
  const u=L.cell,top=-OY/SC;
  f.drops.forEach((d,i)=>{
    const q=(f.t-f.land[i])/380;if(q<=0||q>=1)return;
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
  // v9 F3 D6: a dark storm-cloud copy of the painted cloud bank, built once.
  let storm=null;const cb=I('show/cloudbank');
  if(cb){storm=material(cb.width,cb.height);const q=storm.getContext('2d');q.drawImage(cb,0,0);q.globalCompositeOperation='source-atop';q.fillStyle='rgba(26,12,52,.8)';q.fillRect(0,0,cb.width,cb.height);}
  return modeKit={rib,moon,storm};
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
  tpFramePaint();warmBoard();
  // Narrow shadowed seams in the reel bed, inset markers where rows meet.
  const u=L.cell;
  const drawSeam=(i)=>{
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
  };
  for(let i=1;i<5;i++){
    if(catchTurn(i,1)||catchTurn(i,2)||catchTurn(i,3))drawSeam(i);
    else tpPrepared('seam:'+i,0,b.x+u*(i-.1),b.y,u*.2,4*u,()=>drawSeam(i));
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
function awardsW(f){ TP.awards(f); }
function renderMotion(f){
  if(!G.splash&&!G.menu&&scene?.phase!=='wipe'&&
     ((f.phase==='intro'&&f.t>=180)||(f.phase==='outro'&&f.t>=160)||(f.phase==='reveal'&&f.t>=235))){
    ctx.save();
    if(f.phase==='intro')boarding(f);
    else if(f.phase==='reveal')vault(f);
    else{awardsW(f);}
    ctx.restore();const b=L.btn.sound;icon('ui/kit/icon_sound',b.cx,b.cy,b.s*.82,G.sound?1:.42);drawVolume();drawToast();return;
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
  if(f.phase==='drop'&&reduce)flyShip(f,sat(f.t/f.duration),false);
  const m=L.mascot;
  ctx.save();ctx.translate(m.cx-.083*m.size,m.feetY);
  ctx.fillStyle='#21112888';ctx.beginPath();ctx.ellipse(0,-1,m.size*.277,m.size*.035,0,0,TAU);ctx.fill();
  ctx.restore();
  TP.host(f);
  {const th=thump(f);if(th){ctx.save();ctx.translate(0,th);}drawWell(f);route(f);if(th)ctx.restore();}airFX(f);drawHud();drawButtons();stampFX(f);bellsFX(f);   // v9 F3: stamps land with weight
  
  // v8: the trigger tickets celebrate themselves in reels.js; the flat white spark stamp is gone.
  if(f.phase==='reveal')vault(f);
  if(f.phase==='intro'){
    ctx.save();ctx.globalAlpha=reduce||f.isHidden?1:sat(f.t/180);boarding(f);ctx.restore();
  }
  ctx.save();
  if(f.phase==='outro'){ctx.globalAlpha=reduce?1:sat(f.t/160);dimAll(.76);}
  awardsW(f);ctx.restore();drawVolume();
  if(G.menu){
    const k=reduce?1:easeOutBack((NOW-G.menu.t0)/265);
    ctx.save();ctx.translate(SW/2,SH/2);ctx.scale(.88+.12*k,.88+.12*k);ctx.translate(-SW/2,-SH/2);
    if(G.menu.type==='menu')drawMenu();else if(G.menu.type==='buy')drawBuy(f);else drawAuto();
    ctx.restore();
  }
  drawToast();
  if(scene?.phase==='wipe')shutter({...f,t:elapsed()});

}
function frame(t){
  NOW=t;runTimers();updateScene();
  hits.length=0;mhits.length=0;
  ctx.setTransform(DPR,0,0,DPR,0,0);
  ctx.imageSmoothingQuality='medium';
  ctx.save();ctx.translate(OX,OY);ctx.scale(SC,SC);
  const f=frameInfo();
  {const sa=(NOW-G.shakeAt)/240;if(!reduce&&sa>=0&&sa<1){const am=5*(1-sa)*(1-sa);ctx.translate(am*Math.cos(sa*47),am*Math.sin(sa*61));}}
  if(!reduce&&f.phase==='reveal'&&f.t<300)ctx.translate(6*Math.cos(f.t*.17),6*Math.sin(f.t*.11));
  if(!reduce&&f.phase==='win'&&['mega','epic','special','stamp','max'].includes(f.tier)){
    const shock=dt=>dt<0?0:1-sat(dt/225);
    const amp=Math.max(shock(f.postAge),shock(f.t-f.end))*(f.tier==='max'?12:7);
    ctx.translate(amp*Math.cos(f.t*.12),amp*Math.sin(f.t*.18));
  }
  TP.audio.frame(f);
  renderMotion(f);
  ctx.restore();
  G.visual={phase:f.phase,t:f.t,tier:f.tier,count:f.count,pose:f.pose,stamp:t,cost:performance.now()-t};
  requestAnimationFrame(frame);
}





G.missing=MISSING;G.artTrace=TRACE;
async function boot(){
  resize();window.addEventListener('resize',resize);
  const bar=document.querySelector('progress');
  let n=0;
  await Promise.all([document.fonts.load("48px 'Lilita One'").catch(()=>{})].concat(ASSET_LIST.map(async k=>{
    await loadImg(k);HLoader.prog(++n/ASSET_LIST.length);if(bar)bar.value=n/ASSET_LIST.length;
  })));
  try{await STK.init(G);STK.inited=true;}catch(e){HLoader.hide();STK.error(e);return;}
  post();
  TP.prepareReels(I);
  G.missingCount=MISSING.length;G.artCount=n;
  document.getElementById('load')?.remove();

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

