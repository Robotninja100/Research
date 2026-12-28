export const meta = {
  name: 'indelingen',
  description: 'Laat per brief één Sonnet-agent drie indelingen schetsen, voordat er iets gebouwd wordt',
  whenToUse: 'Als de sites van een ronde zelf hun indeling mogen kiezen',
  phases: [{ title: 'Schetsen', detail: 'één agent per stijlbrief', model: 'sonnet' }],
}
// args: { ronde: '07', onderwerp: 'werkplek', opdracht: 'opdracht-product.md', ids: ['01-stapel', ...] }
const INDELING = {
  type: 'object',
  required: ['naam', 'idee', 'schets', 'onderdelen', 'klus', 'telefoon'],
  properties: {
    naam: { type: 'string', description: 'Korte naam voor de indeling' },
    idee: { type: 'string', description: 'Het hoofdidee in één of twee zinnen: wat staat waar, en waarom past dat bij deze stijl' },
    schets: { type: 'string', description: 'Het eerste scherm op 1280 bij 1000 pixels als ASCII-tekening van 20 tot 30 regels, met de maten van de vlakken in pixels en wat erin staat' },
    onderdelen: { type: 'string', description: 'Per onderdeel (Vandaag, Wacht op jou, Afspraken, Fouten, Verloop): waar het zit en hoe het eruitziet, elk in één of twee zinnen' },
    klus: { type: 'string', description: 'Wat er gebeurt als je op een klus klikt, en hoe het stuk en de stappen dan staan' },
    telefoon: { type: 'string', description: 'Hoe het hoofdidee overeind blijft op 390 pixels' },
  },
}
const SCHEMA = {
  type: 'object',
  required: ['indelingen', 'voorkeur', 'waarom'],
  properties: {
    indelingen: { type: 'array', minItems: 3, maxItems: 3, items: INDELING },
    voorkeur: { type: 'integer', minimum: 1, maximum: 3 },
    waarom: { type: 'string', description: 'Waarom deze je voorkeur heeft, in één of twee zinnen' },
  },
}
phase('Schetsen')
const uit = await parallel(args.ids.map(id => () => agent(`Bedenk de indeling van een softwareproduct. Je bouwt nog niets en schrijft geen bestanden. Werk vanuit /home/user/Research.

1. Lees design-lab/${args.opdracht}: de eisen.
2. Lees design-lab/onderwerpen/${args.onderwerp}.md en design-lab/onderwerpen/${args.onderwerp}.json: de inhoud.
3. Lees design-lab/rondes/${args.ronde}/briefs/${id}.md: jouw stijl, en wat daarin genoemd wordt.

Schets drie indelingen die echt van elkaar verschillen: een ander hoofdidee, niet dezelfde vlakken op een andere plek. Alle drie horen bij jouw stijl en bij wat daar centraal staat.

Negentien andere ontwerpers krijgen dezelfde inhoud met een andere stijl. De meesten tekenen vanzelf hetzelfde: een menu links, een lijst in het midden en een paneel met details rechts. Hooguit één van je drie mag daarop lijken. Denk aan de navigatie (die hoeft niet links en hoeft geen menu te zijn), aan wat het grootst is, aan hoe een klus opengaat en aan hoe de vijf onderdelen samenhangen. Het moet wel meteen duidelijk software zijn waar je elke dag mee werkt, en rustig blijven.

Wees precies: echte maten, echte teksten uit de gegevens. Kies daarna je voorkeur.`, { label: id, phase: 'Schetsen', model: 'sonnet', schema: SCHEMA }).then(r => r && { id, ...r })))
const goed = uit.filter(Boolean)
log(`${goed.length} van ${args.ids.length} geschetst`)
return goed
