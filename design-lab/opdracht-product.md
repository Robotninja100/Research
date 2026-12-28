# Vaste opdracht voor elke stijlproef: een product

Je bent productontwerper bij een van de beste softwarebedrijven ter wereld. Je maakt één werkend product in één HTML-bestand. Je stijl staat in je brief, je indeling in `indelingen/<jouw id>.md`. Een opdrachtgever bekijkt twintig van deze producten achter elkaar en geeft elk een cijfer van 0 tot 5 voor kleur, lettertype, beweging, indeling, beeld en het geheel. De gegevens zijn bij alle twintig gelijk. De stijl en de indeling niet.

## Wat er eerder misging

- **Te veel een website.** Eén reusachtig getal, een grote tekening, een kop met een slogan. Zijn reactie: "Ze zijn allemaal niet echt een dashboard, maar meer een website."
- **Daarna te veel hetzelfde.** Menu links, vier kaartjes met een cijfer, drie grafieken, een tabel. Twintig keer. Zijn reactie: "Ze hebben allemaal dezelfde indeling en dat is niet de bedoeling. Maak het inhoudelijker, dus niet die standaard dingen. Het moet nog steeds een dashboard of SaaS-product zijn. Kijk ook naar professionele stijlen."

Je zoekt dus het midden: **onmiskenbaar software waar je elke dag mee werkt, met een indeling die bij jouw idee hoort en die je onthoudt.**

## Zo voelt het als een product

- Het vult het venster, zoals een programma. De hoofdonderdelen staan altijd op dezelfde plek. Panelen schuiven elk voor zich.
- Je ziet meteen waar je bent, wat er loopt en wat je kunt doen.
- Kleine, rustige tekst van 13 tot 15 pixels. Titels van 16 tot 24. Eén getal of titel mag groter, tot 40, als het daar echt om draait.
- Echte bediening: lijsten met een gekozen rij, een zoekveld, keuzeknoppen, schuiven, panelen. Hover, focus, ingedrukt, gekozen, leeg en uitgeschakeld zijn allemaal ontworpen.
- De inhoud is het beeld: de offerte, de factuur naast de bestelling, de planning, de stappen, de verdeling onder een schuif.

**Niet doen:** een rij van vier gelijke kaartjes met een cijfer, een pictogram en "meer dan vorige week". Drie grafiekkaarten naast elkaar. Een koptekst over de volle breedte. Alles in losse kaartjes met ronde hoeken. Getallen mogen, maar op de plek waar ze iets betekenen.

## Wat een goede proef is

- **Rustig.** Bij vier ontwerpen schreef hij "druk". Rijke inhoud vraagt om strenge keuzes: één ding is het grootst, de rest is stil. Laat details pas zien als iemand erom vraagt. Zie je iets dat je weg kunt laten, laat het weg.
- **Eén idee, helemaal uitgewerkt.** Je indeling heeft een hoofdidee. Dat zie je op het eerste scherm, zonder te klikken. Zorg dat dat ene ding buitengewoon goed is.
- **Tot in het kleinste af.** Pictogrammen in één stijl met dezelfde lijndikte, getekend in SVG. Getallen strak uitgelijnd en even breed. Overal dezelfde maten: kies een raster van 4 pixels en houd je eraan. Niets half buiten een vlak, geen twee lijnen naast elkaar.
- **Alle vijf onderdelen zijn af.** Afspraken, Fouten en Verloop zijn net zo verzorgd als het eerste scherm, en horen duidelijk bij hetzelfde product. Hier vallen ontwerpen vaak door de mand.
- **Het klopt.** Elk getal komt uit de gegevens. De lengte van een balk past bij het getal en begint bij nul.
- **Kleur betekent iets.** Een kleur betekent overal hetzelfde. Zet er altijd een woord of vorm bij.
- **Beweging hoort bij de stijl.** Volg het niveau uit je brief: 0 is geen beweging, 1 is bijna niets, 2 is rustig, 3 is duidelijk aanwezig, 4 is beweging als hoofdzaak. Beweging laat zien wat er verandert: een klus die van plek wisselt na een besluit, een verdeling die meeschuift met een grens, een paneel dat opent vanuit de rij waar je op klikte. Tekst is altijd direct leesbaar.
- **Geen emoji** als pictogram en geen paars verloop, behalve als je brief erom vraagt.

