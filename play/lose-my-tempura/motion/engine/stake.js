/* Engine v2 RGS • dynamic host, wallet millionths, event amounts in hundredths of base play. */

(function(root) {
'use strict';
const Q = new URLSearchParams(root.location ? root.location.search : '');
const SID = Q.get('sessionID') || '', HOST = (Q.get('rgs_url') || '').trim();
const REPLAY = Q.get('replay') === 'true';
const ON = !!HOST && (REPLAY || !!SID.trim());
function origin(host){
  if(!host)return '';
  try{
    const u=new URL(/^https?:\/\//i.test(host)?host:'https://'+host);
    if(u.username||u.password||u.hash||u.search||u.protocol!=='https:')return '';
    return u.href.replace(/\/+$/,'');
  }catch{return ''}
}
const BASE = origin(HOST);

const API = 1e6;
const ENGINE_MODE = {base: 'BASE', rush: 'RUSH', bonus: 'LASTORDERS', meltdown: 'MELTDOWN'};
const FRONT_MODE = Object.fromEntries(Object.entries(ENGINE_MODE).map(([k, v]) => [v, k]));
const MODE_LABEL = {BASE: 'Base game', RUSH: 'Rush Hour', LASTORDERS: 'Last Orders', MELTDOWN: 'Kitchen Meltdown'};
const MODE_COST = {BASE: 1, RUSH: 3, LASTORDERS: 100, MELTDOWN: 300};

const S = {currency: (Q.get('currency') || (Q.get('social') === 'true' ? 'XSC' : 'USD')).toUpperCase(),
  social: Q.get('social') === 'true', flags: {}, inited: false};

// ---- currency: [symbol, decimals, symbol after]
const CUR = {USD:['$',2],CAD:['CA$',2],JPY:['¥',0],EUR:['€',2],RUB:['₽',2],CNY:['CN¥',2],PHP:['₱',2],INR:['₹',2],IDR:['Rp',0],KRW:['₩',0],BRL:['R$',2],MXN:['MX$',2],
  DKK:['KR',2,1],PLN:['zł',2,1],VND:['₫',0,1],TRY:['₺',2],CLP:['CLP',0,1],ARS:['ARS',2,1],PEN:['S/',2],NGN:['₦',2],SAR:['SAR',2,1],ILS:['ILS',2,1],AED:['AED',2,1],TWD:['NT$',2],
  NOK:['kr',2],KWD:['KD',2],JOD:['JD',2],CRC:['₡',2],TND:['TND',2,1],SGD:['SG$',2],MYR:['RM',2],OMR:['OMR',2,1],QAR:['QAR',2,1],BHD:['BD',2],
  XGC:['GC',2,1],XSC:['SC',2,1],XEC:['SC',2,1],BTC:['BTC',6,1],USDT:['USDT',2,1],
  EGP:['EGP',2,1],NZD:['NZ$',2],BOB:['Bs',2],GHS:['GH₵',2],KES:['KSh',2],MAD:['MAD',2,1],BAM:['KM',2],ISK:['kr',0,1],TZS:['TSh',2],UGX:['USh',0],XOF:['CFA',0,1]};
const MAXD = 6;
// An amount in currency units: the currency's decimals, more only when the amount needs them (sub-cent wins).
function decimals(n) {
  const units = Math.round(n * API), m = CUR[S.currency] || [S.currency, 2, 1];
  let d = Math.min(m[1], MAXD);
  while (d < MAXD && Math.abs(units) % 10 ** (MAXD - d) !== 0) d++;
  return d;
}
// The same amount at a fixed number of decimals (count-up animations keep the digits of the final amount).
function moneyFixed(n, d) {
  const units = Math.round(n * API), m = CUR[S.currency] || [S.currency, 2, 1];
  const v = units / API, s = Math.abs(v).toLocaleString('en-US', {minimumFractionDigits: d, maximumFractionDigits: d}), sign = v < 0 ? '-' : '';
  return m[2] ? sign + s + ' ' + m[0] : sign + m[0] + s;
}
function money(n) { return moneyFixed(n, decimals(n)); }
const balanceText=money;

// ---- social casino wording: Engine's restricted phrases, longest first, case kept. Applied to every canvas string.
const SOCIAL = [["be awarded to player's accounts","appear in player's accounts"],['feature buys','features'],['buy feature','get feature'],['bonus buy','bonus'],['buy bonus','get bonus'],
  ['at the cost of','for'],['place your bets','come and play'],['win feature','play feature'],['total bet','total play'],['base bet','base play'],['loss limit','stop limit'],['loss streak','miss streak'],
  ['pay table','win table'],['paytable','win table'],['paylines','lines'],['payline','line'],['payouts','wins'],['payout','win'],['pays out','won'],['paid out','win'],['pay out','win'],
  ['cost of','can be played for'],['costs','is'],['cost','price'],['betting','playing'],['bets','plays'],['bet','play'],['buys','plays'],['buy','play'],['bought','instantly triggered'],
  ['purchase','play'],['wager','play'],['gamble','play'],['stake','play amount'],['cash','coins'],['money','coins'],['credits','coins'],['credit','coins'],['currency','token'],
  ['deposit','get coins'],['withdraw','redeem'],['profit','net gain'],['payer','winner'],['pays','wins'],['paid','won'],['pay','win'],['rebet','respin'],['fund','balance']];
const RE = SOCIAL.map(([a, b]) => [new RegExp('\\b' + a.replace(/ /g, '\\s+') + '\\b', 'gi'), b]);
const keepCase = (src, rep) => src === src.toUpperCase() ? rep.toUpperCase() : src[0] === src[0].toUpperCase() ? rep[0].toUpperCase() + rep.slice(1) : rep;
const cache = new Map();
function text(s) {
  if (!S.social || typeof s !== 'string') return s;
  let t = cache.get(s);
  if (t === undefined) { t = s; for (const [re, rep] of RE) t = t.replace(re, m => keepCase(m, rep)); if (cache.size > 4000) cache.clear(); cache.set(s, t); }
  return t;
}
// Once social is on, every fillText/strokeText/measureText sees the swapped string, so layout measures what is drawn.
let patched = false;
function socialOn() {
  S.social = true;
  if (patched || !root.CanvasRenderingContext2D) return;
  patched = true;
  const P = root.CanvasRenderingContext2D.prototype;
  for (const k of ['fillText', 'strokeText', 'measureText']) { const f = P[k]; P[k] = function(s, ...a) { return f.call(this, text(String(s)), ...a); }; }
  if (root.document) root.document.title = text(root.document.title);
}
const socialCurrency=()=>['XSC','XGC','XEC'].includes(S.currency);
if(S.social||socialCurrency())socialOn();

// ---- errors
class RgsError extends Error { constructor(code, status, message) { super(message || code); this.code = code; this.status = status; } }
const ERR_TEXT = {
  ERR_IPB: 'Not enough balance for this bet.',
  ERR_IS: 'Your session has ended. Reload the game to continue.',
  ERR_ATE: 'Your session has expired. Reload the game to continue.',
  ERR_ACT: 'The server is busy. Wait a moment and try again.',
  ERR_GLE: 'You have reached a play limit set for your account.',
  ERR_LOC: 'This game is not available in your location.',
  ERR_VAL: 'That request was not accepted. Reload the game and try again.',
  ERR_MAINTENANCE: 'The game server is under maintenance. Please try again soon.',
  ERR_GEN: 'Something went wrong on the server. Reload the game to finish any open round.',
  ERR_NET: 'Connection problem. Check your connection and reload the game to finish any open round.',
  ERR_HTTP: 'The server sent something unexpected. Reload the game to finish any open round.',
  ERR_BOOK: 'This round could not be shown. Reload the game to finish it.'
};
function errText(e) {
  const code = e && e.code;
  if (REPLAY) return code === 'ERR_NET' ? 'Connection problem. Check your connection and try again.' : 'This replay could not be loaded. Check the link and try again.';
  if (!S.inited && /^(ERR_NET|ERR_HTTP|ERR_GEN)$/.test(code || 'ERR_GEN')) return 'Could not connect to the game server. Check your connection and reload the game.';
  // Before the login is done, a refused session means the link is no good: say so, not "request not accepted".
  if (!S.inited && /^(ERR_VAL|ERR_IS|ERR_ATE)$/.test(code || '')) return 'This session is not valid. Open the game again to start a new one.';
  return text(ERR_TEXT[code] || ERR_TEXT.ERR_GEN);
}
// Errors after which play cannot continue in this page.
const fatal = e => !e || !/^(ERR_IPB|ERR_GLE|ERR_MAINTENANCE|ERR_ACT)$/.test(e.code);

// ERR_ACT (and HTTP 429) means "too many requests, try again shortly": retried quietly after 0.4, 0.9 and 1.8 s before anything is shown.
const RETRY = [400, 900, 1800];
const busy = (r, j) => r.status === 429 || (j && (j.code || j.error) === 'ERR_ACT');
async function call(path, body) {
  if(!ON||!BASE)throw new RgsError('ERR_VAL',0,'missing launch parameters');
  for (let attempt = 0; ; attempt++) {
    const signal = root.AbortSignal && AbortSignal.timeout ? AbortSignal.timeout(20000) : undefined;
    let r;
    try {
      r = await fetch(BASE + path, Object.assign({signal,redirect:'error',cache:'no-store',referrerPolicy:'no-referrer'}, body ? {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(Object.assign({sessionID: SID}, body))} : {}));
    } catch (e) { throw new RgsError('ERR_NET', 0, e && e.name === 'TimeoutError' ? 'timeout' : 'network'); }
    const j = await r.json().catch(() => null);
    if (busy(r, j)) {
      if (attempt < RETRY.length) { await new Promise(res => setTimeout(res, RETRY[attempt])); continue; }
      throw new RgsError('ERR_ACT', r.status, j && j.message);
    }
    if (!r.ok || !j || j.error) throw new RgsError((j && (j.code || j.error)) || 'ERR_HTTP', r.status, j && j.message);
    return j;
  }
}

let balance = null, active = false, ready = null, levels = null, defaultLevel = null, resume = null, replayRound = null;
// The RGS round's payoutMultiplier is in multiples of the bet; the book's finalWin event carries the same number in hundredths.
function toBook(mode, sim, state, payoutX) {
  const ev = (state || []).find(e => e && e.type === 'tempuraRound');
  if (!ev || !Array.isArray(ev.rounds) || !ev.rounds.length) throw new RgsError('ERR_BOOK', 0, 'no tempuraRound event');
  const fw = (state || []).find(e => e && e.type === 'finalWin');
  let payout = Number(payoutX);
  if (!isFinite(payout) || payoutX == null) payout = fw ? Number(fw.amount) / 100 : NaN;
  if (!fw || ev.mode!==ENGINE_MODE[mode] || !Number.isFinite(payout) || payout<0 || payout>5000 || Math.round(payout*100)!==Number(fw.amount) || Math.abs(payout*100-Number(fw.amount))>1e-5) throw new RgsError('ERR_BOOK',0,'Invalid book payout or mode');
  const spins=ev.rounds, bought=mode==='bonus'||mode==='meltdown', count=bought?8:spins[0].t?9:1;
  if (spins.length>count || (spins.length<count&&!spins.at(-1).c) || spins.some(s=>!Array.isArray(s.s)||s.s[0]?.kind!=='spin'||!Number.isSafeInteger(s.w)||s.w<0) || spins.reduce((v,s)=>v+s.w,0)!==Number(fw.amount)) throw new RgsError('ERR_BOOK',0,'Invalid round sequence');
  return {mode: ev.mode, bonus: ev.bonus, rounds: ev.rounds, payout, sim: sim == null ? null : sim};
}
// Authenticate once per page: balance, currency, bet levels, jurisdiction flags, and any round left open earlier.
function authenticate() {
  if (ready) return ready;
  ready = (async () => {
    if (REPLAY) {
      // The bet is the amount from the link only when it is a whole number above 0; anything else (negative, zero, text, fractions) means 1.00.
      const mode = (Q.get('mode') || 'BASE').toUpperCase(), asked = Number(Q.get('amount')), amount = Number.isSafeInteger(asked) && asked > 0 ? asked : API;
      const front = FRONT_MODE[mode];
      if (!front) throw new RgsError('ERR_VAL', 404, 'unknown mode');
      if(['game','version','event'].some(k=>!Q.get(k)||/^\.{1,2}$/.test(Q.get(k))))throw new RgsError('ERR_VAL',404,'Incomplete replay');
      const d = await call('/bet/replay/' + [Q.get('game') || '', Q.get('version') || '', mode, Q.get('event') || ''].map(encodeURIComponent).join('/'));
      const mult = +d.costMultiplier || MODE_COST[mode];
      replayRound = {mode: front, label: MODE_LABEL[mode], bet: amount / API, mult, cost: Math.round(amount * mult) / API, book: toBook(front, Q.get('event'), d.state, d.payoutMultiplier)};
      levels = [amount / API]; defaultLevel = 0; balance = 0;
      S.inited = true;
      return replayRound;
    }
    const j = await call('/wallet/authenticate', {language:'en'});
    const c = j.config || {};
    if (j.balance && j.balance.currency) S.currency = String(j.balance.currency).toUpperCase();
    balance = amountOf(j);
    const all=Array.isArray(c.betLevels)?c.betLevels.map(Number):[];
    const ok=Array.from(new Set(all.filter(l=>Number.isSafeInteger(l)&&l>0&&l>=0.01*API&&l<=500*API&&(!c.minBet||l>=c.minBet)&&(!c.maxBet||l<=c.maxBet)&&(!c.stepBet||l%c.stepBet===0)))).sort((a,b)=>a-b);
    if(!ok.length)throw new RgsError('ERR_VAL',0,'No valid bet levels');

    // The server's default level; if that level was dropped (not allowed) the game opens on the nearest allowed one, not the lowest.
    const want = +c.defaultBetLevel;
    const def = ok.includes(want) ? want : isFinite(want) && c.defaultBetLevel != null ? ok.reduce((b, l) => Math.abs(l - want) < Math.abs(b - want) ? l : b, ok[0]) : ok[0];
    Object.assign(S.flags, c.jurisdiction || {});
    S.flags.disabledSlamstop=!!(S.flags.disabledSlamstop||S.flags.disabledSlamStop);
    if (S.flags.socialCasino||socialCurrency()) socialOn();
    // A round paid but not ended in an earlier page: shown again at its own bet, then closed.
    if(j.round?.active===true){
      const amt=Number(j.round.amount), mode=FRONT_MODE[String(j.round.mode||j.round.state?.[0]?.mode||'').toUpperCase()];
      if(!mode||!Number.isSafeInteger(amt)||amt<=0||!j.round.state)throw new RgsError('ERR_BOOK',0,'Invalid resumed round');
      active=true;

      resume = {mode, stake: amt / API, book: toBook(mode, j.round.simulation, j.round.state, j.round.payoutMultiplier), rgs: true};
    }
    levels = ok.map(l => l / API);
    defaultLevel=levels.indexOf(resume&&levels.includes(resume.stake)?resume.stake:def/API);
    S.inited = true;
    return j;
  })();
  return ready;
}
function amountOf(j){
  const n=Number(j?.balance?.amount);
  if(j?.balance?.amount==null||!Number.isSafeInteger(n)||n<0||(j.balance.currency&&String(j.balance.currency).toUpperCase()!==S.currency))throw new RgsError('ERR_HTTP',0,'Invalid balance');
  return n/API;
}
let pending=false,closing=null;
async function play(mode, stake) {
  if (!ON) throw new RgsError('ERR_VAL', 0, 'RGS not configured');
  await authenticate();
  if (REPLAY) return {book: replayRound.book, stake: replayRound.bet, balance: 0};
  const engine = ENGINE_MODE[mode] || (FRONT_MODE[mode] ? mode : null); // the game passes the Engine mode name; the front names work too
  if (!engine) throw new RgsError('ERR_VAL', 0, 'No Engine mode for ' + mode);
  const amount=Math.round(stake*API),cost=amount*MODE_COST[engine];
  if(pending||closing||active)throw new RgsError('ERR_ACT',0,'A round is open');
  if(!levels.includes(stake)||(S.flags.disabledBuyFeature&&engine!=='BASE'))throw new RgsError('ERR_VAL',0,'Play unavailable');
  if(Math.round(balance*API)<cost)throw new RgsError('ERR_IPB',0);
  pending=true;
  try{
    const j=await call('/wallet/play',{mode:engine,amount});
    if(!j.round||(j.round.amount!=null&&+j.round.amount!==amount))throw new RgsError('ERR_BOOK',0,'Wrong stake');
    const book=toBook(FRONT_MODE[engine],j.round.simulation,j.round.state,j.round.payoutMultiplier);
    balance=amountOf(j); active=book.payout>0&&j.round.active!==false;
    return {book,stake,balance};
  }finally{pending=false}
}

// Close the round after its reveal. Losses are closed by the RGS already and are not sent again.
async function end(t0){
  if(closing)return closing;
  closing=settle(t0);
  try{return await closing}finally{closing=null}
}
async function settle(t0){
  const min=+S.flags.minimumRoundDuration||0,el=t0==null?min:performance.now()-t0;

  if (min > el) await new Promise(r => setTimeout(r, min - el));
  if (REPLAY || !active) return balance;
  // A server that stays busy leaves the round open: the player must reload to finish it, so this keeps the reload text.
  const j = await call('/wallet/end-round', {}).catch(e => { throw e && e.code === 'ERR_ACT' ? new RgsError('ERR_GEN', e.status, e.message) : e; });
  active = false;
  balance=amountOf(j);
  return balance;
}
async function refresh() {
  if (!ON || REPLAY || active) return balance;
  const j = await call('/wallet/balance', {});
  if(!pending&&!active&&!closing)balance=amountOf(j);
  return balance;
}
root.RGS = {on: ON, ENGINE_MODE, MODE_COST, MODE_LABEL, moneyFixed, decimals, replay: REPLAY, play, end, refresh, authenticate, money, balanceText, text, errText, fatal,
  takeResume() { const r = resume; resume = null; return r; },
  get balance() { return balance; }, get levels() { return levels; }, get defaultLevel() { return defaultLevel; },
  get flags() { return S.flags; }, get social() { return S.social; }, get currency() { return S.currency; }, get replayRound() { return replayRound; }};
})(typeof window !== 'undefined' ? window : globalThis);
