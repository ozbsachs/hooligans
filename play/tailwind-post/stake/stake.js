/* Engine adapter. Live and replay both use server events exclusively. */




(function () {
'use strict';
const CFG = window.CFG;
const Q = new URLSearchParams(location.search);
const API = 1e6;
const GAMEINFO = window.__STAKE_GAME__ || { modes: [], maxWin: 5000, copyright: '' };

// ---- launch params: ?sessionID&rgs_url&lang&currency&device&social (replay: replay=true&game&version&mode&event[&amount])
function launchBase(value){
  const raw=(value||'').trim();if(!raw)return '';
  try{
    const u=new URL(/^https?:\/\//i.test(raw)?raw:'https://'+raw);
    if((u.protocol!=='https:'&&!(u.protocol==='http:'&&['localhost','127.0.0.1','[::1]'].includes(u.hostname)))||u.username||u.password||u.search||u.hash)return '';
    return u.href.replace(/\/+$/,'');
  }catch{return '';}
}
const replay=['true','1'].includes(Q.get('replay')),social=['true','1'].includes(Q.get('social'));
const currencyCode=s=>/^[a-z]{3,5}$/i.test(s||'')?s.toUpperCase():social?'XSC':'USD';
const STAKE={base:launchBase(Q.get('rgs_url')),sid:Q.get('sessionID')||'',lang:'en',device:Q.get('device')||'',
  social,replay,currency:currencyCode(Q.get('currency')),flags:{}};
const live=true;document.documentElement.lang='en';











// ---- currency (Stake Engine's currency table, same as our other Stake builds). [symbol, decimals, symbol after]
const CUR = {USD:['$',2],CAD:['CA$',2],JPY:['¥',0],EUR:['€',2],RUB:['₽',2],CNY:['CN¥',2],PHP:['₱',2],INR:['₹',2],IDR:['Rp',0],KRW:['₩',0],BRL:['R$',2],MXN:['MX$',2],
  DKK:['KR',2,1],PLN:['zł',2,1],VND:['₫',0,1],TRY:['₺',2],CLP:['CLP',0,1],ARS:['ARS',2,1],PEN:['S/',2],NGN:['₦',2],SAR:['SAR',2,1],ILS:['ILS',2,1],AED:['AED',2,1],TWD:['NT$',2],
  NOK:['kr',2],KWD:['KD',2],JOD:['JD',2],CRC:['₡',2],TND:['TND',2,1],SGD:['SG$',2],MYR:['RM',2],OMR:['OMR',2,1],QAR:['QAR',2,1],BHD:['BD',2],
  XGC:['GC',2,1],XSC:['SC',2,1],XEC:['SC',2,1],
  BTC:['BTC',6,1],USDT:['USDT',2,1],
  EGP:['EGP',2,1],NZD:['NZ$',2],BOB:['Bs',2],GHS:['GH₵',2],KES:['KSh',2],MAD:['MAD',2,1],BAM:['KM',2],ISK:['kr',0,1],TZS:['TSh',2],UGX:['USh',0],XOF:['CFA',0,1]};
const MAXD = 6;
// exact amount in RGS units: currency decimals, more only when the amount needs them (sub-cent wins on small bets)
function money(units, fixedD) {
  const m = CUR[STAKE.currency] || [STAKE.currency, 2, 1];
  let d = fixedD != null ? fixedD : m[1];
  if (fixedD == null) while (d < MAXD && Math.round(Math.abs(units)) % 10 ** (MAXD - d) !== 0) d++;
  const v = units / API, s = Math.abs(v).toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d }), sign = v < 0 ? '-' : '';
  return m[2] ? sign + s + ' ' + m[0] : sign + m[0] + s;
}
const balanceText=units=>money(units), fmtGame=n=>money(Math.round(n*API));









// ---- social casino wording (Engine's restricted phrases, longest first), applied to every canvas string and DOM text
const SOCIAL_FIRST = [['pay (\\d+)x your bet to trigger', 'play $1x your play amount to trigger'], ['bonus buy is unavailable', 'bonus is unavailable'], ['turn on to bet', 'turn on to play'], ['buy night mail', 'get night mail']];
const SOCIAL = [["be awarded to player's accounts","appear in player's accounts"],['at the cost of','for'],['place your bets','come and play'],['bonus buy','bonus'],['buy bonus','get bonus'],
  ['win feature','play feature'],['total bet','total play'],['loss limit','stop limit'],['loss streak','miss streak'],['pay table','win table'],['paytable','win table'],['paylines','lines'],['payline','line'],
  ['payouts','wins'],['payout','win'],['pays out','won'],['paid out','win'],['pay out','win'],['cost of','can be played for'],['costs','is'],['cost','price'],['betting','playing'],['bets','plays'],['bet','play'],['buys','plays'],['buy','play'],
  ['bought','instantly triggered'],['purchase','play'],['wager','play'],['gamble','play'],['stake','play amount'],['cash','coins'],['money','coins'],['credit','coins'],['currency','token'],['deposit','get coins'],
  ['withdraw','redeem'],['profit','net gain'],['payer','winner'],['pays','wins'],['paid','won'],['pay','win'],['rebet','respin'],['fund','balance']];
const RE = SOCIAL_FIRST.map(([a, b]) => [new RegExp('\\b' + a.replace(/ /g, '\\s+') + '\\b', 'gi'), b, true])
  .concat(SOCIAL.map(([a, b]) => [new RegExp('\\b' + a.replace(/ /g, '\\s+') + '\\b', 'gi'), b, false]));
const keepCase = (src, rep) => src === src.toUpperCase() ? rep.toUpperCase() : src[0] === src[0].toUpperCase() ? rep[0].toUpperCase() + rep.slice(1) : rep;
function socialText(s) {
  let out = s;
  for (const [re, rep, grp] of RE) out = out.replace(re, (m, g1) => keepCase(m, grp && g1 != null ? rep.replace('$1', g1) : rep));
  return out;
}
const textCache = new Map();
function text(s) {
  if (!STAKE.social || typeof s !== 'string') return s;
  let t = textCache.get(s); if (t === undefined) { t = socialText(s); if (textCache.size > 4000) textCache.clear(); textCache.set(s, t); }
  return t;
}
function socialize(root) {
  if (!STAKE.social || !root) return;
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); let n;
  while ((n = w.nextNode())) { if (n.parentNode && /SCRIPT|STYLE/.test(n.parentNode.nodeName)) continue; const t = socialText(n.nodeValue); if (t !== n.nodeValue) n.nodeValue = t; }
  root.querySelectorAll && root.querySelectorAll('[aria-label]').forEach(e => e.setAttribute('aria-label', socialText(e.getAttribute('aria-label'))));
}

