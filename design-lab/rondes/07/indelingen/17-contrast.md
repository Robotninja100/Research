# Indeling: Het jaarverslag van vandaag

Zelf bedacht en gekozen. Het scherm begint met de stand van de dag als groot gezette volzin, waarin elk getal een knop is die het register eronder filtert. Alles staat in een zetspiegel over de volle breedte en een klus vouwt open op zijn eigen plek, zonder zijpaneel.

## Het eerste scherm

```
1280 x 1000. Een zetspiegel van 1120, kantlijn 80.
+------------------------------------------------------------------------------------------------+
| Nuchter                                                     [Zoeken 280]   do 14 jan 10:45 h56|
+------------------------------------------------------------------------------------------------+
|                                                                                                |
|   De AI deed vandaag 80 klussen. 67 zelf, 7 met hulp,                    (40px, 600)          |
|   2 lopen nog en 4 wachten, waarvan 3 op jou.                                        h144      |
|   Taak: [Alle] Mail  Monteurs  Afspraken  Facturen  Werkbonnen  Voorraad  Offertes   h40      |
|                                                                                                |
|  ##### ZWART 1120 x 216 #####################################################################  |
|  # 09:36  Factuur van Groothandel Meijer      Verschil € 236          [Bekijk]             #  |
|  # 09:52  Offerte voor familie Van Dam        Korting 8 procent       [Bekijk]             #  |
|  # 10:21  Mail van meneer Post                Wil een mens spreken    [Bekijk]             #  |
|  ############################################################################################  |
|                                                                                                |
|  10 uur   10:42  Afspraak met garage Veldkamp          Afspraken bevestigen      Bezig         |
|  (24px)   10:39  Werkbon 2321 van Ilse                 Werkbonnen uitwerken      Bezig         |
|           10:31  Planning voor maandag                 Monteurs inplannen        Wacht, Mark   |
|           10:26  Offerte voor tandarts Mulder          Offertes opstellen        Met hulp      |
|           10:15  Koperen buis van 22 mm besteld        Voorraad bijbestellen     Zelf gedaan   |
|           10:12  2 facturen van Verhuur Stam geboekt   Inkoopfacturen boeken     Zelf gedaan   |
|  9 uur    09:52  ...  (rijen van 36 px)                                                        |
+------------------------------------------------------------------------------------------------+
|  Vandaag        Wacht op jou 3        Afspraken        Fouten        Verloop            h56   |
+------------------------------------------------------------------------------------------------+
```

## De vijf onderdelen

Vandaag: de volzin en het register per uur, met het uur in 24px in de marge en rijen van 36 px tussen haarlijnen.
Wacht op jou: het zwarte blok boven het register; als onderdeel worden het drie hoofdstukken onder elkaar, elk met de reden in 32px, het stuk en de knoppen, en Mark als korte slotregel.
Afspraken: een gezette tabel van negen taken met drie standen per rij, de gekozen stand zwart omgekeerd; de grenzen als zin '8 van de 40 offertes' boven schuif en verdeling, daarna de vier vaste afspraken.
Fouten: een erratalijst met de datum in de marge, wat er misging in 20px en gezien, gevolg en geleerd in drie smalle kolommen.
Verloop: twaalf weken als staven op volle breedte, met de vijf mensen als tabel eronder.

## Een klus openen

De rij schuift open tot ongeveer 560 px: links 400 px uitleg en stappen met tijd en systeem, rechts 680 px het stuk. De andere rijen schuiven omlaag en worden grijs, het zwarte blok klapt in tot een regel, en Escape sluit de rij.

## Op de telefoon

De volzin blijft bovenaan in 28px met het zwarte blok eronder, rijen van twee regels en de vijf onderdelen onderin. Een klus opent als eigen scherm met Terug, eerst het stuk en dan de stappen.
