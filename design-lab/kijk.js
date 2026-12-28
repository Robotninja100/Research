// Controle en schermbeelden van een stijlproef.
// Gebruik: node design-lab/kijk.js <bestand.html> <map voor beelden>
// Bij een ronde met dashboards klikt hij door de schermen in plaats van alleen te scrollen.
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');

const [bestand, uit] = process.argv.slice(2);
if (!bestand || !uit) { console.error('Gebruik: node kijk.js <bestand.html> <map>'); process.exit(1); }
fs.mkdirSync(uit, { recursive: true });
const url = 'file://' + path.resolve(bestand);
const TOEGESTAAN = ['fonts.googleapis.com', 'fonts.gstatic.com', 'cdnjs.cloudflare.com'];
const meldingen = new Set();
const plan = path.join(path.dirname(path.resolve(bestand)), '../plan.json');
const P = fs.existsSync(plan) ? JSON.parse(fs.readFileSync(plan)) : {};
const product = P.onderwerp === 'werkplek', dashboard = P.onderwerp === 'dashboard' || product;

async function open(browser, width, height) {
  const p = await browser.newPage({ viewport: { width, height } });
  p.on('pageerror', e => meldingen.add('Scriptfout: ' + e.message));
  p.on('console', m => m.type() === 'error' && meldingen.add('Console: ' + m.text().slice(0, 200)));
  p.on('request', r => {
    const u = new URL(r.url());
    if (u.protocol.startsWith('http') && !TOEGESTAAN.includes(u.hostname)) meldingen.add('Niet toegestane bron: ' + u.hostname);
  });
  await p.goto(url, { waitUntil: 'load' });
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(1500);
  // Een echte veegbeweging: een script kan ook schuiven waar een bezoeker dat niet kan.
  await p.mouse.move(width / 2, height / 2);
  await p.mouse.wheel(600, 0);
  await p.waitForTimeout(250);
  const over = await p.evaluate(() => {
    const x = scrollX, w = document.documentElement.clientWidth, weg = [];
    scrollTo({ left: 0, behavior: 'instant' });
    const t = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (t.nextNode()) {
      const e = t.currentNode.parentElement;
      if (!t.currentNode.data.trim() || /^(SCRIPT|STYLE|NOSCRIPT)$/.test(e.tagName) || e.closest('[aria-hidden=true],[hidden],svg')) continue;
      const r = document.createRange(); r.selectNodeContents(t.currentNode);
      const q = r.getBoundingClientRect();
      let n = e, schuift = false; // binnen een eigen schuifvak mag het uitsteken
      while (n && n !== document.body) { if (/auto|scroll/.test(getComputedStyle(n).overflowX) || n.clientWidth === 1) schuift = true; n = n.parentElement; } // 1px breed: alleen voor schermlezers
      if (q.width > 1 && !schuift && q.left < w && q.right > w + 2 && getComputedStyle(e).visibility !== 'hidden') weg.push(`"${t.currentNode.data.trim().slice(0, 24)}" ${Math.round(q.right - w)}px`);
    }
    return { x, weg: weg.slice(0, 5) };
  });
  if (over.x > 1) meldingen.add(`Schuift ${over.x}px zijwaarts op ${width}px`);
  if (over.weg.length) meldingen.add(`Tekst afgekapt op ${width}px: ${over.weg.join('; ')}`);
  return p;
}

async function reeks(p, aantal) {
  const beelden = [];
  const max = await p.evaluate(() => document.documentElement.scrollHeight - innerHeight);
  for (let i = 0; i < aantal; i++) {
    await p.evaluate(y => scrollTo({ top: y, behavior: 'instant' }), max * i / (aantal - 1));
    await p.waitForTimeout(800);
    beelden.push(await p.screenshot({ type: 'jpeg', quality: 82 }));
  }
  return beelden;
}

