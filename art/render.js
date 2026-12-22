// renders svg/<prefix>*.svg -> out/*.png (transparent)
const { chromium } = require('/opt/node22/lib/node_modules/playwright'); const fs = require('fs'), path = require('path');
(async () => { const D = __dirname, pre = process.argv.slice(2); const fsn = fs.readdirSync(D + '/svg').filter(f => f.endsWith('.svg') && (!pre.length || pre.some(p => f.startsWith(p))));
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--allow-file-access-from-files'] }); let k = 0;
  await Promise.all([0, 1, 2, 3].map(async () => { const p = await b.newPage(); while (k < fsn.length) { const f = fsn[k++]; const t = fs.readFileSync(D + '/svg/' + f, 'utf8'); const [, w, h] = t.match(/width="([\d.]+)" height="([\d.]+)"/); await p.setViewportSize({ width: Math.round(w), height: Math.round(h) }); await p.goto('about:blank'); await p.setContent('<body style="margin:0;background:transparent">' + t.replace('<svg ', '<svg style="display:block" ')); await p.screenshot({ path: D + '/out/' + f.replace('.svg', '.png'), omitBackground: true }); } }));
  await b.close(); })();
