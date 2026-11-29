// คัดลอก Chart.js และ SheetJS จาก node_modules เข้าแอพ เพื่อให้ใช้งานออฟไลน์ได้
const fs = require('fs'), path = require('path');
const out = path.join(__dirname, '..', 'www', 'libs');
fs.mkdirSync(out, { recursive: true });
const pairs = [
  ['node_modules/chart.js/dist/chart.umd.js', 'chart.umd.js'],
  ['node_modules/xlsx/dist/xlsx.full.min.js', 'xlsx.full.min.js']
];
for (const [from, to] of pairs) {
  const src = path.join(__dirname, '..', from);
  if (!fs.existsSync(src)) { console.warn('ไม่พบ', from); continue; }
  fs.copyFileSync(src, path.join(out, to)); console.log('copied', to);
}
