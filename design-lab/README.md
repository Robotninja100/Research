# Design lab

Hier zoeken we een designsysteem door te kijken en te kiezen. Elke ronde maken twintig Sonnet-agents ieder een complete website in een eigen stijl. De opdrachtgever beoordeelt ze één voor één in de kijkwijzer. Claude leert daarvan en maakt een nieuwe ronde.

Kijkwijzer: https://claude.ai/artifact/WbfVzE1wf269E4hG72a9TV

Binnen een ronde is de inhoud van alle sites gelijk. Zo gaat het oordeel over de stijl en niet over het onderwerp. Ronde 1 en 2 gingen over een verzonnen thuisbatterij, ronde 3 over een verzonnen AI-collega en ronde 4 over een verzonnen adviesbureau voor AI.

| Bestand | Wat het is |
|---|---|
| `opdracht.md` | De eisen en werkwijze voor elke site |
| `onderwerpen/` | De vaste teksten, per onderwerp |
| `rondes/01/plan.json` | De stijlen van een ronde en waarin ze verschillen |
| `rondes/01/briefs/` | De stijlbrief per agent |
| `rondes/01/sites/` | De websites |
| `rondes/01/beelden/` | Een schermbeeld per site |
| `rondes/01/kenmerken.json` | Per site de gebruikte kleuren, letters en beweging |
| `rondes/01/oordelen.json` | Wat de opdrachtgever ervan vond, na het beoordelen |
| `smaakprofiel.md` | Wat we tot nu toe weten over de smaak |
| `kijkwijzer/` | De beoordelingspagina |
| `kijk.js` | Controleert een site en maakt schermbeelden |
| `bedien.js` | Test de schuif, de vragen, het formulier en het menu van een hele ronde |
| `score.py` | Rekent na hoe goed de voorspelling van een ronde was |

De volgende ronde start met "volgende ronde". De werkwijze staat in `.claude/skills/stijlronde/SKILL.md`.
