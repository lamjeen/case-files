const test = require('node:test');
const assert = require('node:assert');
const { muat, apiTiruan } = require('./muat-kasus');

const { A } = muat();

function vonis(kartu, opsi = {}) {
  const rel = Object.fromEntries(kartu.map((id) => [id, (opsi.rel || {})[id] || A.cards[id].r]));
  return A.trial.evaluate(apiTiruan({ kasus: A, integritas: opsi.integritas }), { cards: kartu, rel, objGood: opsi.jawabanBagus || 0, testGood: 0, expert: !!opsi.ahli });
}

test('bukti kuat untuk dua dakwaan menghasilkan ending terbaik', () => {
  const r = vonis(['A34', 'A36', 'A31', 'A35'], { jawabanBagus: 2 });
  assert.strictEqual(r.ending, 'E1');
  assert.ok(r.strength >= 60);
});

test('bukti lemah membuat Adrian bebas', () => {
  assert.strictEqual(vonis(['A34', 'A20', 'A22'], { rel: { A34: 'L' } }).ending, 'E4');
});

test('tanpa bukti Westbrook hanya satu dakwaan yang terbukti', () => {
  assert.strictEqual(vonis(['A34', 'A36', 'A13', 'A11'], { jawabanBagus: 2 }).ending, 'E3');
});

test('saksi ahli menambah kekuatan tetapi menurunkan integritas', () => {
  const tanpa = vonis(['A34', 'A36', 'A31', 'A35']);
  const pakai = vonis(['A34', 'A36', 'A31', 'A35'], { ahli: true });
  assert.ok(pakai.strength >= tanpa.strength);
  assert.ok(pakai.integrity < tanpa.integrity);
});

test('nilai selalu di antara 0 dan 100', () => {
  const r = vonis(['A20', 'A22', 'A34', 'A37'], { rel: { A34: 'L', A37: 'L' }, integritas: -50 });
  for (const n of [r.strength, r.integrity]) assert.ok(n >= 0 && n <= 100);
});

test('setiap keberatan punya tiga balasan dan penjelasan kalau tidak ada yang benar', () => {
  for (const [k, o] of Object.entries(A.trial.objections)) {
    assert.strictEqual(o.replies.length, 3, k);
    if (o.best === -1) assert.ok(o.badMsg, k);
    else assert.ok(o.replies[o.best], k);
  }
});
