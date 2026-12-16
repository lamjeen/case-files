const test = require('node:test');
const assert = require('node:assert');
const { muat } = require('./muat-kasus');

const { A } = muat();

// semua kartu yang bisa didapat pemain, dari aksi, lokasi, interview, dan mini-game
function kartuYangBisaDidapat() {
  const s = new Set();
  const tambah = (d) => (d || []).forEach((id) => s.add(id));
  for (const a of A.actions) { tambah(a.gives); tambah(a.before); }
  for (const p of Object.values(A.places)) p.spots.forEach((x) => x.card && s.add(x.card));
  for (const iv of Object.values(A.ivs)) {
    iv.qs.forEach((q) => tambah(q.gives));
    Object.values(iv.present || {}).forEach((r) => tambah(r.gives));
  }
  for (const m of Object.values(A.minis)) { tambah(m.gives); tambah(m.extraCards); }
  return s;
}

test('ada tujuh deduksi dengan id berurutan', () => {
  assert.deepStrictEqual([...A.deds.map((d) => d.id)], ['D1', 'D2', 'D3', 'D4', 'D5', 'D6', 'D7']);
});

test('setiap deduksi punya petunjuk dan kegunaan', () => {
  for (const d of A.deds) assert.ok(d.name && d.hint && d.forWhat, d.id);
});

test('setiap deduksi berpasangan bisa dibuktikan pemain', () => {
  const bisa = kartuYangBisaDidapat();
  for (const d of A.deds) {
    if (!d.pairs) continue;
    const jalan = [...d.pairs].some(([x, y]) => bisa.has(x) && bisa.has(y));
    assert.ok(jalan, `${d.id} (${d.name}) tidak punya pasangan yang bisa didapat`);
  }
});

test('tidak ada pasangan kartu yang dipakai dua deduksi', () => {
  const dipakai = new Map();
  for (const d of A.deds) for (const p of d.pairs || []) {
    const k = [...p].sort().join('+');
    assert.ok(!dipakai.has(k), `${k} dipakai ${dipakai.get(k)} dan ${d.id}`);
    dipakai.set(k, d.id);
  }
});

test('tersangka yang tidak bersalah punya alibi', () => {
  for (const s of A.suspects) if (!s.culprit) assert.ok(A.cards[s.alibi] && A.cards[s.sus], s.name);
});
