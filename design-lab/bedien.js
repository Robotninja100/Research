#!/usr/bin/env node
// Bedient alle sites van een ronde zoals een bezoeker: schuif, voorbeeld, vragen, formulier, mobiel menu.
// Gebruik: node design-lab/bedien.js 03 [van] [tot]     Draai twee helften naast elkaar als het snel moet.
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), os = require('os');
const [ronde, van = 0, tot = 99] = process.argv.slice(2);
const D = path.join(__dirname, 'rondes', ronde, 'sites');

// Wat er per onderwerp te bedienen valt.
const NAAM = JSON.parse(fs.readFileSync(path.join(D, '../plan.json'))).onderwerp || 'nocht';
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

const tekst = p => p.evaluate(() => document.body.innerText);
async function test(b, id) {
  const r = [], url = 'file://' + path.join(D, id + '.html');
  const c = await b.newContext({ viewport: { width: 1280, height: 850 }, reducedMotion: 'reduce' }), p = await c.newPage();
  p.setDefaultTimeout(5000);
  p.on('pageerror', e => r.push('scriptfout: ' + e.message));
  await p.goto(url, { timeout: 20000 }); await p.waitForTimeout(700);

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
  await c.close();

  const c2 = await b.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce', hasTouch: true }), m = await c2.newPage();
  m.setDefaultTimeout(5000);
  m.on('pageerror', e => r.push('scriptfout telefoon: ' + e.message));
  await m.goto(url, { timeout: 20000 }); await m.waitForTimeout(700);
  const link = () => m.evaluate(bron => [...document.querySelectorAll('a,button')].some(e => {
    if (e.closest('footer') || !new RegExp(bron, 'i').test(e.textContent)) return false;
    const x = e.getBoundingClientRect(), h = x.width && document.elementFromPoint(x.x + x.width / 2, x.y + x.height / 2);
    return !!h && (e.contains(h) || h.contains(e));
  }), T.menu.source);
  if (!await link()) {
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
