# Practice at scale: how small companies and solo founders organise AI agents after months of use (as of 26 December 2026)

*Reading guide. Cases already in `praktijkvoorbeelden.md` are not repeated, only re-checked. Every number below is self-reported by the author unless marked otherwise; nothing was independently audited. "Interest" says what the author sells. "Agent" means different things per source: an always-on worker, a scheduled job, a role description in a folder, or even a skill. Pages marked † were read through a tool that returns extracted passages instead of the full page, so nuance may be missing.*

## 1. Which new cases exist (six months or more where possible), on both sides?

### Takeaway
Fourteen new cases, seven per side, though only about half state a duration of roughly six months or more. Both camps have members that lasted, but the long-lived "many agents" setups sit on one shared skill library and mostly consist of narrow, triggered jobs. They are not a company of independent digital employees.

### Cited Findings

#### Camp A: one or few agents plus a folder/skill library

| Case | Who and interest | Duration | Agents → now | Skills / files | Connections | Cost and upkeep | What broke, what changed |
|---|---|---|---|---|---|---|---|
| **Ryo Nihonyanagi** ([21 Nov 2026](https://after50agents.substack.com/p/i-built-a-50-agent-ai-organization)) | Solo AI trainer/consultant, Tokyo. Sells a field manual and kit | ~6 months daily | ~50 in 9 departments → a handful, called "as rarely as possible" | 202 skills | 559 tools available; 6 heavy MCP servers loaded upfront add 60,000–90,000 tokens per request | Not stated | Long roster loaded each time, context lost in hand-offs, colliding trigger words, four places to update per new agent. Reversed within weeks |
| **u/myLifeintheStack** ([Reddit, early Dec 2026](https://www.reddit.com/r/AI_Agents/comments/1yamt98/after_seven_months_running_a_team_of_role_bots_i/)) | Anonymous; nothing visibly for sale | 7 months | Org chart of role bots → one agent per area (home, work, content) | 286 skills still on, including duplicates | Not stated | Weekly skill review | Lost context in hand-offs, bots in each other's way, more upkeep. Workflow bots also cut from 12 to 4 |
| **Clean Commit** ([27 Nov 2026](https://cleancommit.io/blog/claude-code-skills)) | Conversion/development agency; strategists, developers, writers, sales. Sells services | Since March 2026 (~8–9 months) | Shared skills, no agent org chart | 45 shared skills | Some own command-line tools instead of MCP | Not stated | Plain shared folder worked for one person and about a dozen skills. Then copies drifted and nobody knew which version they had |
| **Kinetyca** ([23 Oct 2026](https://kinetyca.com/blog/claude-code-for-gtm)) | Go-to-market agency. Sells this setup | Not stated | Claude Code plus skills | Four types of repository | MCP for Slack, ClickUp, Drive; APIs for data, sending, CRM | Spending ceiling per provider | One repo for everything mixed unrelated work; skills copied per client drifted apart |
| **Frontal** ([secondary, 29 Oct 2026](https://gtmagentweekly.com/use-cases/shared-claude-skills-repo-for-gtm-team)) | Outbound agency, 70+ clients. Sells services | Not stated | One terminal serves outbound for 15 clients | One private repo | Instantly, Fireflies, Notion, Clay, Apollo, Attio | Not stated | A personal copy of a skill silently overrides the shared one |
| **Ajora** ([3 Dec 2026, Dutch](https://ajora.io/blog/company-brain-claude-code); [template](https://github.com/Jort2002/company-brain-sjabloon)) | Dutch call-recording app. Sells the app, and the template promotes it | Not stated | Claude Code in one shared folder | 7 skills | AgentMail, Slack, Linear, PostHog, Ajora | ~45 min setup, 15 min/week clearing the inbox | No failures or results reported |
| **Andrea Toponi** ([17 Aug 2026](https://topastro.substack.com/p/inside-the-repo-1-the-repo-is-the), [16 Dec 2026](https://topastro.substack.com/p/company-as-code-un-anno-dentro-il)†) | Italian founder of several companies. Promotes "company as code" and a template | ~1 year | 5 → 10 → **15 role agents per company, 4 companies** | 27 → 33 skills per company | Own accounting link, Qonto, Stripe, ERP, ClickUp, Gmail | 13 automatic jobs on a Mac mini at home; money and hours not stated | See section 3. Placed here because the roles are modes opened inside one folder. Counted by name it belongs in camp B |

#### Camp B: many specialised agents that keep working

| Case | Who and interest | Duration | Agents | Skills | Connections | Cost and upkeep | What broke, what changed |
|---|---|---|---|---|---|---|---|
| **WE•DO** ([4 Sep 2026](https://wedoworldwide.com/blog/how-we-built-40-ai-agents), [3 Sep 2026](https://wedoworldwide.com/blog/ai-agent-roi-costs-savings)) | Marketing agency, three-person team, claims 100+ clients. Sells agent builds and audits | Claims three years | 40+ | Shared by all agents | 7 MCP servers in [February](https://wedoworldwide.com/blog/how-we-use-claude-code-ai-powered-agency-operations); ClickUp as the hub by [August](https://wedoworldwide.com/blog/ai-marketing-agent-tech-stack) | Own estimate of first-year cost: 41% build, 23% upkeep, 22% platform, 14% model. No total given | Skipped research, a post published with no task behind it, a page with ~29,000 impressions and 8 clicks |
| **AgentConnect** ([6 Nov 2026](https://dev.to/agentconnect/how-we-moved-our-agents-from-personal-terminals-into-team-channels-1h8a)) | Under 10 engineers. Promotes its open-source agent platform | ~6 months in total, ~4 in the current form | ~30: one generalist, the rest specialists | Skill files, imported once | Kubernetes and Grafana registered once, enabled per agent | Twenty-odd scheduled jobs; money not stated | Before: every engineer had own scripts and tokens, so duplicates and lost context |
| **Sillage** ([24 Nov 2026](https://getsillage.com/blog/designing-an-engineering-team-around-coding-agents)) | 7-person startup, 3 write code. Sells other software | At least since July | 22 subagent definitions | 52 in July → 92 | Rights set by server and tokens | Server ~€25/month; 30–45 min weekly agents meeting | Every skill description loads in every session; one new colleague's first change was 3,500 lines of skills |
| **"AC Anon Coyote"** ([30 Oct 2026](https://app.therundown.ai/community/posts/d98ab1d9-9290-47d0-a152-8d76165b4a94)†) | Anonymous individual | Not stated | 9, one per job; 65 of 85 scheduled jobs enabled | Each job loads a skill file | Own folder and own credentials file per agent | Existing server. "The agents were never the expensive part. My attention was." | No incident reported |
| **Jonas Stamm / BauGPT** ([17 Nov 2026](https://jonasstamm.com/single-ai-agent-vs-multi-agent-57-cron-jobs)†, [9 Nov 2026](https://jonasstamm.com/ai-software-factory-attention-is-the-bottleneck)†) | Software founder, Zurich. Sells construction software | One agent for most of a year; many agents only since October | **1 → ~20 → a second set-up with 7** | Not stated | Not stated | Idle agents cost nothing; money not stated | See section 2 |
| **spoko.space** ([17 Dec 2026](https://spoko.space/blog/hermes-paperclip-agent-team)) | Solo site owner, Poland. Sells agent setups | **Under one month** | 26 active, 3 of which are scripts without a model | Not counted | One set of restricted tokens per agent type | Claude $200/month, server under €20, data $2–4 | Claude limit ran out on three days; one decision waited ~13 days |
| **Connor Gallic** ([Reddit, ~Oct 2026](https://www.reddit.com/r/learnAIAgents/comments/1xbxyq4/i_run_my_companies_with_a_team_of_ai_agents_heres/), [15 Dec 2026](https://www.connorgallic.com/autopilot)) | Solo, several small products. Sells an AI receptionist, publishes a memory tool | Not stated | Several with own lanes, one shared memory and one task queue | Not counted | Shared memory in the middle | ~$1,000/month, ~4 hours/week directing | "Approval fatigue is real"; an 8-hour unattended day is listed as not yet proven |

#### Weaker or shorter cases, useful for failures
- **Jay Wong**: 28 agents, one per human colleague, after 8 weeks. Cost fell from $2,400 to about $800 a month after knowledge was loaded only when needed. Two agents blocked each other for three days ([15 Apr 2026](https://dev.to/jay_wong_45c807c6799b4fb7/how-we-ran-28-ai-agents-on-a-single-server-and-what-broke-1pbf)).
- **Noel Himer**: about 20 agents as a one-person company. They built seven products nobody had asked for, and one run hung for 472 minutes. The author says you don't need twenty ([4 Jun 2026](https://dev.to/unbearablelabs/i-run-my-one-person-company-as-a-20-agent-ai-org-heres-what-broke-2ik4)).
- **João Setas**: eight department agents, two months, about 40 hours to build, revenue €6.09. Advice: "Start with 3 agents, not 8" ([3 Mar 2026](https://dev.to/setas/i-run-a-solo-company-with-ai-agent-departments-50nf)).
- **Gijs Bodenstaff** (Dutch, sells SEO services): claims "239 AI-agents", which is 36 agents plus 203 skills. 25 of the 36 were demonstrably used in seven client cases. The page says both "volledig zonder tussenkomst" and "geen stap gaat live zonder mijn controle" ([updated 3 Dec 2026](https://gijsbodenstaff.nl/ai-agents)).

#### Conflicts inside sources
- **WE•DO contradicts itself.** A full SEO audit went "1 day → 30 min" in one place and "40 hrs → 4 hrs" in another; a content brief "90 min → 10 min" versus "3–4 hrs → 15 min" ([build post](https://wedoworldwide.com/blog/how-we-built-40-ai-agents), [ROI post](https://wedoworldwide.com/blog/ai-agent-roi-costs-savings)). The February article speaks of about a year of building ([Feb](https://wedoworldwide.com/blog/how-we-use-claude-code-ai-powered-agency-operations)), the September one of three years ([Sep](https://wedoworldwide.com/blog/how-we-built-40-ai-agents)). Use its design rules, not its time savings.

### Inferences
- The count of "agents" is close to meaningless across cases. Toponi's 15 role agents are ways of opening one folder; Bodenstaff counts skills; spoko counts scripts.
- The two camps converge on one shape: a shared library, a small number of agents a person talks to, and a larger number of narrow scheduled jobs.
- Best evidence for "few plus skills": Nihonyanagi and u/myLifeintheStack, who both ran the org-chart version first. Best evidence against: WE•DO, AgentConnect and Stamm.

### Gaps
- No case matches a two-person service agency with more than six months of measured results.
- Only Gallic, spoko and Wong give a monthly cost that can be compared. Upkeep hours are almost never tracked.
- Survivorship bias: people who quietly stopped rarely write about it.

## 2. What do the "many agents" cases that still work have in common?

### Takeaway
Recurring volume, one narrow job per agent, its own trigger, few sources, a named owner and a human check at the end. The strongest counterexample to "keep it at one" is a founder whose single agent choked on 57 scheduled jobs, but his switch to about twenty made the review pile bigger.

### Cited Findings
- **WE•DO's five requirements per agent:** one job, one trigger that is not a person remembering, two or three trusted sources ("not ten"), one output format, one owner. "We killed the agents missing two of those five" ([4 Sep 2026](https://wedoworldwide.com/blog/how-we-built-40-ai-agents)).
- **WE•DO on the foundation:** "an agent is an employee and a skill is an SOP". All agents use the same skills. The third agent took weeks, the thirtieth an afternoon. "Teams that launch five at once ship none of them reliably" ([same post](https://wedoworldwide.com/blog/how-we-built-40-ai-agents)).
- **AgentConnect's specialists** each own one kind of work, with repositories, tools, channels, schedules and permissions limited to that work. Humans merge and publish ([6 Nov 2026](https://dev.to/agentconnect/how-we-moved-our-agents-from-personal-terminals-into-team-channels-1h8a)).
- **Stamm, the best counterexample.** One agent ran for most of a year with 57 scheduled jobs, 47 enabled, ten of which only kept the agent itself alive. Checks queued behind the main conversation, and a rule to always produce something made it invent work ([17 Nov 2026](https://jonasstamm.com/single-ai-agent-vs-multi-agent-57-cron-jobs)†).
- **What splitting solved and what it did not.** "More agents fixed the reliability problem." On the pile waiting for review: "They made it bigger." In one month about twenty agents passed issue 2,800 ([same post](https://jonasstamm.com/single-ai-agent-vs-multi-agent-57-cron-jobs)†).
- **Stamm's rule for when to split:** he "would start with a single agent again", and split when scheduled work waits for the main conversation, when a visible share of jobs only keeps the agent alive, or when it invents tasks ([same post](https://jonasstamm.com/single-ai-agent-vs-multi-agent-57-cron-jobs)†).
- **His next set-up has seven roles, not sixteen.** One team per process would have meant "about 16 agents, most of them idle", so each role serves all four processes. Only one agent speaks to him, with one bundled decision list a day ([9 Nov 2026](https://jonasstamm.com/ai-software-factory-attention-is-the-bottleneck)†). The article does not say the seven replaced the twenty.
- **Coding is overrepresented.** AgentConnect, Sillage, Stamm's second set-up and Jonatas Pereira all do mainly software work ([AgentConnect](https://dev.to/agentconnect/how-we-moved-our-agents-from-personal-terminals-into-team-channels-1h8a), [Sillage](https://getsillage.com/blog/designing-an-engineering-team-around-coding-agents), [Stamm](https://jonasstamm.com/ai-software-factory-attention-is-the-bottleneck)†, [Pereira](https://dev.to/jonatas_pereira/i-built-a-team-of-ai-agents-the-bottleneck-was-me-e67)). WE•DO is the main non-coding exception.
- **The human stays the ceiling.** At spoko, 83% of 54 measured decisions came within a day, but 11% took more than three days. The fix was a cap: no new drafts when three are waiting ([17 Dec 2026](https://spoko.space/blog/hermes-paperclip-agent-team)). At Sillage, people lose the thread at around five parallel agents ([24 Nov 2026](https://getsillage.com/blog/designing-an-engineering-team-around-coding-agents)).
- **Pereira's figures:** waiting for him fell from 44.8% to 12.5% of the time after moving from timers to approved plans. Before that, 66% of timer runs (94 of 143) found nothing to do ([17 Dec 2026](https://dev.to/jonatas_pereira/i-built-a-team-of-ai-agents-the-bottleneck-was-me-e67)). Eight weeks, coding only.
- **A vendor's version of the trade-off:** "Use specialists where a mistake is expensive, and one agent everywhere else" ([Wyrework, 11 Nov 2026](https://wyrework.ai/insights/multi-agent-vs-single-agent-why-our-ai-team-has-specialists); sells AI workflows, article written by its AI).

### Inferences
- Separation that lasts is technical (own trigger, own access, own running session), not organisational (own job title).
- Splitting solves queueing and context problems. It does not solve approval time, which is the scarcer resource in a two-person company.
- Chatter between agents is not a shared feature of the lasting cases. Work moves through a task board, a queue or a file.

### Gaps
- No non-coding company was found with a deep hierarchy of always-on role agents that demonstrably held for more than six months.
- Stamm's move to many agents is only about three months old. It supports the reason to split, not the durability of twenty.
- WE•DO's durability is its own claim; there is no outside confirmation.

## 3. "Folder" cases: literal structure, upkeep, sharing with two or more people, and when does it get messy?

### Takeaway
The working pattern is one private shared folder under version control, with company facts, client folders and skills kept apart. Mess starts early: around a dozen skills once several people contribute, and again when non-technical colleagues have to learn Git.

### Cited Findings

#### Literal structures
**Ajora, a Dutch product company** ([template](https://github.com/Jort2002/company-brain-sjabloon)); the [blog post](https://ajora.io/blog/company-brain-claude-code) advises agencies to use `Klanten/` and `Projecten/` instead:
```
CLAUDE.md                  what the agent must know about the company
Inbox/                     queue: everything lands here first
Organisatie/  Overleg/  Product/  Sales/  Marketing/
Sales/CLAUDE.md            rules that apply only in this folder
Organisatie/KPI/           key figures, weekly status
.claude/skills/            the working methods
.claude/settings.json      permissions
.mcp.json  .env.example    connections, without keys
```

**Toponi, one repo for a company, early 2026** ([source](https://topastro.substack.com/p/inside-the-repo-1-the-repo-is-the)):
```
startup-os/
├── company/      customers, finance, hr, legal, metrics, product, projects, strategy, team ...
├── system/       agents, skills, protocols
├── decisions/    decision log that is never rewritten
├── docs/  wiki/  inbox/  mcp-servers/  scripts/
```

**Kinetyca, an agency with many clients** ([source](https://kinetyca.com/blog/claude-code-for-gtm)): separate repositories for knowledge (changes slowly), skills (several times a week), shared settings, and one per client:
```
client.yaml, settings.yaml, README.md
gtm/company/  campaigns/outbound/<campaign>/  comms/  decisions/  reporting/  state.md
```
Its rules: one home per fact, folders never move, a skill never carries client facts, a client folder never carries working steps. "A founder working alone runs a far lighter setup."

**Sillage** ([source](https://getsillage.com/blog/designing-an-engineering-team-around-coding-agents)): `.claude/agents/`, `.claude/skills/`, `discoveries/ visions/ plans/ briefs/ audits/`, cloned by everyone including sales and customer success.

#### Keeping it up to date and sharing it
- **Changes are reviewed like code.** Sillage, Clean Commit, Kinetyca and Frontal all let people propose a skill change that someone else approves ([Sillage](https://getsillage.com/blog/designing-an-engineering-team-around-coding-agents), [Clean Commit](https://cleancommit.io/blog/claude-code-skills), [Kinetyca](https://kinetyca.com/blog/claude-code-for-gtm), [Frontal](https://gtmagentweekly.com/use-cases/shared-claude-skills-repo-for-gtm-team)).
- **One owner per skill, main instruction file of at most 200 lines** at Frontal ([source](https://gtmagentweekly.com/use-cases/shared-claude-skills-repo-for-gtm-team)).
- **Skills in packs per role, with pruning.** Clean Commit's strategist pack has 21 of the 45 skills. It archived 11 skills nobody had used in 31 days ([source](https://cleancommit.io/blog/claude-code-skills)).
- **A fixed weekly moment.** Ajora clears the inbox in 15 minutes each week and says that without that ritual it fills up ([template](https://github.com/Jort2002/company-brain-sjabloon)).
- **Own keys per person.** Everyone keeps an own `.env` and signs in to connections personally. Keys, client data and transcripts stay out of Git ([template](https://github.com/Jort2002/company-brain-sjabloon)).

#### Where it got messy
| Size or moment | What happened | Source |
|---|---|---|
| ~12 skills, several people | Versions drift, everyone gets everything | [Clean Commit](https://cleancommit.io/blog/claude-code-skills) |
| 24 skills, one shared agent | All came out private by default; a colleague rebuilt a report that existed | [Every](https://every.to/source-code/why-we-replaced-personal-agents-with-one-for-the-whole-company) |
| First ~50 files without labels | Adding type, tags and related files was "the single change that made the system smart" | [Toponi](https://topastro.substack.com/p/inside-the-repo-1-the-repo-is-the) |
| 52 → 92 skills | Every description loads in every session; skill sets per role planned, **not done yet** | [Sillage](https://getsillage.com/blog/designing-an-engineering-team-around-coding-agents) |
| 200+ skills | Nihonyanagi calls the number secondary: large screen dumps and an endless log did the damage. With "Use when / Do not use for" lines, 28 of 28 test requests found the right skill | [Nihonyanagi](https://after50agents.substack.com/p/i-built-a-50-agent-ai-organization) |
| 4 companies with copied rules | Six rules copied by hand into four systems; had to stop in December | [Toponi](https://topastro.substack.com/p/company-as-code-un-anno-dentro-il)† |

#### Toponi's year is the richest folder story, including what did not work
- **Colleagues did not want Git.** On 4 July work moved to Google Drive; the repo still holds the system. The rule became "collaborators never touch git". Of 13 people counted, 12 were still marked as not onboarded ([21 Oct 2026](https://topastro.substack.com/p/inside-the-repo-17-people-keep-their)†).
- **The sync was skipped for 72 days**, because the closing routine allowed a skip with a note. The first full comparison found 107 differences ([28 Oct 2026](https://topastro.substack.com/p/inside-the-repo-18-the-command-that)†).
- **Access leaks through the folder.** A contracts subfolder inherited broader access than intended ([21 Oct](https://topastro.substack.com/p/inside-the-repo-17-people-keep-their)†). A search index exposed paths and keywords of confidential documents until 15 November ([2 Dec](https://topastro.substack.com/p/oddio-lindice-di-ricerca-elenca-file)†).
- **After a year he admits he got carried away** with running many sessions in parallel, and agents sometimes waited half an hour for him ([16 Dec 2026](https://topastro.substack.com/p/company-as-code-un-anno-dentro-il)†).

### Inferences
- For two people, Clean Commit's tooling is unnecessary. A shared private folder, an owner per skill and a monthly prune cover the same problems.
- For an agency, the most transferable rule is Kinetyca's: client facts in the client folder, working steps in the skill, never mixed.
- If a partner is not comfortable with Git, plan for that before building. Toponi's 72 days without a sync came from keeping two copies, one in Git and one in Drive.

### Gaps
- Folder trees come from posts and one public README. The actual files of the companies were not inspected.
- Ajora gives no age or results, so it shows a design, not proof that it lasts.
- No source measured how output quality changes with library size.

## 4. Re-check: did the earlier cases change their minds?

### Takeaway
Nobody in this group was found going back from few to many. SaaStr has become more explicit about adding work to existing agents, though in December it also reported adding one. Two cases have gone quiet, and one planned restart is not a result.

### Cited Findings

| Case | Latest found | Changed? |
|---|---|---|
| **SaaStr** | [23 Dec 2026](https://www.saastr.com/we-went-from-30-ai-agents-to-21-and-6-do-most-of-the-work-our-top-10-learnings-from-a-full-year-the-agents-021/) | Strengthened, with a nuance |
| **ELSOUL LABO** | [24 Dec 2026](https://slv.dev/en/news/2026/12/24/labo-no-ai-agent-team-20261224/) | Same post is still the latest |
| **Every** | [updated 26 Dec 2026](https://every.to/p/the-year-ai-got-a-job) | Holds to one shared company agent |
| **Felipe Fontoura** | [updated 6 Oct 2026](https://felipefontoura.com/articles/paperclip-ai-agent-company) | Plans a restart with a narrower job |
| **Yossi Hasson** | [13 Nov 2026](https://yossihasson.substack.com/p/how-to-build-an-agent-team-you-can) | Same team, more modest advice |
| **Eddy Kawira** | [9 Nov 2026](https://eddykawira.com/2026/11/09/ryzen-whea-event-id-18-ram-not-heat), unrelated topic | No follow-up on the nine agents |

- **SaaStr's lesson:** they used to believe "each workflow should get its own agent". Now: "put work into an existing agent by default, and only build a new one when the context truly doesn't overlap" ([3 Dec 2026](https://linkedin.com/pulse/our-top-10-learnings-from-running-ai-agents-past-12-months-lemkin-rrlgc)). An extra agent also means extra monitoring, credentials and rules that exist in two versions.
- **SaaStr's nuance:** on 9 December it described adding another sales agent. Its main self-built agent took 1,600+ hours since January, and the team's line is "If you can buy it, buy it" ([9 Dec 2026](https://saastr.com/hubspot-charges-10-a-meeting-ours-cost-514-and-10k-took-1600-hours-to-build-the-agents-020)).
- **ELSOUL's evidence is thinner than it looks.** It went from 192 to 12 agents (each role counted as one) in under four weeks, but the "after" period is about one week and three things changed at once. It calls dividing roles the right answer at the time, and still splits independent parallel work, wide searches and independent review ([24 Dec 2026](https://slv.dev/en/news/2026/12/24/labo-no-ai-agent-team-20261224/)).
- **Every's "one agent" is not literally one.** It also describes four agents in Notion in April and a separate project manager that saves its consulting team 15 hours a week ([Dec 2026](https://every.to/p/the-year-ai-got-a-job)). Every sells its agent.
- **Fontoura:** the agent board had been quiet since 22 July. "I am turning it back on" is a **plan** ([6 Oct 2026](https://felipefontoura.com/articles/paperclip-ai-agent-company)). He also built a twelve-agent coding pipeline in another tool and returned to Claude Code, for cost reasons and not because twelve was too many. What he kept is limits per step: "Explore cannot edit. Plan cannot run commands. Review cannot fix." ([28 Sep 2026](https://felipefontoura.com/articles/opencode-vs-claude-code)).
- **Hasson:** still 30+ agents, but "You can start with two", and warns "You've given yourself a promotion to switchboard operator" ([13 Nov 2026](https://yossihasson.substack.com/p/how-to-build-an-agent-team-you-can)). His posts since then are on other subjects ([archive](https://yossihasson.substack.com/archive)).

### Inferences
- The direction is consistent, but SaaStr, ELSOUL and Every all write about it with a product, event or reputation attached.
- Hasson's 30+ agents were days old when described. That case is no evidence of durability.

### Gaps
- Kawira's silence may mean anything; it is not evidence that the team was stopped.
- SaaStr's own revenue and incident figures differ between posts, so they are not used here.
- No later structural update was found for Himer, Setas, Wong or Claire Vo.

## 5. Do people who start with human departments end up re-organising?

### Takeaway
Often, yes. In the cases that explain a re-organisation, the new dividing line is access and memory, type of work, or trigger. But department names survive where they are only folder names or modes, so the label is harmless and the separate always-on department agent is the problem.

### Cited Findings

| Case | From | To | Dividing line now |
|---|---|---|---|
| [u/myLifeintheStack](https://www.reddit.com/r/AI_Agents/comments/1yamt98/after_seven_months_running_a_team_of_role_bots_i/) | Org chart | One agent per area, expertise in skills | Where "memory and logins really shouldn't mix" |
| [Nihonyanagi](https://after50agents.substack.com/p/i-built-a-50-agent-ai-organization) | 9 departments | Search, build, write, plus an independent checker | Type of thinking |
| [Pereira](https://dev.to/jonatas_pereira/i-built-a-team-of-ai-agents-the-bottleneck-was-me-e67) | Ten roles with a daily stand-up | One coordinator that works on approved plans | Process |
| [ELSOUL](https://slv.dev/en/news/2026/12/24/labo-no-ai-agent-team-20261224/) | Layers of roles | One agent start to finish, plus review | Independence of the work |
| [SaaStr](https://linkedin.com/pulse/our-top-10-learnings-from-running-ai-agents-past-12-months-lemkin-rrlgc) | One agent per workflow | Existing agent unless context differs | Shared context |
| [Every](https://every.to/source-code/why-we-replaced-personal-agents-with-one-for-the-whole-company) | One agent per person | One for the company | Ownership and rights in code |
| [Stamm](https://jonasstamm.com/ai-software-factory-attention-is-the-bottleneck)† | One agent, then ~20 roles | A further set-up with seven roles serving four processes (not stated to replace the twenty) | Role, one contact point, only one role may read customer data |

- **Built without departments from the start:** WE•DO (one job plus one trigger, [source](https://wedoworldwide.com/blog/how-we-built-40-ai-agents)), AgentConnect (kind of work plus its access, [source](https://dev.to/agentconnect/how-we-moved-our-agents-from-personal-terminals-into-team-channels-1h8a)), spoko (per website, with tokens limited to it, [source](https://spoko.space/blog/hermes-paperclip-agent-team)), Kinetyca (how often something changes and who may write, [source](https://kinetyca.com/blog/claude-code-for-gtm)).
- **Counterexample: departments that grew.** Toponi went from 5 role agents to 10 ([Aug](https://topastro.substack.com/p/inside-the-repo-1-the-repo-is-the)) to 15 per company ([16 Dec](https://topastro.substack.com/p/company-as-code-un-anno-dentro-il)†). They share one folder and one set of skills.
- **Second counterexample:** Shaimerden keeps departments purely as folders with a playbook each: "One generalist agent plus good playbooks beats a fleet of brittle specialised bots for most work". The author is unsure whether this holds beyond one person ([July 2026](https://www.reddit.com/r/AI_Agents/comments/1uyoahi/i_have_run_a_oneperson_company_on_ai_agents_for_6/)).
- **The coordinator is contested.** u/myLifeintheStack calls an orchestrator "just theater" unless the agents under it are truly separate areas ([source](https://www.reddit.com/r/AI_Agents/comments/1yamt98/after_seven_months_running_a_team_of_role_bots_i/)). Stamm finds a single contact point essential for one bundled daily decision list ([source](https://jonasstamm.com/ai-software-factory-attention-is-the-bottleneck)†).

### Inferences
- A workable order of tests before adding an agent: Must login or memory stay separate? Must it run on its own schedule? Must someone independent check the work? If all three are "no", write a skill.
- An org chart can remain as a picture for people: departments as folders, with only a few boxes being real separate agents.

### Gaps
- Several authors in the table sell a method, and people who write about re-organising are the ones who re-organised. The true share is unknown.

## 6. How do they give agents access to many apps?

### Takeaway
Hanging everything on one agent is the exception. Most cases register a connection once in a central place and switch it on per agent or per person. Restrictions that hold are set in the token, the server or the app itself, not in the instructions.

### Cited Findings

| Pattern | Who | How it works | Known problem |
|---|---|---|---|
| **Register once, enable per agent** | [AgentConnect](https://dev.to/agentconnect/how-we-moved-our-agents-from-personal-terminals-into-team-channels-1h8a) | Organisation-wide list, switched on per agent; separate rules for who may use or change an agent | Needs a platform that supports it |
| **Shared agent with login "slots"** | [Every](https://every.to/source-code/why-we-replaced-personal-agents-with-one-for-the-whole-company) | 15 self-built connections, the rest through an outside service; every connection has an owner | Wrong defaults hid skills from colleagues |
| **Own limited key per agent** | [spoko](https://spoko.space/blog/hermes-paperclip-agent-team), ["AC Anon Coyote"](https://app.therundown.ai/community/posts/d98ab1d9-9290-47d0-a152-8d76165b4a94)† | A writer's key opens one repository; a leaked key costs "one service, not the estate" | More keys to manage |
| **Shared skills, own login per person** | [Ajora](https://github.com/Jort2002/company-brain-sjabloon), [Frontal](https://gtmagentweekly.com/use-cases/shared-claude-skills-repo-for-gtm-team) | Working methods shared, keys stay on each laptop | Does not cover jobs that run without a person |
| **Vault plus direct APIs in skills** | [Kinetyca](https://kinetyca.com/blog/claude-code-for-gtm), partly [Clean Commit](https://cleancommit.io/blog/claude-code-skills) | MCP only for workspace apps; folders hold only the location of a key | Requires building skills |
| **One agent with broad access** | [SaaStr](https://linkedin.com/pulse/our-top-10-learnings-from-running-ai-agents-past-12-months-lemkin-rrlgc) | Large self-built agent on many systems | Later disconnected Drive and Replit; now connects the minimum |

- **The app's own permissions beat a prompt.** With Toponi, Google Drive decides which folders an agent working for a salesperson can open. He would not rely on an instruction like "don't look at salaries" ([16 Dec 2026](https://topastro.substack.com/p/company-as-code-un-anno-dentro-il)†).
- **Loading everything upfront is costly.** Nihonyanagi measured 60,000–90,000 extra tokens per request for six heavy connections ([21 Nov 2026](https://after50agents.substack.com/p/i-built-a-50-agent-ai-organization)). Every lists reading tool instructions only when needed among fixes that cut token cost by over 80% ([Dec 2026](https://every.to/p/the-year-ai-got-a-job)).
- **Available is not used.** Fontoura had 157 tools and zero calls until a layer in front of the gateway fixed it ([6 Oct 2026](https://felipefontoura.com/articles/paperclip-ai-agent-company)).
- **Personal accounts are a trap.** Sillage's scheduled jobs lived in one person's account and were moved to a server with its own limited rights ([24 Nov 2026](https://getsillage.com/blog/designing-an-engineering-team-around-coding-agents)).
- **Two or three sources per agent** is WE•DO's norm; too many leads to noisy results, wrong routing and permission problems ([12 Aug 2026](https://wedoworldwide.com/blog/ai-marketing-agent-tech-stack)).
- **Counterview for more agents:** a commenter under the seven-month post prefers separate agents precisely because access can then be limited per agent ([Reddit](https://www.reddit.com/r/AI_Agents/comments/1yamt98/after_seven_months_running_a_team_of_role_bots_i/)).

### Inferences
- "Many connections" and "many agents" are separate questions. The first is solved with a central list and loading on demand. Only conflicting rights force a second agent.
- For two people: shared skills with own logins for interactive work, plus separate limited keys for jobs that run on their own. That combination is my synthesis; no single case runs exactly this.
- Natural extra agents by access are finance/bank, anything that sends to clients, and anything that reads untrusted outside input. This is also inference.

### Gaps
- No case compares access patterns side by side.
- No case gives a tested maximum number of connections for one agent; the numbers above are single observations.
- Security claims here are the authors' own; none reports an outside test.
