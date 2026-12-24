import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { homesHeated } from '../web/js/model.js';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const data = JSON.parse(fs.readFileSync(path.join(root, 'web/data/study.json'), 'utf8'));
const rows = data.climates.map(c=>({ ...c, ...homesHeated(50, 0.8, c.kw_home) }));
fs.writeFileSync(path.join(root, 'results/results.csv'), ['climate,kw_home,heat_mw,homes_heated', ...rows.map(r=>`${r.id},${r.kw_home},${r.totalHeatMw.toFixed(1)},${r.homes}`)].join('\n') + '\n');
fs.writeFileSync(path.join(root, 'results/RESULTS.md'), [
  '# Results — Data-Centre Waste-Heat Homes Match', '',
  `Nearly 100% of server electricity ends up as heat. Capturing **80% of a 50 MW IT campus** through a COP 4.5 district booster delivers **${rows[1].totalHeatMw.toFixed(1)} MWth** — heating **${rows[1].homes.toLocaleString()} insulated Nordic apartments** (or **${rows[2].homes.toLocaleString()} Canadian winter houses**).`, '',
  '## What This Calculation Cannot Say',
  '- Summer heat demand drops sharply in cooling-dominated cities, requiring seasonal storage or dumping.',
  '- Retrofitting district-heating pipes through dense old streets often costs more than the heat pump itself.', ''
].join('\n'));
console.log('Wrote data centre waste heat results');
