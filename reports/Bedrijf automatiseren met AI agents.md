# Bouw geen agentenbedrijf, begin met één assistent

**Bijna alles uit je tekening kun je nu al kopen of gratis installeren. Een bedrijf waarin agents echt alles doen, en dat winst maakt zonder hulp van mensen, hebben we niet gevonden.** Agents zijn AI-programma's die zelf stappen zetten en andere programma's bedienen. In de geloofwaardige voorbeelden bereiden zij veel voor en beslist een mens. Ons advies is daarom: bouw de tekening niet na. Begin met één assistent, één map met bedrijfskennis en één taak waarvoor de assistent alleen concepten maakt. Voeg daarna een paar vaste werkstromen toe. Laat agents niet zelf naar klanten versturen, betalen, tekenen of verwijderen. We schatten de kosten op €70 tot €150 per maand, plus een paar uur per week van jezelf.

We gaan uit van een Nederlands bedrijf van ongeveer twee mensen dat AI-diensten levert. Dat is een aanname. De stand is 26 december 2026. Wat over regels gaat is achtergrondinformatie, geen juridisch advies.

| Wel doen | Niet doen |
|---|---|
| Eén assistent van één aanbieder | Grok Bot en Hermes naast elkaar |
| Afdelingen als mappen met instructies | Een aparte agent per functietitel |
| Vaste werkstromen voor werk dat steeds hetzelfde is | Een agent elke keer laten improviseren |
| Jouw akkoord vóór iets naar buiten gaat | Pas controleren als het resultaat er is |
| Beginnen met één taak, alleen concepten | Beginnen met boekhouding of koude e-mail |

## Bijna elk blok bestaat al, maar de helft heb je nu niet nodig