// Acht momenten van een dashboard, zoals iemand er doorheen klikt.
async function stappen(p, waar) {
  const { klik, naar, schuif } = require('./klik.js'), beelden = [];
  const foto = async () => { await p.waitForTimeout(1100); beelden.push(await p.screenshot({ type: 'jpeg', quality: 82 })); };
  const doe = async (wat, f) => { if (!await f().then(x => x !== false, () => false)) meldingen.add(`Lukt niet op ${waar}: ${wat}`); await foto(); };
  await foto();
  if (product) {
    await doe('klus Offerte voor familie Van Dam', () => klik(p, 'Offerte voor familie Van Dam'));
    await p.keyboard.press('Escape');
    await doe('onderdeel Wacht op jou', () => naar(p, 'Wacht op jou'));
    await doe('knop Terugsturen bij Factuur van Groothandel Meijer', async () => await klik(p, 'Terugsturen') || (await klik(p, 'Factuur van Groothandel Meijer') && await klik(p, 'Terugsturen')));
    await p.keyboard.press('Escape');
    await doe('onderdeel Afspraken', () => naar(p, 'Afspraken'));
    await doe('schuif Korting', () => schuif(p, 'Korting', 5));
    await doe('onderdeel Fouten', () => naar(p, 'Fouten'));
    await doe('onderdeel Verloop', () => naar(p, 'Verloop'));
    return beelden;
  }
  await p.evaluate(() => { for (const e of [document.scrollingElement, ...document.querySelectorAll('main,main *,section,div')]) if (e.scrollHeight > e.clientHeight + 40 && (e === document.scrollingElement || (e.clientHeight > innerHeight * .5 && /auto|scroll/.test(getComputedStyle(e).overflowY)))) { e.scrollTo({ top: e === document.scrollingElement ? innerHeight * .85 : e.clientHeight * .85, behavior: 'instant' }); break; } });
  await foto();
  await doe('knop 4 weken', async () => await naar(p, 'Overzicht') && await klik(p, '4 weken'));
  await doe('menu Taken', () => naar(p, 'Taken'));
  await doe('knop Niet doen', () => klik(p, 'Niet doen'));
  await doe('details van Offertes opstellen', async () => await klik(p, 'Alles') && await klik(p, 'Offertes opstellen'));
  await p.keyboard.press('Escape');
  await doe('menu Wacht op jou', () => naar(p, 'Wacht op jou'));
  await doe('knop Goedkeuren', () => klik(p, 'Goedkeuren'));
  return beelden;
}

// Is het echt een dashboard? Menu links, zoekveld boven, vier kaarten op een rij, drie grafieken in het eerste scherm.
async function geraamte(p) {
  const { vind } = require('./klik.js'), H = await p.evaluate(() => innerHeight), mis = m => meldingen.add('Geraamte: ' + m);
  const doos = async n => { const e = await vind(p, n); return e && e.boundingBox(); };
  const menu = await Promise.all(['Overzicht', 'Taken', 'Wacht op jou', 'Verkoop'].map(doos));
  if (menu.some(m => !m)) mis('niet alle menupunten zijn te zien (Overzicht, Taken, Wacht op jou, Verkoop)');
  else if (menu.some(m => m.x > 340) || menu.some((m, i) => i && m.y < menu[i - 1].y + 16)) mis('de menupunten staan niet onder elkaar aan de linkerkant');
  const zoek = await p.locator('input:visible').first().boundingBox().catch(() => null);
  if (!zoek || zoek.y > 160) mis('geen zoekveld in de balk bovenaan');
  const maten = s => p.locator(s).evaluateAll(l => l.map(e => e.getBoundingClientRect()).map(r => ({ y: r.top, h: r.height, b: r.bottom })));
  const feit = await maten('[data-feit]'), graf = await maten('[data-grafiek]');
  if (feit.length !== 4) mis(`${feit.length} kaarten met data-feit in plaats van 4`);
  else if (feit.some(f => Math.abs(f.y - feit[0].y) > 2 || Math.abs(f.h - feit[0].h) > 2)) mis('de vier kaarten staan niet op een rij of zijn niet even hoog');
  if (graf.length !== 3) mis(`${graf.length} kaarten met data-grafiek in plaats van 3`);
  else if (graf.some(g => g.b > H + 2)) mis(`een grafiek loopt tot ${Math.round(Math.max(...graf.map(g => g.b)))}px en valt buiten het eerste scherm van ${H}px`);
}

async function plak(browser, beelden, kolommen, breed, naar) {
  const p = await browser.newPage({ viewport: { width: kolommen * (breed + 12) + 12, height: 400 } });
  await p.setContent(`<body style="margin:12px;display:grid;gap:12px;background:#777;grid-template-columns:repeat(${kolommen},${breed}px)">` +
    beelden.map(b => `<img style="width:100%;display:block" src="data:image/jpeg;base64,${b.toString('base64')}">`).join(''));
  await p.waitForTimeout(200);
  await p.screenshot({ path: naar, fullPage: true });
  await p.close();
}

