# Indeling: Eén as

Zelf bedacht en gekozen. Het hele programma ligt langs één liggende schaal: links deed de AI het zelf, in het midden samen, rechts is een mens nodig. Elke klus staat op zijn plek op die as, zodat de kleurbaan de indeling zelf is en een besluit een klus zichtbaar verschuift.

## Het eerste scherm

```
1280 x 1000. Kolomankers op x: tijd 24, Zelf 88, Bezig 352, Met hulp 624, Wacht 936
+------------------------------------------------------------------------------+
| Nuchter  Kwint Installaties   [Vandaag][Wacht op jou 3][Afspraken][Fouten]   |
|   [Verloop]                [Zoek een klus 240px]  do 14 jan 10:45    h=56    |
+------------------------------------------------------------------------------+
| Taak: [Alle][Mail sorteren][Afspraken bevestigen][Inkoopfacturen]... h=40    |
| Zelf gedaan 67      Bezig 2          Met hulp 7            Wacht 4    h=72   |
| ##blauw#################violet######magenta######rood########oranje####/     |
|   (knoppen; band 1232 x 12, schuine rand rechts)                             |
+------------------------------------------------------------------------------+
| 10:42              o Afspraak met garage Veldkamp                  rij 32px  |
| 10:39              o Werkbon 2321 van Ilse                                   |
| 10:31                                                  o Planning voor maan..|
| 10:26                               o Offerte voor tandarts Mulder           |
| 10:21                                                  o Mail van meneer Post|
| 10:15  o Koperen buis van 22 mm besteld                                      |
| 10:12  o 2 facturen van Verhuur Stam geboekt                                 |
| 10:04  o 5 mails gesorteerd                                                  |
| 09:52                                                  o Offerte voor famil..|
| 09:36                                                  o Factuur van Groot.. |
| 09:20  o 3 afspraken voor maandag bevestigd                                  |
| 09:11  o Werkbon 2318 van Karim uitgewerkt                                   |
| 09:03  o 10 mails gesorteerd                                                 |
| 08:55                               o Zieke monteur opgevangen      Mark     |
| 08:48                               o Factuur van Sanitair Zuid...  Els      |
|  ...   nog 9 regels tot 07:02 11 mails van vannacht gesorteerd               |
| (24 rijen x 32 = 768px; dunne verticale lijn bij elk anker)        y=232-1000|
+------------------------------------------------------------------------------+
```

## De vijf onderdelen

Vandaag: de 24 regels in tijdvolgorde, elk ingesprongen tot zijn stand, met een stip in de baankleur; standkoppen en taakknoppen filteren, en wat niet past vervaagt. Zoeken staat vast in de bovenbalk.
Wacht op jou: het veld schuift naar links en krimpt tot een smalle kolom stipjes van 240px; rechts (1000px, oranje rand) staat links van 280px de drie wachtende klussen en Marks planning onder elkaar, en daarnaast groot het stuk met reden en knoppen. Na een besluit glijdt de stip van oranje naar magenta en telt 3 naar 2.
Afspraken: dezelfde as, nu met negen taakrijen van 56px en op elke rij drie standen (links Doet het zelf, midden Vraagt eerst, rechts Kijkt mee); details klappen onder de rij open. Daaronder drie grenzen als verdeling met schuif: staven links van de grens blauw, rechts oranje, met '8 van de 40 offertes'; de vier vaste afspraken staan helemaal rechts als vaste oranje of blauwe punten met 11, 196, 23, 2.
Fouten: zes rijen in drie kolommen op de as: blauw 'wat er misging', midden 'gezien door en gevolg', en daarachter 'wat de AI leerde', met datum in de tijdkolom.
Verloop: twaalf weken als staven van losse blokjes (1 blokje is 1 uur) over de breedte, foutweken met een merk; rechts in oranje de vijf mensen, Els 6, Tom 5, Karim 3, Mark 2, Ria 1 uur, met wat ze doen.

## Een klus openen

De gekozen rij schuift naar boven tot direct onder de as en het veld eronder wordt een werkblad. Links (440px) staan de stappen als een pad dat over de as zigzagt: stappen van de AI links, 'Tegengehouden: de korting is meer dan 5 procent' in het midden, stappen van Tom of Mark rechts. Rechts (760px) ligt het stuk als echt document, met de 8 procent of de derde pomp aangewezen. Terug en Escape zetten de rij op zijn plek.

## Op de telefoon

De as blijft bovenaan staan als band van 390px met vier tikbare standen. De regels springen in op vier diepten (0, 24, 48, 72px), dus links blijft zelf en rechts blijft mens; titels mogen over twee regels. De vijf onderdelen staan in een balk onderaan en een klus opent als eigen scherm met Terug.
