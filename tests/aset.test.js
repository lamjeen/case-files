const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const { ROOT, muat } = require('./muat-kasus');

const { A, ASSETS } = muat();
const ada = (src) => assert.ok(fs.existsSync(path.join(ROOT, src)), src + ' tidak ada');

test('setiap orang di Case A punya potret', () => {
  for (const p of A.people) {
    const src = ASSETS.portrait(p.n, 'Calm', 'a');
    assert.ok(src, p.n + ' tidak punya potret');
    ada(src);
  }
});

test('delapan foto lineup ada', () => {
  for (let i = 1; i <= 8; i++) ada(ASSETS.filler(i));
});

test('ikon kartu bukti ada', () => {
  for (const c of Object.values(A.cards)) {
    const src = ASSETS.icon(c.icon, 'a');
    if (src && !src.startsWith('data:')) ada(src);
  }
});

test('latar setiap lokasi ada', () => {
  for (const [k, p] of Object.entries(A.places)) {
    const src = ASSETS.scene(p.scene, 'a');
    assert.ok(src, k + ' tidak punya latar');
    ada(src);
  }
});

test('semua efek dan suara latar ada', () => {
  for (const k of ASSETS.soundKeys) ada(ASSETS.sound(k));
  for (const k of ['rain', 'court', 'library', 'room', 'outside', 'car']) ada(ASSETS.loop(k));
});
