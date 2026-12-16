// Membaca data game di Node. File game menulis ke window, jadi di sini disediakan window kosong.
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.join(__dirname, '..');

function muat() {
  const window = { CASES: {} };
  const ctx = vm.createContext({ window, console });
  for (const f of ['assets.js', 'case-a.js', 'case-b.js']) {
    vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), ctx, { filename: f });
  }
  return { A: window.CASES.a, B: window.CASES.b, ASSETS: window.ASSETS };
}

// api tiruan: cukup untuk aturan lineup dan sidang
function apiTiruan(opsi = {}) {
  const S = { flags: {}, relOver: {}, cards: [], intAdj: opsi.integritas || 0 };
  return {
    S,
    flag: (k) => !!S.flags[k],
    setFlag: (k, v) => { S.flags[k] = v === undefined ? true : v; },
    addCard: (id) => { if (!S.cards.includes(id)) S.cards.push(id); },
    has: (id) => S.cards.includes(id),
    relOf: (id) => S.relOver[id] || opsi.kasus.cards[id].r
  };
}

module.exports = { ROOT, muat, apiTiruan };
