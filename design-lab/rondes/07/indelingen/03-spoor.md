# Indeling: Dagspoor

Zelf bedacht en gekozen. De hele ochtend is één trace: alle 24 regels staan onder elkaar op dezelfde tijdas van 07:00 tot 11:00, als een waterval over de volle breedte, zonder zijpaneel. Je ziet meteen wat snel ging, waar op een mens is gewacht en wat nu nog openstaat, en elk balkje is bewijs dat je kunt openklappen.

## Het eerste scherm

```
1280 x 1000
+------------------------------------------------------------------------------+ 48
|Nuchter  Vandaag  Wacht op jou 3  Afspraken  Fouten  Verloop  [Zoek klus 240]|
+------------------------------------------------------------------------------+ 48
|Donderdag 14 januari  80 klussen  [Alles][Zelf gedaan 67][Met hulp 7][Bezig 2]|
|                                  [Wacht 4]                     [Taak: alle v]|
+---------------------------+------------------------------------+-------------+ 32
|KLUS (368)                 |07:00    08:00    09:00    10:00  nu| STAND (128)|
+---------------------------+------------------------------------+-------------+
|07:02 11 mails van vannacht|#                                  ¦| Zelf gedaan|
|07:05 3 klussen voor vrij..| #.........#  Mark                 ¦| Met hulp   |
|07:15 9 afspraken voor ... |    #                              ¦| Zelf gedaan|
|07:30 5 facturen van Bui.. |       #                           ¦| Zelf gedaan|
|07:48 4 werkbonnen van ... |          #                        ¦| Zelf gedaan|
|        (8 px lucht tussen de uren)                                           |
|08:20 Offerte voor VvE ... |                 #..........# Tom  ¦| Met hulp   |
|  ... rijen van 32 px ...  |                                   ¦|            |
|09:36 Factuur van Groot... |                        ##=========¦| Wacht      |
|09:52 Offerte voor fami... |                           ##======¦| Wacht      |
|10:21 Mail van meneer Post |                                #==¦| Wacht      |
|10:31 Planning voor maan.. |                                 #=¦| Wacht      |
|10:39 Werkbon 2321 van Ilse|                                  #>| Bezig     |
|10:42 Afspraak met gara... |                                   >| Bezig     |
+---------------------------+------------------------------------+-------------+
|# stap van de AI  ... wachten op collega  === wacht nu (amber)        ~40 px  |
+------------------------------------------------------------------------------+
Kolommen: marge 16, klus 368, as 752 (3,1 px per minuut), stand 128, marge 16.
```

## De vijf onderdelen

Vandaag: de waterval hierboven, met groene blokjes per stap (minimaal 4 px), een dunne stippellijn voor wachten op Mark, Tom of Els en een blauwe loodlijn die de muis volgt met de tijd in mono. Gefilterde rijen vervagen tot 25 procent, zoeken laat alleen treffers staan of toont Niets gevonden.

Wacht op jou: dezelfde as, maar de drie sporen van Sanne staan opengeklapt onder elkaar met reden ("De korting is 8 procent. Boven 5 procent beslis jij."), stuk en knoppen; Planning voor maandag staat als vierde dichte regel met Herinner Mark. Na een besluit stopt de amberbalk bij 10:45, wordt groen, de regel meldt de uitkomst met Ongedaan maken en de teller gaat van 3 naar 2.

Afspraken: boven negen rijen van 36 px (taak, eigenaar, sinds, gedaan en aangepast, drie standen), met advies, mag en mag niet uitklapbaar. Daaronder de drie grenzen als echte waterval: elke stap is een balk die begint waar de vorige eindigt (Korting 14, 5, 6, 7, 5, 2, 1 op een as tot 40), de schuif trekt een loodlijn en alles rechts ervan is amber, met "8 van de 40 offertes". Onderaan de vier vaste afspraken met 11, 196, 23 en 2.

Fouten: een logboek op een as van week 44 tot week 2, per fout een rij met een merkteken in zijn week, datum, taak en "wat". Uitklappen geeft een spoor van drie stappen: gezien door, gevolg, geleerd.

Verloop: twaalf weekrijen op een gemeenschappelijke nulas, uren als losse blokjes (1 blokje is 1 uur), klussen als getal in mono en een ruit in de weken met een fout; week 52 en 53 dragen het woord kerstvakantie en week 2 "loopt nog". Ernaast de vijf mensen als aansluitende balkjes 6, 5, 3, 2 en 1 uur, met wat ze ermee doen.

## Een klus openen

De rij klapt op zijn plek open en de rijen eronder schuiven omlaag. Eerst de stappen als eigen waterval met een ingezoomde as: 09:36 Factuur gelezen (Mailbox), 09:37 Naast bestelling 4471 gelegd (Voorraad), 09:37 Verschil van € 236 gevonden (Boekhouding), 09:38 Tegengehouden (Afspraken), dan een asbreuk en een amberbalk van 67 minuten tot nu; de balkjes tekenen zich in 300 ms op. Daaronder over de volle breedte het stuk, met de regel Circulatiepomp 2 besteld, 3 op de factuur, € 236 gemarkeerd, en Toch goedkeuren en Terugsturen; wijzen op een stap licht de bijbehorende plek in het stuk op. Escape sluit.

## Op de telefoon

De tijdas blijft: elke klus is twee regels, titel met stand en daaronder een spoorstrook van 358 px op dezelfde schaal, met de uren vast bovenaan en de nu-lijn door alles heen. De vijf onderdelen staan in een balk onderaan; een klus opent als eigen scherm met Terug, de stappen verticaal en het stuk eronder.
