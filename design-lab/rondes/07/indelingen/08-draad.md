# Indeling: Het schema

Zelf bedacht en gekozen. Het hele bedrijf is één canvas van links naar rechts: waar werk binnenkomt, welke taak de AI doet, langs welke afspraak het gaat en waar het eindigt. De verbindingen zijn zo dik als het aantal klussen, en de vier die wachten staan als oranje blokken stil vóór een mens.

## Het eerste scherm

```
1280 x 1000. Kolommen: Binnen x24 b168 | Taak x304 b232 | Afspraak x648 b208 | Einde x980 b276
+------------------------------------------------------------------------------------------------+ 56
| Nuchter  [Vandaag] [Wacht op jou 3] [Afspraken] [Fouten] [Verloop]    [Zoek een klus] Do 10:45 |
+------------------------------------------------------------------------------------------------+ 48
| Stand: [Zelf gedaan 67] [Met hulp 7] [Bezig 2] [Wacht 4]                    80 klussen vandaag |
|  BINNEN              TAAK                      AFSPRAAK                 EINDE                  |
|                    +--------------------+    +----------------+    +-------------------------+ |
| +-----------+ ===> | Mail sorteren   41 |===>| Boze klant     |===>| Klaar, zelf gedaan   67 | |
| | Mailbox52 |      +--------------------+    | naar een mens  |    | 232x... blok 276x200    | |
| |  168x72   | ===> | Afspraken bev.  14 |==============================>                      | |
| +-----------+      +--------------------+    +----------------+    +-------------------------+ |
|              ===>  | Inkoopfacturen   9 |===>| Verschil tot   |    | Met hulp              7 | |
|                    +--------------------+    | € 50           |===>| Mark 4  Tom 2  Els 1    | |
| +-----------+      | Werkbonnen       6 |    +----------------+    +-------------------------+ |
| |Planbord 17| ===> +--------------------+                          | Bezig                 2 | |
| +-----------+      | Voorraad         2 |===>| Bestelling tot |    +-------------------------+ |
| +-----------+      +--------------------+    | € 500          |    +=========================+ |
| |Telefoon  6| ===> | Offertes         3 |===>| Korting tot    |    | WACHT OP JOU          3 | |
| +-----------+      +--------------------+    | 5 procent      |~~~>| 09:36 Factuur van       | |
| |Voorraad  2|      | Monteurs         5 |===>| Mark keurt     |    |   Groothandel Meijer    | |
| +-----------+      | 232x72, gap 24     |    | goed           |~~~>| 09:52 Offerte voor      | |
| |Klantkaart3|      +--------------------+    +----------------+    |   familie Van Dam       | |
| +-----------+                                                      | 10:21 Mail van meneer   | |
|                                                                    |   Post                  | |
|                                                                    +=========================+ |
| [-] 100% [+] [Passend]                                             | Wacht op Mark         1 | |
|                                                                    | 10:31 Planning maandag  | |
+------------------------------------------------------------------------------------------------+
```

## De vijf onderdelen

Vandaag: het canvas zelf. Een taakblok toont naam en aantal; een klik klapt het open tot de klusknoppen met tijd en titel (de rest van de kolom schuift mee), de standknoppen en het zoekveld vervagen wat niet past en lichten de paden van de treffers op, met anders 'Niets gevonden'.
Wacht op jou: de camera schuift naar de oranje kant en zet drie horizontale paden van 1232 x 280 onder elkaar, elk taak, afspraak (met de reden), het stuk en de knoppen; na een besluit loopt de draad door naar Klaar, met Ongedaan maken, en de teller gaat naar 2.
Afspraken: dezelfde kolommen, maar de taakblokken zijn nu negen blokken met de drie standen (Onderhoud inplannen en Foto's bij werkbonnen erbij, zonder draad). De drie afspraakblokken worden 320 breed met schuif en verdeling in staafjes, de violette draad naar de mens wordt dunner of dikker met '8 van de 40 offertes', de vier vaste afspraken staan als gesloten blokken onderaan en eigenaar, advies, mag en mag niet openen in het gekozen blok.
Fouten: zes rijen van elk een korte keten onder elkaar: datum en taak, wat er misging, wie het zag, gevolg, en een blauwe lus terug met wat hij leerde.
Verloop: een brede band over twaalf weken waarvan de dikte het aantal klussen is (smal in week 52 en 53, week 2 gestreept), uren als Mono-getallen erboven en een teken bij de foutweken; rechts splitst de 17 uur van week 2 in vijf draden van 6, 5, 3, 2 en 1 uur naar de mensen.

## Een klus openen

Alleen het pad van die klus blijft helder, de rest vervaagt tot 20 procent. Onderin schuift over de volle breedte een vlak van 1232 x 520 open: bovenin de stappen als kettinkje van blokken van links naar rechts met tijd en systeem, eronder het echte stuk (640 breed) met een oranje draad van de regel waar het om gaat (korting 8 procent, derde pomp) naar de afspraak en de knoppen. Escape of Sluiten laat het schema weer passen.

## Op de telefoon

Het canvas draait een kwartslag: één draad van boven naar beneden met de zeven taakblokken, elk met zijn afspraak eraan en de dikte als aantal; de wachtende klussen hangen als oranje aftakking eronder. Vijf knoppen onderaan, een klus is een eigen scherm met Terug, stappen verticaal en het stuk eronder.
