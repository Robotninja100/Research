# Indeling: Eén tabel, vijf opgeslagen weergaven

Zelf bedacht en gekozen. Het hele product is één database op volle breedte, zonder menu links: de vijf onderdelen zijn tabbladen boven dezelfde tabel, en daaronder wissel je Lijst, Bord, Tijdlijn en Stukken. Bij elke wissel schuiven dezelfde 24 rijen naar hun nieuwe plek, en dat is de kern van de stijl Weergave.

## Het eerste scherm

```
1280 x 1000
+------------------------------------------------------------------------------+
| Nuchter  Kwint Installaties          [Zoek een klus 320]   10:45  Sanne      | 48
+------------------------------------------------------------------------------+
| Vandaag | Wacht op jou 3 | Afspraken | Fouten | Verloop                       | 40
+------------------------------------------------------------------------------+
| [Lijst] Bord Tijdlijn Stukken | Groeperen: Stand v | Sorteren: Tijd v | Taak v| 48
+------------------------------------------------------------------------------+
| 80 klussen: 67 zelf gedaan, 7 met hulp, 2 bezig, 4 wachten                    | 32
+------+------------------------------------------+-----------------+----+-----+
| Tijd | Klus (520)                               | Taak (220)      |Aant|Wie  | 32
+------+------------------------------------------+-----------------+----+-----+
| v Wacht  4                                                                    | 36
|09:36 | Factuur van Groothandel Meijer   [stuk]  | (Inkoopfact.)   |  1 |Sanne| 36
|09:52 | Offerte voor familie Van Dam     [stuk]  | (Offertes)      |  1 |Sanne| 36
|      +-- opengeklapt, 1232 x 440 ------------------------------------------+  |
|      | OFFERTE (720)                        | Stappen (480)                | |
|      | Warmtepomp 8 kW      1       € 6.900 | 09:52 Aanvraag en foto's     | |
|      | Korting 8 procent            - € 960 | 09:58 Tegengehouden          | |
|      | Totaal                      € 11.040 | [Goedkeuren] [Maak er 5 ..]  | |
|      +----------------------------------------------------------------------+ |
|10:21 | Mail van meneer Post             [stuk]  | (Mail)          |  1 |Sanne| 36
|10:31 | Planning voor maandag            [stuk]  | (Monteurs)      |  1 |Mark | 36
| v Bezig  2                                                                    |
|10:39 | Werkbon 2321 van Ilse                    | (Werkbonnen)    |  1 |     |
+------------------------------------------------------------------------------+
```

## De vijf onderdelen

Vandaag: de gegroepeerde tabel zelf, rijen van 36 px, taak als klein gekleurd label. Wacht op jou: hetzelfde blad gefilterd op Wacht, met alle vier de rijen al open met reden, stuk en knoppen (Mark onderaan met Herinner Mark).
Afspraken: tabel met negen taken als rijen en kolommen Eigenaar, Sinds, Gedaan, Aangepast, Vrijheid (drie knoppen in de cel); erboven drie regels met schuif en een strook verdeling ("8 van de 40 offertes"), eronder de vier vaste afspraken. Fouten: zes rijen met kolommen Datum, Taak, Wat, Gezien, Geleerd; openklappen toont het gevolg. Verloop: twaalf weekrijen met uren als balk van losse blokjes, klussen en een foutmarkering, daaronder de vijf mensen als tabel.

## Een klus openen

De rij klapt ter plekke open tot 440 px hoog en duwt de rest omlaag; links staat het stuk als document (720 px), rechts de stappen met tijd en systeem. Er is geen zijpaneel; Escape klapt dicht.

## Op de telefoon

Elke rij wordt twee regels (tijd en titel, daaronder label en stand), de weergaveknoppen schuiven in eigen balk, de vijf tabbladen staan onderaan en een klus opent als eigen scherm met Terug.
