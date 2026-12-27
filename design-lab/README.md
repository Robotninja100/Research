# Design lab

Hier zoeken we een designsysteem door te kijken en te kiezen. Elke ronde maken twintig Sonnet-agents ieder een complete website in een eigen stijl. De opdrachtgever beoordeelt ze één voor één in de kijkwijzer. Claude leert daarvan en maakt een nieuwe ronde.

Kijkwijzer: https://claude.ai/artifact/WbfVzE1wf269E4hG72a9TV

De inhoud van alle sites is gelijk: een verzonnen thuisbatterij, Nocht. Zo gaat het oordeel over de stijl en niet over het onderwerp.

| Bestand | Wat het is |
|---|---|
| `opdracht.md` | De vaste inhoud en eisen voor elke site |
| `rondes/01/plan.json` | De stijlen van een ronde en waarin ze verschillen |
| `rondes/01/briefs/` | De stijlbrief per agent |
| `rondes/01/sites/` | De websites |
| `rondes/01/beelden/` | Een schermbeeld per site |
| `rondes/01/kenmerken.json` | Per site de gebruikte kleuren, letters en beweging |
| `rondes/01/oordelen.json` | Wat de opdrachtgever ervan vond, na het beoordelen |
| `smaakprofiel.md` | Wat we tot nu toe weten over de smaak |
| `kijkwijzer/` | De beoordelingspagina |
| `kijk.js` | Controleert een site en maakt schermbeelden |

De volgende ronde start met "volgende ronde". De werkwijze staat in `.claude/skills/stijlronde/SKILL.md`.
