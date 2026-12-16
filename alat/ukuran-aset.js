// Melaporkan ukuran aset per folder dan file terbesar.
// Jalankan: node alat/ukuran-aset.js
const fs = require('fs');
const path = require('path');

const dasar = path.join(__dirname, '..', 'assets');
const kb = (n) => (n / 1024).toFixed(0).padStart(6) + ' KB';
const semua = [];
for (const folder of fs.readdirSync(dasar)) {
  const dir = path.join(dasar, folder);
  if (!fs.statSync(dir).isDirectory()) continue;
  for (const f of fs.readdirSync(dir)) semua.push({ folder, f, n: fs.statSync(path.join(dir, f)).size });
}

const per = {};
for (const x of semua) {
  per[x.folder] = per[x.folder] || { jumlah: 0, n: 0 };
  per[x.folder].jumlah++;
  per[x.folder].n += x.n;
}
console.log('Per folder');
for (const [k, v] of Object.entries(per)) console.log(' ', k.padEnd(6), String(v.jumlah).padStart(3), 'file', kb(v.n));
console.log('  total ', String(semua.length).padStart(3), 'file', kb(semua.reduce((s, x) => s + x.n, 0)));

console.log('\nLima file terbesar');
for (const x of semua.sort((a, b) => b.n - a.n).slice(0, 5)) console.log(' ', kb(x.n), x.folder + '/' + x.f);