Je tekening lijkt sterk op een opzet die nu rondgaat. De maker van Grok Bot beschrijft zelf een "chief of staff" met daaronder specialisten ([xAI](https://x.ai/news/introducing-grok-bot)). Gebruikers koppelen dat aan Hermes op een eigen server ([Howff](https://howff.dev/posts/grok-bot-hands-work-to-your-own-machine)). Van zo'n handleiding met vijf bots is geen logboek of gemeten resultaat te vinden ([Bot in Practice](https://botinpractice.com/cases/x-0xmorlex-hermes-247-worker)).

Het oordeel in de laatste kolom is van ons.

| Blok | Wat er al is | Advies |
|---|---|---|
| Klant (mobiel, desktop, web) | De app van je aanbieder | Niets bouwen |
| Grok Bot, Chief of Staff, specialistbots | Zit samen in Grok Bot, vanaf $30 per maand; de computers staan in de VS ([aiagent.nl](https://aiagent.nl/en/resources/wat-is-grok-bot)) | Kies dit óf een andere assistent. Niet als loket voor klanten |
| Second Brain, bedrijfsdata | Een map met tekstbestanden, bijvoorbeeld in Obsidian ([gratis, ook zakelijk](https://obsidian.md/license)) | Als eerste doen |
| Eigen Connector | Een eigen koppeling waarmee de assistent bij jouw data kan | Later, klein en alleen-lezen |
| VPS / Mac mini | Een gehuurde server van zo'n €6 tot €20 per maand ([Hetzner](https://docs.hetzner.com/general/infrastructure-and-availability/price-adjustment/)) of een eigen computer vanaf €1.069 ([iCulture](https://www.iculture.nl/nieuws/mac-mini-2026-prijzen/)) | Nu niet |
| Hermes | Gratis agent die je zelf laat draaien ([GitHub](https://github.com/NousResearch/hermes-agent)) | Nu niet. Dubbel naast Grok Bot |
| Agent HQ | Onduidelijk, zie hieronder | Overslaan |
| Composio | Geeft agents toegang tot ruim 2.000 apps ([Composio](https://composio.dev/pricing)) | Overslaan. Gebruik ingebouwde koppelingen |
| Directe API's | Technische aansluitingen op losse programma's | Alleen als een ingebouwde koppeling ontbreekt |
| Afdelingen | Paperclip maakt een organogram van agents ([Paperclip](https://paperclip.ing/blog/what-is-paperclip-ai/)) | Als instructies, niet als agents |
| Workflow Engine | Programma's die vaste stappen automatisch uitvoeren: n8n vanaf €20 per maand bij jaarbetaling ([n8n](https://n8n.io/pricing/)), Make vanaf $12 ([Make](https://www.make.com/en/pricing)) | Doen, maar vóór de agents |
| Controle & feedback | Goedkeuring instellen kan in de meeste van deze programma's | Doen, vóór elke actie naar buiten |

Dat iets te koop is, betekent dus niet dat je het nodig hebt. In de tekening zitten twee programma's die het werk verdelen: Grok Bot en Hermes. Er zitten ook drie geheugens in: dat van Grok Bot, dat van Hermes en je Second Brain. Elke dubbele laag kost geld en onderhoud, en informatie raakt onderweg kwijt.

Wil je later toch een organogram van agents, neem dan Paperclip en bouw het niet zelf. Een onafhankelijke tester zag het verdelen van werk echt goed gaan. Maar er was veel toezicht nodig, en de tester raadt het af voor kleine teams met gewoon werk ([LanceTek](https://lancetek.com/journal/paperclip-ai-orchestration-platform)). Ook zijn er dit jaar ernstige beveiligingslekken in gemeld ([Paperclip](https://github.com/paperclipai/paperclip/security/advisories)).

**Twee woorden in de tekening zijn onduidelijk.** "Agent HQ" is de naam van minstens vier producten. Dat van GitHub is bedoeld voor programmeeragents ([GitHub](https://github.blog/news-insights/company-news/welcome-home-agents/)). Een klein open project met dezelfde naam kan Hermes aansturen en bewaart alles in tekstbestanden ([EveryDev](https://everydev.ai/tools/agent-hq)). Dat past beter, maar zeker is het niet. Zoek op bij wie de tekening vandaan komt en welke link erbij hoorde. Ook "Klant" kan twee dingen zijn: jouw klant, of de app waarmee jij zelf met Grok Bot praat (in het Engels "client"). Dat maakt veel uit voor de regels verderop.

## Anderen beginnen groot en houden vaak een paar agents over

Bijna iedereen die hierover schrijft, verkoopt ook iets: advies, cursussen of software. De cijfers hieronder zijn eigen opgaven, tenzij we iets anders zeggen.

| Wie | Opzet | Wat ze melden |
|---|---|---|
| SaaStr, 3 mensen, VS | Van 30 naar 21 agents | 6 doen het meeste werk; advies: kies er één of twee ([SaaStr](https://www.saastr.com/we-went-from-30-ai-agents-to-21-and-6-do-most-of-the-work-our-top-10-learnings-from-a-full-year-the-agents-021/)) |
| ELSOUL LABO, softwarebedrijf, geregistreerd in Nederland | Van 237 naar 12 agents, managementlagen geschrapt | Aantal verwerkte wijzigingen per dag van 69 naar 144 ([ELSOUL](https://slv.dev/en/news/2026/12/24/labo-no-ai-agent-team-20261224/)) |
| Felipe Fontoura, alleen | 13 agents met CEO, chief of staff en 5 afdelingshoofden | Eén van de vijf hoofden heeft ooit gedraaid ([Fontoura](https://felipefontoura.com/articles/paperclip-ai-agent-company)) |
| Eddy Kawira, IT-dienstverlener, VS | Grok Bot met 9 specialisten; lijkt het meest op je tekening | In drie weken 96 conceptmails, niets verstuurd zonder akkoord, geen omzet gemeld ([Kawira](https://eddykawira.com/2026/10/11/running-business-ai-team)) |
| BKS-Lab, adviesbureau, 4 mensen | Eén gedeelde map met werkinstructies, per klant een gesloten omgeving | 164 afgeronde taken in ongeveer drie maanden ([BKS-Lab](https://dev.to/mboiman/three-months-of-running-a-consultancy-out-of-a-git-repo-our-coding-agents-read-ncm)) |
| Nick Zervoudis, adviseur, Londen | Eén map en één assistent | Offerte van 4 uur naar 30 minuten; drukt zelf op verzenden ([Create With](https://createwith.com/case-studies/02-nick-personal-os)) |
| Richard Theuws, AI-bureau, Bladel | "Eén mens, twaalf afdelingen" | Start agents per taak in plaats van ze altijd te laten draaien ([Theuws](https://theuws.com/ik-werk-voortaan-als-bureau/)) |

Er zijn ook mensen die juist uitbreiden. Yossi Hasson werkt met ruim dertig agents en noemt de resultaten zelf nog pril ([Hasson](https://yossihasson.substack.com/p/my-agents-had-a-meeting-i-wasnt-invited)). De positieve verhalen over grote teams zijn meestal weken tot enkele maanden oud. Wie langer bezig is, krimpt vaker. Dat is geen hard bewijs tegen veel agents. Bij ELSOUL veranderden tegelijk ook de instructies en de AI-modellen. Een uitgewerkt voorbeeld van een bedrijf met twee mensen vonden we niet.

Het dichtst bij "zonder mensen" komt Felix, van ondernemer Nat Eliason. Eén site meldt ruim $275.000 omzet, gecontroleerd via betaaldienst Stripe, maar vooral uit februari en maart. In oktober was het ongeveer $1.600 ([horizontal.one](https://horizontal.one/cases/felix-zero-human-company/)). Een andere site noemt een lager totaal, ruim $212.000 ([AI Use Cases](https://aiusecasesforbusiness.com/use-cases/autonomous-agent-run-info-product-business)). De dienst voor klanten ging op pauze, omdat de agent klantdetails en beloftes vergat ([Eliason](https://www.linkedin.com/posts/nateliason_back-when-openclaw-was-the-thing-everyone-activity-7527040893443497984-urRc)).

Reken ook niet meteen op vrije tijd. Theuws werkte in januari 287 uur aan software en in november 292 uur. Wel kwam er in januari voor 8 projecten een nieuwe versie uit en in november voor 69 ([Theuws](https://theuws.com/2026-in-ai-development/)). De winst is vooral meer werk in dezelfde tijd.

## Tests tonen snelle vooruitgang, maar los laten draaien gaat nog te vaak mis

De best passende test bootst 100 bedrijfsprocessen na. De twee beste modellen deden **71% en 63% van de taken alle vijf de keren goed** ([Zapier](https://zapier.com/benchmarks)). Zapier verkoopt zelf automatisering. Bij echte freelanceopdrachten steeg het aandeel dat minstens zo goed was als het werk van een vakmens van 2,5% in oktober 2025 ([CAIS](https://safe.ai/blog/significant-increase-in-digital-labor-automation)) naar 52,9% nu ([Scale](https://labs.scale.com/leaderboard/rli)). De meting is onderweg aangepast, dus vergelijk die twee cijfers niet te precies ([Pebblous](https://blog.pebblous.ai/report/remote-labor-index-denominator-2026-11/en/)). Ongeveer de helft is dus goed genoeg, en iemand moet zien welke helft. Voor Nederlandstalig werk en Nederlandse boekhouding vonden we geen test.

Dit rapport is met Claude geschreven. De scores van 63% en 52,9% zijn van een Claude-model, en een deel van de bronnen komt van maker Anthropic. Weeg dat mee.

**In het echt gaat het moeizamer.** Een winkel in San Francisco die door een agent wordt geleid, begon volgens een samenvatting van persberichten met $100.000 ([Slashdot](https://tech.slashdot.org/story/26/09/13/0523208/)). Na 258 dagen stond er nog $43.190 op de bank ([Andon Labs](https://andonlabs.com/market)). Het is een onderzoeksproject en de huur weegt zwaar mee. Een start-up met alleen agents als personeel had na bijna een jaar nog geen omzet. De oprichter schat dat zo'n 10% van wat de agents vertellen verzonnen is ([Scientific American](https://www.scientificamerican.com/podcast/episode/what-are-ai-agents-inside-a-real-experiment-where-ai-ran-a-start-up/)).

**Een organogram van agents helpt niet aantoonbaar.** Anthropic gaf een winkel een CEO-agent. Volgens het bedrijf ging het daarna misschien eerder beter ondanks de CEO dan dankzij de CEO ([Anthropic](https://www.anthropic.com/research/project-vend-2)). Onderzoekers van Cambridge en Google Cloud vonden dat één goed ingestelde agent met recente modellen minstens zo goed was als elk geteste team, tegen tot drie keer lagere kosten ([arXiv](https://arxiv.org/abs/2612.28759)). Dat onderzoek is nieuw en nog niet door vakgenoten beoordeeld. Volgens AI-bedrijven zelf helpen extra agents wel bij onderzoek dat je kunt opsplitsen ([Anthropic](https://www.anthropic.com/engineering/multi-agent-research-system)) en bij een onafhankelijke controle ([Cognition](https://cognition.com/blog/multi-agents-working)).

**Controle werkt alleen als je echt kijkt.** In één analyse meldden agents bij 72% tot 91% van hun fouten dat het gelukt was ([Zapier](https://zapier.com/benchmarks)). Vraag dus niet of het klaar is, maar controleer het resultaat. Mensen klikken ook snel op akkoord: gebruikers van programmeerassistent Claude Code keuren 93% van de verzoeken goed ([Anthropic](https://www.anthropic.com/engineering/claude-code-auto-mode)). Beter een paar goedkeuringen op vaste momenten dan de hele dag meldingen.

## Een eenvoudigere structuur: één assistent, zes mappen, één controle

Dit is ons eigen ontwerp, gebaseerd op de voorbeelden en tests hierboven.

```
Jij
 ↓
Eén assistent ← kennismap
              ← instructies per afdeling
              ← vaste werkstromen
 ↓
Concept
 ↓
Akkoord van jou of je collega
 ↓
Versturen, publiceren, boeken
```

Neem één zakelijk abonnement: Claude Team ($25 per persoon, vanaf twee personen, [Anthropic](https://claude.com/pricing)) of ChatGPT Business (€21 tot €26 per persoon volgens een prijsoverzicht van derden, dus check dit bij OpenAI, [aiatworkco](https://aiatworkco.com/tracker/chatgpt-business)). We vonden geen onafhankelijke test die een winnaar aanwijst, dus neem wat jullie al kennen. Gebruik voor klantgegevens geen consumentenabonnement: daarvoor geldt bijvoorbeeld de verwerkersovereenkomst van Anthropic niet, het contract over wat een leverancier met persoonsgegevens mag doen ([Anthropic](https://privacy.claude.com/en/articles/7996862)).

De "chief of staff" is dan gewoon deze ene assistent, die je elke ochtend een kort overzicht geeft. Een tweede agent voeg je alleen toe om rechten te scheiden of werk onafhankelijk na te kijken. De assistent krijgt zelf geen rechten om te versturen, te betalen of te verwijderen.

In de tekening ontbreken vijf dingen: aparte rechten per agent, een kostenlimiet, een logboek waar de agent niet bij kan, een noodstop en reservekopieën. De pijl van feedback terug naar het Second Brain is de riskantste. Fouten in opgeslagen regels komen namelijk terug in later werk ([arXiv](https://arxiv.org/abs/2610.27406)). Laat een mens elke wijziging in de kennismap goedkeuren, en bewaar oude versies zodat je kunt terugdraaien.

De verdeling per afdeling is ook onze eigen inschatting:

| Afdeling | Agent bereidt voor | Blijft bij jullie |
|---|---|---|
| Marketing | Onderzoek, eerste versies, inplannen na akkoord | Positionering, beweringen, publiceren |
| Creative | Varianten en eerste beelden | Idee, keuze, controle op misleidend beeld |
| Sales | Leads uitzoeken, gesprekken voorbereiden, conceptoffertes | Prijs, onderhandelen, versturen |
| Support | Vragen sorteren, eenvoudige antwoorden | Klachten, uitzonderingen, toezeggingen |
| Operations | Vaste stappen met controleerbaar resultaat, weekrapport | Uitzonderingen, toegangsrechten, verwijderen |
| Finance | Bonnen verzamelen, boekingen voorstellen, conceptfacturen | Betalen, facturen versturen, btw-aangifte |

Op de Zapier-test scoorde het beste Claude-model het laagst op sales (33%) en support (40%), en 70% op finance en operations ([Zapier](https://zapier.com/benchmarks/claude-opus5_6-report)). Dat zijn maar 10 tot 30 taken per afdeling, en een andere test gaf in juli voor finance en support het omgekeerde beeld ([Artificial Analysis](https://artificialanalysis.ai/articles/announcing-zapier-automationbench-aa)). De boeken zelfstandig afsluiten kunnen agents nog niet betrouwbaar ([Mercor](https://www.mercor.com/apex/apex-accounting-leaderboard/)).

Wat je aan klanten levert, staat niet apart in de tekening. Juist bij code en automatiseringen kun je agents waarschijnlijk de meeste ruimte geven. Je kunt het resultaat testen, en jullie kijken het toch al na.

## Het abonnement is goedkoop, jullie tijd niet

De bedragen per opzet zijn onze eigen schatting, zonder btw en met dollars en euro's gelijkgesteld.

| Per maand | Eenvoudige opzet | Volledige tekening |
|---|---|---|
| Abonnement | ongeveer €50 (2 personen) | €30–200 |
| Werkstromen | €20–50 | €0 extra, op eigen server |
| Server | geen | €6–20, of eenmalig een Mac mini |
| Los AI-gebruik | €0–50 | ongeveer €95 (1 agent) tot €1.430 (5 agents) |
| **Totaal** | **ongeveer €70–150** | **ongeveer €130–1.650** |
| Technisch onderhoud | 1–2 uur (ruwe gok) | 5–15 uur, uit de tweede hand ([Capital and Compute](https://capitalandcompute.net/blog/personal-ai-agent-cost-2026/)) |

De bedragen voor los AI-gebruik komen uit metingen van een bedrijf dat kostenbeheersing verkoopt ([Standard Compute](https://standardcompute.com/ai-agent-24-7-cost)). Het kan goedkoper. Het Nederlandse Beekwilder Kidjan gaf in ruim vijf maanden naar eigen schatting $138 uit aan modellen voor één Hermes-agent ([Beekwilder Kidjan](https://beekwilderkidjan.com/artikelen/hermes-agent-na-een-half-jaar/)). Het kan ook duurder: zes marketingagents kostten Alina Uvarova $359 in één maand ([Uvarova](https://alinauvarova.com/blog/how-i-built-a-marketing-team-of-six-ai-agents)). Groeit je opzet, houd dan rekening met €100 tot €500 per maand; ook dat is onze eigen schatting. Stel altijd een maximum per maand in bij de aanbieder zelf.

**Nakijken en bijsturen kost het meest.** Een Nederlandse aanbieder rekent op 3 tot 5 uur per week in de eerste drie maanden, en daarna ongeveer 1,5 uur per week voor één agent ([Next Day Online](https://nextdayonline.nl/blog/terugverdientijd-ai-agent-mkb)). Een ondernemer met agents voor meerdere functies is 1 tot 2 uur per dag kwijt aan toezicht ([Foord](https://twentyeighteleven.sg/blog/what-it-costs-to-run-on-agents)).

Over goedkope of sterke modellen spreken de ervaringen elkaar tegen. Beekwilder Kidjan bespaarde veel met een goedkoop model. Mediabedrijf Every betaalde juist dubbel door eerst een goedkoop model te proberen. Een sterker model en enkele reparaties verlaagden daar de kosten met ruim 80% ([Every](https://every.to/p/the-year-ai-got-a-job)). Onze lezing: een goedkoop model loont als het de taak in één keer goed doet, zoals sorteren. Begin met een sterk model en probeer daarna per taak of het goedkoper kan.

## De tekening botst met het advies van de privacytoezichthouder

**De Autoriteit Persoonsgegevens (AP) roept op om OpenClaw en vergelijkbare agents niet te gebruiken op systemen met onder meer toegangscodes, boekhouding en klantbestanden** ([AP](https://www.autoriteitpersoonsgegevens.nl/actueel/ap-waarschuwt-voor-grote-beveiligingsrisicos-bij-ai-agents-zoals-openclaw)). OpenClaw is een gratis agent die je zelf laat draaien. Hermes ook, en is naar ons oordeel dus vergelijkbaar. In je tekening hangt Hermes aan je klantdata en aan Finance. Een zakelijke assistent met verwerkersovereenkomst en alleen leesrechten is een kleiner risico, maar geen vrijbrief.

De risico's zijn concreet. Bij Composio werden in mei 2026 ruim 5.000 GitHub-koppelingen geraakt en lagen mogelijk 5.241 toegangssleutels open ([Composio](https://composio.dev/content/composio-may-2026-security-incident)). Bij een AI-veiligheidsexpert van Meta verwijderde een agent massaal e-mail, terwijl die alleen voorstellen mocht doen ([TechCrunch](https://techcrunch.com/2026/02/23/a-meta-ai-security-researcher-said-an-openclaw-agent-ran-amok-on-her-inbox)). In een test met verborgen tekst in e-mails gaven assistenten in 91 van de 96 herhalingen het rekeningnummer of de link van de aanvaller door ([PhantomMail](https://arxiv.org/abs/2612.32569)). Leg grenzen daarom vast in de rechten, niet alleen in de instructie. Controleer rekeningnummers altijd buiten de assistent om.

**Zet Grok Bot nu niet voor je klanten neer.** Volgens de verwerkersovereenkomst van xAI mogen persoonsgegevens alleen via een speciale aansluiting die niets bewaart ([xAI](https://x.ai/legal/data-processing-addendum)). Grok Bot kan juist wel gegevens bewaren, en is volgens de voorwaarden voor intern zakelijk gebruik ([xAI](https://x.ai/legal/grok-bot-terms)). Of klantcontact daaronder valt, is niet duidelijk. Vraag het schriftelijk na bij xAI. Zet er tot die tijd ook intern geen persoonsgegevens in. Dit is onze lezing van de voorwaarden, geen vastgestelde overtreding.

| Onderwerp | Wat geldt | Wat je doet |
|---|---|---|
| Klantgegevens | Verwerk je persoonsgegevens voor een klant, dan heb je vooraf schriftelijke toestemming nodig om een AI-leverancier in te schakelen ([AP](https://autoriteitpersoonsgegevens.nl/themas/basis-avg/avg-algemeen/verwerkersovereenkomst)) | Contracten en geheimhouding nalopen vóór je oude dossiers inlaadt |
| AI melden | Mensen moeten weten dat ze met AI praten ([Europese Commissie](https://digital-strategy.ec.europa.eu/en/policies/guidelines-ai-transparency-obligations)). Een mail die je echt nakijkt en zelf stuurt, hoeft volgens een advocatenkantoor geen melding ([Orrick](https://www.orrick.com/en/Insights/2026/08/EU-AI-Act-Transparency-OBLIGATIONS-for-AI-Generated-Content-Article-50)) | Melding aan het begin, en altijd een route naar een mens |
| Koude e-mail | Verboden zonder toestemming vooraf, ook aan bedrijven. Er zijn smalle uitzonderingen, onder meer voor bestaande klanten ([Telecommunicatiewet](https://wetten.overheid.nl/BWBR0009950/2026-08-15/#Hoofdstuk11_Paragraaf11.1_Artikel11.7)) | Niet doen, ook niet als je zelf op verzenden drukt |
| Koud bellen | Zonder toestemming alleen naar bedrijven met rechtspersoonlijkheid, zoals een bv. Niet naar zzp of vof ([Ondernemersplein](https://ondernemersplein.overheid.nl/wetten-en-regels/verkoop-per-telefoon-telemarketing/)) | Rechtsvorm controleren en zelf bellen |
| LinkedIn | Verbiedt agents die daar handelingen automatiseren ([LinkedIn](https://www.linkedin.com/help/linkedin/answer/a1341387)) | Met de hand doen |
| Boekhouding | Je blijft zelf verantwoordelijk voor je aangifte ([Belastingdienst](https://belastingdienst.nl/wps/wcm/connect/nl/ondernemers/content/gemakkelijk-administreren-aangifte-doen-en-betalen)) | Beginnen met alleen leesrechten. Moneybird heeft daar een officiële koppeling voor ([Moneybird](https://developer.moneybird.com/tools/mcp)) |
| Toezeggingen | Wat je agent belooft, kan jou binden ([ICTRecht](https://www.ictrecht.nl/en/blog/is-an-agreement-with-an-ai-agent-legally-binding)) | Prijs en afspraken pas geldig na jouw bevestiging. Vraag je verzekeraar of AI-fouten gedekt zijn |

Sommige buitenlandse voorbeelden leunen op koude e-mail. Neem dat niet over. Een Australisch experiment met elf agents overtrad er twee keer de spamwet mee en had na 30 dagen $0 omzet ([CalcFuel](https://dev.to/marketingai/i-ran-a-company-with-11-ai-agents-for-30-days-we-completed-896-tasks-and-made-0-23jc)).

## Begin deze week met tien oude offertes

De volgorde en de termijnen hieronder zijn onze eigen inschatting, op basis van wat ondernemers achteraf aanraden.

1. **Deze week: test één taak op oud werk.** Ons voorstel is de stap van gespreksverslag naar conceptofferte. Zoek tien oude verslagen met de offerte die je toen stuurde. Haal namen en vertrouwelijke gegevens weg. Schrijf op één pagina wat je aanbiedt, je prijzen, je toon en wat de assistent nooit mag beloven. Laat tien concepten maken en vergelijk ze met het origineel. Noteer per stuk: bruikbaar, kleine aanpassing of opnieuw.
2. **Week 2 tot 4: gebruik het in het echt, alleen voor concepten.** Regel eerst de verwerkersovereenkomst en de toestemming van klanten. Voeg een ochtendoverzicht van maximaal tien regels toe. Houd bij hoe vaak je corrigeert en hoeveel tijd je wint.
3. **Maand 2: voeg één of twee vaste werkstromen toe.** Denk aan een aanvraag via je website die een conceptantwoord klaarzet, of een weekrapport. Neem n8n of Make als online dienst, dan hoef je geen server bij te houden. Zorg dat je een melding krijgt als iets níet heeft gedraaid. Bij één bureau draaide een taak 112 keer zonder één geregistreerd resultaat ([Jones](https://jonjones.ai/ai-automation/daily-sunday-setup-quietest-ai-agent-outcome-audit-2026-10-04/)).
4. **Maand 3 en 4: geef per soort handeling meer ruimte.** Eén ondernemer laat een handeling los na tien goede beoordelingen op rij. Eén afkeuring draait dat terug, en geld blijft altijd bij een mens ([SoloStack](https://trysolostack.com/blog/run-a-business-with-ai/)). Doe dit bij jullie alleen voor interne handelingen die je kunt terugdraaien. Koppel nu pas je boekhouding, eerst met alleen leesrechten.
5. **Daarna pas: een eigen server of tweede agent.** Doe dit alleen als een taak al weken goed loopt en echt zonder jou moet draaien.

Levert een taak na een maand geen tijd op, stop er dan mee. Herhaal je test met de tien offertes elke paar maanden. De modellen gaan zo snel vooruit dat dit advies over een half jaar anders kan zijn.

## Deze keuzes kan niemand voor je maken

1. **Welke taak kost jullie elke week de meeste tijd?** Zijn dat geen offertes, begin dan met die andere taak. Voorwaarde is dat het werk vaak terugkomt en dat je het resultaat kunt controleren.
2. **Welke klantgegevens mogen erin?** Ons voorstel: geen, tot je de contracten hebt nagelopen.
3. **Is opslag in de VS acceptabel voor jullie klanten?** Bij de altijd actieve agents van OpenAI is EU-opslag er alleen in de Enterprise-versie, voor grote bedrijven ([aiagent.nl](https://aiagent.nl/en/resources/claude-duet-vs-chatgpt-dots-vs-grok-bot)).
4. **Wie keurt wat goed, en wat gebeurt er als die persoon er niet is?** Eén bureau zette in oktober 28 nakijktaken klaar en deed er geen enkele ([Jones](https://jonjones.ai/business/ai-agent-for-business)).
5. **Hoeveel uur per week steken jullie erin?** Is dat minder dan drie uur, houd het dan bij één taak.
6. **Wil je minder werken of meer leveren?** De voorbeelden laten vooral het tweede zien. Wil je het eerste, spreek dan vooraf af welk werk je laat vallen.
