#!/usr/bin/env node
// Bedient alle sites van een ronde zoals een bezoeker: schuif, voorbeeld, vragen, formulier, mobiel menu.
// Bij dashboards: periode, zoeken, filteren, details, pauzeren en goedkeuren.
// Gebruik: node design-lab/bedien.js 03 [van] [tot]     Draai twee helften naast elkaar als het snel moet.
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), os = require('os');
const [ronde, van = 0, tot = 99] = process.argv.slice(2);
const D = path.join(__dirname, 'rondes', ronde, 'sites');

// Wat er per onderwerp te bedienen valt.
const PLAN = JSON.parse(fs.readFileSync(path.join(D, '../plan.json')));
const NAAM = PLAN.onderwerp || 'nocht';
const T = {
  advies: {
    schuif: [[1, 'Kennismaking'], [7, 'Kennismaking'], [8, 'AI-audit'], [40, 'AI-audit'], [41, 'Samen bouwen'], [80, 'Samen bouwen']], uitkomst: /(Kennismaking|AI-audit|Samen bouwen)/gi,
    vraag: 'Wat gebeurt er met onze gegevens?', antwoord: 'Die blijven in jullie eigen systemen', veld: 'naam@voorbeeld.nl', knop: /kies een moment/i, menu: /^\s*Diensten\s*$/i,
    keuzes: [['Klachten afhandelen', 'Een boze klant wil een mens spreken'], ['Facturen controleren', 'Eerst moeten alle leveranciers'], ['Offertes maken', 'De gegevens staan al klaar']],
  },
  bode: {
    schuif: [[5, 'Solo'], [14, 'Solo'], [15, 'Team'], [75, 'Team'], [76, 'Bedrijf'], [250, 'Bedrijf']], uitkomst: /Bode\s*(Solo|Team|Bedrijf)/gi,
    vraag: 'Waar blijven mijn gegevens?', antwoord: 'Op servers in Nederland', veld: 'naam@voorbeeld.nl', knop: /begin vandaag/i, menu: /^\s*Abonnementen\s*$/i,
    voorbeeld: true,
  },
  nocht: {
    schuif: [[1500, '5'], [2900, '5'], [3000, '10'], [5000, '10'], [5100, '15'], [8000, '15']], uitkomst: /Nocht\s*(15|10|5)\b/gi,
    vraag: 'Hoe lang duurt het plaatsen?', antwoord: 'Een monteur sluit', veld: '8011 AB', knop: /kies een dag/i, menu: /^\s*Modellen\s*$/i,
  },
}[NAAM];

