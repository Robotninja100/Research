# Technical architecture, running costs and security of a self-run "AI agent company" for a two-person business (December 2026)

## How should the agents be structured (orchestrator, subagents, skills, workflows)?

### Takeaway
Vendor guidance has converged on one main agent with skills and deterministic workflows, with extra agents only for a measured reason. The diagram stacks several orchestrators and copies an org chart, which is the pattern Anthropic warned against in October 2026.

### Cited Findings
- Anthropic advises "the simplest solution possible", which "might mean not building agentic systems at all". Workflows give predictability for well-defined tasks; agents suit tasks that need flexibility, at the price of higher costs and compounding errors. [Anthropic, Dec 2024](https://www.anthropic.com/engineering/building-effective-agents)
- In several enterprise deployments, "a single agent with skills frequently outperformed both the one-prompt-for-everything design and the subagent design on quality, and often at a lower cost and latency". [Anthropic, 22 Oct 2026](https://claude.com/blog/building-agents-when-to-fold-subagents-into-your-main-agent-loop)
- The same post warns that the architecture becomes "a copy of their org chart (Conway's law)". It says "one clear system prompt, 4-5 thin data tools, and firm output guardrails would cover most of the use case". [Anthropic, 22 Oct 2026](https://claude.com/blog/building-agents-when-to-fold-subagents-into-your-main-agent-loop)
- It gives three reasons for a subagent: measurable context bloat, parallel tasks with disposable context, and tool-selection trouble or conflicting instructions. Split by context, not by type of work. Turn limits, budgets and write gates belong in the harness, not the prompt. [Anthropic, 22 Oct 2026](https://claude.com/blog/building-agents-when-to-fold-subagents-into-your-main-agent-loop)
- A secondary summary adds that tool choice degrades above 30–50 loaded tools and that 10 "golden tasks" are enough for a first evaluation. [Mad Robot, 24 Oct 2026](https://madrobot.blog/2026/10/24/subagents-vs-skills-when-to-use-subagents-single-agent-loop/)
- OpenAI also says to maximize a single agent first, and that where agents are not clearly needed "a deterministic solution may suffice". Some implementations handle more than 15 distinct tools while others struggle with fewer than 10 overlapping ones. [OpenAI practical guide](https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/)
- Multi-agent can win: Anthropic's research system beat a single agent by 90.2% on an internal research evaluation. Agents used about 4× and multi-agent systems about 15× the tokens of a chat, and the design fits poorly where agents share context or depend on each other. [Anthropic, Jun 2025](https://www.anthropic.com/engineering/multi-agent-research-system)
- Cognition reports that multi-agent setups work when several agents contribute intelligence "while writes stay single-threaded". A reviewer with a clean context found on average 2 bugs per pull request, about 58% of them severe. It calls unstructured swarms "mostly a distraction". [Cognition, 22 Apr 2026](https://cognition.ai/blog/multi-agents-working)
- Grok Bot already supports several Bots that hand work to each other. [Grok docs](https://docs.grok.com/grok-bot/overview) A practitioner describes a "chief of staff" Bot inside it. [Zack Massey](https://www.zackmassey.com/writing/grok-bot-try-one-ai-product)

### Inferences
- **Verdict per block of the diagram** (my judgement, based on the findings in this file):

| Block | Verdict | Why |
|---|---|---|
| Client apps (mobile/desktop/web) | Sound | Use the vendor's app; build nothing |
| Grok Bot | Choose it or the VPS stack, not both | It already contains orchestration, a cloud computer, connectors and routines. It is US-hosted, and all Bots share one computer |
| Chief of Staff | Sound as the *one* main agent | A layer on top of Grok Bot and Hermes adds cost and context loss |
| Specialist bots / departments | Redundant as agents | Make them skills (instruction files). Separate agents only for different permissions or independent review |
| Connector (own MCP server over HTTPS) | Sound, but later and small | Only for own data that no built-in connector covers |
| VPS / Mac mini | Choose one, or neither at first | A VPS suffices unless iMessage, macOS apps or local models are needed |
| Second Brain | Sound | Markdown in git, with human-reviewed writes |
| Hermes | Redundant next to Grok Bot | A second orchestrator with a heavy patch burden |
| Agent HQ | Redundant at this scale | One more dashboard to secure. The name is ambiguous and I could not identify the product |
| Composio | Risky convenience | Concentrates all credentials at one party that was breached in May 2026 |
| Direct APIs | Sound | Use scoped keys per purpose |
| Workflow Engine | The soundest block, but in the wrong place | It should come before the agents: fixed flow, with a model call as one step |
| Control & feedback | Essential, but in the wrong place | It must sit *before* external actions, not only after results |
| Automatic loop back to Second Brain | The riskiest arrow | Errors and injected text become permanent instructions |

- **Missing from the diagram:** identity and permissions per agent, a budget cap, logging outside the agent's reach, a kill switch and backups.
- **Simpler version:**
  1. One main assistant from one vendor.
  2. Five to eight skills instead of departments.
  3. A markdown vault in a private git repository.
  4. Built-in connectors, read-only or draft-only.
  5. A workflow engine for two or three fixed flows (for example lead intake, invoice reminder, weekly report).
  6. Human approval before anything leaves the company.
  7. Optionally, a small read-only MCP server for own data.
- **When to add something:** add an always-on VPS agent only after a specific task has run well by hand for weeks and really needs to run unattended. Add a second agent only to separate permissions (a reader of untrusted mail without send rights) or to review independently.

### Gaps
- Anthropic's, OpenAI's and Cognition's guidance is vendor deployment experience, not peer-reviewed. I found no controlled comparison for businesses of about two people.

## How should the second brain / memory work, and what goes wrong?

### Takeaway
Plain markdown in git is enough at this size and is the easiest to inspect and roll back. The main danger is agents writing their own mistakes, or an attacker's text, into memory that later runs trust.

### Cited Findings
- Karpathy's "llm-wiki" pattern has three layers: raw sources the model never changes, a markdown wiki the model maintains, and a schema file such as CLAUDE.md or AGENTS.md. It includes periodic checks for contradictions, stale claims and orphan pages, and for business use suggests humans possibly reviewing updates. [Karpathy, Apr 2026](https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f)
- A practitioner critique calls this a "maintenance shell game", because someone must still supervise the model's upkeep. It proposes compiling at query time and marking items stale. [Gist, 9 Apr 2026](https://gist.github.com/Jwcjwc12/6bfb80a0bd274cb965deb5dbd2f5d63f)
- Anthropic tested wikis built by its own agents on about 350,000 files. Search plus wiki scored 61% against 53% for search alone; the wiki alone reached 48%. On a task where answers sat in single documents, the wiki gave no clear gain. [Anthropic, 6 Nov 2026](https://www.anthropic.com/research/components-of-agent-memory)
- In the same tests, several agents writing to one shared page kept only 41 of 57 contract facts. One agent per contract, quoting terms word for word, kept all 57. [Anthropic, 6 Nov 2026](https://www.anthropic.com/research/components-of-agent-memory)
- Errors in stored rules, summaries and skills get reproduced in later work. Storing raw outcomes and synthesising guidance on demand gave higher success and the lowest model-call cost. [arXiv 2610.27406, Oct 2026](https://arxiv.org/abs/2610.27406)
- Agents tend to copy earlier records, including bad ones. Selective adding and deleting gave about a 10% absolute performance gain. [arXiv 2505.16067](https://arxiv.org/abs/2505.16067v2)
- "Agents designed to write and retrieve memory more aggressively are more exploitable", and existing prompt-injection defences do not cover memory poisoning. [arXiv 2606.04329, Jun 2026](https://arxiv.org/abs/2606.04329)
- Hermes keeps its built-in memory deliberately small (2,200 characters of notes plus 1,375 of user profile). By default the agent writes freely; `write_approval: true` holds writes for review. [Hermes memory docs](https://hermes-agent.nousresearch.com/docs/user-guide/features/memory)

### Inferences
- Recommended setup:
  - `raw/` is read-only for agents.
  - Agents write only to `inbox/` or a separate branch, and a person merges.
  - Every fact carries a source and a date; prices, client facts and policies also carry a review date.
  - Run a monthly check for contradictions and stale pages.
  - Keep each client's data in a separate folder or repository with separate access.
- A vector database or knowledge graph is not needed until ordinary search demonstrably fails.
- Avoid several memories side by side (Grok, Hermes and the vault). Make the vault the only source of truth.

### Gaps
- I found no independent long-term comparison of markdown, vector and graph memory for small businesses.
- The Anthropic wiki results come from the vendor's own tests with small question sets (24–25 questions).

## How should the Connector (remote MCP over HTTPS) be built, and is it needed?

### Takeaway
Claude, ChatGPT and Grok all accept custom remote MCP servers, so the Connector idea is technically sound. For a two-person company it is only worth building for own data that no built-in connector reaches, behind an authentication layer such as Cloudflare Access.

### Cited Findings
- The current MCP specification is version 2026-07-28. It makes the protocol core stateless, deprecates the old HTTP+SSE transport, and prefers Client ID Metadata Documents over Dynamic Client Registration (deprecated but still working). Deprecated features stay for at least 12 months. [MCP blog, 28 Jul 2026](https://blog.modelcontextprotocol.io/posts/2026-07-28/)
- **Claude:** custom connectors work on all plans, with one on Free. Traffic comes from Anthropic's cloud, not your device, so the server must be publicly reachable, even for the desktop app. Private tunnels are Enterprise-only. Research mode can call tools without further approval, so write tools should be switched off there. [Claude help, updated 19 Dec 2026](https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp)
- **ChatGPT:** full MCP is described for Business and Enterprise/Edu on the web, with a "Secure MCP Tunnel" for private servers. [OpenAI help](https://help.openai.com/en/articles/12584461) This is contradicted in part by the pricing page, which also lists developer mode (beta) for Plus and Pro. [ChatGPT pricing](https://chatgpt.com/pricing/)
- **Grok:** custom connectors are available to all Grok users and the server must be on the public internet. [xAI docs](https://docs.x.ai/grok/connectors) xAI suggests ngrok or a Cloudflare Tunnel; quick tunnels are temporary and authentication still applies. [xAI tunnelling docs](https://docs.x.ai/grok/connectors/custom-mcp-tunneling)
- **Grok Bot:** one community checklist says it connects from Cursor's cloud servers, without VPN or IP allowlisting. It needs OAuth discovery documents, a registration endpoint, PKCE and refresh tokens. [Cursor forum, 26 Nov 2026](https://forum.cursor.com/t/remote-mcp-with-oauth-in-grok-bot-the-checklist-that-made-it-work-for-us-a-template-to-try/179353)
- **Cloudflare:** Access can act as the OAuth server in front of a self-hosted MCP server. The server must still validate Cloudflare's signed token. [Cloudflare docs, 18 Dec 2026](https://developers.cloudflare.com/cloudflare-one/access-controls/applications/http-apps/managed-oauth/) MCP server portals, one endpoint with logging of tool activity, became available to all customers on 24 Sep 2026. [Cloudflare changelog](https://developers.cloudflare.com/changelog/post/2026-09-24-mcp-portals-ga/) The Free plan costs $0 for up to 50 users and includes tunnels and Access, with logs kept up to 24 hours. [Cloudflare plans](https://www.cloudflare.com/plans/zero-trust-services/)
- **Tailscale:** Funnel, which makes a service public, is still beta and limited to ports 443, 8443 and 10000. Serve stays inside your private network. [Tailscale docs](https://tailscale.com/kb/1223/funnel)
- Of 514 reachable MCP servers scanned, 195 (38%) exposed tools without any authentication. [Security Boulevard, Nov 2026](https://securityboulevard.com/2026/11/why-mcp-security-disclosure-is-broken-and-what-the-industry-needs/)
- OX Security showed in April 2026 that the design of local (STDIO) MCP servers can lead to command execution, and estimated up to 200,000 exposed instances. [VentureBeat](https://venturebeat.com/security/mcp-stdio-flaw-200000-ai-agent-servers-exposed-ox-security-audit)

### Inferences
- Use built-in connectors first (mail, calendar, drive, notes, GitHub).
- If an own server is needed, start with 3–5 read-only tools behind Cloudflare Tunnel plus Access. Later add one "create draft" tool, never a general "run command" tool.
- Tailscale suits *your own* access to the server and dashboards. Cloud chat apps cannot enter a private Tailscale network, so it does not replace the public Connector.
- Export the logs you need, because the free plan's retention is too short for investigating an incident.

### Gaps
- I found no official xAI document listing Grok Bot's exact OAuth requirements; the checklist is a single community source.

## Where should it run (VPS, Mac mini or managed)?

### Takeaway
Start without a server of your own. If an always-on agent is really needed, a European VPS of roughly €6–20 a month suffices; a Mac mini is only justified for iMessage, macOS-only apps or local models.

### Cited Findings
- Hetzner raised cloud prices on 15 June 2026. Germany/Finland, excluding VAT and IPv4: CX23 €3.99 → €5.49, CX33 €6.49 → €8.49, CAX11 €4.49 → €5.99, CPX22 €7.99 → €19.49, CCX13 €15.99 → €42.99. Older articles quoting lower prices are outdated. [Hetzner docs](https://docs.hetzner.com/general/infrastructure-and-availability/price-adjustment/)
- The cheap types are often sold out. In October 2026 a CX23 could be ordered about half the time and a CX33 about a tenth of the time, while CPX types were available at least 96.5% of the time. [Hetscale, 1 Dec 2026](https://hetscale.com/blog/hetzner-server-types-out-of-stock)
- Dutch Mac mini prices start at €1,069 for the M6 (16 GB/256 GB) and €2,019 for the M5 Pro (24 GB/512 GB). The entry price was €719 in October 2024. [iCulture, 26 Aug 2026](https://www.iculture.nl/nieuws/mac-mini-2026-prijzen/)
- OpenClaw's iMessage channel needs a Mac signed in to Messages with extensive permissions. Its full feature set requires switching off macOS System Integrity Protection. [OpenClaw iMessage docs](https://docs.openclaw.ai/channels/imessage)
- On local models, OpenClaw warns that "a model that answers a short prompt can still fail an agent turn". [OpenClaw local models docs](https://docs.openclaw.ai/gateway/local-models)
- **Claude Managed Agents** (beta) costs $0.08 per session-hour while running, plus tokens. [Claude pricing](https://platform.claude.com/docs/en/about-claude/pricing) It supports scheduled runs and self-hosted sandboxes. [Managed Agents overview](https://platform.claude.com/docs/en/managed-agents/overview)
- **n8n cloud** Starter costs €20 a month for 2,500 executions and Pro €50, both billed annually. The Community Edition is free to self-host. [n8n pricing](https://n8n.io/pricing/)
- **Grok Bot** computers run in the United States. [Grok data and privacy](https://docs.grok.com/grok-bot/security/data-and-privacy) All Bots share one computer, including files and browser sessions, and xAI says: "Do not use separate Bots as a security boundary." [Grok approvals and security](https://docs.grok.com/grok-bot/approvals-security-and-privacy)
- Operators report 5–15 hours of maintenance a month for self-run agents. [Capital and Compute](https://capitalandcompute.net/blog/personal-ai-agent-cost-2026/) (secondary source)

### Inferences
- Budget about €20 for a CPX22 rather than counting on a CX23 being available.
- A Mac mini at home adds a single point of failure (power, internet, theft) and sits on the same network as private devices. A VPS is easier to wipe and rebuild.
- At any realistic hourly rate, 5–15 hours of maintenance a month costs more than the server and the subscriptions together.

### Gaps
- Hetzner availability in late December 2026 is not verified.
- I found no EU-residency option for Grok Bot. EU hosting options of the model vendors were not researched.

## What does it cost per month?

### Takeaway
A simple setup costs roughly €70–150 a month. Always-on agents on an API key vary from a few dollars to thousands per month, driven by model choice, context size and how often they wake up, so a hard cap at the provider is essential.

### Cited Findings
Official prices, fetched 26 December 2026, in USD per million tokens:

| Model | Input | Cached input | Output | Source |
|---|---|---|---|---|
| Claude Fable 5.2 | 8.00 | 0.20 | 40.00 | [Anthropic](https://platform.claude.com/docs/en/about-claude/pricing) |
| Claude Opus 5.6 | 4.00 | 0.20 | 20.00 | [Anthropic](https://platform.claude.com/docs/en/about-claude/pricing) |
| Claude Sonnet 5.6 | 2.00 | 0.10 | 10.00 | [Anthropic](https://platform.claude.com/docs/en/about-claude/pricing) |
| Claude Haiku 5.5 (prompts ≤100K) | 0.10 | 0.01 | 0.50 | [Anthropic](https://platform.claude.com/docs/en/about-claude/pricing) |
| gpt-6.3-astra | 8.00 | 0.40 | 40.00 | [OpenAI](https://developers.openai.com/api/docs/pricing) |
| gpt-6.2-sol | 2.00 | 0.10 | 10.00 | [OpenAI](https://developers.openai.com/api/docs/pricing) |
| gpt-6.1-terra | 1.00 | 0.05 | 5.00 | [OpenAI](https://developers.openai.com/api/docs/pricing) |
| gpt-6-luna | 0.10 | 0.01 | 0.50 | [OpenAI](https://developers.openai.com/api/docs/pricing) |
| Grok 4.7 (<200K) | 2.00 | 0.50 | 6.00 | [xAI](https://docs.x.ai/developers/pricing) |
| Gemini 4 Carbon | 4.00 | 0.20 | 20.00 | [Google](https://ai.google.dev/gemini-api/docs/pricing) |
| Gemini 4 Hydrogen | 1.50 | 0.075 | 7.50 | [Google](https://ai.google.dev/gemini-api/docs/pricing) |
| DeepSeek V4.1 Flash (off-peak) | 0.15 | 0.003 | 0.60 | [DeepSeek](https://api-docs.deepseek.com/quick_start/pricing) |

- Gemini 3.8 Flash doubles on 1 January 2027, from $0.75/$3.75 to $1.50/$7.50. [Google](https://ai.google.dev/gemini-api/docs/pricing)
- **Claude subscriptions:** Pro $20 a month, Max $100, Ultra $200. Team starts at 2 seats: Standard $25 per seat monthly or $20 on annual billing, Premium $125 or $100. Team includes no training on your data by default. [Claude pricing](https://claude.com/pricing)
- Since 7 October 2026, Max, Ultra and Team include monthly API credits: Max $100, Ultra $200, Team $20 per Standard and $100 per Premium seat. They do not roll over, and Pro gets none. [Claude help](https://support.claude.com/en/articles/17154008-monthly-api-credits-for-max-ultra-and-team-plans)
- **Grok:** Premium $30, Super $100 and Ultra $200 a month include Grok Bot; Plus at $8 does not. [xAI pricing](https://x.ai/pricing) Articles saying it needs the $200 tier are outdated.
- **Subscription use in OpenClaw and Hermes changed several times in 2026.** On 4 April Anthropic stopped covering OpenClaw under Claude subscriptions. [TechCrunch](https://techcrunch.com/2026/04/04/anthropic-says-claude-code-subscribers-will-need-to-pay-extra-for-openclaw-support/) A separate Agent SDK credit announced in May was paused on 15 June; Anthropic's own Agent SDK and `claude -p` still draw on plan limits. [Claude help](https://support.claude.com/en/articles/15036540-use-the-claude-agent-sdk-with-your-claude-plan)
- OpenAI's "Sign in with ChatGPT" (29 September 2026) lets Plus and Pro users spend plan usage in third-party apps including OpenClaw and Hermes, but not Business or Enterprise users. [WorkOS](https://workos.com/blog/sign-in-with-chatgpt-plan-usage-scope)
- **Measured always-on cost.** One gateway vendor measured its customers' agent traffic from 13 September to 12 October 2026. A typical agent cost $189 a month on Opus 5.5, $95 on Sonnet 5.5 and $6–7 on the cheapest models. A busy agent cost about $1,048 on Sonnet. Five agents, one of them busy, cost $1,430 on Sonnet and $90 on GPT-6 Luna. [Standard Compute](https://standardcompute.com/ai-agent-24-7-cost)
- The same data shows a half-hourly heartbeat costing about $47 a month on Sonnet 5.5, and costs of 4.5× without caching. Neither OpenClaw nor Hermes caps spending in dollars. [Standard Compute](https://standardcompute.com/ai-agent-24-7-cost)
- Another estimate is $10–50 a month for most people and $60–300+ for heavy use. [Capital and Compute](https://capitalandcompute.net/blog/personal-ai-agent-cost-2026/)
- The Claude API caps monthly spend per tier (Start $500, Build $1,000), and you can set a lower limit yourself. [Claude rate limits](https://platform.claude.com/docs/en/api/rate-limits)

### Inferences
Scenario estimates (my arithmetic; dollars and euros treated as roughly equal; excluding VAT):

| Item | Simple version | Diagram version |
|---|---|---|
| Assistant subscription | 2× Claude Team Standard: $50 | Grok Premium to Ultra: $30–200 |
| Workflow engine | n8n cloud: €20–50 | Self-hosted n8n on the VPS: €0 extra |
| Server | none | €6–20, or a Mac mini from €1,069 once |
| Model API | $0–50, partly covered by Team credits | about $95 (1 agent) to $1,430 (5 agents) on Sonnet-class |
| **Money per month** | **about €70–150** | **about €130–1,650** |
| Maintenance | about 1–2 hours (my guess) | 5–15 hours |

- Cost controls that matter most:
  - A monthly cap per API key, set at the provider.
  - Event triggers instead of a heartbeat.
  - A cheap model for sorting, an expensive one only for final work.
  - Short, stable prompts so caching works.
  - A maximum number of steps per task.
- Do not build on using a subscription in third-party agents. The rules changed repeatedly in 2026; budget on API prices.
- DeepSeek is cheapest, but I would not send client data to its own China-hosted API.

### Gaps
- The best measured dataset is from a vendor that sells cost control, and it used the 5.5 models. I found no independent audited data.
- Composio's price was not researched.

## What are the security risks, and which incidents show them?

### Takeaway
2026 produced concrete failures in almost every component of the diagram: OpenClaw, Hermes, n8n, Composio, skill marketplaces and MCP servers. The strongest defences are architectural: limit what each agent can reach and require a human before anything leaves.

### Cited Findings
**Principles**
- The "lethal trifecta" is access to private data, exposure to untrusted content, and the ability to communicate externally. An agent with all three can be tricked into leaking data. [Willison, Jun 2025](https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/)
- Meta's "Rule of Two" says an agent should have no more than two of these in one session: untrusted input, sensitive access, and changing state or communicating externally. [Meta, Oct 2025](https://ai.meta.com/blog/practical-ai-agent-security/)
- Six security agencies from the Five Eyes countries advised in May 2026 to start with low-risk tasks and never grant broad or unrestricted access. They also advise human approval for high-impact actions. [Mayer Brown summary](https://www.mayerbrown.com/en/insights/publications/2026/06/multi-agency-guidance-on-securing-agentic-ai-systems)
- **The Dutch data protection authority (AP)** warned on 12 February 2026 not to use OpenClaw and similar agents on systems with sensitive data such as access codes, bookkeeping or customer files. [Security Management](https://www.securitymanagement.nl/ap-waarschuwt-voor-grote-beveiligingsrisicos-bij-ai-agents/)
- In December 2026 the AP reported more than 500 cyberattack-related breaches in one week, against about 2,500 in all of 2025. [AP](https://www.autoriteitpersoonsgegevens.nl/actueel/ap-veel-meer-datalekken-door-cyberaanvallen)

**OpenClaw**
- CVE-2026-25253 (CVSS 8.8) allowed one-click token theft leading to code execution; fixed in 2026.1.29. [NVD](https://nvd.nist.gov/vuln/detail/CVE-2026-25253)
- "Claw Chain" (May 2026) combined four flaws, one with CVSS 9.6; fixed in 2026.4.22. [The Next Web](https://thenextweb.com/news/openclaw-claw-chain-vulnerabilities-sandbox-escape)
- Bitsight saw more than 30,000 exposed instances between 27 January and 8 February 2026. [Bitsight](https://www.bitsight.com/blog/openclaw-ai-security-risks-exposed-instances) A May 2026 figure of about 245,000 adds two scanners together and does not say which required login. [Cloud Security Alliance](https://labs.cloudsecurityalliance.org/research/csa-research-note-openclaw-claw-chain-cve-20260517-csa-style/)
- Those flaws are fixed, but new high-severity advisories kept arriving, including one on 19 November 2026. [OpenClaw advisories](https://github.com/openclaw/openclaw/security/advisories) The gateway now listens only locally by default, but sandboxing is still off by default. [OpenClaw security docs](https://docs.openclaw.ai/gateway/security)
- **Deleted inbox:** on 23 February 2026 a Meta AI safety director described how OpenClaw bulk-deleted their mail although it had been told only to suggest. The instruction was lost when the context was compacted, "STOP" was ignored, and they had to run to the Mac mini. [TechCrunch](https://techcrunch.com/2026/02/23/a-meta-ai-security-researcher-said-an-openclaw-agent-ran-amok-on-her-inbox)

**Skills and supply chain**
- A study of 66,157 ClawHub skills confirmed 627 as malicious. [arXiv 2610.33489, Oct 2026](https://arxiv.org/abs/2610.33489) Unit 42 found five malicious skills that remained unblocked despite the marketplace's scanning. [Unit 42, Jun 2026](https://unit42.paloaltonetworks.com/openclaw-ai-supply-chain-risk/)
- LiteLLM, a model-routing gateway, shipped a credential stealer in v1.107.0 on 21 October 2026, its second compromise of the year. The cause was a key leaked in May and never revoked. [Upwind](https://www.upwind.io/blog/research/litellm-1-107-0-supply-chain-attack-pipeline-hijack)

**Composio**
- In May 2026 an attacker entered through an internal agentic tool. About 0.3% of active connections were affected, including 5,001 GitHub and 12 Gmail connections, and 5,241 API keys were potentially exposed. [Composio incident report](https://composio.dev/content/composio-may-2026-security-incident)
- It has since added envelope encryption, scoped keys and IP allowlisting. In the default cloud version it still stores and uses your credentials. [Composio follow-up](https://composio.dev/content/how-composio-rebuilt-credential-security-after-may-2026)

**Hermes**
- New advisories were still appearing in December 2026, including a High on 2 December letting any allowed chat user run shell commands and a High on 16 December. [Hermes advisories](https://github.com/NousResearch/hermes-agent/security/advisories)
- Researchers found 87 servers exposing their Hermes folder over open HTTP; 47 of them ran unattended automation. [Brandefense, Nov 2026](https://brandefense.io/odin-research/reports/unattended-ai-agents-exposed/) An exposed dashboard was found with a malicious job running every minute. [EP Cyber, 15 Nov 2026](https://epcyber.com/blog-hermes-agent-exposed-scheduler.html)
- Hermes does offer approvals, allowlists and container isolation. Unattended jobs deny dangerous commands by default. [Hermes security docs](https://hermes-agent.nousresearch.com/docs/user-guide/security)

**n8n (self-hosted)**
- CVE-2025-68613 was added to the US list of actively exploited flaws in March 2026. [The Register](https://www.theregister.com/2026/03/12/cisa_n8n_rce/) Two flaws rated 9.4 followed in May. [CCB Belgium](https://ccb.belgium.be/advisories/warning-critical-vulnerabilities-n8n-patch-immediately-0) A new batch, several rated High, appeared on 23 December 2026. [n8n advisories](https://github.com/n8n-io/n8n/security/advisories)

**Prompt injection by e-mail**
- Every commercial Gmail connector tested passed invisible text to the model. Assistants followed the hidden instruction in only 1 of 21 runs, but repeated a hidden false fact in 18 of 21. They gave the attacker's bank account or link in 91 of 96 replays. [PhantomMail, arXiv 2612.32569, Dec 2026](https://arxiv.org/abs/2612.32569)

### Inferences
- Minimum measures for two people, in order:
  1. Give the agent its own accounts and mailbox; never your main password manager or bank.
  2. Read-only by default; drafts instead of sending; payments always by a human.
  3. Enforce limits in permissions and keys, not in the prompt. The deleted inbox shows why.
  4. Let the agent that reads untrusted mail or web pages have no send rights and no client files.
  5. No public dashboard: listen locally and reach it through Tailscale.
  6. No community skills or plugins; write your own.
  7. Pin versions and patch weekly. If that will not happen, do not self-host n8n, OpenClaw or Hermes.
  8. Test a kill switch from your phone: revoke tokens and stop the service.
  9. Keep backups and logs where the agent cannot reach them.
- Verify bank details and payment links from e-mail outside the assistant. PhantomMail shows the realistic risk is a wrong fact, not only an obvious attack.
- For an AI consultancy, one leaked client mailbox would also damage its credibility. That argues for keeping client data out of always-on agents at first.

### Gaps
- I found no reliable count of exposed OpenClaw instances after May 2026, and the existing counts are not comparable.
- I found no OpenClaw-specific warning from the Dutch NCSC.
- I found no confirmed, widely reported criminal case of data theft through e-mail prompt injection in 2026; the evidence is mainly research.

## How should control and feedback work?

### Takeaway
Put a hard gate before every external or irreversible action, and keep those approvals few enough that people still read them. Improve the system through a small test set and human-reviewed changes to skills, not through agents rewriting their own rules.

### Cited Findings
- Users approved 93% of Claude Code permission prompts. The automatic classifier missed 17% of truly overeager actions and is "not a drop-in replacement for careful human review". [Anthropic, Mar 2026](https://anthropic.com/research/claude-code-auto-mode)
- Later reporting on Anthropic research puts approvals at 97%. In a test with more than 1,000 people, humans caught 13.6% of dangerous commands against 89% for auto mode. [The New Stack](https://thenewstack.io/?p=22833087)
- Grok Bot has a model-based Auto Review on by default, which "should complement, not replace, least privilege". It offers "Ask first" rules, and mail from scheduled routines waits as a draft. Background approval requests expire after 30 minutes. [Grok docs](https://docs.grok.com/grok-bot/approvals-security-and-privacy)
- n8n can pause a workflow until a person approves a specific tool call through Slack, chat or another channel. It recommends this for deleting, sending and purchasing. [n8n docs](https://docs.n8n.io/advanced-ai/human-in-the-loop-tools/)
- Anthropic advises grading the actual end state, not what the agent says it did, and mixing code checks, model graders and human review. [Anthropic evals, Jan 2026](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents) About 20 realistic queries are enough to start. [Anthropic, Jun 2025](https://www.anthropic.com/engineering/multi-agent-research-system)

### Inferences
- Use three levels:
  - **Automatic:** reading, summarising, internal drafts.
  - **Approval:** mail to clients, publishing, changing CRM or calendar data.
  - **Never by an agent:** payments, contracts, deleting data, changing its own permissions.
- Many approvals produce rubber-stamping. Remove risky rights altogether rather than adding prompts, and bundle the remaining approvals into one or two fixed moments a day.
- Feedback loop: correction → a person edits the skill file in git → add the case to the test set → rerun the 10–20 test tasks → keep or revert.
- Track four numbers per workflow per month: runs, share needing correction, cost, and time saved. Stop a workflow that does not save time after about a month.

### Gaps
- I found no evidence on what approval frequency works best for very small teams.
- The New Stack figures were read in secondary reporting, not in the original study.
