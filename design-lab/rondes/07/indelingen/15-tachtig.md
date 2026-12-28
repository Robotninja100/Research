# Indeling: Uurkolommen

Zelf bedacht en gekozen. Het veld van 80 blokjes is het hoofdscherm: op tijd staat het in vier uurkolommen (07, 08, 09, 10), en recht onder elke kolom staan de titels van de klussen uit dat uur. Veld en register zijn zo één ding. Kies je Op taak of Op stand, dan reist elk blokje naar zijn nieuwe groep en reizen de titels mee.

## Het eerste scherm

```
1280 x 1000, marge 32, raster 4
+------------------------------------------------------------------------------+
| Nuchter  [Vandaag] Wacht op jou 3  Afspraken  Fouten  Verloop   [Zoek]  10:45| 56
+------------------------------------------------------------------------------+
| Donderdag 14 januari            Schik: [Op tijd] Op taak Op stand  Alle taken| 64
| 80 klussen                                                                   |
| #Zelf gedaan 67  :Met hulp 7  oBezig 2  @Wacht 4                             | 32
|                                                                              |
| ######## (32)       .                  .                  .                 |
| ########            ######## (19)      .                  .                 | veld
| ########            ########           ######## (16)      ######## (13)     | 1216x176
| ########            ###:::::           ######@@           ####@:@o o        | blok 32, tussen 4
| 07:00               08:00              09:00              10:00             | 24
|------------------   ----------------   ----------------   ----------------- | kolom 284, tussen 26
| 07:02 11 mails van  08:05 14 mails     09:03 10 mails     10:04 5 mails     |
|  vannacht gesorteerd  gesorteerd         gesorteerd         gesorteerd      |
| 07:05 3 klussen     08:10 12 expansie- 09:11 Werkbon 2318 10:12 2 facturen  |
|  voor vrijdag         vaten besteld      van Karim        10:15 Koperen buis|
| 07:15 9 afspraken   08:20 Offerte VvE  09:20 3 afspraken  10:21 Mail Post @ | rijen 44
| 07:30 5 facturen    08:32 De Boer      09:36 Factuur    @ 10:26 Mulder      |
| 07:48 4 werkbonnen  08:48 Sanitair     09:52 Van Dam    @ 10:31 Planning  @ |
|                     08:55 Zieke monteur                   10:39 Werkbon 2321|
|                                                           10:42 Veldkamp    |
+------------------------------------------------------------------------------+
```

## De vijf onderdelen

Vandaag: het veld boven (1216 x 176) en daaronder het register in vier kolommen; hover op een titel licht zijn blokjes op, en Op taak maakt er zeven rijen van (Mail 41, Afspraken 14, Facturen 9, Werkbonnen 6, Monteurs 5, Offertes 3, Voorraad 2). Wacht op jou: de drie zwarte blokjes van Sanne groeien tot drie brede kolommen van 392 px, elk met de reden, het stuk verkleind maar leesbaar en de knoppen; Mark staat als één regel eronder met Herinner Mark, en na een besluit kleurt het blokje en verspringt de teller.

Afspraken: boven de drie grenzen als velden van losse blokjes (40, 196 en 64 stukken) in stappen op een as, met de schuif eronder en '8 van de 40 offertes'; wat boven de grens valt wordt zwart. Daaronder negen taakrijen van 48 px met de driestandenknop, eigenaar en gedaan/aangepast (uitklappen geeft advies, mag en mag niet), en de vier vaste afspraken als vier zinnen met 11, 196, 23 en 2.

Fouten: een logboek van zes rijen van 112 px met datum links, dan wat, wie het zag, gevolg en 'geleerd' in een lichtblauw vlak; boven de rijen staat per week (44 tot 2) een blokje, zwart als er een fout was. Verloop: twaalf kolommen van 5 blokjes breed, 1 blokje is 10 klussen (laatste blokje deels gevuld), uren als getal erboven, week 52 en 53 met 'Kerstvakantie'; rechts (320 px) de vijf mensen met uren als blokjes en wat ze doen.

## Een klus openen

De blokjes van de klus blijven staan en schuiven naar linksboven; de rest van het veld vervaagt en trekt weg. Daaronder komt het stuk op ware vorm, 816 px breed en gecentreerd op de linkerkant. De stappen staan boven het stuk als een horizontale rij genummerde blokjes met tijd en systeem, de laatste (Tegengehouden) zwart. Rechts alleen de reden en de knoppen (336 px). Terug of Escape laat alles terugreizen.

## Op de telefoon

De vier uren komen onder elkaar: per uur een veld van 10 blokjes breed (32 px, tussen 4) met direct daaronder zijn titels. De schikknoppen blijven bovenaan plakken en de vijf onderdelen staan in een balk onderaan; een klus is een eigen scherm met Terug.
