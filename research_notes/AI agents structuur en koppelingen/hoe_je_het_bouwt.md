# How to build "one main assistant with department folders, plus a few limited agents" (Claude, ChatGPT, Hermes), December 2026

## 1. Claude: how do Projects, Skills, plugins, Cowork and Claude Code relate, and what fits a shared folder for two people?

### Takeaway
In Claude the "department folder" is a **skill** (a folder with a `SKILL.md`), and the shareable bundle of all department folders is a **plugin**; on a Team plan the owner can put it on for both people from one private GitHub repo. A skill or project gives instructions but does **not** limit which connectors Claude can use: limits are set per connector tool, per conversation, or per separate agent.

### Cited Findings
All pages read 26 Dec 2026. No product was tested hands-on; everything below is documentation unless marked [I] independent, [A] anecdotal or [snippet] (only search summary seen).

**The parts**
- Connectors give access, skills hold a written procedure that loads when a task matches, plugins package skills + connectors + commands + agents, projects hold background knowledge — [Claude docs, extend overview](https://claude.com/docs/extend/overview), [skills overview](https://claude.com/docs/skills/overview)
- Chat and Cowork are now one conversation ("unified"). It is the default for new Team organisations, was switched on from 1 Dec 2026 for eligible existing ones, and the separate experience ends 1 Feb 2027. Screens with separate "Chat" and "Cowork" are the legacy version — [Team unified help article](https://support.claude.com/en/articles/18342806-set-up-and-manage-the-new-unified-claude-experience-for-your-team-organization)

**SKILL.md**
- Only `SKILL.md` is required, in a folder with the skill's name. The header needs `name` (lowercase letters, numbers, hyphens, max 64 characters, same as the folder) and `description` (max 1,024 characters: what it does and when to use it). Advice: keep the body under 500 lines, put details in `references/`, `assets/`, `scripts/`, and never store API keys in it — [How to create skills](https://claude.com/docs/skills/how-to)
- Click path: Customize > Skills > Add > Upload skill (ZIP with the skill folder at top level, `.skill`, or one `.md`) — [How to create skills](https://claude.com/docs/skills/how-to)
- Claude first sees only the name and description of every skill, then opens the matching `SKILL.md`, then extra files if needed. Skills need "Code execution and file creation" switched on. You can force one with `/skill-name` — [skills overview](https://claude.com/docs/skills/overview), [Claude Code skills](https://code.claude.com/docs/en/skills)
- Automatic selection is not dependable. A test with 26 public skills on three models found 15% activation, 62% after adding a start instruction telling Claude to check its skills first; "pushier" descriptions added only about 5 points — [Towards Data Science](https://towardsdatascience.com/a-session-start-hook-raised-claude-code-skill-firing-from-15-to-62/) [I, snippet: page returned 403, so method not checked; Claude Code, not the chat app]
- The skill standard's own guide says the description carries the whole burden of triggering and advises testing with prompts that should and should not trigger — [agentskills.io](https://agentskills.io/skill-creation/optimizing-descriptions) [snippet]

**Sharing between two people (Team)**
- Owner installs for everyone: Organization settings > Plugins & skills > Add — [help 13119606](https://support.claude.com/en/articles/13119606-provision-and-manage-skills-for-your-organization)
- A member can share a skill with named colleagues (view-only; updates follow) or publish it to the organisation. Connector sign-ins are never shared. Deleting your own uploaded skill deletes it for everyone. Choosing groups needs Enterprise — [share plugins](https://claude.com/docs/plugins/share), [help 13119606](https://support.claude.com/en/articles/13119606-provision-and-manage-skills-for-your-organization)
- An Owner can sync a private GitHub repo as the plugin source: Organization settings > Plugins & skills > Add > Sync from GitHub, with "Sync automatically" on each push to the default branch — [org sync](https://claude.com/docs/plugins/org-sync)
- Personal plans have no such sharing, and custom skills do not move along from a personal to a Team account; download them first — [help 13119606](https://support.claude.com/en/articles/13119606-provision-and-manage-skills-for-your-organization)

**Projects: two different products with one name**
- *Classic project*: instructions + files; can be shared on Team as "Can view"/"Can edit"; chats stay private — [help 9517075](https://support.claude.com/en/articles/9517075-what-are-projects), [help 9519189](https://support.claude.com/en/articles/9519189-manage-project-visibility-and-sharing). Google Drive files can only be added to private projects — [Drive docs](https://claude.com/docs/connectors/google/drive)
- *New Projects (beta)*: one ongoing conversation with a coordinator that starts parallel threads. It belongs to one person and **cannot be shared**; max 10 folders — [Claude projects](https://code.claude.com/docs/en/claude-projects)
- **Official pages conflict.** [Cowork guide, projects](https://claude.com/docs/cowork/guide/projects) says projects "live on your computer" and "aren't synced to the cloud or shared"; [help 14116274](https://support.claude.com/en/articles/14116274-organize-your-tasks-with-projects-in-claude-cowork) and [Cowork surfaces](https://claude.com/docs/cowork/surfaces) say projects are saved to the account and shareable on Team (files stay local). The help article appears newer; not confirmed.

**Local folders and Claude Code**
- Cowork reaches a local folder only while Claude Desktop is open on that computer — [surfaces](https://claude.com/docs/cowork/surfaces). In a folder without `CLAUDE.md`, Claude reads `AGENTS.md` — [changelog](https://claude.com/docs/cowork/changelog)
- Claude Code reads `CLAUDE.md`, `.claude/skills/` and `.claude/agents/` from the folder or repo — [skills](https://code.claude.com/docs/en/skills), [subagents](https://code.claude.com/docs/en/sub-agents)

**Can a skill or project restrict connectors? No.**
- `allowed-tools` in a skill pre-approves tools; it does not restrict. `disallowed-tools` exists only in Claude Code and lasts for that turn. claude.ai uploads accept only name, description, license, compatibility, metadata and allowed-tools — [Claude Code skills](https://code.claude.com/docs/en/skills)
- Connectors are switched per conversation (+ menu). Outside a project, switching one off also affects later chats — [getting started with connectors](https://claude.com/docs/connectors/getting-started). In new Projects, switching one off in a thread also changes the account default — [Claude projects](https://code.claude.com/docs/en/claude-projects)
- **Many connectors is handled by loading on demand.** The setting for connectors in new chats can be "only when a chat needs them"; Anthropic recommends on-demand loading with 10 or more connectors — [getting started](https://claude.com/docs/connectors/getting-started), [help 11176164](https://support.claude.com/en/articles/11176164-use-connectors-to-extend-claude-s-capabilities)

### Inferences
- Best shared source for two people: a Team plan + one private GitHub repo holding one company plugin. A shared Drive folder works for files, but not as the master copy of skills.
- On-demand loading solves the *clutter* problem of many connectors, not the *rights* problem. Those need separate fixes.
- Because automatic selection can miss, put a short routing table in the main instructions ("mail from customer → use /support-reply") and call important skills by name.
- Example structure (my own, untested):
```
company-plugin/
  .claude-plugin/plugin.json
  skills/
    sales-quote/SKILL.md
    support-reply/SKILL.md      + references/faq.md, references/tone.md
    marketing-post/SKILL.md
    finance-monthcheck/SKILL.md
  agents/
    checker.md
    researcher.md
```
```
---
name: support-reply
description: Drafts replies to customer support emails. Use when someone asks to answer, triage or summarise a customer question or complaint. Not for quotes or invoices.
---
1. Find the thread and earlier contact with this customer.
2. Look up the answer in references/faq.md. Not there? Say so, do not guess.
3. Write a draft in the tone of references/tone.md.
4. Save as DRAFT only. Never send.
5. Report: what was asked, what you drafted, what a human must decide.
```

### Gaps
- Whether a Team workspace created today gets classic projects, new Projects, or a choice is not stated clearly.
- No independent measurement found of skill selection in the normal Claude app.
- No feature found that ties a fixed connector list to a project or skill in chat/Cowork. Absence from the docs is not proof.

## 2. ChatGPT and Hermes: the same setup, and which fits better?

### Takeaway
ChatGPT Business has the clearest *separate agent* object: a workspace agent has its own apps, its own account and its own approval rules. For someone already working in Claude, that is a reason to add it later at most, not to move now. Hermes gives most control but you maintain the machine and its security yourself.

### Cited Findings
**ChatGPT**
- Skills use the same `SKILL.md` with `name` and `description` — [build skills](https://learn.chatgpt.com/docs/build-skills). The help article lists Business, Enterprise, Healthcare and Edu; Plus and Pro are not listed — [help 20001066](https://help.openai.com/en/articles/20001066-skills-in-chatgpt) (updated about 1 Dec 2026)
- **Custom GPTs are gone**: standard retirement was 11 Dec 2026, 18:00 UTC, on all plans; some Enterprise deferrals run to 28 Feb 2027. Replacement: plugins — [help 8554407](https://help.openai.com/en/articles/8554407-gpts-in-chatgpt). Advice from before December to "make a custom GPT per department" is outdated.
- Shared projects: chats are visible to members, unlike Claude; memory is project-only; Business up to 40 files and 100 collaborators, Plus 25 files and 10 — [help 10169521](https://help.openai.com/en/articles/10169521-projects-in-chatgpt)
- **Workspace agents** (Business and up): Explore > Agents > Create. Each agent gets its own instructions, apps, MCP servers, skills and files. Per app you choose the *end user's account* or an *agent-owned account*; OpenAI advises a service account. Write actions default to "Always ask". "Action constraints" can limit an action, for example sending to one domain only. Agents have version history — [help 20001143](https://help.openai.com/en/articles/20001143-chatgpt-workspace-agents-for-enterprise-and-business) (updated about 12 Dec 2026)
- **Dots**: one personal always-on agent per person — [dots](https://learn.chatgpt.com/docs/dots). In the EEA for Pro, gradually for Plus, and for Business Standard and Premium "in supported regions, subject to workspace eligibility" — [help 20001530](https://help.openai.com/en/articles/20001530-getting-started-with-your-dot). Older release notes (19 Nov) said Business Standard was rolling out in the United States — [Business release notes](https://help.openai.com/en/articles/11391654-chatgpt-business-release-notes). The newer pages read broader; Dutch Business availability is likely but not explicitly confirmed.
- A dot's custom rules "are instructions your dot tries to follow, and it can make mistakes" — [dot controls](https://learn.chatgpt.com/docs/dots/controls)
- Users report Business skills that look enabled but are unavailable at runtime — [OpenAI community](https://community.openai.com/t/chatgpt-business-skills-appear-installed-enabled-in-ui-but-are-not-available-at-runtime/1380754) [A, snippet]

**Hermes Agent (self-hosted)**
- Several agents run on one machine, each with its own config, keys, memory, sessions, skills and scheduled jobs — [agents](https://hermesagent.com/docs/user-guide/profiles). You tick skills, tool groups and MCP servers per agent — [bot mode](https://hermesagent.com/docs/user-guide/bot-mode)
- MCP tools can be limited to a fixed list per server (`tools.include` / `tools.exclude`); this decides what Hermes loads at all — [MCP](https://hermesagent.com/docs/user-guide/features/mcp)
- **"Agents are not sandboxes"**: by default each has the same file access as your own user account — [agents](https://hermesagent.com/docs/user-guide/profiles). New agents also share the default agent's logins unless you choose `--isolated-auth` — [same page](https://hermesagent.com/docs/user-guide/profiles)
- Uses the open Agent Skills format and can read a shared skills folder — [skills](https://hermesagent.com/docs/user-guide/features/skills)
- The default approval mode "smart" lets a model judge risky shell commands — [security](https://hermesagent.com/docs/user-guide/security)

### Inferences
| | Claude Team | ChatGPT Business | Hermes |
|---|---|---|---|
| One assistant + department folders | Strong: skills/plugin, synced from GitHub | Good: skills/plugins | Good: skills folder |
| Block "send" for everyone | Yes, per tool by the Owner | Yes, per action by the admin | Yes, by not loading the tool |
| Separate agent with own login and rights | Only via Claude Tag (Slack) or a separate account | Yes, built in | Yes, if you give separate logins and a sandbox |
| Start on new Gmail without extra tool | No | Yes | Not checked; needs own setup |
| Upkeep | Low | Low | High |

- Fit: **stay with Claude for the main assistant** (connectors and habits already there). Add ChatGPT workspace agents only when a truly separate agent with its own account is needed and Slack-based Claude Tag does not suit. Two suites means double seats and double permission management.

### Gaps
- Whether Plus/Pro users can upload their own skills: help article does not list them, plugin pages suggest skill-only plugins work more widely. Not resolved.
- Hermes was checked only in its own documentation; no independent security review looked up here.

## 3. "Draft only": where do you block sending, deleting and paying?

### Takeaway
Set send and delete tools to **Blocked**, not "Needs approval". In Claude's normal Auto mode a "Needs approval" tool runs *without asking* unless a safety check flags it. On Team, the Owner's setting is enforced for both people.

### Cited Findings
**What the settings really do (Claude)** — [Use Cowork safely](https://claude.com/docs/cowork/safety)

| Tool setting | Manual mode | Auto mode |
|---|---|---|
| Always allow | runs | runs (destructive tools still checked) |
| Needs approval | asks | **runs unless an automated check flags it** |
| Always ask | asks | asks |
| Blocked | denied | denied |

- New conversations on Pro, Max, Ultra and Team usually start in Auto — [safety](https://claude.com/docs/cowork/safety). The Gmail page itself warns that Claude can then send without asking first — [Gmail docs](https://claude.com/docs/connectors/google/gmail)
- "Always ask" is not on every account, not fully supported in research, and is overridden if you ever click "Always allow" for that tool, also on your phone. Claude may reach the same information through another tool — [safety](https://claude.com/docs/cowork/safety)

**Where to click**
- *Individual (Pro/Max/Ultra)*: Customize > Connectors > choose connector > tool permissions > per tool — [safety](https://claude.com/docs/cowork/safety), [help 11176164](https://support.claude.com/en/articles/11176164-use-connectors-to-extend-claude-s-capabilities)
- *Team*: Organization settings > Connectors > connector > Tools: Always allow / Always ask / Blocked. Applies to everyone; members can only be stricter — [help 11176164](https://support.claude.com/en/articles/11176164-use-connectors-to-extend-claude-s-capabilities)
- Enforcement is "by Anthropic outside the cloud environment, on every connector call" — [help 18342806](https://support.claude.com/en/articles/18342806-set-up-and-manage-the-new-unified-claude-experience-for-your-team-organization). In Claude Code, blocked tools are removed before Claude sees them — [Claude Code MCP](https://code.claude.com/docs/en/mcp)
- The Team setting is per organisation, **not per person or per agent**; custom roles need Enterprise — [role permissions, Enterprise](https://support.claude.com/en/articles/13930458-set-up-role-based-permissions-on-enterprise-plans) [snippet]

**Per connector**
- *Gmail*: read runs without asking; drafts, sending, trashing start at "Needs approval" — [Gmail docs](https://claude.com/docs/connectors/google/gmail)
- *Microsoft 365*: a Team organisation that added the connector after 9 Nov 2026 has write tools **on** by default; newly released write tools must be blocked separately. Work or school accounts only on Team. Claude cannot attach files to drafts — [365 setup](https://claude.com/docs/connectors/microsoft/365-setup), [365](https://claude.com/docs/connectors/microsoft/365)
- *Microsoft 365, hard block at the source*: an Entra admin can revoke single permissions (such as sending mail) for the Claude app and limit who may connect — [365 setup](https://claude.com/docs/connectors/microsoft/365-setup)
- *Drive*: the Drive connector can only change, share or trash files it made itself. **Docs, Sheets and Slides are separate connectors that can edit any file your account can edit** — [help 10166901](https://support.claude.com/en/articles/10166901-use-google-workspace-connectors)
- *Paying*: Anthropic advises against scheduling purchases or sending on your behalf — [scheduled tasks](https://claude.com/docs/cowork/scheduled-tasks)

**ChatGPT**
- Admin Console > Plugins > app > Actions (switch single read/write actions off) and Permissions (Always ask / Allow read / Allow low-risk / Allow all). In Business, apps are on by default and Drive/Docs/Sheets write actions are on — [help 11509118](https://help.openai.com/en/articles/11509118-admin-controls-security-and-compliance-for-plugins-and-apps), [help 20001495](https://help.openai.com/en/articles/20001495-managing-app-permissions-in-chatgpt)
- These settings cover normal ChatGPT conversations; workspace agents have their own — [help 11509118](https://help.openai.com/en/articles/11509118-admin-controls-security-and-compliance-for-plugins-and-apps)
- **Conflict:** older release-note text says write actions stay off until an admin enables them; the current help page says on for Business — [release notes](https://help.openai.com/en/articles/11391654-chatgpt-business-release-notes) [snippet] vs [help 11509118](https://help.openai.com/en/articles/11509118-admin-controls-security-and-compliance-for-plugins-and-apps). Check the screen itself.

### Inferences
Suggested settings. Tool names are those shown in the Claude connector tool list on 26 Dec 2026; names can change.

| Connector | Allow | Block |
|---|---|---|
| Gmail | search, read, `create_draft`, `update_draft`, labels | `send_message`, `reply`, `forward`, `trash_message`, `trash_thread`, `delete_draft`, `delete_label` |
| Outlook | search, read, `outlook_create_draft`, `outlook_create_reply_draft`, `outlook_update_draft` | `outlook_send_mail`, `outlook_send_draft`, `outlook_forward_mail`, `outlook_trash_thread`, `outlook_batch_delete_messages`, `outlook_create_filter`, `outlook_set_vacation` |
| Teams / SharePoint | search, read | `teams_send_*`, `teams_reply_*`, `sharepoint_delete_item`, `sharepoint_move_item` |
| Drive | search, read, `create_file` | `share_file`, `trash_file` |
| Sheets | `get_values`, `get_spreadsheet` | `batch_clear_values`; also `update_*` and `append_values` until needed |
| Calendar | read; create on "Always ask" | `delete_event` |

- Mail rules and auto-replies belong on the block list: a filter can forward or hide mail without a "send".
- Blocking a connector tool does not cover the browser. If Claude (or a web-browsing service) works in a browser where you are logged in to Gmail or the bank, it could still act there. Do not keep bank or bookkeeping sign-ins in such a browser.
- A line in a skill such as "never send" is an instruction, not a lock. Use both.

### Gaps
- Not tested live. A five-minute check is needed: ask Claude to send a test mail to yourself and confirm it is refused.
- "Block" for the image and web-browsing services depends on each connector's own tool list; not checked.

## 4. Separate agents: does the isolation really hold?

### Takeaway
Tool limits per agent are real in Claude Code, Claude Tag, ChatGPT workspace agents and Hermes. But several "agents" on the same account share the same sign-ins and often files. Real separation comes from a **separate login with fewer rights**, not from a separate name or prompt.

### Cited Findings
**Claude Code subagents** (file `.claude/agents/<name>.md`) — [subagents](https://code.claude.com/docs/en/sub-agents)
- `tools` is an allowlist; leave it out and the agent **inherits everything**. `disallowedTools` removes tools; `mcp__*` removes all connectors.
- Each has its own context, does not see the main conversation, but normally loads `CLAUDE.md`. Named connectors reuse the parent's connection, so the same login. Turning on `memory` adds Read, Write and Edit tools.
- Agents inside a plugin load in Claude Code, Cowork and unified Claude, not in legacy plain chat. In plugins, the `mcpServers`, `hooks` and `permissionMode` fields of an agent are ignored — [platform support](https://claude.com/docs/plugins/platform-support)

**Claude chat / Cowork**
- All connectors belong to the one account. A scheduled task uses the account's connectors, minus tools switched off in the conversation where it was made — [scheduled tasks](https://claude.com/docs/cowork/scheduled-tasks)
- A cloud scheduled task in Claude Code has its own connector list, but **all connectors are included by default**; remove what is not needed. Its actions appear as you — [cloud scheduled tasks](https://code.claude.com/docs/en/routines)

**Claude Tag (Team/Enterprise, needs Slack)**: the closest thing to "departments" in Claude
- Access is set per Slack channel in "bundles"; Claude works there with its own service accounts, not yours. Credentials stay outside the agent's sandbox — [agent identity](https://claude.com/docs/claude-tag/concepts/agent-identity), [per-channel access](https://claude.com/docs/claude-tag/admins/attach-to-scope)
- Each channel keeps its own memory, but notes from public channels are readable across the workspace. Anyone who can join a public channel gets that channel's access, so use private channels — [per-channel access](https://claude.com/docs/claude-tag/admins/attach-to-scope)
- For Google, Anthropic advises a separate user (such as `claude@yourcompany`) and sharing only the needed folders, read-only where possible — [add connections](https://claude.com/docs/claude-tag/admins/add-connections)
- On Team nothing runs until you buy usage credits; no published cost per task — [spend limit](https://claude.com/docs/claude-tag/admins/set-spend-limit)

**ChatGPT workspace agents**
- Own app list, own account, per-action approval. Warning: if you connect your *personal* account as agent-owned, everyone who may use the agent acts through your account. Constraints govern requests; they do not filter returned data — [help 20001143](https://help.openai.com/en/articles/20001143-chatgpt-workspace-agents-for-enterprise-and-business)

**Finance: read-only books are possible in Moneybird**
- Official read-only connector: `https://moneybird.com/mcp/v1/read_only`; separate read-write address; deleting is not possible through either — [Moneybird developer docs](https://developer.moneybird.com/tools/mcp)
- You choose which administration to open. Sending an invoice is not available via the AI link; Moneybird advises starting read-only — [Moneybird help centre](https://helpcenter.moneybird.nl/nl/articles/396511-ai-koppeling)

### Inferences
| Agent wanted | Easiest now (Claude) | Stronger later |
|---|---|---|
| Research without mail | Subagent with `tools: WebSearch, WebFetch, Read` | Own workspace agent or Slack channel with no mail app |
| Checker, read-only | Subagent with `tools: Read, Grep, Glob` | Same; also a different model |
| Finance, books only | Read-only Moneybird address + separate scheduled task with only that connector | Own account that sees only bookkeeping and the finance folder |

```
---
name: checker
description: Checks a finished draft against the brief and the sources. Use before anything goes to a customer.
tools: Read, Grep, Glob
---
You only judge. List: errors, unsupported claims, missing points, tone. Quote the exact sentence. Do not rewrite.
```
(example of my own, untested)
- An agent that reads outside mail *and* can send or reach finance is the risky combination. Splitting those is the best reason for a separate agent; department names alone are not.
- In normal Claude chat you cannot give "the finance agent" fewer rights than "the sales agent". On Team the blocks are the same for all.

### Gaps
- Not confirmed whether plugin agents with a `tools` line keep that limit in unified chat; `tools` is not on the ignored list.
- e-Boekhouden, Exact and SnelStart read-only options were not checked.
- No independent test of these isolation claims was found.

## 5. Running without you: schedule, new e-mail, web form, laptop off

### Takeaway
Scheduled work with the laptop off is available on every paid Claude plan and in ChatGPT. Starting on a **new Gmail message** is built in at ChatGPT (Plus, Pro, Business); in Claude it needs n8n or Make in between.

### Cited Findings
| Need | Claude | ChatGPT |
|---|---|---|
| Fixed times, laptop off | All paid plans, at most hourly. Choosing a local folder means the computer must be on — [docs](https://claude.com/docs/cowork/scheduled-tasks) | Yes, at most hourly on paid plans. Active tasks: Plus 5, Business 10, Pro 15 — [help 10291617](https://help.openai.com/en/articles/10291617-scheduled-tasks-in-chatgpt) |
| New e-mail | No built-in trigger in the documentation | Gmail, filter on sender or subject; also Slack and GitHub — [automations](https://learn.chatgpt.com/docs/automations). Plus, Pro, Business and up — [help 10291617](https://help.openai.com/en/articles/10291617-scheduled-tasks-in-chatgpt) |
| Outlook or web form | Via n8n/Make | Not listed; via n8n/Make to a workspace agent |
| Called by another tool | "Fire" address per cloud scheduled task, research preview — [API page](https://platform.claude.com/docs/en/api/claude-code/routines-fire) | API trigger per workspace agent — [help 20001143](https://help.openai.com/en/articles/20001143-chatgpt-workspace-agents-for-enterprise-and-business) |

- Claude setup: Scheduled > New task > Set up manually. Every run starts fresh, so the prompt must be complete. A tool on "Always ask" can make the run wait or finish without it — [scheduled tasks](https://claude.com/docs/cowork/scheduled-tasks)
- Claude's cloud tasks with a fire address: 30 starts per hour per task, 100 API starts per hour per account; text up to 65,536 characters; a repeated call starts a second run (no duplicate protection); marked experimental — [API page](https://platform.claude.com/docs/en/api/claude-code/routines-fire). They belong to one person and are not shared with teammates — [cloud scheduled tasks](https://code.claude.com/docs/en/routines)
- n8n has a [Gmail trigger](https://docs.n8n.io/integrations/builtin/trigger-nodes/n8n-nodes-base.gmailtrigger/) (checks at set intervals), an [Outlook trigger](https://docs.n8n.io/integrations/builtin/trigger-nodes/n8n-nodes-base.microsoftoutlooktrigger/), a [form trigger](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.formtrigger/) and an [HTTP request step](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.httprequest/)
- Known trouble: users reported scheduled runs where every connector call failed with "requires approval" ([61015](https://claudeissues.com/issue/61015-bug-scheduled-routines-fail-every-mcp-tool-call-with-mcp-tool-call-requires-appr), [61200](https://claudeissues.com/issue/61200-bug-scheduled-routines-fail-all-mcp-connector-calls-with-mcp-tool-call-requires)) and local tasks that failed silently or started late ([76961](https://claudeissues.com/issue/76961-local-scheduled-tasks-silent-no-trace-failures-stall-then-burst-late-firing-aliv)) [A, snippet: third-party mirror of GitHub issues that I could not open; current status unknown]
- Hermes can start on webhooks and give each route its own tool list — [webhooks](https://hermesagent.com/docs/user-guide/messaging/webhooks)

### Inferences
- Simplest route for this company: a Claude task every hour or twice a day, "read new support mail, make drafts, give me a list". No extra tool, and good enough unless replies must start within minutes.
- Route for forms: n8n form or Gmail trigger → HTTP request to Claude's fire address. Logical from both documentations, but no source found that shows this exact combination working.
- With sending set to Blocked and drafts allowed, tasks keep running without waiting for approval. That is another reason to prefer Blocked over "Always ask".
- Let each task end with a short log line ("12 mails read, 5 drafts, 1 failed"), so silence is noticed.

### Gaps
- Make's own modules were not checked.
- Whether both Team members can see or take over each other's scheduled tasks in the Claude app is not documented; Claude Code tasks are explicitly personal.

## 6. Growing without starting over: versions, backup, avoiding lock-in

### Takeaway
Keep all instructions as plain markdown skills in one private Git repo. Claude, ChatGPT and Hermes read the same format, so the folders move along; sign-ins, permissions, schedules and memory do not.

### Cited Findings
- `SKILL.md` follows an open specification — [agentskills.io](https://agentskills.io/specification). ChatGPT uses the same file with name and description — [build skills](https://learn.chatgpt.com/docs/build-skills); Hermes says it is compatible — [Hermes skills](https://hermesagent.com/docs/user-guide/features/skills)
- Claude Team can sync plugins from a private GitHub repo — [org sync](https://claude.com/docs/plugins/org-sync). ChatGPT Business can too, since 28 Aug 2026 — [release notes](https://help.openai.com/en/articles/11391654-chatgpt-business-release-notes)
- A Claude Code subagent can preload skills through its `skills` field — [subagents](https://code.claude.com/docs/en/sub-agents)
- Hermes agents can edit skill files in a shared folder if they have write access — [Hermes skills](https://hermesagent.com/docs/user-guide/features/skills)

### Inferences
Growth path in which nothing is thrown away:
1. **Now:** one assistant, 3 to 5 skills, send and delete blocked.
2. **When a job repeats:** turn that skill into a scheduled task with only the connectors it needs.
3. **When work must be checked:** add checker and researcher as agents that read the same skill folders.
4. **Only when rights must differ** (finance, or an agent that reads outside mail): give it its own login, through Claude Tag, a ChatGPT workspace agent or a separate seat. The skill folder stays the same.

- So "many agents later" does not require many agents now. Skills are the lasting part; agents are a thin layer on top.
- Git gives history and undo. Keep in the same repo a plain list of: connectors per task, blocked tools, schedules, and who owns which login. No passwords or keys.
- Do not let important knowledge live only in chat memory; write it into the skill or a reference file.

### Gaps
- Differences between products in the extra header fields mean small edits when moving; not tested.
- ChatGPT's import page and Claude's full export were not examined.

## 7. Prices and limits for two people in the EU

### Takeaway
Two Claude Team Standard seats cost $50 a month, or $40 a month when paid yearly, excluding tax; ChatGPT Business Standard costs the same. Exact euro prices were not confirmed.

### Cited Findings
| Plan (list price, US dollars, excl. tax) | Per person per month | Two people |
|---|---|---|
| Claude Pro | $20, or $17 yearly | $40 / $34, but no central blocks or sharing |
| Claude Team Standard | $25, or $20 yearly | **$50 / $40** |
| Claude Team Premium | $125, or $100 yearly | $250 / $200 |
| ChatGPT Business Standard | $25, or $20 yearly | $50 / $40 |
| ChatGPT Business Premium | $125, or $100 yearly | $250 / $200 |

- Claude: [pricing](https://claude.com/pricing), [Team plan](https://support.claude.com/en/articles/9266767-what-is-the-team-plan). Minimum 2 seats, maximum 150. Standard has 1.25 times the usage of Pro per session, Premium 6.25 times, plus weekly limits.
- ChatGPT: [Business overview](https://help.openai.com/en/articles/8792828-what-is-chatgpt-business). **Conflict on the minimum:** that page says you can start with 1 seat, while the [pricing page](https://learn.chatgpt.com/docs/pricing) notes "2+ users".
- Scheduled runs use the same allowance as your own work — [cloud scheduled tasks](https://code.claude.com/docs/en/routines). ChatGPT workspace agents use credits based on tokens, with usage included in Business — [release notes](https://help.openai.com/en/articles/11391654-chatgpt-business-release-notes). Claude Tag is billed separately by use — [spend limit](https://claude.com/docs/claude-tag/admins/set-spend-limit)
- Central tool blocking, shared skills and spend limits are in Claude Team; custom roles are Enterprise (minimum 20 seats) — [pricing](https://claude.com/pricing). The [Team help article](https://support.claude.com/en/articles/9266767-what-is-the-team-plan) mentions "role-based permissioning", a small conflict.

### Inferences
- The step from two Pro to two Team Standard seats is about $6 to $10 a month and buys the enforced blocks. That is the most useful money in this plan.
- Start with Standard; upgrade one person if limits get in the way.

**This week, in order (Claude Team; about half a day of human work, my estimate)**
1. Check the plan. If moving from personal accounts, first download your own skills.
2. Organization settings > Connectors: set the block list from section 3, first for mail.
3. Test: "send a test mail to me". It must be refused. Then "make a draft". It must work.
4. Set connectors in new chats to load only when needed.
5. Write three skills for work you do every week, e.g. support-reply, sales-quote, marketing-post. Test each with five real examples.
6. Share them through Organization settings > Plugins & skills.
7. Make one scheduled task that only reads and drafts. Check the result daily for two weeks.
8. Then move the skills to a private GitHub repo and turn on sync.

### Gaps
- Euro prices and VAT treatment for Dutch customers not confirmed on an official page.
- Which plan the two people have now is unknown; the click paths differ between individual and Team.
