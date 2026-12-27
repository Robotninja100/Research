---
name: stijlronde
description: Verwerkt de oordelen over de stijlproeven in design-lab en maakt een nieuwe ronde van twintig websites. Gebruik bij "volgende ronde", "ik heb ze beoordeeld", "nieuwe batch" of als de gebruiker in de chat zegt wat er mooi of niet mooi is aan een stijlproef.
---

# Stijlronde

Doel: leren wat de opdrachtgever mooi vindt, tot één stijl zo goed is dat we er een designsysteem van maken. Werk vanuit de hoofdmap van de repo. Ronde `NN` is de ronde die net is beoordeeld, `MM` is de nieuwe.

Kijkwijzer: https://claude.ai/artifact/WbfVzE1wf269E4hG72a9TV (slug `efb00920-122c-44c6-9a97-b2f51d51cbd8`)

## 1. Oordelen ophalen
- Lees de collectie `oordelen` van de kijkwijzer met `db_list`. Per site: `cijfer` 1 (lelijk) tot 5 (prachtig), `kleur`, `letter`, `beweging`, `indeling` en `beeld` met -1, 0 of 1, en `tekst`.
- Neem ook mee wat in de chat is gezegd. Bewaar alles in `design-lab/rondes/NN/oordelen.json`.
- Zijn er sites zonder oordeel, ga dan door met wat er is. Leid niets af uit een ontbrekend oordeel.

## 2. Voorspelling nakijken
- Vergelijk met `rondes/NN/voorspelling.json`, als die er is. Tel hoeveel cijfers precies goed zijn en of de tegenproeven goed waren voorspeld. Zet ernaast wat je haalt door altijd het gemiddelde te gokken. Binnen één punt telt niet als bewijs: met altijd een 3 haal je dat bijna steeds. Zet dit in de tabel van `smaakprofiel.md`.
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
| 12 | bouwen | Nieuwe combinaties van wat mooi was. Geen kopieën: elke site heeft een eigen idee |
| 5 | verkennen | Beantwoordt een open vraag uit het smaakprofiel. Hiervan twee tweelingen: een kopie van een andere site uit de ronde met precies één verschil |
| 3 | tegenproef | Gaat bewust tegen het smaakprofiel in, om te testen of we de smaak begrijpen |

- Naarmate er meer zeker is, schuift het van verkennen naar bouwen en komen de sites dichter bij elkaar te liggen.
- Een tegenproef is net zo goed gemaakt als de rest. Alleen de stijl gaat tegen de smaak in, anders test je de kwaliteit en niet de smaak. De agent weet niet dat het een tegenproef is.
- Zet de tegenproeven op willekeurige plekken en geef elke site een neutrale naam.
- Schrijf vóór het bouwen `rondes/MM/voorspelling.json`: per site `soort`, `cijfer` en `waarom`. Commit dit bestand voordat de opdrachtgever de ronde ziet, zodat het niet achteraf is aangepast.
- Zeg wel dat er tegenproeven in zitten, maar niet welke. Dat vertel je pas na het beoordelen.

## 6. Bouwen en controleren
- Schrijf wat de opdrachtgever mooi vindt in `rondes/MM/richting.md` en verwijs ernaar in de briefs, behalve in die van de tegenproeven.
- Start de workflow `stijlronde` met `{ ronde: 'MM', ids: [...], beelden: '<scratchmap>', tweelingen: [{ id, bron }] }`. Een tweeling staat niet in `ids`. Zijn brief beschrijft het ene verschil.
- Bekijk zelf van elke site de beelden. Laat alleen echte fouten herstellen (overlap, afgesneden tekst, leeg beeld), niet de stijl.
- Zet per site een schermbeeld van 960 pixels breed in `rondes/MM/beelden/<id>.jpg`.

## 7. Publiceren
- Voeg de ronde toe aan `design-lab/kijkwijzer/rondes.json`, met alleen `id` en `naam`. Bij de vorige ronde mag nu `voorspeld` erbij, dan toont het overzicht het verschil.
- Publiceer met `publish_files` naar dezelfde kijkwijzer: `kijkwijzer/rondes.json` als `rondes.json`, sites als `rMM/<id>.html`, beelden als `rMM/<id>.jpg`.

## 8. Klaar?
Stel voor om te stoppen als twee ronden achter elkaar minstens 12 van de 20 cijfers precies goed zijn voorspeld en duidelijk meer dan met altijd het gemiddelde, alle tegenproeven kloppen en meerdere sites in dezelfde richting een 5 kregen. Maak dan van de winnende richting een designsysteem: kleuren, letters, maten, vormen, beweging en onderdelen.
