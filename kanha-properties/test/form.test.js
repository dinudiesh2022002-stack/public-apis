const { chromium, devices } = require('playwright');
const assert = require('assert');
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext(devices['iPhone 13']);
  const p = await ctx.newPage();
  await p.route(/wa\.me|google|gstatic/, r => r.abort());
  await p.addInitScript(() => { window.__opened = []; window.open = (u) => { window.__opened.push(u); }; });
  await p.goto('http://localhost:8765/');
  // hero finder (run: python3 -m http.server 8765 inside kanha-properties, then node test/form.test.js)
  await p.selectOption('select[name=intent]', 'Sell');
  await p.selectOption('select[name=type]', 'Shop / Showroom');
  await p.click('#enquire button');
  // contact form: empty -> error, then valid
  await p.click('#contact button');
  const err1 = await p.textContent('#formErr');
  await p.fill('input[name=name]', 'Ravi');
  await p.fill('input[name=phone]', '98765 43210');
  await p.fill('textarea[name=msg]', '2 BHK chahiye');
  await p.click('#contact button');
  const opened = await p.evaluate(() => window.__opened.map(decodeURIComponent));
  const mail = await p.getAttribute('#mailAlt', 'href');
  const card = await p.getAttribute('.card', 'href');
  // menu
  await p.click('#burger'); const open = await p.getAttribute('#burger', 'aria-expanded');
  console.log({ err1, opened, card: decodeURIComponent(card), mailHasName: decodeURIComponent(mail).includes('Ravi'), menuOpen: open });
  assert(err1.includes('name')); assert(opened.length === 2);
  assert(opened[0].includes('I want to: Sell') && opened[0].includes('Shop / Showroom') && opened[0].startsWith('https://wa.me/919414015140'));
  assert(opened[1].includes('Name: Ravi') && opened[1].includes('98765 43210'));
  assert(open === 'true');
  console.log('ALL CHECKS PASSED');
  await b.close();
})().catch(e => { console.error('FAIL', e.message); process.exit(1); });
