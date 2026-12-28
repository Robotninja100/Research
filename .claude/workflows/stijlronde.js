export const meta = {
  name: 'stijlronde',
  description: 'Maakt een ronde stijlproeven: per brief bouwt één Sonnet-agent een complete website',
  whenToUse: 'Als de briefs van een nieuwe ronde in design-lab/rondes/<ronde>/briefs klaarstaan',
  phases: [{ title: 'Bouwen', detail: 'één agent per stijlbrief', model: 'sonnet' }],
}
// args: { ronde: '03', onderwerp: 'bode', opdracht: 'opdracht.md', ids: ['01-vuurtoren', ...], beelden: '/pad/naar/scratchmap', indelingen: true, voorbeeld: '/pad/naar/beeld.png', tweelingen: [{ id, bron }] }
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
const map = `design-lab/rondes/${args.ronde}`
const controle = id => `Controleer met: node design-lab/kijk.js ${map}/sites/${id}.html ${args.beelden}/${id}`
const maak = (id, prompt) => agent(prompt, { label: id, phase: 'Bouwen', model: 'sonnet', schema: DNA })
  .then(r => r && { id, ...r })

const bouw = id => maak(id, `Bouw één stijlproef. Werk vanuit /home/user/Research.

1. Lees design-lab/${args.opdracht || 'opdracht.md'}: de eisen en de werkwijze.
2. Lees design-lab/onderwerpen/${args.onderwerp}.md: de vaste inhoud.
3. Lees ${map}/briefs/${id}.md: jouw stijl.${args.indelingen ? ` Lees ook ${map}/indelingen/${id}.md: de indeling die jij hebt gekozen. Werk hem beter uit, maar houd het hoofdidee overeind.` : ''}${args.voorbeeld ? ` Bekijk ook met Read het voorbeeld dat de opdrachtgever stuurde: ${args.voorbeeld}. Neem de opbouw over, niet de stijl.` : ''}
4. Schrijf de site naar ${map}/sites/${id}.html en verander geen enkel ander bestand in de repo. Hulpbestanden zet je in ${args.beelden}/${id}.
5. ${controle(id)}

Bekijk de beelden zelf en verbeter tot het af is. Geef daarna de kenmerken van je ontwerp terug.`)

// Een tweeling is een kopie met precies één verschil, zodat een ander oordeel maar één oorzaak kan hebben.
const verander = ({ id, bron }) => maak(id, `Maak een tweeling van een bestaande site voor een vergelijking. Werk vanuit /home/user/Research.

1. Kopieer ${map}/sites/${bron}.html naar ${map}/sites/${id}.html. Verander alleen die kopie.
2. Lees ${map}/briefs/${id}.md. Daar staat het ene verschil. Voer dat zorgvuldig door in de hele pagina, zodat het af is en niet als een omgezette kopie oogt.
3. Al het andere blijft precies gelijk: beeld, indeling, tekst, maten en beweging.
4. ${controle(id)}

Bekijk de beelden van beide sites en herstel wat door het verschil is misgegaan, zoals afbreking of leesbaarheid. Geef daarna de kenmerken terug.`)

const tweelingen = args.tweelingen || []
const uit = (await parallel(args.ids.map(id => async () => {
  const eerste = await bouw(id)
  if (!eerste) return [null]
  return [eerste, ...await parallel(tweelingen.filter(t => t.bron === id).map(t => () => verander(t)))]
}))).filter(Boolean).flat()
const alle = [...args.ids, ...tweelingen.map(t => t.id)]
const goed = uit.filter(Boolean)
log(`${goed.length} van ${alle.length} sites klaar`)
return { klaar: goed, mislukt: alle.filter(id => !goed.some(g => g.id === id)) }
