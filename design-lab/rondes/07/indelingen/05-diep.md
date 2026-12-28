# Indeling: Vellen

Zelf bedacht en gekozen. Het programma is een rij vellen die over elkaar liggen: geheel, taak, klus, stappen, stuk. Links is diepblauw en elke laag naar rechts wordt lichter, tot het witte papier; wat je niet meer nodig hebt vouwt tot een smalle rug, zodat je altijd ziet waar je vandaan komt.

## Het eerste scherm

```
1280 x 1000. Elk vel: hoeken links 12 px, scherpe rand, smalle schaduw naar links.
GEHEEL 200     |RUG 48|KLUSSEN 304          |STAPPEN 240       |STUK 488
#0a2a78        |#1149c9|#a9cdff             |#dcebff           |#f3f8ff
+--------------+---+---------------------+------------------+----------------------------+
| Nuchter      | T | Vandaag, 80 klussen | Offerte voor     | Offerte voor familie       |
| Kwint        | a | [Zoek_____________] | familie Van Dam  | Van Dam          (titel 20)|
| Installaties | a | Zelf 67  Hulp 7     | Wacht op jou     | +------------------------+ |
| do 14 jan    | k | Bezig 2  Wacht 4    | De korting is    | | Onderdeel Aantal Bedrag| |
| 10:45        |   |---------------------| 8 procent. Boven | | Warmtepomp 8 kW  6.900 | |
|              | A | 07:02 11 mails van..| 5 procent beslis | | Boiler 200 liter 1.600 | |
| Vandaag   80 | l | 07:05 3 klussen voor| jij.             | | Montage 24 uur   1.680 | |
| Wacht op     | l | 07:15 9 afspraken ..|                  | | Leidingen e.d.   1.420 | |
|  jou     [3] | e | ... 24 regels van   | 09:52 Aanvraag en| | Ketel afvoeren     400 | |
| Afspraken  9 | s |     32 px hoog      |  foto's gelezen  | |                        | |
| Fouten     6 |   | 09:36 Factuur van.. |  Klantkaart      | | Subtotaal     € 12.000 | |
| Verloop 17 u | 8 |[09:52 Offerte voor  | 09:54 Warmtepomp | |[Korting 8%      -€ 960]| |
|              | 0 |  familie Van Dam   >| 09:57 Offerte    | | Totaal        € 11.040 | |
|              |   | 10:04 5 mails ges.. |  opgesteld       | +------------------------+ |
|              |   | ...                 |[09:58 Tegenge-   |  papier 440 x 620          |
|              |   | 10:39 Werkbon 2321  |  houden]         |                            |
| Sanne Kwint  |   | 10:42 Afspraak met..|                  | [Goedkeuren] [Maak er 5    |
| Eigenaar     |   |                     |                  |  procent van]  [Afwijzen]  |
+--------------+---+---------------------+------------------+----------------------------+
```

## De vijf onderdelen

Vandaag: taakvel (208 px open, hier als rug) met Alles 80, Mail sorteren 41, Afspraken bevestigen 14, Inkoopfacturen boeken 9, Werkbonnen uitwerken 6, Monteurs inplannen 5, Offertes opstellen 3, Voorraad bijbestellen 2, elk met een balk vanaf nul; daarnaast alle 24 regels zonder schuiven, stand als vorm plus woord, Wacht met gele vlag. Wacht op jou: het klussenvel toont drie grote gele regels (Van Dam, Meijer, Post) en daaronder apart Planning voor maandag van Mark; stuk en knoppen staan op het lichtste vel.
Afspraken: vel van 280 px met negen taken gegroepeerd op de drie standen en onderaan de vier vaste afspraken met 11, 196, 23 en 2; vel van 320 px met de gekozen taak (drie standknoppen, eigenaar, sinds, gedaan, aangepast, advies, mag, mag niet); vel van 480 px met de grens: liggende balken (14, 5, 6, 7, 5, 2, 1), de schuif als waterlijn erdoor en groot 8 van de 40 offertes; taken zonder grens tonen daar hun klussen van vandaag. Fouten: logboekvel van 440 px met zes regels per week, rechts het diepere vel met wat, gezien, gevolg, geleerd en een knop naar de taak.
Verloop: breed vel met twaalf weken als staven van gestapelde laagjes (1 per uur), klussen eronder, foutweken gemerkt, 52 en 53 als kerstvakantie, week 2 open omlijnd; rechts een vel met de vijf mensen (6, 5, 3, 2, 1 uur) en wat ze ermee doen. Week 2 aanklikken opent ma 148, di 139, wo 141, do 80.

## Een klus openen

Een klik op een regel laat een stappenvel van rechts over de klussen schuiven, met het stuk als vel erbovenop; de vorige lagen wijken 12 px terug en het taakvel vouwt tot een rug van 48 px met staande tekst. Een stap aanklikken laat de bijbehorende plek op het stuk oplichten; een klus zonder stuk toont op het lichtste vel de uitleg en het systeem. Een rug aanklikken of Escape schuift de diepere vellen weg.

## Op de telefoon

Elke laag is een heel scherm dat van rechts binnenschuift; links blijven van elke vorige laag randjes van 8 px in de eigen blauwtint staan, zodat de diepte zichtbaar blijft. Bovenaan Terug, onderaan de vijf onderdelen; Stappen en Stuk staan als schakelaar op hetzelfde scherm.
