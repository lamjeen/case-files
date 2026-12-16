// Membuat dokumen alur Case A dari data game.
// Jalankan: node alat/alur-kasus.js > docs/ALUR-CASE-A.md
const { muat } = require('../tests/muat-kasus');

const { A } = muat();
const jenis = { place: 'Lokasi', interview: 'Interview', record: 'Arsip', lab: 'Lab', mini: 'Mini-game', custom: 'Khusus' };
const baris = [];
const tulis = (s = '') => baris.push(s);

tulis(`# Alur Case A: ${A.title}`);
tulis();
tulis('> Berisi spoiler. Dibuat otomatis oleh `alat/alur-kasus.js`, jangan diedit langsung.');
tulis();
tulis(`${A.days} hari, ${A.ap} poin aksi per hari, sidang terbuka mulai Day ${A.courtFrom}.`);

for (let h = 1; h <= A.days; h++) {
  const aksi = A.actions.filter((a) => a.day === h);
  tulis(`\n## Day ${h}${A.dayInfo[h] && A.dayInfo[h].date ? ' · ' + A.dayInfo[h].date : ''}\n`);
  if (!aksi.length) { tulis('Tidak ada aksi baru.'); continue; }
  tulis('| Aksi baru | Jenis | Biaya |');
  tulis('| --- | --- | --- |');
  for (const a of aksi) tulis(`| ${a.label} | ${jenis[a.type] || a.type} | ${a.cost ? a.cost + ' AP' : 'Gratis'} |`);
}

tulis('\n## Deduksi\n');
tulis('| Deduksi | Pasangan kartu | Kegunaan |');
tulis('| --- | --- | --- |');
for (const d of A.deds) {
  const p = d.pairs ? [...d.pairs].map((x) => x.join(' + ')).join(', ') : 'Otomatis dari aksi';
  tulis(`| ${d.id} ${d.name} | ${p} | ${d.forWhat} |`);
}
console.log(baris.join('\n'));
