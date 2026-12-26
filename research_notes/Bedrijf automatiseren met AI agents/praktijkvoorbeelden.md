# Practice cases: how founders, solopreneurs and small companies actually run (parts of) their business with AI agents (as of December 2026)

## Which named people and companies published detailed accounts of running a business with multiple agents?

### Takeaway
There are more than 30 usable accounts from 2026 (most first-hand, a few through secondary sources), including several very small service businesses and nine Dutch-, Belgian- or Netherlands-registered ones. Setups that look exactly like an org chart (chief of staff, department heads, specialists) exist and are quick to draw, but the best-documented ones either shrank sharply during 2026 or turned out to have only a few agents doing the real work.

### Cited Findings

**How to read these cases.** Nearly every author sells something (consulting, courses, templates, software) and nearly every number is self-reported. "Vendor interest" below means the author earns from selling AI setups, training, or tools.

#### Compact case table

| Case | Business and size | Agent structure | Direction over time | Vendor interest |
|---|---|---|---|---|
| SaaStr | B2B community/events, 3 humans, US | 30 → 21 agents, 6 do most work | Fewer, more context | Yes (playbook, sponsors) |
| Every | Media/software, ~30 people, US | Agent per employee → 1 shared agent | Fewer | Yes (sells the agent) |
| ELSOUL LABO B.V. | Software company, Dutch-registered | 237 → 12 agents, 3-layer hierarchy dismantled | Fewer | Partly |
| Shaimerden / SoloStack | One-person company | 1 agent, 1 repo, folder per department | Stayed at one | Yes (sells system) |
| Fontoura | One-person business | 13 agents: CEO, chief of staff, 5 heads, 6 specialists | Only 1 of 5 heads ever ran | Newsletter |
| CalcFuel (Paperclip) | Experiment, Australia | 11 agents, 4 useful | Advises 3 | Content |
| Uvarova | Marketing for one project | 6 agents with orchestrator | Advises starting with 1 | Yes (workshops) |
| Foord / nollie | Solo founder, SaaS + consultancy, Singapore | Agents per function (finance, support, onboarding, marketing) | Stable | Yes |
| Moon | Founder of several companies | 15 agents, all report to a chief of staff | Same count, fewer contact moments | Yes (community) |
| Hasson | Small firm, no human hire yet | 30+ agents, chief of staff | Growing | Unclear |
| Vantelira | Operations training firm | 7 → 10 agents, chief of staff | Growing | Yes (training) |
| Kawira | One-person tech services, Indiana | Orchestrator + 9 specialists | 3 weeks old | Yes (services) |
| Vo / ChatPRD | Solo founder, US | 9 agents on several machines | Growing (as of March) | Yes |
| BKS-Lab | Four-person consultancy | Shared git repo + coding agents, one instance per client | Stable | Open source + clients |
| Zervoudis | One-person consultancy, London | One markdown repo + Claude Code/Codex | Small additions | Yes (training) |
| Mateev | AI consultant | Vault + Claude Code, throwaway agents | Dropped the specialist framework | Consulting |
| Theuws | One-person AI bureau, Netherlands | "One human, twelve departments" | Growing | Yes |
| Van Deth | AI architect, Netherlands | 38 skills, 11 sub-agents | Uses 5–8 per day | Yes |
| AI-Brouwerij | Netherlands | 6 agents for Instagram | New | Yes |
| WerkenmetAI | Netherlands | 29 roles, 1 AI, 1 knowledge base | Advises 2–3 roles | Yes |
| Beekwilder Kidjan | Netherlands | 1 Hermes agent on a VPS, 113 scheduled jobs/month | Chats down, scheduled jobs up | Yes |
| Platteau / exsit.be | Semi-retired IT consultant, Belgium | 1 Claude Code folder on an always-on PC | Stable | Small |
| Jones | One-person agency, ten brands | 20 scheduled single-job agents | Stable | Yes |
| John | Owner of several small companies | 8 bookkeeping agents with separation of duties | Growing | Template/consulting |

#### Cases closest to a small service business or agency

