// Menghitung kontras warna dari style.css dengan rumus WCAG 2.
// Jalankan: node alat/kontras.js
const fs = require('fs');
const path = require('path');

const css = fs.readFileSync(path.join(__dirname, '..', 'style.css'), 'utf8');
const warna = {};
for (const [, nama, nilai] of css.matchAll(/--([\w-]+):\s*(#[0-9a-fA-F]{6})\b/g)) if (!warna[nama]) warna[nama] = nilai;

function terang(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function kontras(a, b) {
  const [x, y] = [terang(a), terang(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
}

const pasangan = [
  ['Teks di kertas', 'ink', 'paper'],
  ['Teks tambahan di kertas', 'ink-soft', 'paper'],
  ['Cap merah di kertas', 'red', 'paper'],
  ['Cap merah di latar gelap', 'red', 'desk'],
  ['Tautan di kertas', 'blue', 'paper'],
  ['Kertas di latar gelap', 'paper', 'desk'],
  ['Kertas di tombol gelap', 'paper', 'desk-2'],
  ['Kertas di tombol merah', 'paper', 'red']
];

if (require.main === module) {
  for (const [nama, depan, belakang] of pasangan) {
    const k = kontras(warna[depan], warna[belakang]);
    const nilai = k >= 4.5 ? 'lolos' : k >= 3 ? 'hanya untuk teks besar' : 'kurang';
    console.log(nama.padEnd(28), k.toFixed(2).padStart(5), nilai);
  }
}
module.exports = { kontras, warna };
