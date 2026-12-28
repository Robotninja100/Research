# Onderwerp: Nuchter, de werkplek

**Nuchter** is software van een adviesbureau voor AI. Fictief. Een bedrijf dat AI laat meewerken, houdt hier overzicht: wat heeft de AI vandaag gedaan, hoe kwam hij daarbij, wat laat hij aan een mens over, wat mag hij wel en niet, en wat ging er mis.

De klant is **Kwint Installaties** in Deventer: 32 mensen, warmtepompen, ketels en badkamers. **Sanne Kwint** is de eigenaar. Het is **donderdag 14 januari, 10:45 uur**. Ze heeft Nuchter de hele dag openstaan, naast haar mail en haar planning.

**Altijd in beeld:** Nuchter, Sanne Kwint, donderdag 14 januari en hoeveel klussen er op Sanne wachten. Klein en rustig, en op de telefoon mag het korter.

Alle gegevens staan in `design-lab/onderwerpen/werkplek.json`. Zet ze letterlijk in je bestand. Alle getallen kloppen met elkaar. Verander niets en verzin geen extra cijfers, namen of klanten. Reken uit de gegevens wat je nodig hebt.

## De vijf onderdelen

De namen liggen vast. Hoe je er komt en hoe ze eruitzien, bepaal je zelf: een menu, tabbladen, panelen naast elkaar, één groot vlak. Twee onderdelen mogen ook samen op één scherm staan.

### 1. Vandaag
De 24 regels uit `klussen`. Samen zijn dat 80 klussen, want een regel zoals "14 mails gesorteerd" telt voor 14. Daarvan zijn er 67 zelf gedaan, 7 met hulp, 2 bezig en 4 wachten.

- Elke regel heeft een tijd, een taak, een titel en een stand: Zelf gedaan, Met hulp, Bezig of Wacht.
- **Kiezen** op stand en op taak. Wat niet past, verdwijnt of vervaagt.
- **Zoeken:** een invoerveld dat altijd te vinden is. Typ Meijer en je ziet de klussen met Meijer erin. Vindt hij niets, dan staat er: Niets gevonden.
- **Klik op een klus** en je ziet hem van dichtbij: de uitleg, en stap voor stap wat de AI deed, hoe laat en in welk systeem.
- Vijf klussen hebben een **stuk**: de offerte met regels en korting, de factuur naast de bestelling, de mail met de eerdere bezoeken, de planning van vier monteurs, en de ingesproken werkbon naast wat de AI ervan maakte. Dit is het rijkste deel van het product. Teken het stuk echt, als het document dat het is, en wijs aan waar het om gaat: de derde pomp die niet besteld is, de korting van 8 procent.

### 2. Wacht op jou
Drie klussen wachten op Sanne: de offerte voor familie Van Dam, de factuur van Groothandel Meijer en de mail van meneer Post. De vierde wacht op Mark.

- Per klus zie je waarom hij wacht, het stuk zelf en de knoppen uit de gegevens.
- Na een klik staat er wat er gebeurde, met een knop **Ongedaan maken**:
  Goedkeuren en Toch goedkeuren → Goedgekeurd. Afwijzen → Afgewezen. Terugsturen → Teruggestuurd. Ik bel zelf → Jij belt. Vraag Tom → Tom pakt dit op. Herinner Mark → Mark kreeg een seintje.
- **Maak er 5 procent van** verandert de offerte zichtbaar: de korting wordt € 600 en het totaal € 11.400. Er staat dan: Goedgekeurd met 5 procent korting.
- Het aantal dat wacht telt overal mee: 3, 2, 1. Is alles klaar, dan staat er: Niets wacht op jou.

### 3. Afspraken
Wat de AI wel en niet mag. Dit is het hart van het product en je ziet het nergens anders.

- **Vrijheid per taak.** Negen taken, elk op één van drie standen: Kijkt mee, Vraagt eerst, Doet het zelf. Sanne kan elke taak verzetten. Je ziet per taak ook de eigenaar, sinds wanneer, hoeveel er gedaan en aangepast is, het advies van Nuchter, wat hij mag en wat hij niet mag.
- **Drie grenzen met een schuif.** Korting, Verschil op een factuur en Bestelling. Schuif je een grens, dan zie je direct hoeveel stukken van de laatste vier weken naar een mens waren gegaan. Bij `stappen` staat hoeveel stukken er in elke stap vallen. Alles boven de gekozen stap gaat naar een mens. Schrijf het precies zo: "8 van de 40 offertes". Bij Korting tot 10 procent wordt dat "1 van de 40 offertes". De verdeling zelf is ook de moeite waard om te laten zien.
- **Vier vaste afspraken** die nooit veranderen, met hoe vaak ze de laatste vier weken nodig waren.

### 4. Fouten
Zes dingen die misgingen, met datum, taak, wie het zag, het gevolg en wat de AI ervan leerde. Nuchter verstopt dit niet. Laat het zien als een logboek waar je iets aan hebt, niet als een alarm.

### 5. Verloop
Twaalf weken: bespaarde uren, aantal klussen en in welke week er een fout was. Week 52 en 53 waren kerstvakantie, week 2 loopt nog. Aanwijzen toont het getal. Daarnaast de vijf mensen die tijd overhouden: hoeveel uur, en wat ze ermee doen.

## Mag erbij, moet niet
- **Vragen:** vier vragen met een antwoord en een weg naar de plek waar het staat.
- **Systemen:** zes systemen en wat de AI daarin mag.

## Zo laat je AI aan het werk zien
Met het werk zelf: de offerte, de factuur, de mail, de planning, de stappen en de grenzen. Schrijf over hem als "de AI".

Niet gebruiken: robots, gezichtjes, hersenen, glinsterende sterretjes, netwerken van lichtpuntjes, een gloeiende bol, een begroeting met een zwaaiend handje. Ook geen tekeningen van busjes, ketels of gebouwen.