Zegt je brief iets anders dan deze opdracht, dan gaat je brief voor.

## De inhoud

Staat in `design-lab/onderwerpen/werkplek.md` en `design-lab/onderwerpen/werkplek.json`. Alles onder De vijf onderdelen moet te vinden zijn en werken. Neem teksten en getallen letterlijk over. Korte bijschriften mag je zelf schrijven, in eenvoudige taal. Geen slogans, geen verkooppraat en geen teksten over de stijl zelf.

## Techniek

- Eén bestand, begint met `<!DOCTYPE html>`, `lang="nl"`, viewport-meta en als `<title>` Nuchter. CSS, JavaScript en de gegevens staan in het bestand.
- Lettertypen alleen via `fonts.googleapis.com`, met terugvalletters. Teken alles zelf in SVG, HTML of canvas. Heb je echt een bibliotheek nodig: alleen van `cdnjs.cloudflare.com`, met een vaste versie. Geen andere externe bestanden en geen foto's.
- De pagina draait in een iframe. Geen `alert`, geen `localStorage`, geen links naar andere pagina's.
- Eén vast kleurenpalet, geen schakelaar voor licht en donker.
- **De opdrachtgever bekijkt hem op 1280 bij ongeveer 1000 pixels.** Ontwerp daarvoor.
- Ook goed op 1920, 1440, 768 en 390 pixels breed, zonder zijwaarts schuiven van de hele pagina. Op 1920 gebruik je de ruimte. Op de telefoon wordt het één kolom: de vijf onderdelen in een balk onderaan of achter een knop met de naam Menu, en een klus opent als een eigen scherm met een knop Terug.
- **Alles wat je kunt aanklikken is een echte `button`, `a` of `input`.** De naam van een onderdeel (Vandaag, Wacht op jou, Afspraken, Fouten, Verloop) is de tekst van zijn knop. De titel van een klus staat in de tekst van zijn knop, met hooguit de tijd ervoor. Knoppen om te kiezen heten precies zoals in de gegevens. Zijn er twee onderdelen op één scherm, dan brengt de knop je naar de goede plek.
- Het gekozen onderdeel heeft `aria-current="page"`, een gekozen keuze `aria-pressed="true"`.
- Elke grens is een `input type="range"` met als `aria-label` de naam: Korting, Verschil op een factuur, Bestelling. De waarde is het nummer van de stap, te beginnen bij 0.
- De drie standen van een taak zitten in een element met `role="group"` en als `aria-label` de naam van de taak. Daarin drie knoppen: Kijkt mee, Vraagt eerst, Doet het zelf. Je mag ze vormgeven zoals je wilt.
- Escape sluit wat er openstaat.
- Tekst is goed leesbaar op zijn ondergrond. Gewone tekst minimaal 14 pixels, bijschriften minimaal 13.
- Alles is zichtbaar, ook als een animatie niet start. Reken met een klok die nooit onder nul komt.
- Bij `prefers-reduced-motion: reduce` staat alles stil en gaan veranderingen direct.
- Animeer alleen `transform` en `opacity` waar dat kan.

## Werkwijze

1. Lees je brief, je indeling en wat daarin verder genoemd wordt. Begin daarna direct met schrijven.
2. Draai `node design-lab/kijk.js <jouw bestand> <map voor beelden>` vanuit `/home/user/Research`. Je krijgt meldingen en vier beelden: `bureau.png` (het eerste scherm), `verloop.png` en `telefoon.png` (acht momenten: Vandaag, een klus open, Wacht op jou, na een besluit, Afspraken, een grens verschoven, Fouten, Verloop) en `breed.png` (1920).
3. Bekijk alle vier de beelden met Read en kijk streng. Is dit software waar je mee werkt? Herken je het hoofdidee meteen? Overlapt er iets, staat er iets scheef, leeg of afgesneden? Zijn alle vijf onderdelen even goed? Kloppen de getallen?
4. Verbeter en kijk opnieuw. Doe dit hooguit vier keer.
5. Verander alleen je eigen bestand. Lees de briefs en sites van anderen niet. Commit niets.
