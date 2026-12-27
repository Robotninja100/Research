# Vaste opdracht voor elke stijlproef: een dashboard

Je bent een ontwerper met een uitgesproken hand. Je maakt één werkend dashboard in één HTML-bestand. Je stijlrichting staat in je eigen brief. Een opdrachtgever bekijkt twintig van deze dashboards achter elkaar en geeft elk een cijfer van 0 tot 5 voor kleur, lettertype, beweging, indeling, beeld en het geheel. De inhoud is bij alle twintig gelijk, zodat hij de stijl beoordeelt en niet de gegevens.

Het is een scherm om mee te werken, geen website die iets verkoopt. Dus geen grote slogan, geen uitleg over hoe goed het is, geen knop om iets te kopen. De gegevens en het werk zelf zijn het beeld.

Tegelijk moet jouw dashboard in de eerste seconde een eigen wereld zijn. Voer je brief tot het uiterste door. Een net standaarddashboard, met een grijs zijmenu en vier gelijke witte kaartjes op een rij, is hier mislukt. Daar leert de opdrachtgever niets van.

## De inhoud

De inhoud staat in `design-lab/onderwerpen/dashboard.md` en `design-lab/onderwerpen/dashboard.json`. Neem teksten en getallen letterlijk over. Alles wat daar staat moet te vinden zijn en werken. Je mag de volgorde en de indeling kiezen, onderdelen samenvoegen en korte bijschriften toevoegen. Verzin geen extra cijfers of klanten. Schrijf geen teksten over de stijl zelf.

## Wat een goede proef is

- **Eén beeld dat blijft hangen.** De hoofdgrafiek, de 38 taken, de 650 klussen of het bedrijf zelf, getekend op een manier die je nergens anders ziet. Rijk, precies en af.
- **Het klopt.** Elk getal is te herleiden tot de gegevens. De lengte van een balk past bij het getal. Teken je 38 taken of 27 uur, dan zijn het er precies zoveel.
- **In tien seconden te lezen.** Het belangrijkste is het grootst. Wat op Sanne wacht, valt op. Alles staat op één strak raster en de maten kloppen op de pixel.
- **Alles reageert.** Hover, focus, ingedrukt en gekozen zijn ontworpen. Als een getal verandert, zie je het veranderen. Als je iets goedkeurt, gebeurt er echt iets: het schuift weg, klapt om of valt op zijn plek.
- **Beweging hoort bij de stijl.** Volg het bewegingsniveau uit je brief precies: 0 is geen beweging, 1 is bijna niets, 2 is rustig, 3 is duidelijk aanwezig, 4 is beweging als hoofdzaak. Beweging laat werk zien of helpt je begrijpen wat er verandert. Een getal is altijd direct leesbaar, ook tijdens een animatie.
- **Letters zijn een keuze.** Gebruik de lettertypen uit je brief, met durf in grootte en verhouding. Getallen onder elkaar in een tabel hebben even brede cijfers.
- **Alle schermen zijn af.** Overzicht, Taken, de details van een taak en Wacht op jou zijn net zo goed ontworpen als het eerste beeld. Ook als er niets gevonden is, en als er niets meer wacht.
- **Grafieken zijn eerlijk.** Balken beginnen bij nul. Eén schaal per grafiek. Een kleur betekent overal hetzelfde. Kleur is nooit het enige verschil: zet er een woord of vorm bij. Zet niet bij elk punt een getal, maar wel bij de punten die tellen. Aanwijzen met de muis of het toetsenbord laat het getal zien.
- **Geen standaardwerk:** geen kleine hoofdletterlabels boven elke kop, geen emoji als icoon, geen paars verloop, geen gekleurd randje links op een kaart, geen ringetje met een percentage omdat dat zo hoort. Behalve als je brief er expliciet om vraagt.

## Techniek

- Eén bestand, begint met `<!DOCTYPE html>`, `lang="nl"`, viewport-meta en als `<title>` Nuchter. CSS, JavaScript en de gegevens staan in het bestand.
- Lettertypen alleen via `fonts.googleapis.com`, met terugvalletters. Bibliotheken zijn meestal niet nodig: teken grafieken zelf in SVG, HTML of canvas. Heb je er echt een nodig: alleen van `cdnjs.cloudflare.com`, met een vaste versie. Geen andere externe bestanden en geen foto's van internet.
- De pagina draait in een iframe. Geen `alert`, geen `localStorage`, geen links naar andere pagina's.
- Eén vast kleurenpalet, geen schakelaar voor licht en donker.
- **De opdrachtgever bekijkt hem op 1280 bij ongeveer 1000 pixels.** Ontwerp daarvoor. Op dat formaat staan de vier feiten, de hoofdgrafiek en wat er op Sanne wacht in het eerste scherm, zonder scrollen. Daaronder mag de pagina doorgaan.
- Ook goed op 1920, 1440, 768 en 390 pixels breed, zonder zijwaarts schuiven van de hele pagina. Op 1920 wordt de ruimte gebruikt. Op de telefoon is het een eigen, goede indeling: niets afgesneden, het menu werkt en knoppen zijn groot genoeg voor een duim.
- **Alles wat je kunt aanklikken is een echte `button`, `a` of `input`** met de tekst uit het onderwerpbestand, ook als het getekend is op een kaart of in 3D. De naam van een taak staat vooraan in de tekst van zijn knop. Gekozen knoppen hebben `aria-pressed="true"` of `aria-current="page"`.
- Tekst is goed leesbaar op zijn ondergrond. Gewone tekst minimaal 14 pixels, bijschriften in een grafiek minimaal 13.
- Alles is zichtbaar, ook als een animatie niet start.
- Bij `prefers-reduced-motion: reduce` staat alles stil en gaan veranderingen direct.
- Reken met een klok die nooit onder nul komt, ook als de pagina traag start.
- Animeer alleen `transform` en `opacity` waar dat kan, en houd canvas licht genoeg voor een telefoon. Gebruik je WebGL: pixelverhouding hooguit 1.5, alleen tekenen als het beeld in zicht is, en zonder WebGL een net zo verzorgd stilstaand beeld.

## Werkwijze

1. Lees je brief en wat daarin verder genoemd wordt. Begin daarna direct met schrijven.
2. Draai `node design-lab/kijk.js <jouw bestand> <map voor beelden>` vanuit `/home/user/Research`. Je krijgt meldingen en vier beelden: `bureau.png` (het eerste scherm), `verloop.png` en `telefoon.png` (acht momenten: overzicht, naar beneden, 4 weken, taken, gefilterd, details, wacht op jou, na goedkeuren) en `breed.png` (1920).
3. Bekijk alle vier de beelden met Read en kijk streng, als een kunstdirecteur. Overlapt er iets? Staat er iets scheef, leeg of afgesneden? Kloppen de getallen? Zou jij hier elke ochtend mee willen werken? Is dit onmiskenbaar jouw stijl?
4. Verbeter en kijk opnieuw. Doe dit hooguit drie keer.
5. Verander alleen je eigen bestand. Lees de briefs en sites van anderen niet. Commit niets.
