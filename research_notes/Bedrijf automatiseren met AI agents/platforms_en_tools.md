# Platforms and tools for running a small company with AI agents (state: 26 December 2026)

Reading guide
- **[V]** = vendor claim (maker's own site/docs/repo). **[I]** = independent source (press, third-party review, own test). **[C]** = written by a competitor or by a party that sells something related. **[A]** = anecdotal (individual user, X post, personal blog).
- **[snippet]** = only the search-result excerpt was read, not the full page. Use for orientation, not for load-bearing claims.
- Prices are excluding VAT unless noted; USD unless noted. Stars/versions were read on 26 Dec 2026 unless another date is given.
- GitHub's API was not accessible in this session; star counts come from the public repo pages (rounded).

---

## 1. What are the terms in the diagram most likely to be?

### Takeaway
The diagram is very probably a drawing of one specific, currently popular setup: **Grok Bot (SpaceXAI, launched 11 Aug 2026) as the client-facing "chief of staff" with specialist bots, connected to a self-hosted Hermes Agent (Nous Research) on a VPS or Mac mini**, with Composio for app access and a markdown vault as "second brain". "Grok Bot" and "Hermes" and "Composio" are each identifiable products; **"Agent HQ" is truly ambiguous** (at least four products share the name) and "Second Brain" is a pattern, not a product.

### Cited Findings

**Grok Bot = real product**
- Launched in beta 11 Aug 2026 by SpaceXAI (the former xAI, renamed after the SpaceX merger) and built with Cursor. Bots run on their own cloud computer, sign in to your tools, and message each other. The launch post itself describes the diagram's top half: "A chief of staff sits on top, with a specialist for each lane: inbox management, expenses, recruiting, bug fixes, or operations." [V] — [x.ai/grok.com launch post](https://x.ai/news/introducing-grok-bot)
- Independent coverage repeats the chief-of-staff/specialists pattern and stresses that memory, routines and third-party credentials sit in SpaceXAI's cloud, and that no independent reliability tests existed at launch. [I] — [Trending Topics, 11 Aug 2026](https://trendingtopics.eu/grok-bot-spacexai)
- SpaceX acquired Cursor in August 2026. [I] — [Engadget, 8 Nov 2026](https://engadget.com/2309308/spacexai-grok-bot-availability-plans)
- Version "Grok Bot 1.0" dates from 2 Nov 2026; release 1.10.0 is mentioned on a page last checked 11 Dec 2026. [I] — [Personal Agent Atlas](https://personalagentatlas.com/agents/grok-bot). One consultancy says the product page listed it as out of beta and generally available on Teams and Enterprise as of 15 Nov 2026 [snippet] — [Sysart](https://sysart.consulting/insights/grok-bot-enterprise). A Dutch explainer dated 6 Nov still calls it beta — [aiagent.nl](https://aiagent.nl/en/resources/wat-is-grok-bot)
- **Price**: no standalone price. Included in the X Subscription tiers Premium $30, Super $100, Ultra $200 per month, and in paid Cursor plans; not in Free or Plus. [I] — [aiagent.nl, 6 Nov 2026](https://aiagent.nl/en/resources/wat-is-grok-bot); plan inclusion confirmed by [V] — [Grok Bot FAQ](https://docs.grok.com/grok-bot/faq.md). Older articles list other plan names because access rules changed several times — [aiagent.nl](https://aiagent.nl/en/resources/wat-is-grok-bot)
- **EU/NL**: the app has no published country restriction; only tagging @bot on X is unavailable in the EU. Computers run in the United States. [I] — [aiagent.nl](https://aiagent.nl/en/resources/wat-is-grok-bot); "In the United States", no on-premises option, no customer model picker. [V] — [Grok Bot security FAQ](https://docs.grok.com/grok-bot/security-faq.md)
- **Structural limits** [V]: all Bots of one user share one computer, so any login or file on it is available to every Bot; audit logs, action recording, network allowlists and enforced auto-review are Enterprise-only; self-serve Teams default to allow-all network access — [security FAQ](https://docs.grok.com/grok-bot/security-faq.md), [teams and enterprises](https://docs.grok.com/grok-bot/teams-and-enterprises)
- **Spend cap**: the FAQ says a monthly limit on extra usage can be set (account-level) — [FAQ](https://docs.grok.com/grok-bot/faq.md); the teams page says a *separate* Grok Bot cap is not available — [teams page](https://docs.grok.com/grok-bot/teams-and-enterprises). These are compatible: account-level cap yes, per-product cap no.
- **Usage-limit problem**: over the weekend of 31 Oct-1 Nov 2026 users' weekly meters jumped to the maximum; Musk wrote "The cost of serving Grok Bot was unsustainably high relative to revenue." [I] — [TechCrunch, 2 Nov 2026](https://techcrunch.com/2026/11/02/elon-musk-throttles-grok-bot-limits-due-to-unsustainably-high-costs/)
- **Custom MCP ("own Connector, secure HTTPS")**: a custom remote server can be registered with Grok Bot by giving it, in chat, a name and an https URL; keys go in a header; localhost does not work because the Bot runs in the cloud. [C: Composio sells the example] — [Composio blog, 3 Sep 2026](https://composio.dev/blog/how-to-add-mcp-servers-to-grok-bot). For Grok chat (a different product) xAI's docs say a custom MCP server must be reachable over the public internet. [V] — [Grok connectors docs](https://docs.grok.com/grok/connectors.md)
- **Private alternative to a public HTTPS endpoint**: Grok Bot supports Tailscale, so Bots reach MCP servers on a private network. [V] — [private networks docs](https://docs.grok.com/grok-bot/private-networks.md)
- Name trap: "GrokBot" is also used by third parties for a web crawler; xAI publishes nothing on that crawler — [aiagent.nl](https://aiagent.nl/en/resources/wat-is-grok-bot)

**The exact combination in the diagram is a known community pattern**
- A round-up describes "Chief of staff in Grok Bot, worker on a VPS": Grok Bot hands tasks to a Hermes agent over Tailscale, no open port, link is one-way (Hermes cannot send tasks back), motive is saving Grok Bot usage allowance; a second case uses an always-on Mac mini. [A] — [Howff, 2 Dec 2026](https://howff.dev/posts/grok-bot-hands-work-to-your-own-machine)
- A nine-step guide has five Grok Bots (one Chief of Staff) use a Hermes worker via `hermes mcp serve` bound to 127.0.0.1 and an SSH tunnel; the site notes there is **no job log or measured result**, only a setup prompt. [A] — [Bot in Practice, 3 Dec 2026](https://botinpractice.com/cases/x-0xmorlex-hermes-247-worker)
- An X guide on setting up Grok Bot "so it runs your business" recommends Composio as an extra connector (August 2026) [A][snippet; the post itself could not be opened] — [X article](https://x.com/heynavtoor/article/2090421070230966656)

**Hermes = Hermes Agent by Nous Research (high confidence)**
- Open-source, MIT, self-hosted personal/team agent; connects to Telegram, Discord, Slack, WhatsApp, Signal, email; built-in scheduler, memory, skills, subagents, MCP. ~276k stars. [V] — [GitHub](https://github.com/NousResearch/hermes-agent)
- Version 1.0 released 8 Dec 2026 (end of beta) [I] — [The AI Spotlight](https://theaispotlight.com/a/hermes-agent-1-0-olympus-what-moved-whats-new); latest stable **v1.1.1, 24 Dec 2026** [V] — [latest release](https://github.com/NousResearch/hermes-agent/releases/latest)
- Do not confuse with "Hermes 4.x", Nous Research's language models (one guide lists "a local Hermes 4.3 36B" as a model choice *for* Hermes Agent) — [Bot in Practice](https://botinpractice.com/cases/x-0xmorlex-hermes-247-worker)

**Agent HQ = ambiguous; at least four candidates**
1. **GitHub Agent HQ** (announced Oct 2025): "mission control" for *coding* agents from several vendors in GitHub, VS Code, mobile and CLI. [V] — [GitHub blog](https://github.blog/news-insights/company-news/welcome-home-agents/). Third-party coding agents became generally available by June 2026 [V][snippet] — [GitHub changelog, 9 Jun 2026](https://github.blog/changelog/2026-06-09-security-validation-for-third-party-coding-agents). Proprietary, runs in GitHub's cloud [snippet] — [opensource-it.com](https://opensource-it.com/ai-agent-orchestration-platforms)
2. **Agent HQ by Calvin Magezi**: MIT, one Rust binary, data in a **markdown vault**, supervises Claude Code/Codex and can run **Hermes and OpenClaw** sandboxed; version 0.9.x, "early", expects rough edges. [I, directory entry] — [EveryDev, 23 Nov 2026](https://everydev.ai/tools/agent-hq)
3. **Agent HQ by "tools-for-agents"**: MIT, "operating platform for an all-agent company": shared memory, kanban, agent registry, live dashboard, exposed as MCP server. [V] — [LobeHub listing](https://lobehub.com/mcp/tools-for-agents-agent-hq)
4. A dashboard template called "Agent HQ" inside a Hermes board feature request (usage, sessions, cron) [snippet] — [Hermes issue 66413](https://github.com/NousResearch/hermes-agent/issues/66413). Also similar: a mobile app "HQ – A Hermes Agent Client" [snippet] — [MWM](https://mwm.ai/apps/hermes-hq/6816242629), and "HQ" by yourhq, a self-hosted dashboard for agents [snippet] — [GitHub](https://github.com/yourhq/yourhq)

**Composio = Composio (high confidence)**: hosted layer giving agents authenticated access to business apps through MCP/SDK. It publishes specific Grok Bot integration pages — [Composio](https://composio.dev/toolkits/telegram/framework/grok-bot). Price and security record: see section 5.

**Second Brain = pattern**: usually an Obsidian vault (plain markdown files) that agents read and write, often following Andrej Karpathy's "LLM wiki" idea (raw sources untouched, model compiles wiki pages) [snippets] — [aderlo.cloud](https://aderlo.cloud/learn/hermes-obsidian-second-brain), [obsidian-wiki on PyPI](https://pypi.org/project/obsidian-wiki/2026.10.2)
- Obsidian is free, including commercial use [V] — [licence](https://obsidian.md/license); Sync from $4/month [V] — [Obsidian blog](https://obsidian.md/blog/standard-plan); a headless client syncs vaults on a server and is aimed at agents and automated workflows [V] — [Headless Sync](https://obsidian.md/help/sync/headless) [all snippets]

### Inferences
- Best reading of the diagram: Grok Bot = front office and chief of staff; "Connector" = a self-made remote MCP endpoint (or tunnel) exposing the VPS/Mac mini; Hermes = worker there; Agent HQ = dashboard; Composio = app access; vault = memory.
- Within the diagram's context, the GitHub product is the *least* logical "Agent HQ", because the block sits between Hermes and a second brain, not in software development. The Magezi project fits best (markdown vault + runs Hermes), but this cannot be proven from the image.
- The diagram has two orchestrators (Grok Bot's chief of staff and Hermes' own kanban/orchestrator) and three memories (Grok Bot memory, Hermes memory, vault). That duplication is a design choice to question, not a requirement.

### Gaps
- Origin of the diagram not found. Asking the user what they mean by "Agent HQ" is the only sure way to resolve it.

---

## 2. Which products offer an "org chart of agents" / company-orchestration layer?

### Takeaway
**Paperclip is the clearest and most mature match** (org chart, CEO agent, budgets, approvals, audit log; MIT; weekly releases), but it is self-hosted, has had serious security advisories, and independent testers say it needs supervision. Hermes and OpenClaw now have lighter multi-agent teams built in. Polsia is the main hosted "AI runs a company for you" service, but it is built to launch new small ventures, not to run an existing agency.

### Cited Findings

| Product | Maker / licence | State (Dec 2026) | Price | Hosting |
|---|---|---|---|---|
| Paperclip | Paperclip Labs, MIT | ~124.5k stars; v2026.1221.0 (21 Dec) | Free + own agent subscriptions | Self-host; cloud is invite-only beta |
| Hermes Agent | Nous Research, MIT | ~276k stars; v1.1.1 (24 Dec) | Free, or cloud $20/$100/$200 | Self-host or Hermes Cloud |
| OpenClaw | OpenClaw Foundation, MIT | ~397k stars; 2026.12.21 (25 Dec) | Free + model costs | Self-host |
| Multica | Source-available, modified Apache 2.0 | ~55.6k stars (10 Nov) | Not published | Self-host; managed cloud |
| Polsia | Polsia, closed | Funded, active | $20-$200/mo + 3% + 20% of ads | Hosted only |

Sources for the table: [Paperclip repo](https://github.com/paperclipai/paperclip), [Paperclip releases](https://github.com/paperclipai/paperclip/releases), [Paperclip on its own limits](https://paperclip.ing/blog/what-is-paperclip-ai/), [Hermes repo](https://github.com/NousResearch/hermes-agent), [Hermes latest](https://github.com/NousResearch/hermes-agent/releases/latest), [Hermes pricing check](https://www.vantasoft.com/insights/hermes-agent-pricing), [OpenClaw repo](https://github.com/openclaw/openclaw), [OpenClaw releases tracker](https://latest.md/openclaw), [Multica per competitor Paperclip](https://paperclip.ing/vs/multica), [Polsia per competitor Brawe](https://brawe.ai/guides/polsia)

**Paperclip — how it works**
- Node.js server with web UI. It has no AI of its own: it starts agents you already have (Claude Code, Codex, Gemini CLI, Cursor, **Hermes**, OpenClaw) with a role, manager and budget; agents wake on assignment, comment, schedule or webhook. Review and approval stages; budgets warn at 80% and pause at 100%. [V] — [Paperclip](https://paperclip.ing/blog/what-is-paperclip-ai/)
- The maker lists these limits: no native desktop/mobile app; cloud not generally available; a long run can pass its budget before being stopped; Slack/Telegram/email channels experimental and off by default. [V] — [Paperclip](https://paperclip.ing/blog/what-is-paperclip-ai/). Memory/Knowledge is still "in progress" on the roadmap; anonymous telemetry is on by default. [V] — [repo](https://github.com/paperclipai/paperclip)
- Latest release (21 Dec) adds a cap on attempted runs, an Emergency STOP, a subscription-only billing policy, and connectors including HubSpot, Trello and Attio. [V] — [releases](https://github.com/paperclipai/paperclip/releases)

**Paperclip — independent evidence**
- LanceTek (own test, one day, 4 agents, 22 runs, ~43 min productive work): delegation and review loops really worked and output was good, 7/10. But dollar budgets did nothing on a subscription (runs recorded as $0), recovery logic froze tasks three times, agents run as the same user as the server, "It needs babysitting when something fails." Verdict: does **not** suit a small team doing ordinary single-agent work; they keep it as a lab. [I] — [LanceTek, 23 Nov 2026](https://lancetek.com/journal/paperclip-ai-orchestration-platform)
- How-To Geek's reviewer became positive after about a week; gives no cost or savings figures and says agent work can still need a lot of supervision. [I, impressions] — [How-To Geek, 21 Nov 2026](https://howtogeek.com/built-own-company-ai-agents-using-paperclip-regret-not-doing-it-sooner/)
- Security: the first page of the project's advisories shows 10 items, 5 critical, incl. unauthenticated remote code execution (Apr 2026) and drive-by code execution through DNS rebinding (22 Jul 2026), and an agent that inherited a connected Gmail account and could send real email. [V, own advisories] — [GitHub advisories](https://github.com/paperclipai/paperclip/security/advisories). A write-up counts 12 in total (5 critical, 4 high, 3 medium). [I] — [WindowsForum, 21 Nov 2026](https://windowsforum.com/news/paperclip-ai-agent-orchestration-setup-costs-and-security-risks.453537/latest)
- Paperclip itself tempers the "zero-human" idea: people still set the goals and budgets. [V] — [Paperclip](https://paperclip.ing/blog/what-is-paperclip-ai/)

**Hermes Agent — team features**
- "Agents" (formerly profiles) each have their own skills, tools, memory and settings; an orchestrator can hand tasks to specialist agents on a kanban board (must be enabled per agent); group chats can include agents on different computers. [I] — [The AI Spotlight, 10 Dec 2026](https://theaispotlight.com/a/hermes-agent-1-0-olympus-what-moved-whats-new); mechanism in the docs [V][snippet] — [Kanban](https://hermes-agent.nousresearch.com/docs/user-guide/features/kanban?format=full), [Profiles](https://hermes-agent.nousresearch.com/docs/user-guide/profiles?unit=1)
- Hosted plans: Plus $20, Super $100, Ultra $200, each with one cloud agent; a second agent costs extra credits. The same author plans 2-4 upkeep hours per agent per month. [C: sells managed Hermes at $475/month] — [VantaSoft, 5 Nov 2026](https://www.vantasoft.com/insights/hermes-agent-pricing)
- 1.0 renamed most concepts (profiles→agents, cron→routines, gateways→machines), so many tutorials are outdated. [I] — [The AI Spotlight](https://theaispotlight.com/a/hermes-agent-1-0-olympus-what-moved-whats-new)
- Security: CVE-2026-144411 let any allowed chat user run shell commands on the host (0.20.1-0.21.0, fixed in 0.21.1) [snippet] — [GitLab advisories](https://advisories.gitlab.com/pypi/hermes-agent/CVE-2026-144411)
- User experience: one user left Hermes for Grok Bot because of "constant babysitting", flaky runs and failures unnoticed for days; short usage period with the replacement. [A] — [filiphric, 24 Nov 2026](https://filiphric.com/i-migrated-all-my-agents-to-grok-bot)

**OpenClaw — team features**
- Several isolated agents in one gateway, routed per channel/chat; a "team" preset creates coordinator, researcher, writer and reviewer, with instructions to ask approval before sending, publishing, buying or deleting. Documented limits: workspaces are not sandboxes; strict separation needs separate gateways. [V] — [OpenClaw docs](https://docs.openclaw.ai/concepts/multi-agent)
- Governance: run by the OpenClaw Foundation (501(c)(3)); OpenAI is a donor, not owner. [V] — [repo](https://github.com/openclaw/openclaw)
- Security record: 722 advisories published in 2026 (14 critical, 249 high); hundreds of malicious skills found on ClawHub in February; tens of thousands of exposed instances. [C: Atomic Agent competes, but cites named third parties] — [Atomic Agent, Oct/Nov 2026](https://atomicagent.io/blog/is-openclaw-safe/)

**Polsia**
- Hosted agents that build and operate small ventures (site, outreach, ads). Fees at 6 Nov 2026: $20 (1 company, 20 credits), $50 (Meta ads), $100/$200; plus 3% of customer payments and 20% of ad budget; 31-day hold on payouts; no refunds; terms allow using your inputs to train. Trustpilot 3.5 (473 reviews), up from 2.4 in September. The tester used only the free account. [C] — [Brawe AI](https://brawe.ai/guides/polsia)
- Older articles citing $49/month + 20% revenue share are outdated: the fee was 20% until 25 Aug 2026, then 3%. — [Brawe AI](https://brawe.ai/guides/polsia)
- Revenue figures conflict ($10M vs $20M run rate; 10,000 vs 25,000 customers) and are self-reported [snippets] — [X post, 3 Nov](https://x.com/om_patel5/status/2117413686767727054), [LinkedIn post](https://www.linkedin.com/posts/shakawathridoy_25000-customers-and-a-20-million-run-rate-activity-7519349688924295168-7295)

**Others seen**
- **Multica**: task board where agents are colleagues; "squads" with a leader; no org chart beyond squads, no hard budget stop; licence bars reselling as a service. [C] — [Paperclip comparison](https://paperclip.ing/vs/multica)
- **Hosted "AI employee" services** (prices per a competitor's list, 15 Nov 2026, unverified): Sintra $15.60/mo (12 helpers), Marblism $24, Viktor $100/workspace (one shared agent), Tasklet $25/organisation, Vestra $19 (a "chief" running teammates; private beta). [C] — [Vestra](https://vestra.ai/blogs/best-ai-employee-platforms-for-small-business)
- **Not launched / very new**: AgenticPixel (agent org chart, not launched as of 28 Oct) [snippet] — [site](https://agenticpixel.io/ai-agent-org-chart); Morrow (people and agents on one org chart, Product Hunt Dec 2026) [snippet] — [Product Hunt](https://producthunt.com/products/morrow-5?launch=morrow-company-brain-company-os)

### Inferences
- For a two-person agency the org-chart layer is the piece with the *least* proven added value: the best hands-on review explicitly advises against it for small teams with single-agent work. It becomes useful once several agents already run reliably.
- If an org chart is wanted, adopt Paperclip rather than build: it already covers the diagram's departments, assignments, control & feedback, budgets and approvals, and can run Hermes as an employee.
- Star counts show attention, not reliability or business use.

### Gaps
- No independent long-term evidence found of any of these running a real services company. Whether all Paperclip advisories are fixed in the current version was not checked per advisory.
- No published price or date for Paperclip Cloud.

---

## 3. Which general-purpose platforms cover most of the diagram out of the box — and work in the Netherlands?

### Takeaway
Of the new "always-on agents", **ChatGPT dots and Grok Bot work in the Netherlands; Claude Duet and Google's consumer agents do not yet**. Claude Cowork (with cloud scheduled tasks, connectors, plugins) is available on paid plans and covers departments, second brain and routines without a server, but its docs describe no org chart or standing chief-of-staff agent.

### Cited Findings

**EU availability (as of 25-26 Dec 2026)**

| Product | In NL? | Entry price | Note |
|---|---|---|---|
| ChatGPT dots (OpenAI) | Yes, since 2 Dec | Plus $20; Business €21-26/seat | One dot per person; teams of dots not available |
| Grok Bot (SpaceXAI) | Yes | $30/mo | Data and computers in the US |
| Meta Muse | Yes, since 7 Dec | Free | Consumer-oriented |
| Claude Cowork / Claude Code | Available on paid plans | Pro $20; Team $25/seat | No EEA exclusion found |
| Claude Duet (Anthropic) | **No** | (in Pro and up) | Plans billed in EEA/UK/CH excluded; waitlist |
| Gemini Tasks / Gemini agent (Google) | **No** (personal accounts) | Free where offered | EEA excluded; Workspace status unclear |

Sources: [Notebookcheck, 25 Dec 2026](https://notebookcheck.net/New-AI-agents-What-Europeans-can-actually-use.1484359.0.html) [I]; [aiagent.nl comparison, updated 11 Dec](https://aiagent.nl/en/resources/claude-duet-vs-chatgpt-dots-vs-grok-bot) [I, sells training]; [Claude Duet help page](https://support.claude.com/en/articles/17631495-get-started-with-claude-duet?version=latest) [V]; [OpenAI](https://openai.com/index/introducing-dots) [V]; [Claude pricing](https://claude.com/pricing) [V]; euro price ChatGPT Business checked 1 Dec [snippet] — [aiatworkco](https://aiatworkco.com/tracker/chatgpt-business)

**OpenAI**
- Dots (launched 29 Sep 2026): always-on agents with own cloud computer and browser; reachable in ChatGPT, Slack, Teams; 4,000+ apps via plugins; per-action rules (allow / approve / block). First dot included in the plan. "Teams of dots" is a stated vision, and organisational specialist dots are in Enterprise preview. [V] — [OpenAI](https://openai.com/index/introducing-dots)
- EU data storage/processing for dots only on Enterprise. [I] — [aiagent.nl](https://aiagent.nl/en/resources/claude-duet-vs-chatgpt-dots-vs-grok-bot)
- **Shut down**: Agent Builder (visual canvas) ended 30 Nov 2026; replacements are the Agents SDK or ChatGPT Workspace Agents (Business/Enterprise/Edu) [snippets] — [Leafcraft](https://leafcraft.ai/blogs/openai-agent-builder-shutdown-what-to-own), [Spiritt](https://spiritt.ai/resources/guides/openai-agent-builder). One source says Custom GPTs followed on 11 Dec 2026 [snippet, single source, verify] — [AI Ignitions](https://aiignitions.com/best-ai-agent-builders)

**Anthropic**
- Cowork is now merged with chat: multi-step tasks, tasks continuing in the cloud, scheduled tasks that run with the computer off, connected apps (Google, Microsoft 365, Slack), skills, plugins per role, projects with memory. Local files/browser/computer use require the desktop app to be open. In Auto mode, tools set to "Needs approval" can run without asking unless a check flags them; "Always ask" exists but not on every account. The former phone-to-desktop feature "Dispatch" is retired. [V] — [Cowork docs](https://claude.com/docs/cowork/overview)
- Plans: Pro $20 (or $17 annual), Max $100, Ultra $200, Team Standard $25 (or $20 annual) per seat from 2 people. [V] — [Claude pricing](https://claude.com/pricing)
- **Claude Managed Agents** (developer product, still **beta**): hosted agent runtime with schedules, MCP, and self-hosted sandbox or fully self-hosted options; not eligible for zero data retention unless self-hosted. [V] — [overview](https://platform.claude.com/docs/en/managed-agents/overview). Price: token rates plus $0.08 per session hour, no seat fee [V][snippet] — [product page](https://claude.com/platform/claude-managed-agents). Multi-agent: a coordinator delegates **one level deep** to up to 20 predefined agents. [V] — [multiagent docs](https://platform.claude.com/docs/en/managed-agents/multiagent-orchestration)

**Microsoft**
- Copilot Studio: $200 per 25,000 credits per month, tenant-wide [V][snippet] — [Microsoft](https://microsoft.com/en-us/copilot/pricing/copilot-studio); or about $0.01 per credit pay-as-you-go [snippet] — [Superkind](https://superkind.ai/blog/copilot-pricing). Copilot Business normally $21/user (promo $18 to 31 Dec 2026) [C] — [Vestra](https://vestra.ai/blogs/best-ai-employee-platforms-for-small-business). Cowork inside Copilot is billed by usage [snippet] — [Vestra pricing page](https://vestra.ai/blogs/microsoft-copilot-pricing)

**Google**
- Consumer Gemini agent and Gemini Tasks exclude the EEA; more countries "early 2027". [I] — [Notebookcheck](https://notebookcheck.net/New-AI-agents-What-Europeans-can-actually-use.1484359.0.html)
- Workspace Business: opt-in since 16 Dec 2026 [snippet] — [Terminal Report](https://terminalreport.com/stories/gemini-for-business). **Conflict**: called a "phased global rollout" [snippet] — [Datastudios](https://www.datastudios.org/post/google-gemini-agent-global-rollout-workspace-business-minis-claude-opus-5-5), while another source says global *except* EEA and UK [snippet] — [David Bitton](https://davidmbitton.com/blog/gemini-for-business). Not resolved.

**Specialised agent platforms**
- **Lindy**: from $29.99 per user/month for 3,000 credits; no own model keys. **Relevance AI**: Pro $19/month (annual) per organisation, Team $234/month; free plan retired; agents can pass work to each other. Checked 8 Dec 2026, desk research without hands-on test. [I] — [Tested Intelligence](https://testedintelligence.com/lindy-vs-relevance-ai-2026-hire-a-ready-made-agent-or-build-your-own-workforce-which-should-you-pay-for). **Conflicts**: another source lists Lindy at $49.99 [snippet] — [Reigniter](https://reigniter.ai/blog/manus-alternatives); others say Relevance's pricing page only shows Enterprise via sales, with Pro/Team only in the docs [snippets] — [Superkind](https://superkind.ai/blog/best-ai-agents-business), [Small Bay Digital](https://smallbaydigital.com/compare/lindy-vs-relevance-ai)
- **Manus**: Pro from $20/month (4,000 credits) [snippet] — [Zemith](https://zemith.com/en/contents/ai-agent-cost-per-month); works per task, no standing team. [C] — [Vestra](https://vestra.ai/blogs/best-ai-employee-platforms-for-small-business)

### Inferences
- Rough coverage of the diagram without building:

| Diagram block | Adoptable product | What remains your own work |
|---|---|---|
| Client app (mobile/desktop/web) | Grok Bot, ChatGPT, Claude, Hermes apps | nothing |
| Chief of staff + specialists | Grok Bot; Hermes kanban; Paperclip CEO | role descriptions, rules |
| Connector (HTTPS) | Remote MCP, Tailscale, `hermes mcp serve` | small setup, security |
| VPS / Mac mini runtime | Hermes, OpenClaw; or none (cloud agents) | maintenance |
| Second brain | Obsidian/markdown vault, or Claude projects/Drive | content and structure |
| Agent HQ (dashboard) | Paperclip, Hermes desktop/web | nothing |
| Departments | Skills/plugins, Paperclip roles | the actual procedures |
| Workflow engine | n8n, Make, Zapier | the workflows |
| Control & feedback | Approval settings in all of the above; Paperclip reviews | the policy: what needs a yes |

- The real own work is not software but procedures, company data, access rights and approval rules.
- Simplest NL-available route without a server: Claude Cowork or ChatGPT (dots/Business) plus one workflow tool. The self-hosted route (Hermes on a VPS) gives more control over location of data but adds upkeep and security work.

### Gaps
- No official statement found that explicitly lists the Netherlands for Cowork; conclusion rests on absence of an exclusion, unlike Duet. Duet has no EEA date.
- No independent head-to-head reliability benchmark of these always-on agents found.

---

## 4. Which workflow engines and developer frameworks are used with agents?

### Takeaway
For a tiny company **n8n (free self-hosted edition, or €20/month cloud), Make (from $12) and Zapier (from $19.99)** are the practical choices, and all three can be called by agents through MCP. Temporal/Trigger.dev and code frameworks (LangGraph, Agents SDKs, Mastra, CrewAI) are only relevant when building custom software, for instance for clients.

### Cited Findings

| Engine | Price (Dec 2026) | Self-host | Agent features |
|---|---|---|---|
| n8n | €20 (2,500 runs), €50 (10,000), Business €667; annual billing | Yes, free Community edition | Agent node, MCP client/server, human approval of tool calls |
| Make | Free 1,000 credits; Core $12, Pro $21, Teams $38 (10,000 credits) | No | AI Agents (beta) and MCP on all plans; EU/US hosting |
| Zapier | Free 100 tasks; Pro $19.99 annual/$29.99; Team $69/$103.50 | No | Agents (separate quota), MCP |
| Trigger.dev | Free; $10; $50 | Yes, Apache 2.0 | Long-running agent code, TypeScript |
| Temporal | Pay-as-you-go from $0; $50 per million actions; Business $500 | Yes, free | Durable execution, many languages |

Sources: [n8n pricing](https://n8n.io/pricing/) [V]; [Make pricing](https://www.make.com/en/pricing) [V]; [Wakato on Zapier, Dec 2026](https://wakato.io/blog/do-you-still-need-zapier-if-your-ai-agent-can-use-tools) [C]; [Trigger.dev pricing](https://trigger.dev/pricing) [V]; [Temporal pricing](https://temporal.io/pricing) [V]

- The "No" for self-hosting Make and Zapier is background knowledge, not checked at the source in this session.
- n8n Community runs under the "Sustainable Use License" (not a standard open-source licence); no SSO, sharing or projects [snippet] — [vdf.ai](https://vdf.ai/blog/n8n-enterprise-pricing). n8n counts one execution per run regardless of the number of steps, unlike Make (per action) and Zapier (per action). — [n8n](https://n8n.io/pricing/), [Wakato](https://wakato.io/blog/do-you-still-need-zapier-if-your-ai-agent-can-use-tools)
- **Pipedream Workflows no longer exists**: discontinued with immediate effect on 18 Dec 2026 after the breach (see section 5). [V] — [Pipedream docs](https://pipedream.com/docs/workflows) [snippet]

**Frameworks (snapshot 17 Dec 2026)** [I] — [aiagentsinfo.com](https://aiagentsinfo.com/research/ai-agent-frameworks-compared-downloads-stars-release-cadence-december-2026)

| Framework | Stars | 30-day downloads | Latest | Status |
|---|---|---|---|---|
| Claude Agent SDK | 8.8k | 131M | 0.2.198 | Active |
| LangGraph | 46k | 87M | 1.3.4 | Active |
| OpenAI Agents SDK | 31k | 29M | 0.27.0 | Active |
| Mastra (TypeScript) | 30k | 16M | 1.89.0 | Active |
| Google ADK | 23k | 14M | 2.17.0 | Active |
| CrewAI | 62k | 2.5M | 1.15.52 | Active |
| Microsoft Agent Framework | n/a (repo recreated) | 0.15M | 1.28.0 | Active, successor to AutoGen |
| AutoGen | 62k | 0.4M | 0.7.5 (Sep 2025) | **Archived 20 Nov 2026** |

- Downloads include automated installs and overstate unique users. — [same source](https://aiagentsinfo.com/research/ai-agent-frameworks-compared-downloads-stars-release-cadence-december-2026)
- LangGraph and CrewAI are MIT-licensed [snippet] — [opsware.co](https://opsware.co/blog/langgraph-alternatives). Microsoft Agent Framework succeeds AutoGen and Semantic Kernel [snippet] — [Pydantic](https://pydantic.dev/articles/best-python-ai-agent-frameworks)

### Inferences
- Fixed, repeatable steps (invoice reminders, lead intake, reporting) belong in n8n/Make/Zapier; agents should call those flows instead of improvising. This also limits what an agent can do.
- A code framework is not needed to realise the diagram. AutoGen should not be chosen for anything new.

### Gaps
- Licences of the other frameworks and EU data residency of Zapier/Trigger.dev were not verified at the source.

---

## 5. What do Composio, Zapier MCP, Pipedream and native connectors provide, and at what price?

### Takeaway
Native connectors in Claude/ChatGPT/Grok cost nothing extra and should come first; Composio and Zapier MCP fill gaps. **Both Composio (May 2026) and Pipedream (December 2026) suffered breaches in which customer credentials were taken**, so a central connector layer is a concentrated risk.

### Cited Findings

| Option | Coverage | Price | Status |
|---|---|---|---|
| Native connectors (Claude, ChatGPT, Grok) | Gmail, Google/Microsoft, Slack, CRM etc. | Included in plan | Active |
| Composio "For You" | 2,000+ apps | Free: 10,000 calls/mo; Standard $18/seat "coming soon" | Active; breach May 2026 |
| Composio platform (developers) | same | Hobby free: 100,000 calls (20,000 on Composio-managed apps); Pro $29/mo | Active |
| Zapier MCP | 10,000+ apps | Free until 5 Jan 2027, then 1 task per call | Active |
| Make MCP / n8n MCP | own flows and apps | Included in all plans | Active |
| Pipedream Connect | 3,000+ APIs | Free tier, Startup $99/mo | Restored after breach; Workflows gone |

Sources: [Composio pricing](https://composio.dev/pricing) [V]; [Toolati on Composio, 19 Dec 2026](https://toolati.com/en/ai/composio) [I]; [Zapier help](https://help.zapier.com/hc/en-us/articles/48308034391821-What-is-Zapier-MCP) [V][snippet]; [Wakato](https://wakato.io/blog/do-you-still-need-zapier-if-your-ai-agent-can-use-tools) [C]; [Make](https://www.make.com/en/pricing) [V]; [n8n](https://n8n.io/pricing/) [V]; Pipedream price [snippet] — [Taskjuice](https://taskjuice.ai/blog/pipedream-alternatives-after-shutdown); API count [snippet] — [Reachkit](https://reachkit.ai/directory/tools/pipedream)

- Composio pricing changed several times in 2026 and has two parallel plan families; articles quoting $229 or $599 tiers describe other moments. Self-hosting is Enterprise-only on the "For You" page. — [Composio](https://composio.dev/pricing), [Toolati](https://toolati.com/en/ai/composio)
- Composio lists a server for Teamleader Focus, a CRM used in the Benelux [snippet] — [Composio](https://composio.dev/toolkits/teamleader)
- **Composio incident (May 2026)**: attacker reached internal systems; 5,001 GitHub and 12 Gmail connections plus others exposed, and up to 5,241 API keys potentially exposed; afterwards encryption was improved. [C: Nango competes; figures from Composio's own report] — [Nango, 10 Dec 2026](https://nango.dev/blog/learnings-from-the-pipedream-and-composio-security-incidents), [Toolati](https://toolati.com/en/ai/composio)
- **Pipedream incident (Dec 2026)**: owned by Workday. Attack on 2-3 Dec; static API keys taken and calls made on behalf of end users; whole service offline from 4 Dec; Connect back from 10 Dec with all client secrets revoked. — [Nango](https://nango.dev/blog/learnings-from-the-pipedream-and-composio-security-incidents) [C], [Pipedream restoration page](https://pipedream.mintlify.dev/docs/service-restoration) [V]
- Zapier: during the free period, free/trial plans are capped at 250 MCP calls per account per day [V][snippet] — [Zapier help](https://help.zapier.com/hc/en-us/articles/8496165157645-How-to-get-started-with-Trail-on-Zapier)

### Inferences
- Order of preference for a two-person firm: (1) native connector, (2) a narrow n8n/Make flow exposed to the agent, (3) Zapier MCP or Composio for the remaining apps, with only the necessary accounts and minimal rights.
- Agents make many small calls; Zapier's per-call task billing from 5 Jan 2027 can exhaust the 750 tasks of the entry plan quickly.

### Gaps
- No connectors checked for typically Dutch software (Moneybird, e-Boekhouden, Exact Online, SnelStart). This matters for the finance block.
- Hosting region of Composio and Zapier MCP data not established.

---

## Outdated information to avoid in the report
- OpenAI Agent Builder: shut down 30 Nov 2026. Pipedream Workflows: discontinued 18 Dec 2026. AutoGen: archived 20 Nov 2026. Polsia at $49 + 20% revenue share: replaced. Grok Bot "only for $120-$300 plans": was launch-day only. ChatGPT dots "not in Europe": outdated since 2 Dec 2026. (Sources in the sections above.)
