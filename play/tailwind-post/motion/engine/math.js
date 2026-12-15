/* Pure outcome logic. No DOM. Used by game.js and sim.js. */
(function (root) {
  const CFG = (typeof module !== 'undefined' && module.exports) ? require('./config.js') : root.CFG;
  const SYMS = CFG.symbols;
  const IDX = {}; SYMS.forEach((s, i) => IDX[s] = i);
  const SC = IDX.scatter, HI = IDX.hidden, WI = IDX.wild;

  function makeRng(seed) {
    let a = (seed == null ? (Math.random() * 4294967296) : seed) >>> 0;
    const f = function () {
      a |= 0; a = a + 0x6D2B79F5 | 0;
      let t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
    f.int = n => Math.floor(f() * n);
    return f;
  }

  // cumulative tables: tables[mode][ante?][reel][exclude?] -> {cum, total}
  const tcache = {};
  function table(mode, ante, reel, noSpecial) {
    const key = mode + (ante ? 'A' : '') + reel + (noSpecial || 0);
    if (tcache[key]) return tcache[key];
    const w = CFG.strips[mode][reel].slice();
    if (ante) { w[SC] *= CFG.anteScatterMul; w[WI] *= CFG.anteTrim.wild; for (let i = 0; i < 5; i++) w[i] *= CFG.anteTrim.high; }
    if (noSpecial === 1 || noSpecial === 3) w[SC] = 0;
    if (noSpecial === 2 || noSpecial === 3) w[HI] = 0;
    let tot = 0; const cum = w.map(x => (tot += x));
    return (tcache[key] = { cum, total: tot });
  }
  function draw(rng, t) {
    const r = rng() * t.total; const c = t.cum;
    for (let i = 0; i < c.length; i++) if (r < c[i]) return i;
    return c.length - 1;
  }

  // grid[reel][row] = symbol index
  function genGrid(rng, mode, ante, sticky) {
    const g = [];
    for (let r = 0; r < 5; r++) {
      const col = []; let hasS = false, hasH = false;
      for (let k = 0; k < 4; k++) {
        const t = table(mode, ante, r, (hasS ? 1 : 0) + (hasH ? 2 : 0));
        const s = draw(rng, t);
        if (s === SC) hasS = true; else if (s === HI) hasH = true;
        col.push(s);
      }
      g.push(col);
    }
    if (sticky) for (const [r, k] of sticky) g[r][k] = WI;
    if (mode === 'base') visualMode.set(g, !!ante);
    return g;
  }
  // fill grid cells given pre-placed special cells; others drawn with no scatter / hidden
  function fillGrid(rng, mode, ante, placed) {
    const g = [];
    for (let r = 0; r < 5; r++) {
      const col = [];
      for (let k = 0; k < 4; k++) col.push(placed && placed[r] && placed[r][k] != null ? placed[r][k] : draw(rng, table(mode, ante, r, 3)));
      g.push(col);
    }
    if (mode === 'base') visualMode.set(g, !!ante);
    return g;
  }

  function lineBet(bet) { return bet / CFG.lines; }

  // The two off-window stops use the same weighted reel as visible cells,
  // seeded from the visible strip. This stream never consumes outcome RNG.
  const visualMode = new WeakMap();
  function adjacent(g) {
    if (!visualMode.has(g)) return null;
    const ante = visualMode.get(g);
    let hash = 0x3e374f41, count = 0;
    for (const col of g) for (const symbol of col) {
      hash = Math.imul(hash ^ symbol, 16777619);
      if (symbol === SC) count++;
    }
    if (count !== 2) return null;
    const rng = makeRng(hash);
    for (let col = 0; col < 5; col++) {
      let exclusion = (g[col].includes(SC) ? 1 : 0) | (g[col].includes(HI) ? 2 : 0);
      for (const side of ['top','bottom']) {
        const symbol = draw(rng,table('base',ante,col,exclusion));
        if (symbol === SC) return {col,side};
        if (symbol === HI) exclusion |= 2;
      }
    }
    return null;
  }

  const round = n => Math.round(n*1e8)/1e8;
  // The legacy scalar argument remains for callers that pass 1.
  function evalGrid(g, bet, legacy=1, stamps=[], priorWinBetX=0) {
    if (Array.isArray(legacy)) {
      priorWinBetX = typeof stamps === 'number' ? stamps : 0;
      stamps = legacy;
    }
    const stamped = new Uint8Array(20);
    for (const {col,row,mult} of stamps) {
      if (g[col][row] === WI) stamped[4*col+row] = mult;
    }
    const wins=[], scatterCells=[], wildReels=[], hidReels=[];
    let airships = 0;
    for (let col=0; col<5; col++) for (let row=0; row<4; row++) {
      const symbol = g[col][row];
      if (symbol === SC) scatterCells.push([col,row]);
      if (symbol === HI) hidReels[col] = true;
      if (symbol === WI) wildReels[col] = true;
      if (symbol === IDX.h1) airships++;
    }
    const sc=scatterCells.length;
    const rawScatter = sc>=3 ? round(CFG.scatterPays[Math.min(sc,5)]*bet) : 0;
    let hiddenTrigger=null;
    if (sc>=5) hiddenTrigger='five';
    else if (wildReels[1] && wildReels[2] && wildReels[3] && sc>=2) hiddenTrigger='wilds';
    else if (hidReels[0] && hidReels[2] && hidReels[4]) hiddenTrigger='symbol';

    const fullScreen = airships===20;
    const ceiling = round(Math.max(0, CFG.maxWinX-priorWinBetX)*bet);
    let lineTotal=0, rawTotal=rawScatter;
    for (let line=0; line<CFG.paylines.length; line++) {
      const rows=CFG.paylines[line];
      const starts=g[0][rows[0]];
      if (starts===SC || starts===HI) continue;
      let sym=WI, n=0, sum=0, best=null;
      for (;n<5;n++) {
        const id=g[n][rows[n]];
        if (id===SC || id===HI) break;
        if (id===WI) sum+=stamped[n*4+rows[n]];
        else if (sym===WI) sym=id;
        else if (sym!==id) break;
        if (n<2) continue;
        const name=SYMS[sym];
        const pay=fullScreen && n===4 ? CFG.maxWinX : CFG.pays[sym===WI ? CFG.wildPaysAs : name][n-2];
        const mult=sum || 1;
        const raw=round(pay*lineBet(bet)*mult);
        if (!best || raw>=best.raw) best={line,sym:name,count:n+1,pay,mult,raw};
      }
      if (!best) continue;
      rawTotal=round(rawTotal+best.raw);
      const amount=Math.min(best.raw,Math.max(0,round(ceiling-lineTotal)));
      if (amount>0) {
        best.amount=amount;
        best.cells=rows.slice(0,best.count).map((row,col)=>[col,row]);
        wins.push(best);
        lineTotal=round(lineTotal+amount);
      }
    }
    const scatterWin=Math.min(rawScatter,Math.max(0,round(ceiling-lineTotal)));
    return {wins,lineTotal,scatterCount:sc,scatterCells,scatterWin,
      total:round(lineTotal+scatterWin), rawTotal,capped:rawTotal>=ceiling, fullScreen,
      hiddenTrigger, bonus:!hiddenTrigger && sc>=CFG.freeSpins.scattersToTrigger};
  }
  // ---- forced / special grids ----
  function scatterGrid(rng, n, ante) {
    for (let tries = 0; tries < 200; tries++) {
      const reels = [0, 1, 2, 3, 4]; const pick = [];
      while (pick.length < n) pick.push(reels.splice(rng.int(reels.length), 1)[0]);
      const placed = [[], [], [], [], []];
      pick.forEach(r => { placed[r][rng.int(4)] = SC; });
      const g = fillGrid(rng, 'base', ante, placed);
      const e = evalGrid(g, 1, 1);
      if (!e.hiddenTrigger && e.scatterCount === n) return g;
    }
    throw new Error('scatterGrid failed');
  }
  function forced(rng, kind, ante) {
    if (kind === 'bonus') return scatterGrid(rng, 3, ante);
    if (kind === 'hidden') {
      const placed = [[], [], [], [], []];
      [0, 2, 4].forEach(r => placed[r][rng.int(4)] = HI);
      return fillGrid(rng, 'base', ante, placed);
    }
    if (kind==='tease') {
      // Debug fixture only. Use a seeded outcome with a sampled adjacent ticket.
      return forced(makeRng(240),'anticipation',ante);
    }
    if (kind==='max') return Array.from({length:5},()=>Array(4).fill(IDX.h1));
    const tiers = {nice:[5,20],big:[20,50],mega:[50,100],epic:[100,5000],bigwin:[20,5000]};
    if (Object.hasOwn(tiers,kind)) {
      const [lo,hi]=tiers[kind];
      for (let attempt=0;attempt<500;attempt++) {
        const g=fillGrid(rng,'base',ante,null);
        const rows=kind==='epic' ? 2 : 1;
        for (let c=0;c<5;c++) for (let r=0;r<rows;r++) {
          g[c][r]=kind==='nice' ? IDX.l1 : kind==='big' ? IDX.h2 : IDX.h1;
        }
        const ev=evalGrid(g,1);
        if (ev.total>=lo && ev.total<hi) return g;
      }
      throw new Error('No fixture for '+kind);
    }
    if (kind === 'anticipation') {
      for (let t = 0; t < 200; t++) {
        const placed = [[], [], [], [], []];
        placed[0][rng.int(4)] = SC; placed[1][rng.int(4)] = SC;
        const g = fillGrid(rng, 'base', ante, placed);
        const e = evalGrid(g, 1, 1);
        if (!e.hiddenTrigger && !e.bonus) return g;
      }
    }
    return null;
  }
  function buyGrid(rng) {
    const n = rng() < CFG.buyFourScatterChance ? 4 : 3;
    return scatterGrid(rng, n, false);
  }

  function start(spins,baseWinBetX) {
    const capped=baseWinBetX>=CFG.maxWinX;
    return {left:capped ? 0 : spins,done:0,total:0,baseWinBetX,capped,
      collected:0,level:0,sticky:[],stamps:[]};
  }
  const fsStart=(baseWinBetX=0)=>start(CFG.freeSpins.spins,baseWinBetX);
  const hiddenStart=(baseWinBetX=0)=>start(CFG.hiddenBonus.spins,baseWinBetX);
  function settle(st,bet,grid,beforeDrop,drops,newSticky,retrig) {
    const priorWinBetX=st.baseWinBetX+st.total/bet;
    const stamps=st.stamps;
    const ev=evalGrid(grid,bet,1,stamps,priorWinBetX);
    st.done++;
    st.total=round(st.total+ev.total);
    st.capped=ev.capped;
    if (st.capped) retrig=0;
    st.left=st.capped ? 0 : st.left-1+retrig;
    return {grid,beforeDrop,drops,newSticky,stamps,retrig,priorWinBetX,ev};
  }
  function fsStep(st,rng,bet) {
    if (!st.left) throw new RangeError('Night Mail complete');
    const beforeDrop=genGrid(rng,'fs',false);
    const grid=beforeDrop.map(col=>col.slice());
    const cells=Array.from({length:20},(_,i)=>i);
    const {tiers,checkpoints,retrigger}=CFG.freeSpins;
    const drops=[], drawCount=rng(), count=drawCount<.55 ? 1 : drawCount<.885 ? 2 : 3;
    for (let i=0;i<count;i++) {
      const cell=cells.splice(rng.int(cells.length),1)[0];
      const col=cell>>2, row=cell%4;
      const chance=rng();
      const tier=chance<.70 ? 0 : chance<.90 ? 1 : chance<.98 ? 2 : 3;
      const mult=tiers[Math.max(st.level,tier)];
      drops.push({col,row,mult});
      grid[col][row]=WI;
    }
    st.stamps=drops;
    st.collected=Math.min(checkpoints[checkpoints.length-1],st.collected+count);
    let retrig=0;
    if (st.level<checkpoints.length && st.collected>=checkpoints[st.level]) {
      st.level++;
      retrig=retrigger;
    }
    return settle(st,bet,grid,beforeDrop,drops,[],retrig);
  }
  function hiddenStep(st,rng,bet) {
    if (!st.left) throw new RangeError('Locked Hold complete');
    const grid=genGrid(rng,'hidden',false,st.sticky);
    const newSticky=[];
    const previous = new Set(st.sticky.map(([c,r])=>4*c+r));
    st.stamps=st.stamps.map(({col,row,mult})=>({col,row,mult:mult+1}));
    for (let col=0;col<5;col++) for (let row=0;row<4;row++) {
      if (grid[col][row]!==WI || previous.has(col*4+row)) continue;
      newSticky.push([col,row]);
      st.stamps.push({col,row,mult:1});
    }
    st.sticky=st.sticky.concat(newSticky);
    return settle(st,bet,grid,grid,[],newSticky,0);
  }
  function runFS(rng,bet,x=0) {const st=fsStart(x); while(st.left) fsStep(st,rng,bet); return st.total;}
  function runHidden(rng,bet,x=0) {const st=hiddenStart(x); while(st.left) hiddenStep(st,rng,bet); return st.total;}

  const M = {makeRng,genGrid,fillGrid,adjacent,evalGrid,forced,buyGrid,fsStart,fsStep,hiddenStart,hiddenStep,runFS,runHidden,IDX,lineBet};
  if (typeof module !== 'undefined' && module.exports) module.exports = M; else root.MATH = M;
})(typeof window !== 'undefined' ? window : globalThis);