// Draait in de pagina: letters, kleine tekst, verborgen tekst en contrast.
function keur() {
  const uit = [], rgb = s => { const m = s.match(/[\d.]+/g).map(Number); return { c: m.slice(0, 3), a: m[3] ?? 1 }; };
  const lum = c => { const [r, g, b] = c.map(v => (v /= 255) <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4); return .2126 * r + .7152 * g + .0722 * b; };
  const geladen = new Set([...document.fonts].filter(f => f.status === 'loaded').map(f => f.family.replace(/["']/g, '')));
  const letters = new Set(), klein = new Set(), zwak = new Set(), weg = new Set();
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (w.nextNode()) {
    const t = w.currentNode.data.trim(), e = w.currentNode.parentElement;
    if (!t || /^(SCRIPT|STYLE|NOSCRIPT|TITLE|DESC|OPTION)$/i.test(e.tagName) || e.closest('details:not([open]),[hidden],[aria-hidden=true]')) continue;
    const s = getComputedStyle(e), r = e.getBoundingClientRect();
    if (s.display === 'none' || s.visibility === 'hidden' || !r.width) continue;
    letters.add(s.fontFamily.split(',')[0].replace(/["']/g, ''));
    const px = parseFloat(s.fontSize), kort = `"${t.slice(0, 28)}"`;
    if (px < 12.5 && !e.closest('svg')) klein.add(`${kort} ${px}px`);
    let o = 1, bg = null, onbekend = !!e.closest('svg');
    for (let n = e; n; n = n.parentElement) {
      const q = getComputedStyle(n); o *= q.opacity;
      if (!bg && !onbekend) { if (q.backgroundImage !== 'none') onbekend = true; else { const k = rgb(q.backgroundColor); if (k.a > .95) bg = k.c; else if (k.a > .05) onbekend = true; } }
    }
    if (o < .15) weg.add(kort);
    if (bg && !onbekend) {
      const a = lum(rgb(s.color).c), b = lum(bg), c = (Math.max(a, b) + .05) / (Math.min(a, b) + .05);
      if (c < (px >= 24 ? 3 : 4.5)) zwak.add(`${kort} ${c.toFixed(1)}:1`);
    }
  }
  const mist = [...letters].filter(f => !geladen.has(f));
  if (mist.length) uit.push('Lettertype niet geladen: ' + mist.join(', '));
  if (klein.size) uit.push('Kleine tekst: ' + [...klein].slice(0, 6).join('; '));
  if (weg.size) uit.push('Onzichtbare tekst na scrollen: ' + [...weg].slice(0, 6).join('; '));
  if (zwak.size) uit.push('Mogelijk te weinig contrast (kijk zelf na): ' + [...zwak].slice(0, 8).join('; '));
  return { uit, letters: [...letters] };
}

(async () => {
  const browser = await chromium.launch();
  // De drie schermmaten lopen tegelijk, dat scheelt de helft van de tijd.
  const bureau = async () => {
    const d = await open(browser, 1440, 900);
    await d.screenshot({ path: path.join(uit, 'bureau.png') });
    const beelden = dashboard ? await (async () => { await d.setViewportSize({ width: 1280, height: 1000 }); await d.waitForTimeout(500); if (P.geraamte) await geraamte(d); return stappen(d, 'computer'); })() : await reeks(d, 8);
    await plak(browser, beelden, 2, dashboard ? 900 : 720, path.join(uit, 'verloop.png'));
    return d.evaluate(keur);
  };
  const telefoon = async () => { const t = await open(browser, 390, 844); await plak(browser, dashboard ? await stappen(t, 'telefoon') : await reeks(t, 8), 4, 390, path.join(uit, 'telefoon.png')); };
  const breed = async () => { if (dashboard) await (await open(browser, 1920, 1080)).screenshot({ path: path.join(uit, 'breed.png') }); };
  const [k] = await Promise.all([bureau(), telefoon(), open(browser, 768, 1000), breed()]);
  k.uit.forEach(m => meldingen.add(m));
  await browser.close();
  console.log('Lettertypen: ' + k.letters.join(', '));
  console.log(`Grootte: ${Math.round(fs.statSync(bestand).size / 1024)} kB`);
  console.log(meldingen.size ? [...meldingen].map(x => '- ' + x).join('\n') : 'Geen meldingen.');
  console.log('Beelden: ' + ['bureau.png', 'verloop.png', 'telefoon.png', ...(dashboard ? ['breed.png'] : [])].map(f => path.join(uit, f)).join(' '));
})();
