const test = require('node:test');
const assert = require('node:assert');
const { muat, apiTiruan } = require('./muat-kasus');

const { A } = muat();
const lineup = A.minis.lineup;

function* pilihLima() {
  for (let m = 0; m < 256; m++) {
    const sel = Array.from({ length: 8 }, (_, i) => !!((m >> i) & 1));
    if (sel.filter(Boolean).length === lineup.pick) yield sel;
  }
}
function jalankan(sel, instruksi) {
  const api = apiTiruan({ kasus: A });
  const hasil = lineup.check(sel, instruksi, api);
  lineup.onWin(api, hasil);
  return { adil: hasil.fair, nilai: api.relOf('A34'), keberatan: A.trial.objKey(api, 'A34') };
}

test('hanya satu dari 168 kombinasi yang adil', () => {
  let total = 0, adil = 0;
  for (const sel of pilihLima()) for (let i = 0; i < 3; i++) { total++; if (jalankan(sel, i).adil) adil++; }
  assert.strictEqual(total, 168);
  assert.strictEqual(adil, 1);
});

test('keberatan pembela sesuai kesalahan pemain', () => {
  for (const sel of pilihLima()) {
    const fotoBenar = lineup.items.every((o, i) => o.ok === sel[i]);
    assert.strictEqual(jalankan(sel, 0).keberatan, fotoBenar ? 'A34' : 'A34c');
    assert.strictEqual(jalankan(sel, 1).keberatan, 'A34b');
    assert.strictEqual(jalankan(sel, 2).keberatan, 'A34d');
  }
});

test('lineup yang tidak adil menurunkan nilai kartu', () => {
  for (const sel of pilihLima()) for (let i = 0; i < 3; i++) {
    const h = jalankan(sel, i);
    assert.strictEqual(h.nilai, h.adil ? 'M' : 'L');
  }
});
