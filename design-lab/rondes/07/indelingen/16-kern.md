# Indeling: Spoor

Zelf bedacht en gekozen. De hele ochtend staat als negen sporen, één per taak, op een tijdas van 07:00 tot 11:15; de 24 regels liggen op hun tijd en onder de sporen ligt het stuk van de gekozen klus. Snelheid en overzicht in één adem: je ziet in één blik wat liep, wat loopt en wat bij amber stilstaat, en de negen rijen blijven in Afspraken en Fouten op dezelfde plek.

## Het eerste scherm

```
1280 x 1000
+------------------------------------------------------------------------------------------------+
| 48  Nuchter  Vandaag  Wacht op jou 3  Afspraken  Fouten  Verloop  [Zoek of typ een opdracht /] |
+------------------------------------------------------------------------------------------------+
| 40  Donderdag 14 januari  80 klussen: 67 zelf, 7 met hulp, 2 bezig, 4 wachten  [Stand][Taak]   |
+----------------------+-------------------------------------------------------------------------+
| 232 px          28   | 07:00        08:00         09:00         10:00       10:45|  11:15      |
| Mail sorteren     44 | [11 mails van van..]  [14 mails ges..] [10 mails ge..] [5 m][Post]      |
| Afspraken bevest. 44 |  [9 afspraken voor v..]  [Afspraak met..] [3 afspr..]       |[garage..] |
| Inkoopfacturen    44 |    [5 facturen van Buizenh..]  [Factuur..]  [Meijer] [2 fac..]          |
| Werkbonnen        44 |       [4 werkbonnen van gist..]  [Werkbon 2318..]          [Werkbon 2321]|
| Voorraad          44 |            [12 expansievaten besteld]              [Koperen buis..]     |
| Offertes          44 |              [Offerte voor VvE De H..]      [Van Dam ] [Mulder]         |
| Monteurs          44 |  [3 klussen voor vrijdag..]      [Zieke monteur..]      [Planning ma..] |
| Onderhoud         44 |  Kijkt mee. Begint op 18 januari.                                       |
| Foto's bij werkb. 44 |  Kijkt mee. Begint op 25 januari.                                       |
+----------------------+-------------------------------------------------------------------------+
| lade 488 hoog:  [Factuur Meijer 09:36] [Van Dam 09:52] [Post 10:21] | Mark: Planning maandag    |
+-------------------------------+----------------------------------------------------------------+
| 400 px                        | 880 px  INKOOPFACTUUR naast bestelling 4471                    |
| Factuur van Groothandel Meijer| Artikel            Besteld  Op de factuur  Prijs per stuk      |
| Het verschil is € 236.        | Radiator type 22       6          6            € 148           |
| Boven € 50 beslis jij.        | Thermostaatkraan      12         12             € 21           |
| 09:36 Factuur gelezen  Mailbox| Circulatiepomp         2        [3]            € 236  <- amber |
| 09:37 Naast 4471      Voorraad|                                                                |
| 09:37 Verschil      Boekhoud. | Besteld € 1.612     Gefactureerd € 1.848     Verschil € 236    |
| 09:38 Tegengehouden Afspraken | [Toch goedkeuren  Enter]   [Terugsturen  T]                    |
+-------------------------------+----------------------------------------------------------------+
```

## De vijf onderdelen

Vandaag: de sporen zelf; een blok is zo breed als de ruimte tot de volgende klus (titel staat volledig in de knop, zichtbaar afgekapt), Zelf gedaan is stil grijs, Met hulp heeft de naam (Tom, Mark, Els), Bezig een blauwe rand, Wacht amber met woord; een blauwe nu-lijn staat op 10:45. Wacht op jou: alles wat niet wacht vervaagt en de lade wordt de rij van drie, met Mark apart, pijltjes links en rechts wisselen, na een besluit schuift het blok van amber naar gedaan en telt 3, 2, 1.
Afspraken: dezelfde negen rijen, maar de tijdas maakt plaats voor kolommen eigenaar, sinds, gedaan, aangepast en de drie standen als schakelaar in de rij; de lade toont advies, mag, mag niet, de drie grenzen als schuif met verdeling in staafjes ("8 van de 40 offertes") en de vier vaste afspraken. Fouten: dezelfde rijen met een as van week 44 tot 2, de zes fouten als ruitjes op taak en week; de lade is het logboek met wat, gezien door, gevolg en geleerd.
Verloop: dezelfde weekas, nu over de volle hoogte: uren als gestapelde blokjes per week met klussen eronder, ruitjes in de foutweken, week 52 en 53 gemerkt als kerstvakantie en week 2 als lopend; de lade toont de vijf mensen als rijen met uur en wat ze doen.

## Een klus openen

Klik of Enter op een blok: het blok krijgt een blauwe rand, een dunne loodlijn zakt naar de lade en daar staan links uitleg en stappen met tijd en systeem (JetBrains Mono) en rechts het stuk, in 150 ms. De stappen verschijnen ook als streepjes op het eigen spoor. Zonder stuk krijgen de stappen de volle breedte. Escape klapt de lade in en de sporen worden hoger.

## Op de telefoon

De tijdas kantelt: tijd loopt van boven naar beneden met uurkoppen, elke regel is een rij van 44 pixels met een smal streepje op de plek van zijn taakspoor, zodat de negen sporen als een rail links zichtbaar blijven. De vijf onderdelen staan onderaan en een klus opent als eigen scherm met Terug.