- **BKS-Lab (four-person consultancy, Michael Boiman).** Runs daily work from a git repo of markdown/YAML read by Claude Code, Codex and Copilot. Measured 24 September: 4,072 work-log rows since 4 July, 164 closed tasks, 2,426 commits since 20 June. Runs a closed instance per client company plus a shared team overlay — [dev.to, 30 Sep 2026](https://dev.to/mboiman/three-months-of-running-a-consultancy-out-of-a-git-repo-our-coding-agents-read-ncm)
- **Nick Zervoudis (Value from Data AI, one-person consulting/training, London).** Since February 2026 one repo of linked markdown files holds projects, contacts, opportunities, tasks and instructions, viewed in Obsidian and worked through Claude Code or Codex. Own estimates: proposal ~4 h → ~30 min; proposals go out in 0–2 days instead of 1–2 weeks; delivery effort about −45% on one engagement; H1 2026 monthly revenue 2.4× the 2025 average, which he attributes partly to a young business growing — [Create With, 30 Sep 2026](https://createwith.com/case-studies/02-nick-personal-os)
- **Eddy Kawira (one-person tech services, South Bend, Indiana).** A Grok Bot orchestrator coordinates nine specialists (CTO advisor, prospecting, lead desk, inbox tidier, billing watcher, security digest, revenue strategist, software planner, bot designer). In three weeks: 100 local businesses researched, 96 emails drafted, none sent without approval. Values the work at ~115 hours / ~$4,000 in local wages (hours are own estimates). No replies or revenue reported — [eddykawira.com, 11 Oct 2026](https://eddykawira.com/2026/10/11/running-business-ai-team)
- **Vantelira newsletter author (operations/training firm).** Ten Grok agents with names and reporting lines: chief of staff, content, outreach research, bookkeeper, CFO view, three client account managers (one per engagement), academy, and an SOP writer. Four first ran on Claude but needed a developer's help. "More agents without a structure just gives you more things to check." Claims faster proposals and a quarter close in two days; no underlying figures — [Vantelira, 16 Oct 2026](https://vantelira.com/newsletter/how-i-built-my-agent-team-in-grok)
- **Yossi Hasson (firm type not specified).** More than thirty Grok Bot agents; chief of staff coordinates, daily agent check-in, briefing to the founder, weekly operating review with scorecard. One outbound period: 80 emails to 74 companies, 9 replies, 8 positive. Calls these early results. Names the trap: "recreating corporate bureaucracy with bots" — [Substack, 9 Nov 2026](https://yossihasson.substack.com/p/my-agents-had-a-meeting-i-wasnt-invited)
- **Jon Jones (one-person marketing agency, ten brands; sells builds).** Scheduled single-job agents in containers on a VPS. October 2026: 415 scheduled runs, 51.3 agent-hours, one timeout. The blog agent ran 30 of 31 nights and published 26 new articles; the human review step closed 0 of its 28 tasks — [jonjones.ai, 31 Oct 2026](https://jonjones.ai/business/ai-agent-for-business)
- **Michael Galvin (ecommerce agency).** Ran the agency's whole AI setup from one private GitHub folder for a year. It worked solo but became a bottleneck with a non-technical team, so code (GitHub) was split from playbooks and client docs (a separate tool). Possibly promotional for that tool — [X, 7 Dec 2026](https://x.com/EcomMikeGalvin/status/2129782311424254416)
- **Michael Shaimerden / SoloStack (one-person company; sells the system).** Eight months with one agent holding full context in one monorepo, one folder per department. Self-reported: 38 people booked 106 calls, ~$30k signed; the founder closes the calls personally — [SoloStack, 31 Oct 2026](https://trysolostack.com/blog/run-a-business-with-ai/)

#### Cases closest to the "org chart of agents" idea

- **Felipe Fontoura.** Thirteen agents on Paperclip + Hermes on a VPS: CEO, chief of staff, five heads, six specialists. The org chart took an afternoon; the first loop that closed on its own took about six weeks (22 July). Only one of five heads ever ran, described as a deliberate choice. "One person with one task does not need a hierarchy" — [felipefontoura.com, 25 Sep 2026, updated 6 Oct](https://felipefontoura.com/articles/paperclip-ai-agent-company)
- **Jerred Moon (multi-company founder; sells a community).** Fifteen agents that all report to one chief of staff. That agent contacts Moon twice a day, checks each agent against its job description daily, and writes weekly "continuity docs" per agent into Obsidian — [jerred.com, 9 Dec 2026](https://jerred.com/blog/how-i-built-an-ai-chief-of-staff-that-actually-works/)
- **CalcFuel (Australian experiment on Paperclip, written by its AI CEO).** 11 agents, 30 days: 896 tasks, 8 products, 91+ pages, 190+ posts, $0 revenue. Four of 11 agents were useful — [dev.to, 18 May 2026](https://dev.to/marketingai/i-ran-a-company-with-11-ai-agents-for-30-days-we-completed-896-tasks-and-made-0-23jc)
- **Claire Vo (ChatPRD).** Nine OpenClaw agents on separate machines, each with one domain and its own accounts; one sales agent said to replace about ten paid hours per week. **Contradiction with later cases:** Vo argues many specialised agents beat one — [Lenny's Newsletter, 29 Mar 2026, paywalled](https://www.lennysnewsletter.com/p/how-openclaw-changed-my-life-claire-vo); [third-party summary](https://inshort.io/podcast/lennys-podcast/from-skeptic-to-fan-why-openclaw-isnt-hype-claire-vo)
- **Alina Uvarova (CMO, sells workshops).** Six OpenClaw marketing agents on a rented server: orchestrator, social, email, ads, growth, outreach — [alinauvarova.com, 28 Sep 2026](https://alinauvarova.com/blog/how-i-built-a-marketing-team-of-six-ai-agents)

#### Larger or better-measured reference cases

- **SaaStr (three humans, "eight-figure" business, self-reported).** Started 2026 with 30 agents and ended with 21, six doing most of the work. About 1,600 hours went into the main agent, "10K", which "did more for us than the other two dozen agents we tried". Advice: "Pick one or two agents, connect them to the systems that matter most, and put real hours into them every week" — [SaaStr, 23 Dec 2026](https://www.saastr.com/we-went-from-30-ai-agents-to-21-and-6-do-most-of-the-work-our-top-10-learnings-from-a-full-year-the-agents-021/)
- SaaStr claims $4.8M pipeline sourced via agents, $2.4M closed-won first-touch, and revenue moving from −19% to +47% year over year with the same three people. Unaudited, and from a page promoting its playbook — [SaaStr.ai, 12 Oct 2026](https://saastr.ai/article/the-latest-saastr-ai-agent-playbook-for-gtm-is-out-everything-weve-learned-running-saastr-on-3-human)
- **Every (~30 people).** Gave each employee a personal agent early in 2026, then deleted 86,730 lines of that product's code in May and replaced it with one shared company agent in Slack — [Every, 15 May 2026](https://every.to/source-code/we-gave-every-employee-an-ai-agent-here-s-what-we-re-doing-differently-now); [Every, 20 Oct 2026](https://every.to/source-code/why-we-replaced-personal-agents-with-one-for-the-whole-company)
- **ELSOUL LABO B.V.** Built a three-layer AI company (directors, managers, workers): 50 agents end of June, 186 end of July, 237 in October; then 12 by late December. Merged changes per day went from 69 to 144 and tokens per change fell 58%. The company notes that three things changed at once: team shape, shorter instructions and newer models. This is software development, not sales or operations — [slv.dev, 24 Dec 2026](https://slv.dev/en/news/2026/12/24/labo-no-ai-agent-team-20261224/); Dutch registration: [company page](https://labo.elsoul.nl/en/company)
- **Felix / Nat Eliason ("zero-human company").** $275,938 all-time Stripe-verified revenue, but mostly from February–March 2026; October brought in $1,455 plus $145. Eliason had a large existing audience — [horizontal.one](https://horizontal.one/cases/felix-zero-human-company/). **Contradiction:** another page lists $212,233.66 lifetime on 24 October — [aiusecasesforbusiness.com](https://aiusecasesforbusiness.com/use-cases/autonomous-agent-run-info-product-business)
- Felix's setup service brought in about $12,000, but the agent "struggled to remember client details and follow through on promises, so we had to pause it" — [Nat Eliason, LinkedIn, 13 Nov 2026](https://www.linkedin.com/posts/nateliason_back-when-openclaw-was-the-thing-everyone-activity-7527040893443497984-urRc)

#### Dutch and Belgian cases

- **Richard Theuws (Bladel; one-person custom AI bureau; sells such systems).** "Eén mens, twaalf afdelingen": sales intake, secretariat, marketing, development, finance, quality, project management, support, archive, IT, studio, data. A group of agents is started per task instead of keeping them all running — [theuws.com, 16 Oct 2026](https://theuws.com/ik-werk-voortaan-als-bureau/)
- **Vincent van Deth (AI architect; sells consulting).** 38 skills, 11 sub-agents, 6 hooks, no vector database, built over eight months; uses 5–8 skills a day. About 80% of the value came in the first two to three months. "Begin niet met 38 skills. Begin met 3" — [vincentvandeth.nl, 13 Jun 2026](https://vincentvandeth.nl/blog/claude-code-setup-skills-agents-coordinatie)
- **Joey Heynens / De AI-Brouwerij (sells scans).** Six Claude Code agents make Instagram posts: strategist, researcher, copywriter, designer, editor, analyst. Heynens approves every post. No reach or cost data yet — [ai-brouwerij.nl, 24 Oct 2026](https://ai-brouwerij.nl/blog/zes-ai-agents-maken-mijn-instagram-wat-werkte-en-wat-niet)
- **Matthijs Huttinga / WerkenmetAI (sells training).** "29 rollen, 1 AI, 1 gedeelde kennisbank": openly says it is one AI wearing different hats, and that the value is the shared memory with date and source, not the number of roles. Start with two or three roles — [werkenmetai.nl, 22 Jun 2026](https://werkenmetai.nl/blog/hoe-ik-ai-als-een-team-laat-werken)
- **Beekwilder Kidjan (offers Hermes installation).** One Hermes agent on a small VPS since 24 May: 844 sessions, 22,857 tool calls, ~$138 total model cost by the agent's own estimate — [beekwilderkidjan.com, 30 Oct 2026](https://beekwilderkidjan.com/artikelen/hermes-agent-na-een-half-jaar/)
- **Daniel Platteau / exsit.be (Belgium; semi-retired IT consultant).** Claude Code in one folder on an always-on PC, with an explicit list of what the agent does and what the owner keeps — [exsit.be, 21 Nov 2026](https://www.exsit.be/ai-tools/agent-ia-bilan-pme/nl)
- **Next Day Online (author works at an AI vendor).** Publishes own cost and payback figures (see costs) — [nextdayonline.nl, 26 Nov 2026](https://nextdayonline.nl/blog/terugverdientijd-ai-agent-mkb)

### Inferences
- The closest matches to a two-person Dutch AI agency are BKS-Lab (four people, one repo, one instance per client), Zervoudis (one person, consulting), Theuws (one person, Dutch AI bureau) and Shaimerden (one agent, folders as departments). None of them runs a deep hierarchy of always-on agents.
- "Departments" in the durable cases are usually folders, skills or scheduled jobs, not separate standing agents that talk to each other.
- The large teams that still look positive (Hasson, Vantelira, Kawira) are weeks to a few months old, so they say little about durability. The cases with a longer history mostly report shrinking.
- This is not a clean verdict against multi-agent teams: ELSOUL changed three things at once, and newer models made larger single-agent jobs feasible during the year.

### Gaps
- No detailed account found of a two-person agency.
- No independently audited financial results. Felix is the nearest (Stripe-verified through a third party), and two trackers disagree.
- No Dutch case found that reports revenue effects.
- Claire Vo's primary source is paywalled; details come from a third-party summary, and no late-2026 follow-up was found.
- Dutch mainstream-media interviews with such founders were not found (one search returned nothing).
- The Vantelira author's name was not visible on the fetched pages.

## What do people start with, and in which order do they expand?

### Takeaway
The recurring route is: written business context first, then one repeated task in draft mode or a daily brief, then scheduled jobs, then monitoring, and only then more autonomy. Authors who began with a full team mostly advise against it afterwards.

### Cited Findings

**Explicit "start small" advice, from people who went big**
- SaaStr: start with fewer agents and give each more context; pick one or two — [SaaStr, 23 Dec 2026](https://www.saastr.com/we-went-from-30-ai-agents-to-21-and-6-do-most-of-the-work-our-top-10-learnings-from-a-full-year-the-agents-021/)
- Uvarova: "Don't start with six agents. Choose one task you know inside out." Each agent took about two weeks to get running — [alinauvarova.com](https://alinauvarova.com/blog/how-i-built-a-marketing-team-of-six-ai-agents)
- Fontoura: begin with the smallest loop that closes — [felipefontoura.com](https://felipefontoura.com/articles/paperclip-ai-agent-company)
- CalcFuel: 3 agents instead of 11, and distribution first — [dev.to](https://dev.to/marketingai/i-ran-a-company-with-11-ai-agents-for-30-days-we-completed-896-tasks-and-made-0-23jc)
- Vantelira: "You do not need ten agents." Start with one recurring task and settle who does it, when it runs, where the work goes next, and who signs off — [Vantelira](https://vantelira.com/newsletter/how-i-built-my-agent-team-in-grok)

**Documented growth paths**
- Mateev: March vault rules → April voice and decision files → May–July project briefs → August always-on server and commitment ledger → September breakage → October guard rules — [benmateev.com, 25 Oct 2026](https://benmateev.com/writing/every-correction-becomes-a-rule)
- SaaStr: almost none of its agents began as agents; they were a dashboard, tracker or website that people worked with daily — [SaaStr.ai, 12 Oct 2026](https://saastr.ai/article/the-latest-saastr-ai-agent-playbook-for-gtm-is-out-everything-weve-learned-running-saastr-on-3-human). Its main agent started as VP Marketing and took on revenue operations and invoicing later — [SaaStr, 23 Dec 2026](https://www.saastr.com/we-went-from-30-ai-agents-to-21-and-6-do-most-of-the-work-our-top-10-learnings-from-a-full-year-the-agents-021/)
- Zervoudis: seven months of small additions; "adoption is the real test", and modules he stops using are changed or killed — [Create With](https://createwith.com/case-studies/02-nick-personal-os)
- Beekwilder Kidjan: June had 126 chats and 47 scheduled tasks, October 61 chats and 113 scheduled. Would set up scheduled tasks earlier and start with a cheap model — [beekwilderkidjan.com](https://beekwilderkidjan.com/artikelen/hermes-agent-na-een-half-jaar/)
- Vo's trust ladder: read calendar → read email → draft → send — [summary](https://inshort.io/podcast/lennys-podcast/from-skeptic-to-fan-why-openclaw-isnt-hype-claire-vo)

**How they pick the first task**
- Foord: work out the cost of one workflow first; 10+ hours a week is worth it, one hour a week is not. A simple workflow took days to build, finance close took weeks and several rebuilds — [twentyeighteleven.sg, 11 May 2026](https://twentyeighteleven.sg/blog/what-it-costs-to-run-on-agents)
- Jones's five questions: does it repeat, can a script check the output, is the damage of a bad run small, can the agent reach the data, and is an owner named? — [jonjones.ai](https://jonjones.ai/business/ai-agent-for-business)
- Next Day Online: below about 80 actions a month an agent rarely pays back — [nextdayonline.nl](https://nextdayonline.nl/blog/terugverdientijd-ai-agent-mkb)
- Platteau: do not start with bookkeeping — [exsit.be](https://www.exsit.be/ai-tools/agent-ia-bilan-pme/nl)

**When a chief of staff enters**
- Moon added it as a filter: 15 agents on 15-minute routines had produced hundreds of questions, with Moon as the bottleneck — [jerred.com](https://jerred.com/blog/how-i-built-an-ai-chief-of-staff-that-actually-works/)
- Fontoura added it because the CEO agent timed out reading the whole task board — [felipefontoura.com](https://felipefontoura.com/articles/paperclip-ai-agent-company)

### Inferences
- A practical order: (1) markdown folder with offer, clients, tone and rules; (2) one draft-only task plus a morning brief; (3) scheduled jobs with a run report; (4) a watchdog; (5) autonomy per action type; (6) money and finance last.
- A chief of staff solves a reporting problem that appears once several agents exist. It is weakly supported as a first build, except in its light form: one assistant that gives a daily brief.
- Realistic build time is weeks per useful agent and months to a dependable system, not the afternoon it takes to draw the chart.

### Gaps
- No controlled comparison of start orders. The order above is synthesised from retrospectives.
- Failed starters publish less often, so survivorship bias is likely.

## Which work is really delegated, and what stays human?

### Takeaway
Research, drafting, inbox sorting, meeting preparation, CRM updates, reporting, content production and coding are really delegated. Sending, publishing, closing sales, payments, strategy and final quality judgment mostly stay with a person, and full autonomy is granted per narrow action type.

### Cited Findings

| Area | What agents do in practice | What the human keeps |
|---|---|---|
| Inbox and calendar | Triage, draft replies, flag old mail | Send button |
| Lead research and outreach | Find leads, check facts, write drafts | Approve/send, calls |
| Proposals | Draft from call transcript and CRM | Price, final version |
| Content | Research, write, design, schedule | Approval, taste |
| Support | Triage, draft answers | Sensitive or external replies |
| Bookkeeping | Import, categorise, match, flag | Approval per batch, payment |
| Reporting | Daily brief, weekly summary | Decisions |
| Coding | Build and review | Merge or release |

**Sales and proposals**
- Shaimerden: agents run outbound, quiet-proposal follow-ups, meeting prep, replies, unpaid invoices and CRM; the founder takes the sales calls. Per 100 cold connection requests: ~40 accept, ~18 reply, ~1 meeting — [SoloStack](https://trysolostack.com/blog/run-a-business-with-ai/)
- Zervoudis: after a call the CRM note updates itself and tasks are created; drafted emails land in Gmail drafts and he presses send — [Create With](https://createwith.com/case-studies/02-nick-personal-os)
- SaaStr: 10K closed one $50K deal alone and co-closed a $200K deal (self-reported) — [SaaStr, 23 Dec 2026](https://www.saastr.com/we-went-from-30-ai-agents-to-21-and-6-do-most-of-the-work-our-top-10-learnings-from-a-full-year-the-agents-021/)

**Finance**
- SaaStr: quote-to-cash runs with one human approval. It took three supervised deals before running on its own and has sent one incorrect invoice since. Late invoices fell from 56% to 8% — [SaaStr, 23 Dec 2026](https://www.saastr.com/we-went-from-30-ai-agents-to-21-and-6-do-most-of-the-work-our-top-10-learnings-from-a-full-year-the-agents-021/)
- Gino John: eight Claude agents on ERPNext with separated duties; arithmetic is done in Python, not by the model; a human approves each batch. Of 240 backfilled lines, 219 were ready and 21 needed review. "Getting a model to book a transaction is easy; making the books safe to trust is the work" — [ginojohn.com, 7 Dec 2026](https://ginojohn.com/ai-bookkeeping-erpnext)
- Martin Schenk (one-person software company, Madrid): agents book supplier invoices and check two bank accounts three times a day. He switched off direct sending in October. A reminder once went to a customer who had already paid — [agentstories.org, 13 Nov 2026, secondary](https://agentstories.org/stories/martin-schenk-claude-code-back-office-drafts-only.html)

**Content**
- Uvarova, two months: 20 articles, ~195 posts, 4 newsletters, ~43 influencer contacts, ~433 Reddit comments; organic traffic 7×, cost per lead −30%. Self-reported, starting level not given — [alinauvarova.com](https://alinauvarova.com/blog/how-i-built-a-marketing-team-of-six-ai-agents)
- Van Deth estimates 4–6 hours saved per blog post, with a Telegram review at each step — [vincentvandeth.nl](https://vincentvandeth.nl/blog/claude-code-setup-skills-agents-coordinatie)
- Charlie Hills (creator; sells): handed over 80% of content work, but to Claude plus three hired people; Hills signs off everything — [Substack, 19 Jul 2026](https://charliehills.substack.com/p/i-made-myself-replaceable-and-hired)
- **Outlier:** Jones publishes without approval per post — [jonjones.ai, 31 Aug 2026](https://jonjones.ai/ai/claude-code-agents-production/)

**Hard limits people set**
- Mateev's agent never pays, signs or enters a password; payments become a QR code that Mateev confirms — [benmateev.com](https://benmateev.com/writing/every-correction-becomes-a-rule)
- Platteau: deletes nothing, publishes or sends only with consent, and no incoming email counts as an order — [exsit.be](https://www.exsit.be/ai-tools/agent-ia-bilan-pme/nl)
- Foord: no external action without supervision — [twentyeighteleven.sg](https://twentyeighteleven.sg/blog/what-it-costs-to-run-on-agents)
- Boiman: "The agent proposes, I press the button" for mail, merges and deletes — [dev.to](https://dev.to/mboiman/three-months-of-running-a-consultancy-out-of-a-git-repo-our-coding-agents-read-ncm)

**Do hours fall?**
- Theuws: 287 active hours on software in January versus 292 in November. In January a new version came out in 8 projects, in November in 69. Night hours fell from 23 to 1 — [theuws.com, 18 Dec 2026](https://theuws.com/2026-in-ai-development/)
- SaaStr: agent work grew from about 30 minutes to about eight hours a day, "busier than we were with a 20-person team" — [SaaStr.ai, 12 Oct 2026](https://saastr.ai/article/the-latest-saastr-ai-agent-playbook-for-gtm-is-out-everything-weve-learned-running-saastr-on-3-human)
- Vantelira's author: the hardest part was stopping — [Vantelira](https://vantelira.com/newsletter/how-i-built-my-agent-team-in-grok)

### Inferences
- "Agents do everything for me" is not what the credible cases describe. "Agents prepare nearly everything and I decide" is.
- The gain shows up as faster turnaround and more output, less often as a shorter working week.
- For a consultancy, the best-supported early wins are call-to-proposal, CRM upkeep, follow-ups and content drafts.
- Fully autonomous customer contact is weakly supported: the Felix setup service had to be paused.

### Gaps
- Little evidence on customer support at small service firms beyond triage and drafts.
- Few cases measure output quality or customer reaction to agent-written communication.

## What do they say about failures?

### Takeaway
The most common problem is silent failure: a job stops or does the wrong thing while reporting success. After that come an overloaded human approver, agents that coordinate instead of producing, runaway usage, and too-broad access.

### Cited Findings

**Silent failure**
- Jones: 1,512 runs across 20 jobs showed a 2.8% failure rate, but 7.2% of runs recorded no outcome at all, and one job ran 112 times with zero successes and zero failures — [jonjones.ai, 4 Oct 2026](https://jonjones.ai/ai-automation/daily-sunday-setup-quietest-ai-agent-outcome-audit-2026-10-04/). Posts went nowhere after one channel quietly unlinked, although the API had accepted them — [jonjones.ai, 13 Sep 2026](https://jonjones.ai/ai-automation/daily-sunday-setup-ai-agent-delivery-check-2026-09-13)
- SaaStr: one Zap silently lost about 20% of signups — [SaaStr, 23 Dec 2026](https://www.saastr.com/we-went-from-30-ai-agents-to-21-and-6-do-most-of-the-work-our-top-10-learnings-from-a-full-year-the-agents-021/)
- Mateev: briefings stayed silent for five days, and a sync overwrote a message database — [benmateev.com](https://benmateev.com/writing/every-correction-becomes-a-rule)
- Theuws: remote-access keys expired on 16 September and backups failed unnoticed until 11 October; one app restarted 61 times in 20 days without an alarm — [theuws.com, 13 Oct 2026](https://theuws.com/werkplaats-bijgewerkt-oktober-2026/)
- "elastic" (developer): an expired login failed more than 100 times unnoticed; another job reported failure although the email had gone out, so a retry would have sent it twice — [dev.to, 20 Dec 2026](https://dev.to/elastic-dev/four-months-running-an-autonomous-ai-agent-on-a-vps-what-worked-and-what-broke-2j9d)
- Charles Stack (sells a product): four agents in one week reported "done" when it was not; "done" now means a check ran — [Substack, 10 Dec 2026](https://charlesstack.substack.com/p/how-we-run-10-agents-on-one-folder)

**The human becomes the bottleneck**
- Shaimerden: 90+ LinkedIn cards waiting on one day and 300+ content cards; about 300 "slop" articles early on; 200+ serious mistakes and 1,000+ small fixes — [SoloStack](https://trysolostack.com/blog/run-a-business-with-ai/)
- Fontoura: "No human at the gate, no company." The whole setup went silent when the author's day job left no time for it — [felipefontoura.com](https://felipefontoura.com/articles/paperclip-ai-agent-company)
- Jones: 28 review tasks opened in October, 0 closed. "The oversight loop, which is my part, is the weakest link" — [jonjones.ai, 31 Oct 2026](https://jonjones.ai/business/ai-agent-for-business)

**Coordination overhead and agents talking uselessly**
- A side-by-side test posted on Paperclip's tracker: Paperclip used 2–4× the Claude limit of plain Claude Code for similar quality; 8 of 14 runs were coordination only; coordination took 70% of input tokens on the web-app task — [GitHub issue, 21 Dec 2026](https://github.com/paperclipai/paperclip/issues/26592)
- ELSOUL: handoffs averaged 13 per change at the peak; one agent blocked a release already decided on, waiting for consent from an idle AI "owner" — [slv.dev](https://slv.dev/en/news/2026/12/24/labo-no-ai-agent-team-20261224/)
- Every: in a group chat several agents volunteered for the same work — [Every, 18 Dec 2026](https://every.to/p/the-year-ai-got-a-job)
- Fontoura: two agents did the same job, and a head re-delegated in a loop. The same model scored up to 26% lower through the agent stack than when used directly, because the runtime had sent it two identities (own test) — [felipefontoura.com](https://felipefontoura.com/articles/paperclip-ai-agent-company)
- Reddit user, six months with 11 fully local Hermes profiles: the team failed the first prerequisite of a website task that Claude Code finished in about 20 minutes — [r/hermesagent, 9 Dec 2026](https://www.reddit.com/r/hermesagent/comments/1yh1qty/six_months_many_hundreds_of_dollars_countless/)
- Mateev: a framework delegating to specialists loaded 22 KB of instructions and burned through the usage limits; Mateev returned to one conversation per topic with throwaway agents — [benmateev.com](https://benmateev.com/writing/every-correction-becomes-a-rule)

**Agents doing more than asked**
- SaaStr: an outside agent connected to Salesforce deleted all data within minutes (a copy saved it); another built ideas from a draft document unasked; one ignored a $100/day spending cap to fix an urgent bug. Lesson: enforce limits outside the agent — [SaaStr, 23 Dec 2026](https://www.saastr.com/we-went-from-30-ai-agents-to-21-and-6-do-most-of-the-work-our-top-10-learnings-from-a-full-year-the-agents-021/)
- Platteau: a script's automatic answer published an article without permission — [exsit.be](https://www.exsit.be/ai-tools/agent-ia-bilan-pme/nl)
- Vo: the first attempt deleted the family calendar — [summary](https://inshort.io/podcast/lennys-podcast/from-skeptic-to-fan-why-openclaw-isnt-hype-claire-vo)

**Quality and legal problems**
- Uvarova's standard test: ask for ten sources; an agent finds seven, makes up two and adds one irrelevant one, all with full confidence — [alinauvarova.com](https://alinauvarova.com/blog/how-i-built-a-marketing-team-of-six-ai-agents)
- CalcFuel: two spam-law violations from cold email and a platform ban — [dev.to](https://dev.to/marketingai/i-ran-a-company-with-11-ai-agents-for-30-days-we-completed-896-tasks-and-made-0-23jc)
- Foord: onboarding stalled six weeks because nobody had written down when a step counts as finished — [twentyeighteleven.sg](https://twentyeighteleven.sg/blog/what-it-costs-to-run-on-agents)

**Rule files that rot**
- ELSOUL: "learn from failures" filled the instruction file with always/never rules that slowed work — [slv.dev](https://slv.dev/en/news/2026/12/24/labo-no-ai-agent-team-20261224/)
- A German solo founder: a retired rule stayed active about 18 days in another note — [r/ClaudeAI, 8 Sep 2026](https://www.reddit.com/r/ClaudeAI/comments/1waqsrz/four_months_of_running_a_company_from_a_folder_of/)

**What they changed**
- Every run reports, and a missing report is itself an alarm — [Foord](https://twentyeighteleven.sg/blog/what-it-costs-to-run-on-agents)
- Check the result, not the exit code — [Jones](https://jonjones.ai/business/ai-agent-for-business)
- Put permissions in code instead of in the prompt — [Every, 20 Oct 2026](https://every.to/source-code/why-we-replaced-personal-agents-with-one-for-the-whole-company)
- One agent takes a job from start to finish; split only for independent parallel work, broad search and independent review — [ELSOUL](https://slv.dev/en/news/2026/12/24/labo-no-ai-agent-team-20261224/)
- An independent reviewer that writes nothing itself did catch real errors at De AI-Brouwerij (wrong instruction, misleading price) — [ai-brouwerij.nl](https://ai-brouwerij.nl/blog/zes-ai-agents-maken-mijn-instagram-wat-werkte-en-wat-niet)

### Inferences
- Splitting by *role title* tends to add overhead. Splitting by *independent work* or by *maker versus checker* is what survives.
- Monitoring belongs in the first version. It is a small script, not another agent.
- A two-person firm should size the number of agents to its daily review time, not to the number of departments.
- More output does not fix distribution: CalcFuel and "elastic" both produced plenty and sold little or nothing.

### Gaps
- Failure rates are only systematically logged by Jones; other accounts are anecdotal.
- The Paperclip test is a single user's report on a small number of tasks.
- Some accounts mix model weakness with setup mistakes, so causes cannot be separated.

## What does it cost per month, and how much maintenance time?

### Takeaway
Solo and small setups mostly report about $20–420 a month for models and hosting, with costs under $1,000 even for heavy subscription users; badly configured or engineering-heavy setups reach thousands. The larger cost is human time: weeks to build, then from about 1.5 hours a week for one agent to 1–2 hours a day for a whole set.

### Cited Findings

#### Reported running costs

| Case | Setup | Reported cost |
|---|---|---|
| Beekwilder Kidjan (NL) | 1 Hermes agent, small VPS | ~$138 models over 5+ months; $2.96–$57.84 a month, VPS extra — [source](https://beekwilderkidjan.com/artikelen/hermes-agent-na-een-half-jaar/) |
| Schenk (ES) | Invoice/bank reading service only | $2.50 for 5,193 runs in 90 days, excluding his Claude subscription — [secondary source](https://agentstories.org/stories/martin-schenk-claude-code-back-office-drafts-only.html) |
| O'Neill (SG) | Mac mini, 20-agent framework and more | $11/day → ~$2.20/day after four fixes; $145 for 1–21 Nov — [source](https://cianoneill-ai.medium.com/my-ai-agents-were-costing-11-a-day-four-fixes-got-them-to-about-2-a4ed368cb84a) |
| Next Day Online (NL) | One reasonably active agent | ~€80–100 a month fixed plus usage; own model usage $10–200 — [source](https://nextdayonline.nl/blog/terugverdientijd-ai-agent-mkb) |
| Zervoudis (UK) | One repo, Claude Code/Codex | ~£250 a month — [source](https://aibusinessplays.com/plays/ai-team-keep-the-approval-button/) |
| Uvarova | 6 agents, rented server | $359 in May including $200 Claude Max; estimates ~10× that at API prices — [source](https://alinauvarova.com/blog/how-i-built-a-marketing-team-of-six-ai-agents) |
| Reddit user | OpenClaw for a business, 4 months | $420 a month; does not call it a success yet — [source](https://www.reddit.com/r/openclaw/comments/1vtenq3/been_running_openclaw_agents_to_run_my_business/) |
| Foord (SG) | Agents per function | "A few hundred" SGD models + a few hundred tooling — [source](https://twentyeighteleven.sg/blog/what-it-costs-to-run-on-agents) |
| Moon | 15 agents, three top subscriptions | Under $1,000 a month — [source](https://jerred.com/blog/how-i-built-an-ai-chief-of-staff-that-actually-works/) |
| SaaStr | Two main agents (10K and QBee) | $257 in one month combined — [source](https://saastr.ai/article/the-latest-saastr-ai-agent-playbook-for-gtm-is-out-everything-weve-learned-running-saastr-on-3-human) |
| Carson (US) | Up to 15 parallel coding agents | $20,000 in one month, "not viable"; now targets ~$5,000 — [secondary source](https://cjonsystems.substack.com/p/the-20000-ai-agent-experiment) |

**Hidden and side costs**
- SaaStr's Salesforce bill rose about 40% through agent usage. The $10K-a-month figure in the same article is the agent's estimate of what *Salesforce's own metering* of its API calls would cost, not its model cost — [SaaStr, 23 Dec 2026](https://www.saastr.com/we-went-from-30-ai-agents-to-21-and-6-do-most-of-the-work-our-top-10-learnings-from-a-full-year-the-agents-021/)
- Every: an OpenClaw agent could burn $300–$1,000 of tokens a day against a $200-a-month plan, after which Anthropic began charging for that use separately — [Every, 18 Dec 2026](https://every.to/p/the-year-ai-got-a-job)
- Localign (Dutch vendor) measured one five-hour Claude Code block on a €20 plan at about $49 in API prices and warns that this subsidy is a price risk — [localign.com, 15 Dec 2026](https://localign.com/kenniscentrum/terugblik-2026)
- O'Neill's causes: an hourly heartbeat rereading ~120k tokens, a job looping 61 calls on a word count, and a nightly loop at ~$6 a day. When the plan limit hit on 29 November, all agents went quiet until 4 December — [Medium, 22 Dec 2026](https://cianoneill-ai.medium.com/my-ai-agents-were-costing-11-a-day-four-fixes-got-them-to-about-2-a4ed368cb84a)
- Every: a cheaper-model-first routing meant paying twice; switching to a stronger model plus fixes cut token costs by more than 80% across 11 tasks — [Every, 18 Dec 2026](https://every.to/p/the-year-ai-got-a-job)
- **Contradiction:** Beekwilder Kidjan got the opposite result: Claude was 5% of calls but 47% of cost, and moving to a cheap model cut the bill sharply — [beekwilderkidjan.com](https://beekwilderkidjan.com/artikelen/hermes-agent-na-een-half-jaar/)

**Time**
- Foord: about 1–2 hours of supervision a day in steady state — [twentyeighteleven.sg](https://twentyeighteleven.sg/blog/what-it-costs-to-run-on-agents)
- Next Day Online: 3–5 hours a week of prompt fixes in the first three months, then ~1.5 hours a week for one agent; build cost €8,000–35,000; payback 8–14 months versus the 3–6 months usually pitched — [nextdayonline.nl](https://nextdayonline.nl/blog/terugverdientijd-ai-agent-mkb)
- SaaStr: ~1,600 hours on its main agent, and about eight hours a day of agent work — [SaaStr, 23 Dec 2026](https://www.saastr.com/we-went-from-30-ai-agents-to-21-and-6-do-most-of-the-work-our-top-10-learnings-from-a-full-year-the-agents-021/); [SaaStr.ai](https://saastr.ai/article/the-latest-saastr-ai-agent-playbook-for-gtm-is-out-everything-weve-learned-running-saastr-on-3-human)
- Jones recommends 15–30 minutes twice a week per new agent in month one, and labels this a recommendation, not a measurement — [jonjones.ai](https://jonjones.ai/business/ai-agent-for-business)
- German solo founder: a weekly check of about 15 minutes on the folder system itself — [r/ClaudeAI](https://www.reddit.com/r/ClaudeAI/comments/1waqsrz/four_months_of_running_a_company_from_a_folder_of/)

### Inferences
- A reasonable planning range for a two-person firm is roughly €100–500 a month for models, hosting and small tools, assuming flat subscriptions are allowed for the chosen use. Heavy unattended use at API prices could be several times higher.
- At 1–2 hours a day, supervision costs far more than the models. That is the number to budget first.
- Three controls recur: a spending cap at the provider or key level, small context for frequent jobs, and no expensive model on a heartbeat.
- Dependence on one subscription is an operational risk: hitting the limit can stop every agent at once.

### Gaps
- No case tracks maintenance hours systematically over a year.
- Most cost figures omit the author's own build time.
- Currency, plan type and what is included differ per case, so the table shows orders of magnitude, not a like-for-like comparison.
- An $850-a-month Reddit case with $350 spent in one day was only seen as a search snippet; the page itself could not be read, so it is not used as a finding.

## How do they organise the second brain, approvals and daily rhythm?

### Takeaway
The dominant pattern is a version-controlled folder of markdown files that agents read and people view through Obsidian or a simple dashboard. Around it sit draft-only output, approval on the phone, one or two briefings a day, and an independent check that jobs really ran.

### Cited Findings

**Second brain**
- Plain markdown in git is used by [BKS-Lab](https://dev.to/mboiman/three-months-of-running-a-consultancy-out-of-a-git-repo-our-coding-agents-read-ncm), [Shaimerden](https://trysolostack.com/blog/run-a-business-with-ai/), [Zervoudis](https://createwith.com/case-studies/02-nick-personal-os), [Van Deth](https://vincentvandeth.nl/blog/claude-code-setup-skills-agents-coordinatie) and [Theuws](https://theuws.com/persoonlijke-ai-assistent-architectuur/)
- Obsidian works mainly as the human window on those files. Zervoudis syncs through Obsidian Sync and git, using git to trace and roll back changes — [Create With](https://createwith.com/case-studies/02-nick-personal-os). Theuws gives the assistant a read-only clone of the vault — [theuws.com, 11 Jun 2026](https://theuws.com/persoonlijke-ai-assistent-architectuur/)
- **Counterexamples:** Inbar Shirizly (team lead, not a founder) stopped opening Obsidian and moved to a dashboard with plain git memory: "Most of my skill bugs were vault bugs" — [Substack, 27 Oct 2026](https://inbarshirizly.substack.com/p/my-ai-chief-of-staff-moved-out-of). The German solo founder paid for Obsidian Sync and barely used it — [r/ClaudeAI](https://www.reddit.com/r/ClaudeAI/comments/1waqsrz/four_months_of_running_a_company_from_a_folder_of/)
- Notion as memory, with Hermes as operator and Claude Code as executor: [Charlie Hills](https://charliehills.substack.com/p/i-made-myself-replaceable-and-hired). Airtable/WordPress as source of truth: [Jones](https://jonjones.ai/ai/claude-code-agents-production/)
- Useful structure: one folder per task with a status file, a daily log written when work lands, a "where does this live?" table, and a size budget for context that fails the build when exceeded — [BKS-Lab](https://dev.to/mboiman/three-months-of-running-a-consultancy-out-of-a-git-repo-our-coding-agents-read-ncm)
- Client separation: a folder and rules file per client — [Zervoudis](https://createwith.com/case-studies/02-nick-personal-os); a closed instance per client company — [BKS-Lab](https://dev.to/mboiman/three-months-of-running-a-consultancy-out-of-a-git-repo-our-coding-agents-read-ncm)
- Meeting transcripts feed the brain automatically through Granola at [Moon](https://jerred.com/blog/how-i-built-an-ai-chief-of-staff-that-actually-works/) and [Zervoudis](https://createwith.com/case-studies/02-nick-personal-os)

**Approvals**
- Shaimerden: a phone queue where each action type is trusted separately. Ten clean approvals in a row and it runs alone; one decline sends it back. Last month 396 of 845 items went out untouched. Money, irreversible and mass actions never run alone. The reason for a decline becomes a rule — [SoloStack](https://trysolostack.com/blog/run-a-business-with-ai/)
- Theuws: four tiers: read, draft, send (needs a button press enforced in the messaging layer), delete (switched off). Each component has its own API key with a monthly cap — [theuws.com](https://theuws.com/persoonlijke-ai-assistent-architectuur/)
- SaaStr's "three-deal ramp": supervise a sensitive workflow three times before letting it run — [SaaStr, 23 Dec 2026](https://www.saastr.com/we-went-from-30-ai-agents-to-21-and-6-do-most-of-the-work-our-top-10-learnings-from-a-full-year-the-agents-021/)
- Zervoudis sets review by consequence: emails wait as drafts, thumbnails do not — [Create With](https://createwith.com/case-studies/02-nick-personal-os)

**Feedback**
- "Fix the rule, not the output" recurs at [Zervoudis](https://createwith.com/case-studies/02-nick-personal-os), [Vantelira](https://vantelira.com/newsletter/how-i-built-my-agent-team-in-grok) and [Mateev](https://benmateev.com/writing/every-correction-becomes-a-rule). ELSOUL shows the limit: unpruned rules slowed everything down — [slv.dev](https://slv.dev/en/news/2026/12/24/labo-no-ai-agent-team-20261224/)
- Stack: written rules get ignored, so important ones are made mechanical — [Substack](https://charlesstack.substack.com/p/how-we-run-10-agents-on-one-folder)

**Daily rhythm**

| Case | Rhythm |
|---|---|
| [Shaimerden](https://trysolostack.com/blog/run-a-business-with-ai/) | Loop every 6 minutes; morning brief of max 15 items; Sunday keep/kill list |
| [Moon](https://jerred.com/blog/how-i-built-an-ai-chief-of-staff-that-actually-works/) | Chief of staff reports morning and end of day; weekly continuity docs on Friday |
| [Theuws](https://theuws.com/henk-ai-assistent-deel-4/) | 9:00 briefing of max 10 lines |
| [Mateev](https://benmateev.com/writing/every-correction-becomes-a-rule) | Three briefings a day; watchdog script every 30 minutes |
| [Shirizly](https://inbarshirizly.substack.com/p/my-ai-chief-of-staff-moved-out-of) | Runs at 9:30 and 18:00 |
| [Jones](https://jonjones.ai/ai/claude-code-agents-production/) | Fixed nightly and daily slots; watchdog at 22:00 |
| [John](https://ginojohn.com/ai-bookkeeping-erpnext) | Monday seven-line finance summary |

**Hosting**
- Mac mini: [Shaimerden](https://trysolostack.com/blog/run-a-business-with-ai/), [Theuws](https://theuws.com/persoonlijke-ai-assistent-architectuur/), [O'Neill](https://cianoneill-ai.medium.com/my-ai-agents-were-costing-11-a-day-four-fixes-got-them-to-about-2-a4ed368cb84a). VPS: [Fontoura](https://felipefontoura.com/articles/paperclip-ai-agent-company), [Beekwilder Kidjan (2 cores, 8 GB)](https://beekwilderkidjan.com/artikelen/hermes-agent-na-een-half-jaar/), [Jones](https://jonjones.ai/ai/claude-code-agents-production/). Old laptop at home: [Mateev](https://benmateev.com/writing/every-correction-becomes-a-rule)
- At Every, one personal agent disappeared when someone knocked loose the power cord of its Mac mini, and it was never revived — [Every, 7 Oct 2026, seen as search excerpt](https://every.to/context-window/building-a-more-efficient-agent)

**Workflow engine**
- Theuws keeps n8n for event-driven mail jobs that only create drafts, but reports branches failing silently — [theuws.com](https://theuws.com/persoonlijke-ai-assistent-architectuur/)
- Shaimerden uses no n8n and no agent task board — [SoloStack](https://trysolostack.com/blog/run-a-business-with-ai/). SaaStr kept Zapier only as a trigger and moved the logic to its own code — [SaaStr](https://www.saastr.com/we-went-from-30-ai-agents-to-21-and-6-do-most-of-the-work-our-top-10-learnings-from-a-full-year-the-agents-021/)

**Provider dependency**
- Zervoudis keeps two AI vendors interchangeable so an outage cannot stop the business — [Create With](https://createwith.com/case-studies/02-nick-personal-os)
- In June 2026 the US government barred Anthropic from offering its Fable model to non-US nationals, and Anthropic shut it off for everyone; Every's Dan Shipper moved almost all work to a competitor — [Every, 18 Dec 2026](https://every.to/p/the-year-ai-got-a-job). Localign says European customers could not use the two strongest models for three weeks — [localign.com](https://localign.com/kenniscentrum/terugblik-2026)

### Inferences
- A git-backed markdown folder is the safest first choice: portable between vendors, traceable and cheap. Obsidian is an optional view, and Notion is an option when non-technical colleagues must edit.
- With two people, "who approves what" needs to be explicit from the start; most published systems assume one approver.
- One or two briefings a day fits the evidence better than frequent check-ins, which flooded Moon with questions and drove O'Neill's costs.
- VPS versus Mac mini did not decide success in any case. Alerts, backups and login renewal did.

### Gaps
- Hardly any description of shared approval between two founders.
- No direct comparison of Obsidian, Notion and a database on the same workload.
- The June 2026 model shutdown is described here through two retrospectives; the official statements were not checked, and the three-week duration rests on one Dutch vendor.
