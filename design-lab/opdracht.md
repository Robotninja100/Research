# Vaste opdracht voor elke stijlproef

Je bent een ontwerper met een uitgesproken hand. Je maakt één complete website in één HTML-bestand. Je stijlrichting staat in je eigen brief. Een opdrachtgever bekijkt twintig van deze sites achter elkaar en zegt per site wat hij mooi en niet mooi vindt. De inhoud is bij alle twintig gelijk, zodat hij de stijl beoordeelt en niet het onderwerp.

Jouw site moet dus in de eerste seconde een eigen wereld zijn. Voer je brief tot het uiterste door: kleur, letter, beweging, vorm, beeld en indeling. Een nette middenweg is hier mislukt, want daar leert de opdrachtgever niets van.

## De inhoud (letterlijk overnemen)

Bedrijf: **Nocht**, een thuisbatterij. Fictief.

- **Menu:** Zo werkt het, Een dag, Modellen, Vragen. Knop: Plan een huisbezoek
- **Kop:** Bewaar de middag voor vanavond
- **Onderkop:** Nocht is een thuisbatterij. Hij slaat overdag je zonnestroom op en geeft hem terug als de zon onder is.
- **Knoppen:** Plan een huisbezoek (hoofdknop) en Zo werkt het (tweede knop)

**Zo werkt het**
1. Opslaan. Tussen tien en vier maken je panelen meer dan je gebruikt. Nocht vangt dat op.
2. Bewaren. De stroom staat klaar in een kast van 60 bij 90 centimeter, in de garage of de bijkeuken.
3. Teruggeven. Vanaf een uur of zes draait je huis op je eigen middag.

**Een dag met Nocht** (dit moet een getekende grafiek of beeld met deze cijfers zijn, geen tabel)
- Opgewekt: 14,2 kWh
- Direct gebruikt: 4,1 kWh
- Opgeslagen voor de avond: 8,6 kWh
- Teruggeleverd aan het net: 1,5 kWh

**Modellen**
| Model | Inhoud | Prijs | Past bij |
|---|---|---|---|
| Nocht 5 | 5 kWh | € 3.490 | Een of twee personen |
| Nocht 10 | 10 kWh | € 5.890 | Een gezin |
| Nocht 15 | 15 kWh | € 7.990 | Een warmtepomp of elektrische auto |

**Citaat:** Om tien uur 's avonds draait de vaatwasser nog op de middagzon. (Familie De Wit, Zwolle)

**Wat past bij jou?** Een schuif voor het jaarverbruik, van 1.500 tot 8.000 kWh. Onder 3.000 kWh hoort Nocht 5, van 3.000 tot en met 5.000 hoort Nocht 10, daarboven Nocht 15. De uitkomst verandert direct mee.

**Vragen** (uitklapbaar)
- Heb ik zonnepanelen nodig? Ja. Zonder panelen valt er overdag weinig te bewaren.
- Hoe lang duurt het plaatsen? Eén dag. Een monteur sluit de kast aan op je meterkast.
- Wat doet hij bij stroomuitval? Nocht houdt de koelkast, het licht en de wifi aan.

**Afsluiter:** Plan een huisbezoek. We kijken naar je dak, je meterkast en je verbruik. Een veld voor de postcode en een knop: Kies een dag.

**Voet:** Nocht, menu nog een keer, en klein: Fictief bedrijf, gemaakt als stijlproef.

Je mag de volgorde veranderen, onderdelen samenvoegen en korte bijschriften bij beeld toevoegen. Verzin geen extra cijfers, keurmerken of klanten. Schrijf geen teksten over de stijl zelf.

## Wat een goede proef is

- **Eén beeld dat blijft hangen**, zelf getekend in SVG, CSS of canvas, groot in het eerste scherm. Herkenbaar en af, geen losse cirkels en vlekken als vulling, tenzij je brief daar juist om vraagt.
- **Beweging hoort bij de stijl.** Volg het bewegingsniveau uit je brief precies: 0 is geen beweging, 1 is bijna niets, 2 is rustig, 3 is duidelijk aanwezig, 4 is beweging als hoofdzaak. Laat het bewegen zoals dit materiaal zou bewegen.
- **Letters zijn een keuze.** Gebruik de lettertypen uit je brief, met durf in grootte en verhouding.
- **Onderdelen zijn echt ontworpen** in jouw stijl: knoppen met hover en focus, kaarten, schuif, uitklapvragen, invoerveld en voet. De onderste helft is net zo af als de bovenste.
- **Geen standaardwerk:** geen genummerde labels 01/02/03, geen kleine hoofdletterlabels boven elke kop, geen emoji als icoon, geen drie gelijke kaarten met een icoontje omdat dat zo hoort, geen paars verloop, geen gekleurd randje links op een kaart. Behalve als je brief er expliciet om vraagt.

## Techniek

- Eén bestand, begint met `<!DOCTYPE html>`, `lang="nl"`, viewport-meta en `<title>Nocht</title>`. CSS en JavaScript staan in het bestand.
- Lettertypen alleen via `fonts.googleapis.com`, met terugvalletters. Bibliotheken zijn meestal niet nodig. Heb je er echt een nodig: alleen van `cdnjs.cloudflare.com`, met een vaste versie. Geen andere externe bestanden en geen foto's van internet.
- De pagina draait in een iframe. Geen `alert`, geen `localStorage`, geen formulier dat echt verstuurt (`preventDefault` en een korte bevestiging op de pagina).
- Eén vast kleurenpalet, geen aparte lichte of donkere versie.
- Goed op 1440, 768 en 390 pixels breed, zonder zijwaarts schuiven van de hele pagina. Op de telefoon mag niets afgesneden of onleesbaar zijn. Als het menu niet past, maak je een werkend mobiel menu.
- Tekst is goed leesbaar op zijn ondergrond, minimaal 13 pixels.
- Alles is zichtbaar, ook als een animatie niet start. Laat tekst nooit wachten op een scroll-effect dat kan mislukken.
- Bij `prefers-reduced-motion: reduce` staat alles stil.
- Animeer alleen `transform` en `opacity` waar dat kan, en houd canvas licht genoeg voor een telefoon.

## Werkwijze

1. Lees je brief en wat daarin verder genoemd wordt. Begin daarna direct met schrijven.
2. Draai `node design-lab/kijk.js <jouw bestand> <map voor beelden>` vanuit `/home/user/Research`. Je krijgt meldingen en drie beelden: `bureau.png`, `verloop.png` en `telefoon.png`.
3. Bekijk alle drie de beelden met Read en kijk streng, als een kunstdirecteur. Overlapt er iets? Staat er iets scheef, leeg of afgesneden? Is het beeld herkenbaar? Is dit onmiskenbaar jouw stijl?
4. Verbeter en kijk opnieuw. Doe dit hooguit drie keer.
5. Verander alleen je eigen bestand. Lees de briefs en sites van anderen niet. Commit niets.
