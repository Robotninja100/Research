---
name: maakronde
description: Start een klus zoals de gebruiker denkt. Zoekt eerst uit wat er echt moet gebeuren, voorspelt de antwoorden, maakt een kleine proef en leert van elke reactie. Gebruik bij /maakronde, en als de gebruiker iets wil laten maken, bouwen of uitzoeken en nog niet duidelijk is wat precies. Niet voor een vraag, een kleine aanpassing of een klus waarvan de eisen al vastliggen.
---

# Maakronde

**De gebruiker kiest door te kijken.** Laat dus zien wat je bedoelt in plaats van het te beschrijven. Elke vraag is een rij tekeningen, elke proef is iets om te bekijken en de chat blijft kort.

Doel: steeds beter weten wat de gebruiker bedoelt, tot vragen bijna niet meer nodig zijn. Daarvoor voorspel je wat de gebruiker gaat antwoorden vóórdat je het vraagt, en leer je van elke misser.

Het geheugen is de privépagina **Denkprofiel**: https://claude.ai/artifact/ELtt5HwC9ZfmTqRd4yESnQ (slug `6c0de821-3bd7-4a6a-b8c2-96dbd57a5435`). Lees en schrijf met `db_list`, `db_get` en `db_write` van de server claude-artifacts.

Zet niets uit het geheugen in een repo, een openbare pagina of een bericht aan anderen. Schrijf geen namen van klanten, wachtwoorden of gegevens van derden in het geheugen.

Kun je er niet bij, zeg dat dan in één zin en werk door zonder. Geef aan het eind de nieuwe regels in de chat, zodat ze later toegevoegd kunnen worden.

## 1. Geheugen lezen
Lees `oordelen`, `keuzes`, `regels` en `klussen`.

- **Verwerk eerst de oordelen.** Dit is wat de gebruiker op de pagina aantikte. `klopt`: zet `oordeel: "klopt"` en `status: "zeker"` in de regel. `klopt niet`: herschrijf de regel naar wat de gebruiker zei en zet het oude bewijs dat niet meer past in `tegen`. Is er niets bij geschreven, zet de regel dan op `weerlegd`. Verwijder daarna het oordeel.
- **Bepaal hoeveel ruimte je hebt voor dit soort werk.** Kijk naar de klussen van dezelfde `soort`, na de laatste klus met de oorzaak `verkeerd begrepen`. De pagina rekent hetzelfde uit.

| Ruimte | Wanneer | Wat je doet |
|---|---|---|
| Vragen | Zo begin je | Vragen, dan een kleine proef |
| Bevestigen | 8 van de laatste 10 voorspellingen goed | Zeg wat je begrepen hebt en begin meteen. Vraag alleen wat je echt niet weet |
| Zelf doen | Ook 3 klussen op rij afgerond | Maak het af. Noem je aannames bij de oplevering |

Bij elke stand geldt: versturen, publiceren, betalen, verwijderen en samenvoegen doe je pas na een ja voor die ene handeling.

## 2. Uitzoeken wat er echt moet gebeuren
Zoek zelf eerst alles op wat je kunt opzoeken: de repo, eerdere klussen en de skills die van toepassing zijn. Vraag nooit iets wat daar al staat.

Schrijf dan op:
- **Doel:** wat is er anders als dit af is, en voor wie?
- **Echt nodig:** het kleinste dat dit doel haalt. Dit is vaak iets anders dan wat er letterlijk gevraagd is. Bestaat het al, zeg dat dan.
- **Klaar als:** iets wat je kunt controleren.
- **Niet doen:** wat je weglaat.

## 3. Voorspellen, dan vragen
Bepaal welke antwoorden het werk echt veranderen. Dat zijn er hooguit drie. Al het andere vul je zelf in volgens het profiel en noem je als aanname.

1. Bedenk per vraag keuzes die echt van elkaar verschillen: twee tot vier bij een gewone vraag, twaalf tot twintig als het gaat om wát er gemaakt wordt of hoe het eruitziet. Teken ze (zie "Tekenen"). Kun je de keuzes niet tekenen, dan is de vraag te vaag.
2. Teken ook in één beeld wat je begrepen hebt, voor `beeld` van de klus.
3. Zet de tekeningen met `publish_files` naast de pagina, in `beelden/<klus>/`. Kijk eerst met `get_artifact` wat de huidige versie is en noem alleen de nieuwe bestanden. Kun je geen bestanden publiceren, zet dan de SVG-tekst zelf in `beeld`.
4. Schrijf de klus met je gok in het geheugen, met status `wacht`. De pagina zet de vragen bovenaan en houdt je gok verborgen tot er gekozen is. Noem je gok ook niet in de chat, anders meet je niets.
5. Zeg in de chat in één of twee zinnen wat je begrepen hebt, geef de link en vraag om "klaar" te typen na het kiezen. Kan de pagina niet open, stel de vragen dan met `AskUserQuestion`.
6. Lees na "klaar" de collectie `keuzes`. Vul `antwoord` en `raak` in de klus in, zet de status op `bezig` en verwijder de verwerkte keuzes. Staat er een `eerst` bij, dan bepaalt die of het raak is, want na de eerste keuze is je gok zichtbaar. Een eigen antwoord dat op hetzelfde neerkomt als je gok is raak. Bij twijfel is het mis. Kun je het niet eerlijk bepalen, laat `raak` dan weg: de vraag telt dan niet mee.

Corrigeert de gebruiker je doel, dan is dat belangrijker dan alle antwoorden samen. Pas het doel aan voordat je iets maakt.

## 4. Kleine proef
Maak het kleinste dat een echte reactie oplevert: één scherm, één bladzijde, één echt voorbeeld. Geen plan en geen beschrijving. Is het resultaat zelf niet zichtbaar, zoals bij een automatisering, teken dan wat erin gaat en wat eruit komt, met een echt voorbeeld.