// Een dashboard: periode, zoeken, filteren, details, pauzeren, goedkeuren en ongedaan maken.
async function testDashboard(p, r) {
  const { klik, naar } = require('./klik.js');
  const heeft = async (wat, naam) => { await p.waitForTimeout(700); if (!(await p.evaluate(() => document.body.innerText)).replace(/\s+/g, ' ').toLowerCase().includes(wat.toLowerCase())) r.push(naam + `: "${wat}" niet te zien`); };
  const doe = async (f, wat) => { if (!await f.catch(() => false)) r.push(wat + ' lukt niet'); };
  // Een getal kan los staan van zijn eenheid. Zoek daarom het kleinste blok rond de tekst waar een getal in staat.
  const bij = (tekst, soort) => p.evaluate(([tekst, soort]) => {
    const uit = [];
    for (const e of document.querySelectorAll('body *')) {
      if (/^(SCRIPT|STYLE)$/.test(e.tagName) || !e.checkVisibility() || !e.textContent.toLowerCase().includes(tekst) || [...e.children].some(c => c.textContent.toLowerCase().includes(tekst))) continue;
      let n = e; for (let i = 0; i < 4 && n && !/\d/.test(n.innerText ?? n.textContent); i++) n = n.parentElement;
      if (n) uit.push(...((n.innerText ?? n.textContent).match(/\d+/g) || []));
    }
    return uit;
  }, [tekst.toLowerCase(), soort]);

  await heeft('Kwint Installaties', 'kop'); await heeft('Sanne Kwint', 'kop'); await heeft('650', 'feit'); await heeft('95', 'feit');
  await doe(klik(p, '4 weken'), 'knop 4 weken'); await heeft('96', '4 weken');
  await doe(klik(p, '12 weken'), 'knop 12 weken'); await heeft('182', '12 weken');
  if (PLAN.geraamte) { // menu aan de zijkant met afdelingen, en een zoekveld dat vanaf elk scherm werkt
    await doe(naar(p, 'Verkoop'), 'menu Verkoop'); await heeft('8 taken', 'afdeling Verkoop');
    await doe(naar(p, 'Overzicht'), 'menu Overzicht');
    const z = p.locator('input:visible').first();
    await z.fill('ketel').catch(() => r.push('zoekveld in de balk niet te vinden')); await heeft('Ketels keuren', 'zoeken vanaf het overzicht');
    await p.locator('input:visible').first().fill('').catch(() => {});
  }
  await doe(naar(p, 'Taken'), 'menu Taken');
  for (const [k, t] of [['Niet doen', '17 taken'], ['Later', '12 taken'], ['In bouw', '3 taken'], ['Draait', '6 taken'], ['Alles', '38 taken']]) { await doe(klik(p, k), 'filter ' + k); await heeft(t, 'filter ' + k); }
  const zoek = p.locator('input:not([type=range]):not([type=checkbox]):not([type=radio]):visible').first();
  await zoek.fill('ketel').catch(() => r.push('zoekveld niet te vinden')); await heeft('1 taak', 'zoeken'); await heeft('Ketels keuren', 'zoeken');
  await doe(klik(p, 'Ketels keuren'), 'taak Ketels keuren'); await heeft('Dat mag alleen een erkende monteur', 'details');
  await p.keyboard.press('Escape'); await p.waitForTimeout(400);
  if (!await zoek.isVisible().catch(() => false)) await naar(p, 'Taken').catch(() => {});
  await zoek.fill('zzzz').catch(() => {}); await heeft('Geen taak gevonden', 'zoeken');
  await zoek.fill('').catch(() => {});
  await doe(klik(p, 'Offertes opstellen'), 'taak Offertes opstellen'); await heeft('De gegevens staan al klaar', 'details');
  await doe(klik(p, 'Pauzeren'), 'knop Pauzeren'); await heeft('Gepauzeerd', 'pauzeren'); await heeft('Hervatten', 'pauzeren');
  await p.keyboard.press('Escape'); await p.waitForTimeout(400);
  if (!(await bij('verwacht volgende week')).includes('19')) { await naar(p, 'Overzicht').catch(() => {}); if (!(await bij('verwacht volgende week')).includes('19')) r.push('Verwacht volgende week wordt geen 19'); }
  await doe(naar(p, 'Wacht op jou'), 'menu Wacht op jou'); await heeft('Mail van mevrouw Dijkstra', 'wacht op jou');
  await doe(klik(p, 'Goedkeuren'), 'knop Goedkeuren'); await heeft('Goedgekeurd', 'goedkeuren');
  if (!(await bij('wacht op jou')).includes('2')) r.push('aantal dat wacht wordt geen 2');
  await doe(klik(p, 'Ongedaan maken'), 'knop Ongedaan maken'); await p.waitForTimeout(900);
  if (!(await bij('wacht op jou')).includes('3')) r.push('ongedaan maken: aantal wordt geen 3');
  await doe(klik(p, 'Afwijzen'), 'knop Afwijzen'); await heeft('Afgewezen', 'afwijzen');
  await doe(klik(p, 'Ik bel zelf'), 'knop Ik bel zelf'); await heeft('Jij belt', 'bellen');
  await doe(klik(p, 'Goedkeuren'), 'tweede keer Goedkeuren'); await heeft('Niets wacht op jou', 'alles klaar');
}