// ---- RGS client (Stake's /wallet and /bet endpoints only)
class ApiError extends Error { constructor(code, status, message) { super(message || code); this.code = code; this.status = status; } }
async function call(path, body) {
  if (!STAKE.base || (replay && body)) throw new ApiError('ERR_LAUNCH', 0, 'no rgs_url');
  const signal = AbortSignal.timeout ? AbortSignal.timeout(20000) : undefined;
  let res;
  try { res = await fetch(STAKE.base + path, Object.assign({signal, credentials:'omit',redirect:'error',cache:'no-store',referrerPolicy:'no-referrer'}, body ? { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) } : {})); }
  catch (e) { throw new ApiError('ERR_NET', 0, e && e.name === 'TimeoutError' ? 'timeout' : 'network'); }
  const j = await res.json().catch(() => null);
  if (!res.ok || !j || j.error || /^ERR_/.test(j.code||"")) throw new ApiError((j && (j.code || j.error)) || 'ERR_HTTP', res.status, j && j.message);
  return j;
}
function needSession() { if (!STAKE.sid) throw new ApiError('ERR_LAUNCH', 0, 'no sessionID'); }
const Server = {
  auth: () => { needSession(); return call('/wallet/authenticate', { sessionID: STAKE.sid, language: STAKE.lang }); },
  play: (mode, amount) => { needSession(); return call('/wallet/play', { sessionID: STAKE.sid, amount, mode }); },
  endRound: () => call('/wallet/end-round', { sessionID: STAKE.sid }),
  balance: () => call('/wallet/balance', { sessionID: STAKE.sid }),
  replay: (game, version, mode, event) => call('/bet/replay/' + [game, version, mode, event].map(encodeURIComponent).join('/'))
};
const ERR_TEXT = {
  ERR_IPB: 'Not enough balance for this bet.',
  ERR_IS: 'Your session has ended. Reload the game to continue.',
  ERR_ATE: 'Your session has expired. Reload the game to continue.',
  ERR_GLE: 'You have reached a play limit set for your account.',
  ERR_LOC: 'This game is not available in your location.',
  ERR_VAL: 'That request was not accepted. Reload the game and try again.',
  ERR_MAINTENANCE: 'The game server is under maintenance. Please try again soon.',
  ERR_GEN: 'Something went wrong on the server. Reload the game to finish any open round.',
  ERR_NET: 'Connection problem. Check your connection and reload the game to finish any open round.',
  ERR_HTTP: 'The server sent something unexpected. Reload the game to finish any open round.',
  ERR_LAUNCH: 'Open this game from the game lobby: its address needs a session and a game server.',
  ERR_BOOK: 'This round could not be shown. Reload the game to finish it.'
};
function errText(e) {
  const code = e && e.code;
  if (STAKE.replay) return code === 'ERR_NET' ? 'Connection problem. Check your connection and try again.' : 'This replay could not be loaded. Check the link and try again.';
  // before the session is up (authenticate failed: bad rgs_url, server down, unexpected answer): say we could not connect
  if (!STK.inited && /^(ERR_NET|ERR_HTTP|ERR_GEN)$/.test(code || 'ERR_GEN')) return 'Could not connect to the game server. Check your connection and reload the game.';
  return ERR_TEXT[code] || ERR_TEXT.ERR_GEN;
}

