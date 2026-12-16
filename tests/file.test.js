const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { ROOT } = require('./muat-kasus');

const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');

test('semua file yang dipanggil index.html ada', () => {
  const lokal = [...html.matchAll(/(?:src|href)="([^"]+)"/g)].map((m) => m[1]).filter((u) => !u.startsWith('http'));
  assert.ok(lokal.length >= 6);
  for (const f of lokal) assert.ok(fs.existsSync(path.join(ROOT, f)), f + ' tidak ada');
});

test('semua script bebas salah tulis', () => {
  for (const [, f] of html.matchAll(/<script src="([^"]+)"/g)) {
    assert.doesNotThrow(() => new vm.Script(fs.readFileSync(path.join(ROOT, f), 'utf8')), f);
  }
});