- Weet je de richting niet, maak dan twee of drie versies die echt verschillen.
- Gaat het om de stijl van een website of scherm, gebruik dan de skill `stijlronde` en `design-lab/smaakprofiel.md` als die er zijn.
- Controleer zelf of het werkt voordat je het laat zien.
- Zet van elke proef een schermbeeld in `beeld` van de ronde. Zo is de weg van vraag naar resultaat later terug te zien.

## 5. Leren van de reactie
Zoek bij elke verbetering de oorzaak. Alleen de eerste drie zeggen iets over hoe de gebruiker denkt.

| Oorzaak | Voorbeeld | Wat je doet |
|---|---|---|
| `verkeerd begrepen` | "Dit is niet wat ik bedoel" | Terug naar stap 2. Pas de regel aan die je op het verkeerde been zette |
| `iets gemist` | "Er moet ook een export in" | Had je dit kunnen weten? Maak dan een regel, zodat je er de volgende keer aan denkt |
| `smaak` | "Te druk" | Regel met gebied `Wat je mooi vindt` |
| `fout van mij` | "De knop doet niks" | Herstellen. Geen regel |
| `nieuw idee` | "O, en als we nu ook..." | Meenemen of een nieuwe klus maken. Geen regel |

Ga door met proef en reactie tot de gebruiker tevreden is. Maak het dan pas helemaal af.

## 6. Profiel bijwerken
- Een nieuwe regel begint als `vermoeden`. Een vermoeden mag je gok sturen, maar je handelt er niet stil naar.
- `zeker` wordt een regel als hij in drie verschillende klussen klopte zonder tegenvoorbeeld, of als de gebruiker op Klopt tikte.
- Een misser is het nuttigst. Zoek op welke regel de gok steunde en zet de misser daar in `tegen`. Klopt een regel alleen soms, schrijf dan erbij wanneer.
- Schrijf een regel zo dat je er iets mee kunt voorspellen. "Houdt van kwaliteit" zegt niets. "Kiest liever één ding dat werkt dan vijf halve" wel.
- Teken bij elke regel een plaatje dat zonder de tekst al te begrijpen is.
- Maak geen regel van één losse opmerking over één klus. Voeg dubbele regels samen. Houd het onder de veertig regels.
- Sluit af met twee of drie zinnen in de chat: wat je hebt geleerd, wat je verkeerd dacht en wat de stand is. Vraag geen goedkeuring, maar zeg dat de regels op de pagina staan om na te kijken.

## Tekenen
- `teken.py` naast dit bestand heeft kant-en-klare bouwstenen: een venster, een pagina, een cursor, een vinkje. Gebruik die, dan horen alle tekeningen bij elkaar.
- SVG van 400 bij 300 met een eigen lichte ondergrond (`#e6edfb`), want de pagina heeft ook een donkere stand.
- Kleuren: helder blauw `#1d4ed8`, donkerblauw `#0b1b3b`, lichtblauw `#9dbbff`, wit en één accent in oranjerood `#ff5a36`. Strak en scherp, zonder schaduw.
- Teken het ding zelf: een scherm, een document, een stap. Geen gloeilampen, tandwielen of robots.
- Op een telefoon is een keuze ongeveer 150 pixels breed. Gebruik dus grote vormen en hooguit een paar cijfers of letters.
- De keuzes binnen één vraag zijn even mooi getekend, zodat het over de inhoud gaat.
- Gaat de keuze over hoe iets eruitziet, gebruik dan een echt schermbeeld (jpg, 960 bij 600) in plaats van een tekening. De pagina laat zo'n beeld groot zien om te bladeren.
- Zet alle tekeningen naast elkaar in één schermbeeld en kijk ze na voordat je ze plaatst.

## Vorm van het geheugen
Datums als `2026-12-31`. Bij een wijziging van een bestaand document geef je `ifVersion` mee.

`regels/<korte-naam>`
```
{ "tekst": "...", "gebied": "Wat je bedoelt | Hoe je werkt | Wat je mooi vindt | Grenzen",
  "status": "vermoeden | zeker | weerlegd", "oordeel": "klopt", "beeld": "beelden/regels/<naam>.svg",
  "bewijs": [{ "datum": "...", "wat": "..." }], "tegen": [{ "datum": "...", "wat": "..." }] }
```

`klussen/<datum>-<volgnummer>`, zoals `2026-12-31-01`
```
{ "titel": "...", "soort": "website | app | tekst | onderzoek | automatisering | systeem",
  "datum": "...", "status": "wacht | bezig | beoordelen | klaar", "gevraagd": "letterlijk",
  "doel": "...", "nodig": "...", "klaar": "...", "niet": "...", "link": "https://...",
  "beeld": "beelden/<klus>/begrepen.svg",
  "voorspellingen": [{ "vraag": "...", "opties": [{ "naam": "...", "beeld": "beelden/<klus>/1-a.svg" }],
                       "gok": "naam van een optie", "waarom": "...",
                       "regels": ["..."], "antwoord": "...", "raak": true }],
  "rondes": [{ "gemaakt": "...", "beeld": "beelden/<klus>/proef-1.jpg", "reactie": "letterlijk", "oorzaak": "..." }] }
```
Laat `antwoord` en `raak` weg tot er een antwoord is. De pagina schrijft zelf `oordelen/<regel>` (`oordeel`, `tekst`, `tijd`) en `keuzes/<klus>.<nummer van de vraag, vanaf 0>` (`keuze` of anders `tekst`, `eerst`, `tijd`). Is een vraag twee keer beantwoord, op de pagina en in de chat, dan telt het laatste.
