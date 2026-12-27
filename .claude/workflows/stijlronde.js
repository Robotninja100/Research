export const meta = {
  name: 'stijlronde',
  description: 'Maakt een ronde stijlproeven: per brief bouwt één Sonnet-agent een complete website',
  whenToUse: 'Als de briefs van een nieuwe ronde in design-lab/rondes/<ronde>/briefs klaarstaan',
  phases: [{ title: 'Bouwen', detail: 'één agent per stijlbrief', model: 'sonnet' }],
}
// args: { ronde: '01', ids: ['01-zwitsers', ...], beelden: '/pad/naar/scratchmap' }
const DNA = {
  type: 'object',
  required: ['klaar', 'palet', 'lettertypen', 'beweging', 'handtekening', 'zwak'],
  properties: {
    klaar: { type: 'boolean', description: 'Bestand staat er en is zelf bekeken op beeld' },
    palet: { type: 'array', items: { type: 'string' }, description: 'Gebruikte hoofdkleuren als hex met rol, bijvoorbeeld "#e30613 vlak"' },
    lettertypen: { type: 'array', items: { type: 'string' }, description: 'Lettertype met gewicht en grootste maat' },
    beweging: { type: 'array', items: { type: 'string' }, description: 'Elke beweging in enkele woorden' },
    handtekening: { type: 'string', description: 'Het ene beeld of idee dat blijft hangen, in één zin' },
    zwak: { type: 'string', description: 'Wat eerlijk gezegd nog niet goed is, of "niets"' },
  },
}
phase('Bouwen')
const uit = await parallel(args.ids.map(id => () => agent(
  `Bouw één stijlproef. Werk vanuit /home/user/Research.

1. Lees design-lab/opdracht.md: de vaste inhoud, eisen en werkwijze.
2. Lees design-lab/rondes/${args.ronde}/briefs/${id}.md: jouw stijl.
3. Schrijf de site naar design-lab/rondes/${args.ronde}/sites/${id}.html en verander geen enkel ander bestand in de repo.
4. Controleer met: node design-lab/kijk.js design-lab/rondes/${args.ronde}/sites/${id}.html ${args.beelden}/${id}

Bekijk de beelden zelf en verbeter tot het af is. Geef daarna de kenmerken van je ontwerp terug.`,
  { label: id, phase: 'Bouwen', model: 'sonnet', schema: DNA },
).then(r => r && { id, ...r })))
const goed = uit.filter(Boolean)
log(`${goed.length} van ${args.ids.length} sites klaar`)
return { klaar: goed, mislukt: args.ids.filter(id => !goed.some(g => g.id === id)) }
