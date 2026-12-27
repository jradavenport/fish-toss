// Measures how long a player waits for a clear shot. Run: node crowd-check.js
// Try other settings without editing the game: node crowd-check.js SPAWN_INTERVAL=1.2 CROWD_SPEED_MAX=70
//
// A "clear shot" is a throw that reaches the customer with CLEAR_SLACK pixels to spare on both
// sides of every passer-by, and that stays open for CLEAR_WINDOW seconds, so a person can really take it.
// MAX_BLOCKED=99 shows what the crowd would be like without relief.
'use strict';
const fs = require('fs'), path = require('path');
const CUSTOMERS = 3000, GIVE_UP = 40;

function load(overrides) {
  let src = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8').match(/<script>([\s\S]*)<\/script>/)[1];
  for (const [name, value] of Object.entries(overrides)) {
    const re = new RegExp(`\\b${name} = [^,;]+`);
    if (!re.test(src)) throw new Error('No such setting: ' + name);
    src = src.replace(re, `${name} = ${value}`);
  }
  const ctx = new Proxy({}, { get: () => () => {}, set: () => true });
  const canvas = { getContext: () => ctx, style: {} };
  const document = { getElementById: () => canvas, createElement: () => ({ getContext: () => ctx }), addEventListener() {} };
  return new Function('document', 'addEventListener', 'requestAnimationFrame', 'devicePixelRatio', 'innerWidth', 'innerHeight', 'Image', 'setTimeout',
    src + `;return { STEP, CUSTOMER_PATIENCE, CLEAR_WINDOW, shotIsClear, update,
      start(orders) { newGame(); hasThrown = true; score = ORDER_SCORES[orders - 1]; },
      serveOne() { removeCustomer(pick(customers)); },
      age(s) { for (const c of customers) c.patience = CUSTOMER_PATIENCE - s; },
      get crowd() { return crowd; } };`
  )(document, () => {}, () => {}, 1, 360, 640, class {}, () => {});
}

// orders: how many customers can be waiting at once. Any one of them having a clear shot counts.
function measure(overrides, orders = 1) {
  const G = load(overrides), waits = [];
  let people = 0, ticks = 0;
  G.start(orders);
  for (let n = 0; n < CUSTOMERS; n++) {
    G.serveOne();
    let t = 0, run = 0;
    while (t < GIVE_UP && run < G.CLEAR_WINDOW) {
      G.age(Math.min(t, G.CUSTOMER_PATIENCE - 0.1));           // keep them there so the full wait is seen
      G.update(G.STEP);
      t += G.STEP;
      run = G.shotIsClear() ? run + G.STEP : 0;
      people += G.crowd.length; ticks++;
    }
    waits.push(Math.max(0, t - run));
    for (let i = 0; i < 1 / G.STEP; i++) { G.age(0); G.update(G.STEP); }   // the throw itself
  }
  waits.sort((a, b) => a - b);
  const at = q => waits[Math.min(waits.length - 1, Math.floor(q * waits.length))].toFixed(1).padStart(6);
  const over = s => (100 * waits.filter(w => w > s).length / waits.length).toFixed(1).padStart(6) + '%';
  const mean = (waits.reduce((a, b) => a + b, 0) / waits.length).toFixed(2).padStart(6);
  return `${mean}s ${at(0.5)}s ${at(0.9)}s ${at(0.99)}s ${at(1)}s ${over(3)} ${over(G.CUSTOMER_PATIENCE)}   ${(people / ticks).toFixed(1)}`;
}

if (require.main === module) {
  const given = Object.fromEntries(process.argv.slice(2).map(a => a.split('=')));
  console.log('                       average typical  1in10  1in100  worst   >3s  >patience  people');
  for (const n of [1, 2, 3]) console.log(`${n} order${n > 1 ? 's' : ''} at once`.padEnd(22), measure(given, n));
  console.log('With 1 order at once:');
  for (const s of [0.6, 0.8, 1.0, 1.2, 1.5]) console.log(`SPAWN_INTERVAL=${s}`.padEnd(22), measure({ ...given, SPAWN_INTERVAL: s }));
}