// ---- book -> the renderer's round objects (schema: stake/BOOKS.md)
const SYM = CFG.symbols, idx = s => { const i = SYM.indexOf(s); if (i < 0) throw new ApiError('ERR_BOOK', 0, 'unknown symbol ' + s); return i; };
const REASON = { parcels: 'symbol', wilds: 'wilds', five: 'five' };
function roundEvent(state) {
  const list = Array.isArray(state) ? state : state && Array.isArray(state.events) ? state.events : [];
  const e = list.find(x => x && x.type === 'tailwindRound');
  if (!e || !Array.isArray(e.steps) || !e.steps.length || e.steps[0].kind !== 'base') throw new ApiError('ERR_BOOK', 0, 'no tailwindRound');
  return e;
}
// hundredths of the base bet -> currency units of the game (float of exact RGS units)
const unitsOf = (h, betUnits) => Math.round(h * betUnits / 100);
function evOf(step, betUnits, tickets) {
  const m = h => unitsOf(h, betUnits) / API;
  const wins = [], scat = step.wins.filter(w => w.line === 'tickets');
  let lineH = 0;
  for (const w of step.wins) if (w.line !== 'tickets') {
    lineH += w.pay;
    wins.push({ line: w.line - 1, sym: w.symbol === 'wild' ? 'h1' : w.symbol, count: w.count, mult: w.mult, amount: m(w.pay), cells: w.cells.map(c => [c[0], c[1]]), cut: !!w.cut });
  }
  const scatH = scat.reduce((a, w) => a + w.pay, 0);
  const cells = (tickets || []).map(c => [c[0], c[1]]);
  return {
    wins, lineTotal: m(lineH), scatterCount: cells.length, scatterCells: cells, scatterWin: m(scatH),
    total: m(step.pay), capped: !!step.capped, fullScreen: false,
    hiddenTrigger: step.trigger === 'lockedHold' ? (REASON[step.reason] || 'symbol') : null,
    bonus: step.trigger === 'nightMail'
  };
}
function fromBook(state, betUnits, mode) {
  const R = roundEvent(state), steps = R.steps, base = steps[0];
  if(!Number.isSafeInteger(betUnits)||betUnits<=0||!GAMEINFO.modes.some(m=>m.name===mode))throw new ApiError("ERR_BOOK");
  const grid = base.grid.map(col => col.map(idx));
  grid.__tease = base.tease ? { col: base.tease.reel, side: base.tease.side } : null;
  const ev = evOf(base, betUnits, base.tickets);
  const last = steps[steps.length - 1];
  const feat = steps.filter(s => s.kind === 'parcel' || s.kind === 'hold');
  const startStep = steps.find(s => s.kind === 'nightMailStart' || s.kind === 'lockedHoldStart');
  const floor = steps.find(s => s.kind === 'floor');
  let i = 0;
  const src = !startStep ? null : {
    total:unitsOf(last.total,betUnits)/API,
    // SUPER (300x) starts upgraded: nightMailStart carries stamps 3, level 1 (route at the first checkpoint, minimum stamp 3x)
    start(baseX) { return { left: startStep.spins, done: 0, total: 0, baseWinBetX: baseX, capped: false, collected: +startStep.stamps || 0, level: +startStep.level || 0, superRoute: mode === 'SUPER', sticky: [], stamps: [], minAwardX: 0, topUp: 0 }; },
    step(st) {
      const s = feat[i++];
      if (!s) throw new ApiError('ERR_BOOK', 0, 'feature steps ran out');
      const g = s.grid.map(col => col.map(idx));
      const r = { grid: g, beforeDrop: g, drops: [], newSticky: [], stamps: [], retrig: 0, ev: evOf(s, betUnits, []), topUp: 0 };
      if (s.kind === 'parcel') {
        r.beforeDrop = g.map(col => col.slice());
        r.drops = s.drops.map(d => ({ col: d.reel, row: d.row, mult: d.mult }));
        for (const d of s.drops) r.beforeDrop[d.reel][d.row] = idx(d.was);
        r.stamps = r.drops; st.stamps = r.drops;
        st.collected = s.route.stamps; st.level = s.route.level;
        r.retrig = s.upgrade ? +s.upgrade.extraSpins || 0 : 0;
      } else {
        r.stamps = s.locked.map(c => ({ col: c[0], row: c[1], mult: c[2] }));
        r.newSticky = s.newLocks.map(c => [c[0], c[1]]);
        st.stamps = r.stamps; st.sticky = s.locked.map(c => [c[0], c[1]]);
      }
      st.done++;
      st.total = unitsOf(s.total - base.total, betUnits) / API;
      st.capped = !!s.capped;
      st.left = st.capped || i >= feat.length ? 0 : s.left;
      if (i >= feat.length && floor) { r.topUp = unitsOf(floor.pay, betUnits) / API; st.topUp = r.topUp; st.total = unitsOf(floor.total - base.total, betUnits) / API; }
      return r;
    }
  };
  const lastTotal = last.total;
  if(!Number.isInteger(lastTotal)||lastTotal<0||lastTotal>CFG.maxWinX*100)throw new ApiError("ERR_BOOK");
  return { grid, ev, src, bet: betUnits / API, betUnits, mode, payoutH: lastTotal, payoutUnits: unitsOf(lastTotal, betUnits), branch: R.branch };
}

