// Vindt en bedient knoppen in een dashboard op hun tekst, zoals een bezoeker. Gebruikt door kijk.js en bedien.js.
const vind = async (p, naam) => {
  const re = new RegExp('^[^a-z]*' + naam.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?![a-z])', 'i');
  let l = p.getByRole('button', { name: re });
  for (const rol of ['link', 'tab', 'radio', 'option', 'menuitem']) l = l.or(p.getByRole(rol, { name: re }));
  for (const e of await l.all()) if (await e.isVisible() && (await e.boundingBox())?.width > 2) return e;
  return null;
};
const klik = async (p, naam) => {
  const e = await vind(p, naam);
  if (!e) return false;
  await e.click({ timeout: 4000 });
  await p.waitForTimeout(350);
  return true;
};
// Naar een onderdeel van het menu. Op de telefoon gaat zo nodig eerst het menu open.
const raakt = e => e.evaluate(n => { const x = n.getBoundingClientRect(), h = document.elementFromPoint(x.x + x.width / 2, x.y + x.height / 2); return x.right > 0 && x.left < innerWidth && (!h || n.contains(h) || h.contains(n)); });
const naar = async (p, naam) => {
  await p.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
  const e = await vind(p, naam);
  if (e && await raakt(e).catch(() => false)) { await e.click({ timeout: 4000 }); await p.waitForTimeout(700); return true; }
  const m = await vind(p, 'Menu') || await vind(p, 'Open menu') || await vind(p, 'Open het menu');
  if (m) { await m.click({ timeout: 4000 }); await p.waitForTimeout(600); }
  if (!await klik(p, naam)) return false;
  await p.waitForTimeout(700);
  return true;
};
module.exports = { vind, klik, naar };
