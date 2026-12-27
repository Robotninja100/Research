# Smaakprofiel

Wat we weten over de smaak van de opdrachtgever. Dit bestand wordt na elke ronde bijgewerkt. Elke uitspraak noemt de sites waarop hij steunt.

**Stand na ronde 2:** veertig sites. Het gemiddelde ging van 2,55 naar 3,55. In ronde 2 waren er twee keer prachtig, elf keer mooi en geen enkele keer lelijk. Voor het eerst is er ook per onderdeel een duim gegeven.

| Cijfer | Ronde 1 | Ronde 2 |
|---|---|---|
| 5 prachtig | geen | Glazen huis, Zachte vorm |
| 4 mooi | Lichtglas, Eén dag, Eén kleur | Lichtkamer, Waterlicht, Avondsteen, Vlakken, Nevel, Twee zonnen, Zijde, Binnenplaats, Open lucht, Zonneschijf, Kustlijn |
| 3 gaat wel | Zwitsers raster, Productkaarten, Apparaat, Stille kamer, Blauwdruk, Speelgoed, Modeblad | Kas, Duinen, Muur en blad |
| 2 niet echt | Ochtendkrant, Rauw, Papierknipsel, Zeventig, Tuin, Bauhaus, Risodruk, Pixelbureau | Marktplein, Prikbord, Schaduwspel, Grand théâtre |
| 1 lelijk | Avondsalon, Bewegende letters | geen |

Duimen omhoog in ronde 2, van de 20: indeling 17, beeld 13, beweging 13, letter 6, kleur 3.

## Zeker
- **Een beeld dat je kunt vastpakken.** Beide sites met een 5 hebben zachte 3D-voorwerpen: een glazen maquette en vormen van klei. Avondsteen, Binnenplaats en Kustlijn hebben ook een echt ding of een echte plek, en kregen een 4 en een duim voor het beeld. Een abstract vlak, een schijf of een lichtvlek kreeg meestal een duim omlaag (Schaduwspel, Zonneschijf, Open lucht, Waterlicht).
- **Brede, open, stevige letters.** Manrope (2 van 2), Sora (2 van 2) en Lexend (1 van 1) kregen steeds een duim omhoog. Hanken Grotesk 0 van 4. Outfit, Onest, Figtree, Urbanist, Albert Sans, Red Hat Display en Plus Jakarta Sans allemaal omlaag. Dun en groot blijft goed, maar de vorm van de letter telt meer dan het gewicht.
- **Bont, druk, retro en knutselstijl vallen af.** Papierknipsel, Zeventig, Bauhaus, Risodruk, Pixelbureau, Rauw, Marktplein en Prikbord ("Te druk") kregen allemaal een 2.
- **Sierlijk en klassiek valt af.** Avondsalon 1, Grand théâtre 2, Ochtendkrant 2.

## Waarschijnlijk
- **Kleur is het zwakke punt, ook bij de beste sites.** 17 van de 20 kregen een duim omlaag. Vooral perzik, terracotta, zand en lila. Bij Duinen: "Kleur is middel".
- **Blauw en wit met een warm accent, of kleuren die van blauw naar warm lopen.** De enige drie duimen omhoog: Zijde (wit, met een lint van koraal naar blauw), Open lucht (blauw naar roze naar violet) en Kustlijn (helder blauw met zonlicht). Tegenvoorbeeld: Nevel, dat ook blauw begint maar snel lila wordt.
- **Beweging met een duidelijke rol.** Het hoogste niveau werkte goed als er een ding bewoog (Glazen huis, Zachte vorm). Licht dat alleen ademt viel tegen (Lichtkamer, Binnenplaats, Open lucht).
- **Donker mag.** Avondsteen kreeg een 4, zijn lichte tweeling een 5, met op bijna elk onderdeel dezelfde duim. Het lage cijfer van Avondsalon lag dus aan de sfeer en de letter.

## Weerlegd
- "Verwante kleuren uit één familie." In ronde 1 leek dat de sleutel. In ronde 2 kreeg vrijwel elke site in één kleurfamilie een duim omlaag voor kleur.
- "Een schreefletter doet het altijd minder." Muur en blad met schreef kreeg een 3, dezelfde site zonder schreef een 2. De letter kreeg wel bij allebei een duim omlaag.
- "Zonlicht als onderwerp is genoeg." Schaduwspel was alleen licht en schaduw en kreeg een 2.

## Open vragen
- Welke kleur is echt mooi? Blauw en wit, meerdere heldere kleuren op wit, of juist bijna geen kleur?
- Wordt dezelfde site beter met één kleur of met vier?
- Zacht of vol: mag een heldere kleur helemaal open?
- Een duim omlaag kan "lelijk" of "gewoon" betekenen. Vanaf ronde 3 geeft de opdrachtgever cijfers van 0 tot 5 per onderdeel.
- Blijft de smaak gelijk bij een ander onderwerp? Ronde 1 en 2 gingen over een thuisbatterij, ronde 3 gaat over een AI-collega.

## Score van de voorspellingen
Precies goed zegt weinig, want met steeds hetzelfde cijfer gokken kom je al ver. Daarom telt vooral de volgorde: van elk paar sites met een verschillend cijfer, hoe vaak wees de voorspelling de mooiste aan? Gokken geeft 50 procent. Reken na met `python3 design-lab/score.py 02`.

| Ronde | Volgorde goed | Precies goed | Steeds hetzelfde gokken | Tegenproeven |
|---|---|---|---|---|
| 1 | geen voorspelling | geen voorspelling | 7 van 20 | geen |
| 2 | 76% | 8 van 20 | 11 van 20 | 3 van 3 bij de laagste cijfers |