// ---- small DOM layer: error popup, confirm, rules, replay line. Same palette and font as the game.
const css = `
.stk-veil{position:fixed;inset:0;z-index:50;display:none;touch-action:manipulation;place-items:center;background:rgba(4,8,20,.72);font-family:'Lilita One','Arial Black',Impact,sans-serif;color:#fff0c2}
.stk-veil.on{display:grid}
.stk-box{width:min(92vw,620px);max-height:86vh;box-sizing:border-box;padding:28px 30px 24px;border:5px solid #291c35;border-radius:26px;background:linear-gradient(#1f8f95,#124a57);box-shadow:0 14px 0 #291c35,0 20px 40px rgba(0,0,0,.5);text-align:center}
.stk-box h2{margin:0 0 12px;font-size:clamp(26px,4.4vw,40px);font-weight:400;color:#ffc83a;-webkit-text-stroke:1.5px #291c35;paint-order:stroke fill;letter-spacing:.02em}
.stk-box p{margin:0 0 20px;font:clamp(17px,2.6vw,22px)/1.35 'Lilita One',sans-serif;color:#fff6d6}
.stk-row{display:flex;gap:14px;justify-content:center;flex-wrap:wrap}
.stk-btn{min-width:150px;padding:12px 22px;border:5px solid #291c35;border-radius:18px;background:linear-gradient(#2aa3a8,#136069);color:#fff;font:26px 'Lilita One',sans-serif;cursor:pointer;-webkit-text-stroke:1px #291c35;paint-order:stroke fill}
.stk-btn.hot{background:linear-gradient(#ffd45a,#e08a1e)}
.stk-btn:focus-visible{outline:4px solid #fff0c2;outline-offset:2px}
@font-face{font-family:'Lilita One';src:url(motion/LilitaOne-latin.woff2) format('woff2');font-display:swap}
.stk-rules{width:min(94vw,980px);height:88vh;max-height:none;display:flex;flex-direction:column;text-align:left;padding:20px 14px 16px 18px;background:linear-gradient(#1f8f95,#124a57 42%,#0e3b49);box-shadow:inset 0 0 0 3px #2aa3a8,inset 0 0 0 5px #291c35,inset 0 0 0 7px #e8a63a,0 14px 0 #291c35,0 20px 40px rgba(0,0,0,.5)}
.stk-rules .stk-scroll{overflow:hidden auto;overflow-wrap:anywhere;flex:1;margin:4px 6px 0 6px;padding:6px 16px 10px 16px;font:17px/1.5 system-ui,'Segoe UI',Arial,sans-serif;color:#fff6d6;background:rgba(4,26,38,.42);border:2px solid rgba(255,200,58,.4);border-radius:12px;scrollbar-color:#e8a63a rgba(4,26,38,.6);scrollbar-width:thin}
.stk-rules .stk-scroll b{color:#ffe9a8}
.stk-rules h2{text-align:center;letter-spacing:.04em;color:#ffc83a;-webkit-text-stroke:2px #291c35;paint-order:stroke fill;text-shadow:0 3px 0 #291c35}
.stk-rules h3{font:400 25px 'Lilita One','Arial Black',Impact,sans-serif;letter-spacing:.03em;color:#ffc83a;-webkit-text-stroke:1.2px #291c35;paint-order:stroke fill;margin:20px 0 8px;padding-bottom:4px;border-bottom:2px solid rgba(255,200,58,.45)}
.stk-rules h3:first-child{margin-top:8px}
.stk-rules table{max-width:100%;border-collapse:separate;border-spacing:0;margin:8px 0 12px;min-width:60%;border:2px solid rgba(255,200,58,.5);border-radius:10px;overflow:hidden;background:rgba(4,26,38,.35)}
.stk-rules td,.stk-rules th{border-bottom:1px solid rgba(255,240,194,.2);padding:5px 12px;text-align:center}
.stk-rules tr:last-child td{border-bottom:0}
.stk-rules tr:nth-child(even) td{background:rgba(255,240,194,.05)}
.stk-rules th{font:400 17px 'Lilita One','Arial Black',Impact,sans-serif;letter-spacing:.04em;color:#5fe3d6;background:rgba(4,26,38,.6);border-bottom:2px solid rgba(255,200,58,.5)}
.stk-rules ul{margin:4px 0 8px;padding-left:22px}.stk-rules li{margin:4px 0}.stk-rules li::marker{color:#ffc83a}
.stk-rules .stk-row{padding-top:12px}
.stk-disc{font-size:14px;opacity:.85}
#stkReplay{position:fixed;left:50%;top:8px;transform:translateX(-50%);z-index:40;max-width:94vw;padding:6px 16px;border:3px solid #291c35;border-radius:14px;background:rgba(18,74,87,.92);color:#fff6d6;font:clamp(13px,1.8vw,18px)/1.3 'Lilita One',sans-serif;text-align:center;pointer-events:none;display:none}
html.stk-replay #stkReplay{display:block}
@media (max-height:420px){.stk-box{padding:8px 12px 8px;border-width:3px;border-radius:12px;box-shadow:0 4px 0 #291c35}.stk-box h2{font-size:16px;margin:0 0 4px;-webkit-text-stroke:1px #291c35}.stk-box p{font-size:12px;margin:0 0 6px}.stk-btn{min-width:70px;padding:3px 10px;border-width:3px;border-radius:9px;font-size:13px}.stk-row{gap:6px}.stk-rules{height:94vh;padding:6px 6px 6px 10px;box-shadow:inset 0 0 0 2px #2aa3a8,inset 0 0 0 3px #291c35,inset 0 0 0 4px #e8a63a,0 4px 0 #291c35}.stk-rules .stk-scroll{font-size:11px;line-height:1.35;padding:2px 8px 4px 8px;margin:2px 2px 0}.stk-rules h3{font-size:14px;margin:8px 0 3px;padding-bottom:2px}.stk-rules th{font-size:11px}.stk-rules td,.stk-rules th{padding:1px 4px}.stk-rules .stk-row{padding-top:4px}.stk-disc{font-size:10px}}
@media (max-height:500px){#stkReplay{top:2px;max-width:min(94vw,560px);padding:2px 10px;border-width:2px;border-radius:9px;font-size:clamp(8px,1.9vh,13px)}}
#stkReplay{width:min(94vw,700px);box-sizing:border-box;overflow-wrap:anywhere}
#stkReplay button{pointer-events:auto;border:1px solid #291c35;border-radius:7px;color:#241635;background:#ffc83a;font:inherit;padding:.18em .7em;margin-left:.5em;cursor:pointer}
@media(max-height:500px){#stkReplay{font-size:clamp(10px,2.5vh,13px);line-height:1.12}}
@media(max-width:550px){.stk-rules td,.stk-rules th{font-size:12px;padding:4px 3px;overflow-wrap:anywhere}.stk-rules table{width:100%;table-layout:fixed}.stk-rules .stk-scroll{margin:2px;padding:4px 6px}}
`;
let veil, box, resolveModal = null;
function ensureDom() {
  if (veil) return;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  veil = document.createElement('div'); veil.className = 'stk-veil'; veil.setAttribute('role', 'dialog'); veil.setAttribute('aria-modal', 'true');
  box = document.createElement('div'); box.className = 'stk-box'; veil.appendChild(box); document.body.appendChild(veil);
  const rp = document.createElement('div'); rp.id = 'stkReplay'; document.body.appendChild(rp);
  // the canvas never sees input while a popup is up
  ['pointerdown', 'pointerup', 'wheel'].forEach(t => veil.addEventListener(t, e => e.stopPropagation()));
}
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
function modal(html, buttons, cls) {
  ensureDom();
  if (resolveModal) resolveModal(null);
  box.className = 'stk-box' + (cls ? ' ' + cls : '');
  box.innerHTML = html + '<div class="stk-row">' + buttons.map((b, i) => `<button class="stk-btn${b.hot ? ' hot' : ''}" data-i="${i}">${esc(b.label)}</button>`).join('') + '</div>';
  socialize(box);
  veil.classList.add('on');
  return new Promise(res => {
    resolveModal = v => { resolveModal = null; veil.classList.remove('on'); res(v); };
    box.querySelectorAll('.stk-btn').forEach(el => el.addEventListener('click', () => resolveModal && resolveModal(buttons[+el.dataset.i].value)));
    const f=box.querySelector('.stk-btn:not(.hot)')||box.querySelector('.stk-btn');if(f)f.focus();
  });
}
const modalOpen = () => !!(veil && veil.classList.contains('on'));
// keys: a popup owns the keyboard (Enter/Space press its focused button, Escape cancels); disabledSpacebar removes Space
window.addEventListener('keydown', e => {
  if (modalOpen()) {
    if(e.code==='Space'||e.repeat)e.preventDefault();
    if (e.code === 'Escape' && resolveModal) { e.preventDefault(); const last = box.querySelectorAll('.stk-btn'); resolveModal(last.length > 1 ? false : true); }
    e.stopImmediatePropagation(); return;
  }
  if (e.code === 'Space' && STAKE.flags.disabledSpacebar) { e.preventDefault(); e.stopImmediatePropagation(); }
}, true);

