---
name: stijlronde
description: Verwerkt de oordelen over de stijlproeven in design-lab en maakt een nieuwe ronde van twintig websites. Gebruik bij "volgende ronde", "ik heb ze beoordeeld", "nieuwe batch" of als de gebruiker in de chat zegt wat er mooi of niet mooi is aan een stijlproef.
---

# Stijlronde

Doel: leren wat de opdrachtgever mooi vindt, tot één stijl zo goed is dat we er een designsysteem van maken. Werk vanuit de hoofdmap van de repo. Ronde `NN` is de ronde die net is beoordeeld, `MM` is de nieuwe.

Kijkwijzer: https://claude.ai/artifact/WbfVzE1wf269E4hG72a9TV (slug `efb00920-122c-44c6-9a97-b2f51d51cbd8`)

## 1. Oordelen ophalen
- Lees de collectie `oordelen` van de kijkwijzer met `db_list`. Per site: `cijfer` voor het geheel en `kleurCijfer`, `letterCijfer`, `bewegingCijfer`, `indelingCijfer` en `beeldCijfer`, elk van 0 (lelijk) tot 5 (prachtig), en `tekst`. Ronde 1 en 2 hadden nog duimen: `kleur`, `letter` enzovoort met -1 of 1.
- Neem ook mee wat in de chat is gezegd. Bewaar alles in `design-lab/rondes/NN/oordelen.json`, met per site `site`, `cijfer`, `kleur`, `letter`, `beweging`, `indeling`, `beeld` en `tekst`.
- Zijn er sites zonder oordeel, ga dan door met wat er is. Leid niets af uit een ontbrekend oordeel.

## 2. Voorspelling nakijken
- Draai `python3 design-lab/score.py NN`. Die vergelijkt `voorspelling.json` met `oordelen.json`, voor het geheel en per onderdeel.
- Kijk vooral naar de volgorde: hoe vaak wees de voorspelling van twee sites de mooiste aan? Gokken geeft 50 procent. Let op de regel zonder tegenproeven: die laat zien of je ook weet wat mooi van prachtig scheidt. Precies goede cijfers zeggen weinig als bijna alles een 4 krijgt. Zet de uitkomst in de tabel van `smaakprofiel.md`.
- Een misser is het nuttigste van de ronde. Zoek uit welke aanname fout was en pas die aan.

## 3. Smaakprofiel bijwerken
- Bekijk eerst de beelden van alle sites met 1, 2, 4 of 5. Kijk naar wat er echt te zien is, niet alleen naar de brief.
- Woorden wegen zwaarder dan cijfers. Een oordeel per onderdeel weegt zwaarder dan het totaal.
- Scheid stijl van uitvoering. "De tekst valt eroverheen" is een fout, geen smaak.
- "Zeker" vraagt minstens drie sites die hetzelfde zeggen en geen tegenvoorbeeld. Noem altijd de sites.

## 4. Terugkoppelen
Vertel in de chat in een paar zinnen wat je hebt begrepen en wat je verraste. Vraag niet om goedkeuring, maar pas het aan als de opdrachtgever het verbetert.

## 5. Nieuwe ronde ontwerpen
Maak `rondes/MM/plan.json` en twintig briefs, in dezelfde vorm als ronde 01:

| Aantal | Soort | Wat |
|---|---|---|
| 8 | bouwen | In de richting die volgens het smaakprofiel klopt. Geen kopieën: elke site heeft een eigen idee. Eén ervan mag een tweeling zijn: een kopie van een andere site uit de ronde met precies één verschil |
| 8 | nieuw | Een stijl die in geen enkele eerdere ronde zat, ook als hij niet uit het smaakprofiel volgt. De opdrachtgever wil blijven ontdekken |
| 4 | tegenproef | Gaat bewust tegen het smaakprofiel in, om te testen of we hetzelfde denken |