const tekst = p => p.evaluate(() => document.body.innerText);
async function testSite(p, r) {
  const rg = p.locator('input[type=range]').first();
  if (!await rg.count()) r.push('geen schuif');
  else {
    const beeld = {};
    for (const [v, m] of T.schuif) {
      await rg.evaluate((e, v) => { e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })); }, v);
      await p.waitForTimeout(350);
      const [namen, html] = await rg.evaluate((e, bron) => {
        const re = new RegExp(bron, 'gi'); let n = e, s = '';
        for (let i = 0; i < 7 && n.parentElement; i++) { n = n.parentElement; s = n.innerText + ' ' + n.textContent; if (s.match(re)) break; }
        return [[...s.matchAll(re)].map(x => x[1]), [...document.querySelectorAll('body *')].map(x => (x.getAttribute('class') || '') + (x.getAttribute('aria-current') || '') + (x.children.length ? '' : x.textContent)).join('|')];
      }, T.uitkomst.source);
      const set = [...new Set(namen.map(x => x.toLowerCase()))];
      if (!set.includes(m.toLowerCase())) r.push(`schuif ${v}: ${set.join('/') || 'niets'}, verwacht ${m}`);
      (beeld[m] = beeld[m] || []).push(html);
    }
    const [a, z] = [T.schuif[0][1], T.schuif[2][1]];
    if (beeld[a][0] === beeld[z][0]) r.push('schuif verandert niets op de pagina');
  }

  if (T.voorbeeld) {
    const open = () => p.evaluate(() => [...document.querySelectorAll('textarea,[contenteditable=true],[contenteditable=""],[contenteditable=plaintext-only],input[type=text]')].some(e => !e.readOnly && !e.disabled && e.checkVisibility() && /Karin/.test(e.value || e.textContent)));
    await p.getByRole('button', { name: /^[^a-z]*aanpassen/i }).first().click().catch(() => r.push('Aanpassen niet klikbaar'));
    await p.waitForTimeout(600);
    if (!await open()) r.push('Aanpassen: tekst is niet te veranderen');
    const voor = (await tekst(p)).match(/verstuurd/gi)?.length || 0;
    await p.getByRole('button', { name: /^[^a-z]*verstuur|^[^a-z]*versturen/i }).first().click().catch(() => r.push('Versturen niet klikbaar'));
    await p.waitForTimeout(2500);
    if (((await tekst(p)).match(/verstuurd/gi)?.length || 0) <= voor) r.push('Versturen: geen zichtbaar Verstuurd');
  }

  for (const [naam, reden] of T.keuzes || []) {
    const re = new RegExp('^[^a-z]*' + naam, 'i');
    await p.getByRole('button', { name: re }).or(p.getByRole('tab', { name: re })).or(p.getByRole('radio', { name: re })).first().click().catch(() => r.push(`keuze "${naam}" niet klikbaar`));
    await p.waitForTimeout(700);
    if (!(await tekst(p)).toLowerCase().includes(reden.toLowerCase())) r.push(`keuze "${naam}": reden niet te zien`);
  }

  const antwoord = p.getByText(T.antwoord).first();
  const zicht = () => antwoord.evaluate(e => {
    const x = e.getBoundingClientRect(); let n = e;
    while (n && n !== document.body) { const s = getComputedStyle(n); if (s.display === 'none' || s.visibility === 'hidden' || +s.opacity < .1 || (s.overflow !== 'visible' && n.clientHeight < 4)) return false; n = n.parentElement; }
    return x.height > 4 && e.checkVisibility();
  }).catch(() => false);
  const voor = await zicht();
  await p.getByText(T.vraag).first().click().catch(() => r.push('vraag niet klikbaar'));
  await p.waitForTimeout(900);
  if (voor === await zicht()) r.push('vraag klapt niet ' + (voor ? 'dicht' : 'open'));

  await p.locator('input:not([type=range]):not([type=checkbox]):not([type=radio]):visible').last().fill(T.veld).catch(() => r.push('veld niet in te vullen'));
  const t0 = await tekst(p);
  await p.getByRole('button', { name: T.knop }).first().click().catch(() => r.push('formulierknop niet klikbaar'));
  await p.waitForTimeout(900);
  if (await tekst(p) === t0) r.push('formulier: geen zichtbare bevestiging');
}