let errShown = false;
async function error(e) {
  const code = (e && e.code) || 'ERR_GEN';
  if (!live) return;
  if (errShown) return; errShown = true;
  const title = code === 'ERR_IPB' ? 'Not enough balance' : STAKE.replay ? 'Replay' : !STK.inited && code !== 'ERR_LAUNCH' ? 'Connection failed' : 'Something went wrong';
  await modal(`<h2>${esc(title)}</h2><p>${esc(errText(e))}</p>`, [{ label: 'OK', value: true, hot: true }]);
  errShown = false;
}
function confirmAuto(n, costFloat) {
  return modal(`<h2>Autoplay</h2><p>Play ${n} spins at ${esc(fmtGame(costFloat))} each (up to ${esc(fmtGame(costFloat*n))} total)? Autoplay stops when a feature starts if that option is on, when the balance runs low, or when you tap the autoplay button or leave this tab.</p>`,
    [{ label: 'START', value: true, hot: true }, { label: 'CANCEL', value: false }]).then(v => !!v);
}

// ---- rules: every mode with its price, RTP and max win, all pays, every button, independence, disclaimer
function pct(x) { return (x * 100).toFixed(2) + '%'; }
function rulesHtml() {
  const G = window.__game, bet = G ? CFG.bets[G.betIdx] : 1, lb = bet / CFG.lines, F = STAKE.flags;
  const modes = GAMEINFO.modes, maxWin = GAMEINFO.maxWin || CFG.maxWinX;
  const buyX = n => { const m = modes.find(x => x.name === n); return m ? m.cost : window.MATH && MATH.buyModes ? MATH.buyModes[n] : 0; };
  const xs = v => (Math.round(v * 100) / 100).toLocaleString('en-US', { maximumFractionDigits: 2 }) + 'x';
  const NM = CFG.names.bonus, LH = CFG.names.hidden, PD = CFG.names.ante;
  const names = { h1: 'Airship', h2: 'Goggles', h3: 'Compass', h4: 'Satchel', h5: 'Parcel', l1: 'A', l2: 'K', l3: 'Q', l4: 'J', l5: '10' };
  const payRows = Object.keys(names).map(s => `<tr><td>${names[s]}${s === 'h1' ? ' (and lines of Wilds)' : ''}</td>${[0, 1, 2].map(j => `<td>${xs(CFG.pays[s][j] / CFG.lines)}<br><small>${esc(fmtGame(CFG.pays[s][j] * lb))}</small></td>`).join('')}</tr>`).join('');
  const modeRows = modes.map(m => `<tr><td>${esc(m.label)}</td><td>${xs(m.cost)} the bet<br><small>${esc(fmtGame(bet * m.cost))}</small></td><td>${pct(m.rtp)}</td><td>${xs(m.maxWin)} the bet</td></tr>`).join('');
  return `<h2>Game Rules</h2><div class="stk-scroll">
  <h3>How to win</h3>
  <ul><li>5 reels, 4 rows and 20 fixed paylines (see the Paylines tab). Line wins pay left to right from the first reel, for 3, 4 or 5 matching symbols. Only the highest win on each line pays.</li>
  <li>The Wild Courier stands in for every symbol except the Airship Ticket and the locked parcel. A line of Wilds only pays as Airships.</li>
  <li>Airship Tickets pay anywhere on the screen: 3 pay ${xs(CFG.scatterPays[3])}, 4 pay ${xs(CFG.scatterPays[4])} and 5 pay ${xs(CFG.scatterPays[5])} the base bet.</li>
  <li>A full screen of 20 Airships pays the ${xs(maxWin)} maximum.</li>
  <li>All wins are multiples of the base bet. The total win of a round, the feature included, is capped at ${xs(maxWin)} the base bet. The round ends the moment it reaches the cap.</li></ul>
  <h3>Paytable (x base bet, and at your bet now)</h3>
  <table><tr><th>Symbol</th><th>3</th><th>4</th><th>5</th></tr>${payRows}
  <tr><td>Airship Ticket (anywhere)</td>${[3, 4, 5].map(n => `<td>${xs(CFG.scatterPays[n])}<br><small>${esc(fmtGame(CFG.scatterPays[n] * bet))}</small></td>`).join('')}</tr></table>
  <h3>${esc(NM)}: Parcel Drop</h3>
  <ul><li>3 or 4 Airship Tickets anywhere start ${CFG.freeSpins.spins} free spins of ${esc(NM)}.</li>
  <li>Each free spin an airship drops 1 to 3 parcels. Each parcel turns its cell into a Wild stamped with a multiplier. The stamps of the Wilds on a winning line add together and multiply that line win.</li>
  <li>Every parcel fills the route. At 3, 6 and 9 parcels the lowest possible stamp rises from 2x to 3x, then 5x, then 10x, and 2 more spins are added (up to ${CFG.freeSpins.spins + 6} spins).</li>
  <li>The ${esc(NM)} reels hold no Wilds, Tickets or locked parcels of their own, so Tickets cannot retrigger it: the route upgrades are the only way to gain spins. 3 and 4 Tickets start the same feature; they differ only in their Ticket win.</li></ul>
  <h3>${esc(LH)}: Interest</h3>
  <ul><li>${esc(LH)} starts when 3 locked parcels land on reels 1, 3 and 5, when Wilds land on reels 2, 3 and 4 together with 2 Airship Tickets, or when 5 Airship Tickets land.</li>
  <li>${CFG.hiddenBonus.spins} free spins. Every Wild that lands locks in place at 1x and gains +1x on each later spin. The values of the locked Wilds on a winning line add together and multiply that line win.</li>
  <li>${esc(LH)} pays at least ${xs(CFG.hiddenBonus.minAwardX)} the bet: a feature that ends below that is topped up to it.</li>
  <li>The ${esc(LH)} reels hold no Tickets or locked parcels, so it cannot be retriggered and always lasts ${CFG.hiddenBonus.spins} spins. Every way of starting it, the ${esc(LH)} bonus buy included, gives the same feature.</li></ul>
  <h3>Bet modes</h3>
  <table><tr><th>Mode</th><th>Price</th><th>RTP</th><th>Max win</th></tr>${modeRows}</table>
  <ul><li><b>ANTE (Priority Dispatch)</b>: the ANTE switch next to the bet buttons. While it is on every spin costs ${xs(CFG.anteCost)} the bet, and ${esc(NM)} and ${esc(LH)} come more often. Wins are still paid on the bet, not on the price. All three bonus buys are unavailable while it is on.</li>
  ${`<li><b>Bonus buy</b> (the BUY plate) offers three routes. Each one asks you to confirm the price first.<ul>
  <li><b>${esc(NM)}</b>, ${xs(buyX('BONUS'))} the bet (${esc(fmtGame(bet * buyX('BONUS')))}): starts ${esc(NM)} straight away. The trigger spin, with 3 or 4 Tickets, also pays its Ticket and line wins.</li>
  <li><b>Super ${esc(NM)}</b>, ${xs(buyX('SUPER'))} the bet (${esc(fmtGame(bet * buyX('SUPER')))}): starts ${esc(NM)} with the route already at its first checkpoint: 3 of 9 parcels filled, lowest stamp 3x, ${CFG.freeSpins.spins} spins. Every free spin drops 2 or 3 parcels instead of 1 to 3. The 6 and 9 parcel checkpoints still raise the lowest stamp to 5x and 10x and add 2 spins each. The trigger spin, with 3 or 4 Tickets, also pays its Ticket and line wins.</li>
  <li><b>${esc(LH)}</b>, ${xs(buyX('HOLD'))} the bet (${esc(fmtGame(bet * buyX('HOLD')))}): the trigger spin lands 3 locked parcels on reels 1, 3 and 5 and pays nothing itself; ${esc(LH)} then plays exactly as above (${CFG.hiddenBonus.spins} spins, at least ${xs(CFG.hiddenBonus.minAwardX)} the bet).</li></ul></li>`}</ul>
  <h3>Buttons</h3>
  <ul><li><b>Spin</b>: plays one round at the price shown under BET. Press it again while the reels spin, a win counts or a feature plays to speed it up: everything still plays, only faster${F.disabledSlamstop ? ' (not available here)' : ''}. It also continues past a feature card.${F.disabledSpacebar ? '' : ' The space bar does the same.'}</li>
  <li><b>Minus, plus and the bet slider</b>: lower or raise the bet. Every price in the game is a multiple of the bet.</li>
  ${F.disabledTurbo ? '' : '<li><b>Lightning</b>: normal and turbo speeds.'+(F.disabledSuperTurbo?'':' Press again for super turbo.')+' Results do not change.</li>'}
  ${F.disabledAutoplay ? '' : '<li><b>Autoplay</b> (the circling arrows): pick 10, 25, 50 or 100 spins; a card then shows the price per spin, and START begins autoplay while CANCEL backs out. STOP ON FEATURE switches between stopping and carrying on when a feature starts; CLOSE leaves the menu. While autoplay runs the button shows the spins left; tap it to stop. Autoplay also stops when the balance is too low.</li>'}
  <li><b>ANTE</b>: switches the 3x mode on or off for the next spins; BET then shows the new price. Not available during a round.</li>
  ${F.disabledBuyFeature ? '' : `<li><b>Bonus buy</b> (the BUY plate, bottom left): opens CHOOSE A ROUTE with ${esc(NM)}, Super ${esc(NM)} and ${esc(LH)} and the price of each at your bet. SELECT opens a card with that route's price and your balance; BUY starts it, BACK returns to the routes, CANCEL closes the menu. Not available while ${esc(PD)} is on.</li>`}
  <li><b>Sound</b> opens the volume slider. Use the speaker in the slider to mute and restore all audio.</li>
  <li><b>Menu</b> opens PAYTABLE, FEATURES, PAYLINES and GAME INFO (these rules). On smaller screens use the page buttons within each tab. X closes the menu.</li>
  <li><b>Continue</b> on the start screen, and a tap or Spin on a feature card or big win, moves the game on.</li>
  <li><b>Balance</b>, <b>Bet</b> and <b>Win</b>: your balance, the price of the next spin and the win of the round on screen.</li>
  <li><b>Keys</b>: ${F.disabledSpacebar ? '' : 'Space and '}Enter work as Spin; Escape closes a menu or popup, leaves the start screen or stops autoplay.</li></ul>
  <p>Reload after a disconnect to finish any open round. In Replay, press Spin to view the recorded result again. Replay uses no balance.</p>
  <h3>Fair play</h3>
  <p>Each round is independent of every other round. Nothing carries over between rounds. The expected return (RTP) of each mode is in the table above and is measured over many rounds.</p>
  <h3>Disclaimer</h3>
  <p class="stk-disc">Malfunction voids all wins and plays. A consistent internet connection is required. In the event of a disconnection, reload the game to finish any uncompleted rounds. The expected return is calculated over many plays. The game display is not representative of any physical device and is for illustrative purposes only. Winnings are settled according to the amount received from the Remote Game Server and not from events within the web browser. TM and &copy; 2026 Engine.</p>
  <p class="stk-disc">${GAMEINFO.copyright || ''}</p></div>`;
}
function openRules() { return modal(rulesHtml(), [{ label: 'CLOSE', value: true, hot: true }], 'stk-rules'); }

// ---- session: authenticate in parallel with the asset load
const STK = window.STK = {
  live, replay: STAKE.replay, stake: STAKE, flags: STAKE.flags, pending: null, log: [], text, fmt: fmtGame,
  fmtBal: n => balanceText(Math.round(n * API)), error, confirmAuto, openRules, modalOpen, fromBook, socialText
};
window.STKF = k => !!(live && (STAKE.flags[k] || (STAKE.replay && k === 'replayLock')));
STK.countStep=amount=>amount<.01?1:10**(6-Math.max(2,CUR[STAKE.currency]?.[1]||0));
let authP = null;
if (live) authP = (async () => {
  if (STAKE.replay) {
    const mode=(Q.get('mode')||'BASE').toUpperCase(),n=Number(Q.get('amount')),amount=Number.isSafeInteger(n)&&n>0&&n<=Number.MAX_SAFE_INTEGER/CFG.maxWinX?n:API;
    if(!Number.isSafeInteger(amount)||amount<=0||!['game','version','event'].every(k=>Q.get(k)&&!/^\.{1,2}$/.test(Q.get(k))))throw new ApiError('ERR_VAL');
    const d = await Server.replay(Q.get('game') || '', Q.get('version') || '', mode, Q.get('event') || '');
    const def = GAMEINFO.modes.find(m => m.name === mode);
    if (!def) throw new ApiError('ERR_VAL', 404, 'unknown mode');
    const BK = fromBook(d.state, amount, mode);
    return { replay: true,state:d.state, BK, mode, amount, cost: Math.round(amount * (+d.costMultiplier || def.cost)), label: def.label };
  }
  return Server.auth();
})();
authP && authP.catch(() => {});

function applyFlags() {
  if(STAKE.flags.socialCasino||['XGC','XSC','XEC'].includes(STAKE.currency))STAKE.social=true;
  if (STAKE.social) { document.documentElement.classList.add('stk-social'); document.title = socialText(document.title); }
}
// called by the renderer's boot, after the assets: sets bet levels, balance and flags. Throws on a failed launch.
STK.init = async function (G) {
  ensureDom();
  const a = await authP;
  if (a.replay) {
    CFG.bets = [a.amount / API]; G.betIdx = 0; G.balance = 0; G.splash = false;
    G.ante = a.mode === 'ANTE';
    STK.replayRound = a; applyFlags();
    document.documentElement.classList.add('stk-replay');
    STK.replayLine();
    return;
  }
  const c = a.config || {};
  STAKE.currency=currencyCode(a.balance?.currency||STAKE.currency);
  const all=(c.betLevels?.length?c.betLevels:[c.minBet,c.defaultBetLevel]).map(Number);
  const levels=[...new Set(all.filter(l=>Number.isSafeInteger(l)&&l>0&&l>=0.01*API&&l<=500*API&&(!c.minBet||l>=c.minBet)&&(!c.maxBet||l<=c.maxBet)&&(!c.stepBet||l%c.stepBet===0)))].sort((x,y)=>x-y);
  if(!levels.length)throw new ApiError('ERR_VAL');
  CFG.bets=levels.map(l=>l/API);STK.levels=levels;
  const def=levels.includes(+c.defaultBetLevel)?+c.defaultBetLevel:levels[0];
  G.betIdx=levels.indexOf(def);G.balance=walletAmount(a);
  const f=STAKE.flags;Object.assign(f,c.jurisdiction||{});
  f.disabledAutoplay||=f.disabledAutoPlay;f.disabledSlamstop||=f.disabledSlamStop;
  f.disabledSpacebar||=f.disabledSpaceBar;if(f.disabledTurbo)G.speed='normal';
  if(a.round?.active&&!a.round?.state)throw new ApiError('ERR_BOOK');









  applyFlags();
  // an unfinished round (paid, not ended): shown again, then closed
  if (a.round && a.round.active !== false && a.round.state) {
    const amt = +a.round.amount, mode = String(a.round.mode || 'BASE').toUpperCase();
    const BK = fromBook(a.round.state, amt, mode);
    BK.balanceBefore = G.balance; BK.resume = true; BK.active=true;
    if(levels.includes(amt))G.betIdx=levels.indexOf(amt);G.ante=mode==='ANTE';

    STK.pending = BK;
  }
};
STK.replayLine = function (win) {
  const a = STK.replayRound; if (!a) return;
  const el = document.getElementById('stkReplay');
  // bet, the mode's multiplier and the real cost (amount x costMultiplier), then the win; and what Spin does next
  const mult = a.cost / a.amount, mx = (Math.round(mult * 100) / 100).toLocaleString('en-US', { maximumFractionDigits: 2 }) + 'x';
  let s = `Replay: ${a.label}, bet ${money(a.amount)}` + (Math.abs(mult - 1) > 1e-9 ? ` x ${mx} = cost ${money(a.cost)}` : `, cost ${money(a.cost)}`);
  if (win) s += `. Win ${money(a.BK.payoutUnits)} (${(a.BK.payoutH / 100).toLocaleString('en-US', { maximumFractionDigits: 2 })}x). Press Spin to watch again.`;
  else s += '. Press Spin to play.';
  el.textContent=text(win===null?s.replace('. Press Spin to play.',''):s);
  if(win!==null){
    const b=document.createElement('button');b.type='button';b.textContent=win?'PLAY AGAIN':'PLAY';
    b.addEventListener('click',()=>window.dispatchEvent(new Event('tailwind:replay')));el.appendChild(b);
  }
};
function walletAmount(d){const n=Number(d.balance?.amount);if(!Number.isSafeInteger(n)||n<0)throw new ApiError('ERR_HTTP');return n/API;}
STK.play = async function (mode, amount) {
  if(STAKE.replay){const a=STK.replayRound;STK.replayLine(null);return {...fromBook(a.state,a.amount,a.mode),balanceBefore:0};}
  if(!STK.levels.includes(amount)||!GAMEINFO.modes.some(m=>m.name===mode)||(mode!=='BASE'&&STAKE.flags.disabledBuyFeature))throw new ApiError('ERR_VAL');
  const d = await Server.play(mode, amount);
  const r = d.round || {};
  if((r.mode&&String(r.mode).toUpperCase()!==mode)||(r.amount!=null&&+r.amount!==amount))throw new ApiError('ERR_BOOK');
  const BK=fromBook(r.state,amount,mode);
  BK.balanceBefore=walletAmount(d);
  BK.rgsPayout = r.payout != null ? +r.payout : null;
  BK.betID = r.betID;
  BK.active = r.active;
  return BK;
};
// after the presentation: end-round when the round paid (as Time's Up does), then the RGS balance is the balance
STK.finish = async function (BK,t0) {
  if (STAKE.replay) { STK.replayLine(true); return 0; }
  const min = +STAKE.flags.minimumRoundDuration || 0, el = performance.now() - t0;
  if (min > el) await new Promise(r => setTimeout(r, min - el));
  let bal = BK.balanceBefore;
  if(BK.payoutUnits>0||BK.active)bal=walletAmount(await Server.endRound());
  // the WIN readout ends on the round's settled payout (the feature presentation resets it at the feature start,
  // which dropped the trigger-step win of a bought or natural feature)
  const G = window.__game;
  if (G && BK.payoutUnits > 0) G.winShown = BK.payoutUnits / API;
  const entry = { mode: BK.mode, bet: BK.betUnits, payoutH: BK.payoutH, payout: BK.payoutUnits, rgsPayout: BK.rgsPayout, before: Math.round(BK.balanceBefore * API), after: Math.round(bal * API), shown: Math.round(bal * API), win: G ? Math.round((G.winShown || 0) * API) : null, branch: BK.branch, resume: !!BK.resume };
  entry.ok = entry.after === entry.before + entry.payout && (entry.rgsPayout == null || entry.rgsPayout === entry.payout) && Math.abs(entry.shown - entry.after) <= 2 && (entry.payout === 0 || entry.win == null || Math.abs(entry.win - entry.payout) <= 2);
  if(STK.log.length>=64)STK.log.shift();STK.log.push(entry);
  return bal;
};
// the balance kept fresh while idle (the casino can change it)
let polling=false;
setInterval(async()=>{
  const G=window.__game;if(polling||STAKE.replay||!G||G.busy||G.blocked||STK.pending||G.auto>0||!STK.inited)return;
  polling=true;const round=G.rounds;
  try{const b=await Server.balance();if(!G.busy&&!G.blocked&&G.rounds===round)G.balance=walletAmount(b);}
  catch(e){if(['ERR_IS','ERR_ATE','ERR_LOC'].includes(e.code)&&!G.busy){G.blocked=true;error(e);}}
  finally{polling=false;}
},60000);
})();