- Kijk ook naar de onderdelen die nog nooit een 5 kregen en geef daar in de briefs extra aandacht aan.
- De inhoud staat in `design-lab/onderwerpen/`. Alle twintig sites in een ronde hebben hetzelfde onderwerp. Vraagt de opdrachtgever een ander onderwerp, maak dan een nieuw bestand en voeg het toe aan `T` in `bedien.js`.
- Een tegenproef is net zo goed gemaakt als de rest. Alleen de stijl gaat tegen de smaak in, anders test je de kwaliteit en niet de smaak. De agent weet niet dat het een tegenproef is.
- Zet de tegenproeven op willekeurige plekken en geef elke site een neutrale naam.
- Schrijf vóór het bouwen `rondes/MM/voorspelling.json`: per site `soort`, `cijfer`, `kleur`, `letter`, `beweging`, `indeling`, `beeld` en `waarom`. Commit dit bestand voordat de opdrachtgever de ronde ziet, zodat het niet achteraf is aangepast.
- Zeg wel dat er tegenproeven in zitten, maar niet welke. Dat vertel je pas na het beoordelen.

- **Vrije indeling.** Wil de opdrachtgever dat de sites zelf hun indeling kiezen, zet dan in de brief alleen de stijl en waar het om draait. Start daarna de workflow `indelingen` met `{ ronde, onderwerp, opdracht, ids }`. Elke agent schetst er drie. Kies per site de voorkeur van de agent, behalve als twee sites daardoor op elkaar lijken: neem dan bij een van de twee een andere schets van diezelfde agent. Zet de keuze in `rondes/MM/indelingen/<id>.md` en doe daarna pas de voorspelling.

## 6. Bouwen en controleren
- Schrijf wat de opdrachtgever mooi vindt in `rondes/MM/richting.md` en verwijs ernaar in de briefs, behalve in die van de tegenproeven.
- Start de workflow `stijlronde` met `{ ronde: 'MM', onderwerp: '...', ids: [...], beelden: '<scratchmap>', tweelingen: [{ id, bron }] }`. Is het onderwerp een scherm om mee te werken, geef dan ook `opdracht` mee, bijvoorbeeld `'opdracht-product.md'`. Zijn er indelingen gekozen, geef dan `indelingen: true` mee. Een tweeling staat niet in `ids`. Zijn brief beschrijft het ene verschil.
- Stuurde de opdrachtgever een voorbeeldbeeld, geef het pad dan mee als `voorbeeld`. Zet het niet in de repo als het van een ander is.
- Er zijn twee soorten schermen. Onderwerp `dashboard` met `opdracht-dashboard.md` heeft een vast geraamte. Zet `geraamte` in `plan.json`, dan controleren `kijk.js` en `bedien.js` dat ook. In ronde 6 vond de opdrachtgever dat te veel hetzelfde. Onderwerp `werkplek` met `opdracht-product.md` heeft een vrije indeling en rijkere inhoud.
- `bedien.js MM van tot` draait een deel van de ronde. Draai vier delen naast elkaar, dat scheelt minuten.
- Draai `node design-lab/kijk.js` per site en `node design-lab/bedien.js MM` voor de hele ronde. Bekijk zelf van elke site de beelden. Laat alleen echte fouten herstellen (overlap, afgesneden tekst, leeg beeld), niet de stijl.
- De kijkwijzer toont een site op een laptop op 1280 bij ongeveer 1024 pixels, verkleind. Bekijk elk onderdeel van elke site op die maat, en daarna op 1280 bij 720 en op 1024 breed: daar gaan kaarten over elkaar heen vallen.
- Zet per site een schermbeeld van 960 pixels breed in `rondes/MM/beelden/<id>.jpg`.

## 7. Publiceren
- Voeg de ronde toe aan `design-lab/kijkwijzer/rondes.json`, met per site `id`, `naam`, `voorspeld` en bij een tegenproef `tegenproef: true`. Het overzicht laat de voorspelling pas zien als alle sites van die ronde een cijfer hebben.
- Publiceer met `publish_files` naar dezelfde kijkwijzer: `kijkwijzer/rondes.json` als `rondes.json`, sites als `rMM/<id>.html`, beelden als `rMM/<id>.jpg`.
- De kijkwijzer opent op de eerste site zonder cijfer in de nieuwste ronde. Een oudere ronde mag dus half af blijven.

## 8. Klaar?
Stel voor om te stoppen als twee ronden achter elkaar de volgorde in minstens 85 procent van de paren goed is, ook zonder tegenproeven duidelijk beter is dan gokken, alle tegenproeven bij de laagste cijfers horen en meerdere sites in dezelfde richting een 5 kregen, ook op kleur. Maak dan van de winnende richting een designsysteem: kleuren, letters, maten, vormen, beweging en onderdelen.
