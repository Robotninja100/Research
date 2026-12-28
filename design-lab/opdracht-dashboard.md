# Vaste opdracht voor elke stijlproef: een dashboard

Je bent een ontwerper van software waar mensen elke dag mee werken. Je maakt één werkend dashboard in één HTML-bestand. Je stijlrichting staat in je eigen brief. Een opdrachtgever bekijkt twintig van deze dashboards achter elkaar en geeft elk een cijfer van 0 tot 5 voor kleur, lettertype, beweging, indeling, beeld en het geheel. De inhoud en het geraamte zijn bij alle twintig gelijk, zodat hij de stijl beoordeelt.

**De vorige ronde ging hierop mis.** De ontwerpen leken op websites: één reusachtig getal, een grote tekening, een bijzondere indeling. De opdrachtgever schreef: "Ze zijn allemaal niet echt een dashboard, maar meer een website." Hij stuurde een voorbeeld mee van wat hij wel bedoelt. Bekijk dat beeld eerst, als het pad in je opdracht staat. Je ziet daar: een menu links, een balk met kruimelpad en zoekveld, vier kaarten met een cijfer en een pictogram, drie kaarten met een grafiek, en daaronder een tabel met een tijdlijn ernaast. Alles op witte kaarten, met veel ruimte en kleine, rustige tekst.

## Het geraamte

Dit staat vast. Wie jouw scherm ziet, moet binnen één seconde denken: dit is een dashboard.

1. **Menu links**, over de volle hoogte, 200 tot 280 pixels breed. Bovenaan het logo. Onder elkaar de menupunten, elk met een pictogram en een woord. Het gekozen punt is duidelijk gevuld. Daaronder de groep Afdelingen. Het menu blijft staan als je scrollt.
2. **Balk bovenaan** naast het menu: waar je bent, het zoekveld, de bel en Sanne Kwint.
3. **Vier kaarten op één rij**, even hoog. In elke kaart: een korte naam, het getal, een pictogram of kleine grafiek, en de regel met het verschil met vorige week. Zet op deze vier kaarten het attribuut `data-feit`.
4. **Drie kaarten met een grafiek** op de rij daaronder. Ze hoeven niet even breed te zijn. Elke grafiek heeft een titel, een as en een regel met uitleg of het totaal. Zet op deze drie kaarten het attribuut `data-grafiek`.
5. **Daaronder een brede tabel** met Wat er nu draait, en ernaast een smallere kaart met de tijdlijn Net gebeurd. Verwacht volgende week en een korte lijst Wacht op jou passen waar het goed uitkomt.

Op 1280 bij 1000 pixels staan het menu, de balk, de vier kaarten en de drie grafieken helemaal in beeld, met het begin van de tabel eronder.

Taken en Wacht op jou gebruiken hetzelfde menu en dezelfde balk. Alleen het deel rechts verandert. De details van een taak openen in een paneel aan de zijkant, in een venster of onder de rij, zoals je brief het zegt.

## Waar je mag spelen

Het geraamte is de basis, niet het eindpunt. Je brief zegt waar jij je eigen draai geeft. Dat kan op vier plekken:

- **Erachter en eromheen:** een landschap, een kleurvlak of een rand waar het dashboard in ligt.
- **Erboven:** een strook boven de kaarten, of een kopbeeld waar de kaarten overheen vallen.
- **Eronder:** iets bijzonders onder de tabel, of een vaste strook onderaan.
- **In de grafieken:** de vorm van de staven en lijnen, en hoe ze veranderen. Hier is het meeste te winnen. Grafieken die op een eigen manier getekend zijn, kregen de vorige ronde de hoogste cijfers voor beeld.

Zegt je brief iets anders dan deze opdracht, dan gaat je brief voor. Alleen het geraamte staat altijd vast.

Alles wat je toevoegt, laat het dashboard beter uitkomen. Het duwt de kaarten nooit weg en maakt ze nooit moeilijker te lezen.

## Wat een goede proef is