async function test(b, id) {
  const dash = NAAM === 'dashboard';
  const r = [], url = 'file://' + path.join(D, id + '.html');
  const c = await b.newContext({ viewport: { width: 1280, height: 850 }, reducedMotion: 'reduce' }), p = await c.newPage();
  p.setDefaultTimeout(5000);
  p.on('pageerror', e => r.push('scriptfout: ' + e.message));
  await p.goto(url, { timeout: 20000 }); await p.waitForTimeout(700);

  if (dash) await testDashboard(p, r); else await testSite(p, r);
  await c.close();

  const c2 = await b.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce', hasTouch: true }), m = await c2.newPage();
  m.setDefaultTimeout(5000);
  m.on('pageerror', e => r.push('scriptfout telefoon: ' + e.message));
  await m.goto(url, { timeout: 20000 }); await m.waitForTimeout(700);
  if (dash) {
    const { naar, klik } = require('./klik.js');
    for (const n of ['Taken', 'Wacht op jou', 'Overzicht']) if (!await naar(m, n).catch(() => false)) r.push('telefoon: menu ' + n + ' lukt niet');
    if (!await klik(m, '4 weken').catch(() => false)) r.push('telefoon: knop 4 weken lukt niet');
  }
  const link = () => m.evaluate(bron => [...document.querySelectorAll('a,button')].some(e => {
    if (e.closest('footer') || !new RegExp(bron, 'i').test(e.textContent)) return false;
    const x = e.getBoundingClientRect(), h = x.width && document.elementFromPoint(x.x + x.width / 2, x.y + x.height / 2);
    return !!h && (e.contains(h) || h.contains(e));
  }), T?.menu.source);
  if (!dash && !await link()) {
    const knop = m.getByRole('button', { name: /menu/i }).or(m.locator('summary', { hasText: /menu/i })).first();
    if (!await knop.count()) r.push('geen menuknop');
    else { await knop.click().catch(() => r.push('menuknop niet klikbaar')); await m.waitForTimeout(700); if (!await link()) r.push('menu opent niet zichtbaar'); }
  }
  const loopt = await m.evaluate(() => document.getAnimations().filter(a => a.playState === 'running').length);
  if (loopt) r.push(`${loopt} animaties lopen door bij verminderde beweging`);
  await c2.close();

  // De kijkwijzer toont elke site in een afgeschermd kader.
  const k = await b.newPage(), tmp = path.join(os.tmpdir(), `kader-${process.pid}-${id}.html`);
  k.on('pageerror', e => r.push('scriptfout in kader: ' + e.message));
  fs.writeFileSync(tmp, `<iframe sandbox="allow-scripts allow-forms" style="width:1200px;height:800px" src="${url}"></iframe>`);
  await k.goto('file://' + tmp); await k.waitForTimeout(900); await k.close(); fs.unlinkSync(tmp);
  return `${id}: ${r.length ? r.join(' | ') : 'goed'}`;
}

(async () => {
  const b = await chromium.launch(), uit = [];
  const rij = fs.readdirSync(D).filter(f => f.endsWith('.html')).sort().slice(+van, +tot).map(f => f.slice(0, -5));
  await Promise.all([1, 2].map(async () => { while (rij.length) { const id = rij.shift(); uit.push(await test(b, id).catch(e => `${id}: MISLUKT ${e.message.slice(0, 150)}`)); } }));
  console.log(uit.sort().join('\n')); await b.close();
})();
