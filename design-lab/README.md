# Design lab

Hier zoeken we een designsysteem door te kijken en te kiezen. Elke ronde maken twintig Sonnet-agents ieder een complete website in een eigen stijl. De opdrachtgever beoordeelt ze één voor één in de kijkwijzer. Claude leert daarvan en maakt een nieuwe ronde.

Kijkwijzer: https://claude.ai/artifact/WbfVzE1wf269E4hG72a9TV

Binnen een ronde is de inhoud van alle sites gelijk. Zo gaat het oordeel over de stijl en niet over het onderwerp. Ronde 1 en 2 gingen over een verzonnen thuisbatterij, ronde 3 over een verzonnen AI-collega, ronde 4 over een verzonnen adviesbureau voor AI, ronde 5 en 6 over het dashboard van dat bureau en ronde 7 over de software waarmee een klant de AI volgt en bijstuurt.

| Bestand | Wat het is |
|---|---|
| `opdracht.md` | De eisen en werkwijze voor elke site |
| `opdracht-dashboard.md` | Hetzelfde, maar dan voor een dashboard met een vast geraamte |
| `opdracht-product.md` | Hetzelfde, maar dan voor een product met een vrije indeling |
| `onderwerpen/` | De vaste teksten en gegevens, per onderwerp |
| `rondes/01/plan.json` | De stijlen van een ronde en waarin ze verschillen |
| `rondes/01/briefs/` | De stijlbrief per agent |
| `rondes/07/indelingen/` | De indeling die elke agent zelf koos, sinds ronde 7 |
| `rondes/01/sites/` | De websites |
| `rondes/01/beelden/` | Een schermbeeld per site |
| `rondes/01/kenmerken.json` | Per site de gebruikte kleuren, letters en beweging |
| `rondes/01/oordelen.json` | Wat de opdrachtgever ervan vond, na het beoordelen |
| `smaakprofiel.md` | Wat we tot nu toe weten over de smaak |
| `kijkwijzer/` | De beoordelingspagina |
| `kijk.js` | Controleert een site en maakt schermbeelden |
| `bedien.js` | Bedient alle sites van een ronde zoals een bezoeker |
| `klik.js` | Vindt knoppen op hun tekst, voor `kijk.js` en `bedien.js` |
| `score.py` | Rekent na hoe goed de voorspelling van een ronde was |

De volgende ronde start met "volgende ronde". De werkwijze staat in `.claude/skills/stijlronde/SKILL.md`.