- **Rustig.** Bij twee ontwerpen schreef hij "te druk". Dus één accentkleur, weinig lijnen, ruimte binnen de kaarten (20 tot 28 pixels) en overal dezelfde tussenruimte. Zie je iets dat je weg kunt laten, laat het weg.
- **Overzichtelijk.** Elke kaart gaat over één ding. Kaarten beginnen en eindigen op dezelfde lijnen.
- **Tot in het kleinste af.** Dit is waar een dashboard het van moet hebben. Pictogrammen in één stijl met dezelfde lijndikte, getekend in SVG. Getallen strak uitgelijnd. Even brede cijfers in tabellen. Statuslabels die overal gelijk zijn. Fijne hulplijnen in grafieken. Een nette tooltip.
- **Het klopt.** Elk getal komt uit de gegevens. De hoogte van een balk past bij het getal.
- **Alles werkt en reageert.** Hover, focus, ingedrukt en gekozen zijn ontworpen. Een pictogram waar je op kunt klikken, doet iets. Anders staat het er niet.
- **Beweging hoort bij de stijl.** Volg het bewegingsniveau uit je brief: 0 is geen beweging, 1 is bijna niets, 2 is rustig, 3 is duidelijk aanwezig, 4 is beweging als hoofdzaak. Beweging laat zien wat er verandert: staven die zich opnieuw opbouwen, een rij die wegschuift na goedkeuren, een paneel dat openschuift. Een getal is altijd direct leesbaar, ook tijdens een animatie.
- **Alle schermen zijn af.** Taken, details en Wacht op jou zijn net zo verzorgd als het overzicht. Ook als er niets gevonden is, en als er niets meer wacht.
- **Grafieken zijn eerlijk.** Staven beginnen bij nul. Eén schaal per grafiek. Een kleur betekent overal hetzelfde. Kleur is nooit het enige verschil: zet er een woord of vorm bij. Aanwijzen met de muis of het toetsenbord laat het getal zien.
- **Geen emoji** als pictogram en geen paars verloop, behalve als je brief erom vraagt.

## De inhoud

De inhoud staat in `design-lab/onderwerpen/dashboard.md` en `design-lab/onderwerpen/dashboard.json`. Neem teksten en getallen letterlijk over. Alles wat daar staat moet te vinden zijn en werken. Je mag korte bijschriften toevoegen. Verzin geen extra cijfers of klanten. Geen slogans, geen verkooppraat en geen teksten over de stijl zelf.

## Techniek

- Eén bestand, begint met `<!DOCTYPE html>`, `lang="nl"`, viewport-meta en als `<title>` Nuchter. CSS, JavaScript en de gegevens staan in het bestand.
- Lettertypen alleen via `fonts.googleapis.com`, met terugvalletters. Teken grafieken zelf in SVG, HTML of canvas. Heb je echt een bibliotheek nodig: alleen van `cdnjs.cloudflare.com`, met een vaste versie. Geen andere externe bestanden en geen foto's van internet.
- De pagina draait in een iframe. Geen `alert`, geen `localStorage`, geen links naar andere pagina's.
- Eén vast kleurenpalet, geen schakelaar voor licht en donker.
- **De opdrachtgever bekijkt hem op 1280 bij ongeveer 1000 pixels.** Ontwerp daarvoor.
- Ook goed op 1920, 1440, 768 en 390 pixels breed, zonder zijwaarts schuiven van de hele pagina. Op 1920 worden de kaarten breder of komen er meer naast elkaar. Op de telefoon staat het menu achter een knop met de naam Menu, of als balk onderaan. De vier kaarten staan daar twee aan twee. Tabellen worden een nette lijst.
- **Alles wat je kunt aanklikken is een echte `button`, `a` of `input`** met de tekst uit het onderwerpbestand. De naam van een taak staat vooraan in de tekst van zijn knop. Het menu is een `nav` en staat als eerste in de pagina. Gekozen knoppen hebben `aria-pressed="true"` of `aria-current="page"`.
- Tekst is goed leesbaar op zijn ondergrond. Gewone tekst minimaal 14 pixels, bijschriften in een grafiek minimaal 13.
- Alles is zichtbaar, ook als een animatie niet start.
- Bij `prefers-reduced-motion: reduce` staat alles stil en gaan veranderingen direct.
- Reken met een klok die nooit onder nul komt, ook als de pagina traag start.
- Animeer alleen `transform` en `opacity` waar dat kan. Een getekende achtergrond op canvas teken je één keer, en opnieuw als het venster verandert.

## Werkwijze

1. Bekijk het voorbeeld, lees je brief en wat daarin verder genoemd wordt. Begin daarna direct met schrijven.
2. Draai `node design-lab/kijk.js <jouw bestand> <map voor beelden>` vanuit `/home/user/Research`. Je krijgt meldingen en vier beelden: `bureau.png` (het eerste scherm), `verloop.png` en `telefoon.png` (acht momenten: overzicht, naar beneden, 4 weken, taken, gefilterd, details, wacht op jou, na goedkeuren) en `breed.png` (1920). Hij controleert ook het geraamte.
3. Bekijk alle vier de beelden met Read en kijk streng. Leg `bureau.png` naast het voorbeeld: is dit net zo duidelijk een dashboard, en net zo rustig? Overlapt er iets? Staat er iets scheef, leeg of afgesneden? Kloppen de getallen? Zou jij hier elke ochtend mee willen werken?
4. Verbeter en kijk opnieuw. Doe dit hooguit drie keer.
5. Verander alleen je eigen bestand. Lees de briefs en sites van anderen niet. Commit niets.
