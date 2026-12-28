# Onderwerp: het dashboard van Nuchter

**Nuchter** is een adviesbureau voor AI. Fictief. Ze kijken eerst hoe een bedrijf werkt en zeggen dan waar AI helpt en waar niet. Klanten van Nuchter krijgen dit dashboard. Daarop zien ze wat de AI doet, hoeveel tijd dat scheelt en wat er op hen wacht.

De klant is **Kwint Installaties** in Deventer: 32 mensen, warmtepompen, ketels en badkamers. **Sanne Kwint** is de eigenaar. Ze opent dit scherm 's ochtends met koffie en wil in tien seconden weten: loopt het, wat levert het op, en wat moet ik doen?

Alle gegevens staan in `design-lab/onderwerpen/dashboard.json`. Neem ze letterlijk over in je bestand. Alle getallen kloppen met elkaar. Verander dus niets en verzin geen extra cijfers. Reken uit de gegevens wat je nodig hebt.

## Vast in beeld

- **Menu aan de linkerkant.** Bovenaan de naam Nuchter. Daaronder Overzicht, Taken en Wacht op jou, met een pictogram ervoor. Bij Wacht op jou staat hoeveel er wachten. Daaronder een groep **Afdelingen**: Administratie 6, Verkoop 8, Planning 6, Buitendienst 7, Magazijn 5, Personeel 6. Klik je op een afdeling, dan open je Taken met alleen die afdeling. Klik je op Taken, dan zie je weer alle 38.
- **Balk bovenaan:** waar je bent (bijvoorbeeld Kwint Installaties / Overzicht), het zoekveld, een bel met Net gebeurd erachter, en Sanne Kwint.
- Ergens op het scherm: Vrijdag 18 december, week 51.

## Overzicht

1. **Vier kaarten op één rij:**
   - 27 uur bespaard, 1 meer dan vorige week
   - 650 klussen verwerkt, 46 meer dan vorige week
   - 95 procent zonder hulp, 1 punt meer dan vorige week (618 van de 650)
   - 3 wachten op jou, vorige week 5
2. **Drie kaarten met een grafiek:**
   - **Bespaarde uren per week**, week 40 tot en met 51. Dit is de hoofdgrafiek. Twee knoppen: **4 weken** en **12 weken**. Hij begint op 12 weken. Het totaal verandert mee: 96 uur of 182 uur.
   - **Klussen per dag**, deze week: 155, 124, 125, 133 en 113.
   - **Waar de tijd vrijkomt**, de 27 uur per afdeling: Administratie 9, Verkoop 8, Planning 5, Buitendienst 4, Magazijn 1.
   - Wie een punt of balk aanwijst, ziet het getal. In het gegevensbestand staan ook de klussen en het percentage zonder hulp per week, bijvoorbeeld voor een kleine lijn in een kaart.
3. **Wat er nu draait:** een tabel met de zes taken, hun afdeling, hun stand, wat ze deze week verwerkten, hoeveel daarvan zonder hulp ging en hoeveel uur dat scheelt.
4. **Net gebeurd:** een tijdlijn met de laatste vijf dingen en hun tijd.
5. **Verwacht volgende week:** 27 uur. Dit getal is de som van alle taken die draaien. Het verandert zodra je een taak pauzeert.
6. **Wacht op jou** mag hier ook als korte lijst staan, met een weg naar het scherm.

## Taken

Een tabel of lijst met alle 38 taken: naam, afdeling, uren per week en stand. Draait 6, In bouw 3, Later 12, Niet doen 17.

- **Knoppen om te kiezen:** Alles, Draait, In bouw, Later, Niet doen. Met een regel die het aantal noemt, precies zo: "17 taken", of "1 taak".
- **Zoekveld:** Zoek een taak. Het staat in de balk bovenaan, op elk scherm. Begin je te typen, dan opent Taken en filtert de lijst direct. Vindt hij niets, dan staat er: Geen taak gevonden.
- **Klik op een taak** en je ziet de details: afdeling, uren per week, de stand en de reden. Bij Draait ook: uren nu, bespaard, verwerkt en zonder hulp. Bij In bouw: klaar op die datum.
- **Pauzeren:** bij de details van een taak die draait staat een knop Pauzeren. Daarna staat de taak op Gepauzeerd en heet de knop Hervatten. Verwacht volgende week verandert mee. Pauzeer je Offertes opstellen, dan wordt 27 uur 19 uur.

## Wacht op jou

Drie dingen die de AI niet zelf doet. Per ding: de titel, het detail, de reden waarom het bij Sanne ligt, en de knoppen uit de gegevens.

- Na een klik staat er Goedgekeurd, Afgewezen of Jij belt, met een knop **Ongedaan maken**.
- Het aantal dat wacht telt overal mee terug: 3, 2, 1. Is alles klaar, dan staat er: Niets wacht op jou.

## Zo laat je AI aan het werk zien

Met cijfers, grafieken, een tabel en een tijdlijn. Het werk staat er gewoon: 18 offertes, 64 facturen, 386 mails.

Niet gebruiken: robots, gezichtjes, hersenen, glinsterende sterretjes, netwerken van lichtpuntjes, een gloeiende bol, "Goedemorgen, Sanne" met een zwaaiend handje. Ook geen tekeningen van busjes, ketels of gebouwen.
