/* Lose My Tempura • v2 read-only event decoder. */
(function (root) {
'use strict';
const CFG = root.TempuraConfig || require('./config.js');
const RANKS = CFG.ranks, VALUES = CFG.values;
const DEFAULT_DURATION = { win: .9, clear: .32, fall: .52, print: 1, tear: 1.06, trigger: 1.08 };
function decodeBoard(s) {
  const out = new Array(s.length);
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (ch === 'B') out[i] = { id: 'bell', mult: 0 };
    else if (ch === 'E') out[i] = { id: 'empty', mult: 0 };
    else if (ch >= 'a' && ch <= 'l') out[i] = { id: 'printer', mult: VALUES[ch.charCodeAt(0) - 97] };
    else if (ch >= '0' && ch <= '8') out[i] = { id: RANKS[+ch], mult: 0 };
    else throw new Error('book: bad cell code ' + ch);
  }
  return out;
}
function decodeRound(e, prior) {
  const steps = [];
  let board = null, rail = null;
  for (const es of e.s) {
    const step = {};
    for (const k in es) if (k !== 'B' && k !== 'rail') step[k] = es[k];
    if (es.B !== undefined) board = decodeBoard(es.B);
    if (es.rail !== undefined) rail = es.rail;
    step.board = board;
    step.rail = rail.slice();
    step.carry = 0;
    if (step.duration === undefined) step.duration = DEFAULT_DURATION[step.kind];
    if (step.kind === 'spin') step.prior = prior;
    steps.push(step);
  }
  return {
    steps, win: e.w / 100, board: e.b !== undefined ? decodeBoard(e.b) : board,
    rail: e.rail.slice(), carry: 0, trigger: e.t || null, capped: !!e.c
  };
}
const Book = {decodeBoard,decodeRound,DEFAULT_DURATION};
root.TempuraBook = Book;
if (typeof module !== 'undefined') module.exports = Book;
})(globalThis);