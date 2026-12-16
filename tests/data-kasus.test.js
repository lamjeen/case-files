const test = require('node:test');
const assert = require('node:assert');
const { muat } = require('./muat-kasus');

const { A, B } = muat();

for (const C of [A, B]) {
  const kartu = (id, dari) => assert.ok(C.cards[id], `${dari} memakai kartu ${id} yang tidak ada`);

  test(`Case ${C.id.toUpperCase()}: aksi menunjuk ke lokasi, interview, dan mini-game yang ada`, () => {
    const kunci = new Set();
    for (const a of C.actions) {
      assert.ok(!kunci.has(a.k), 'kunci aksi dobel: ' + a.k);
      kunci.add(a.k);
      assert.ok(a.day >= 1 && a.day <= C.days, a.k + ' ada di hari yang salah');
      if (a.place) assert.ok(C.places[a.place], a.k + ' menunjuk lokasi yang tidak ada');
      if (a.iv) assert.ok(C.ivs[a.iv], a.k + ' menunjuk interview yang tidak ada');
      if (a.mini) assert.ok(C.minis[a.mini], a.k + ' menunjuk mini-game yang tidak ada');
      for (const id of a.gives || []) kartu(id, a.k);
    }
  });

  test(`Case ${C.id.toUpperCase()}: lokasi dan interview memberi kartu yang ada`, () => {
    for (const [k, p] of Object.entries(C.places)) for (const s of p.spots) {
      if (s.card) kartu(s.card, k);
      assert.ok(s.x >= 0 && s.x <= 100 && s.y >= 0 && s.y <= 100, `titik ${s.n} di ${k} keluar dari gambar`);
    }
    for (const [k, iv] of Object.entries(C.ivs)) for (const q of iv.qs) for (const id of q.gives || []) kartu(id, k);
  });

  test(`Case ${C.id.toUpperCase()}: setiap kartu punya judul, isi, dan tingkat kepercayaan`, () => {
    for (const [id, c] of Object.entries(C.cards)) {
      assert.ok(c.t && c.x, id + ' belum lengkap');
      assert.match(c.r, /^[HMLCRX]$/, id);
    }
  });
}
