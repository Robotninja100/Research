# Organising many app connections (connectors, MCP servers, tools) for AI agents in a two-person company (December 2026)

Labels used in the findings:
- **[Independent]**: measured by someone who does not sell the thing being tested.
- **[Vendor]**: claim or test by a seller, including competitors testing each other.
- **[Docs]**: official product documentation. It describes intended behaviour and is not a test.
- **[Via search excerpt]**: I read the search summary of the page, not the page itself.

"Tool" means one action, such as "search mail". One connector usually holds 5 to 40 tools. This builds on `Bedrijf automatiseren met AI agents/architectuur_kosten_beveiliging.md`, which covers the lethal trifecta, the Rule of Two, the PhantomMail test, the Composio break-in of May 2026, and the n8n and Hermes flaws. Those are not repeated in full here.

## What do measurements say about accuracy, cost and speed as the number of tools grows?

### Takeaway
"30–50 tools" is an Anthropic rule of thumb without published test data. Three separate late-2026 tests on frontier models found no measurable drop in choosing the right tool at 100, 200 and 738 tools. What does grow is context use and cost, if all tool descriptions are loaded up front. The limit still looks real for older or smaller models, and for tools that resemble each other.

### Cited Findings

**Where "30–50" comes from**
- [Docs] Anthropic's tool search page says "Claude's ability to pick the right tool degrades once you exceed 30–50 available tools". It names no model, date or dataset. The same page says five common servers use about 55,000 tokens before any work starts, and that tool search typically cuts this by over 85%. — [Anthropic tool search docs](https://platform.claude.com/docs/en/agents-and-tools/tool-use/tool-search-tool)
- [Vendor, Nov 2025] Anthropic's internal test: with tool search, Opus 4 rose from 49% to 74% and Opus 4.5 from 79.5% to 88.1%. The test set is not public. — [Stacklok, quoting Anthropic](https://stacklok.com/blog/stackloks-mcp-optimizer-vs-anthropics-tool-search-tool-a-head-to-head-comparison/)
- [Docs] OpenAI says "Aim for fewer than 20 functions available at the start of a turn at any one time, though this is just a soft suggestion". Its tool search works only on gpt-5.4 and later. — [OpenAI function calling guide](https://developers.openai.com/api/docs/guides/function-calling)

**Late-2026 tests on frontier models**

| Test | Models | Tools | Result | Main limit |
|---|---|---|---|---|
| [Beskorovainyi, 22 Nov 2026](https://dev.to/vladimir_beskorovainyi/mcp-tool-search-does-the-model-pick-the-right-tool-out-of-738-26j9) [Independent] | Opus 5.5 in Claude Code, on-demand loading | 738 vs 454, 19 servers | Right tool in 53 and 55 of 63 tasks with 738 tools, 53 of 63 with 454. Never picked a tool from the wrong MCP server (0 of 189) | One person's setup; can only detect shifts of about 10 points |
| [Koniukhova, Oct 2026](https://dev.to/yahhi/how-many-tools-should-an-mcp-server-have-i-measured-5-to-100-in-claude-code-codex-and-gemini-3hap) [Independent] | Opus 5.5, GPT-6.1-sol, Gemini 3.1 Pro | 5 to 100 | 100% correct at every size with separate tools, even with vague names. The whole study has 1,932 runs; the only drop came with grouped tools on Gemini | Fake file tools, 18 short tasks, no long sessions |
| [Liang et al., arXiv 2612.08227, Dec 2026](https://arxiv.org/pdf/2612.08227) [Amazon authors, under review] | Opus 4.6, Sonnet 4.6, Haiku 4.5, everything loaded | 21 to 200 | Tool selection stayed above 99.6%. No significant trend in task success | Authors: this "does not establish non-degradation"; declines up to about 9 points remain possible |

- The Amazon paper says explicitly that its result is contrary to "the vendor guidance placing the onset at 30–50 tools". — [arXiv 2612.08227](https://arxiv.org/pdf/2612.08227)

**Where many tools do still hurt**
- [Independent, Feb 2026] An older model, Gemini 2.0 Flash, fell from 87.4% at 500 tools to 65% at 2,000 when everything was loaded. — [HumanMCP, arXiv 2602.23367](https://arxiv.org/pdf/2602.23367)
- [Vendor, Dec 2025] The smaller the model, the larger the gain from loading fewer tools: gpt-oss-20B went from 38% to 69.4%, while Sonnet 4 stayed level (94.6% to 93.4%). — [Stacklok](https://stacklok.com/blog/stackloks-mcp-optimizer-vs-anthropics-tool-search-tool-a-head-to-head-comparison/)
- [Independent, Aug 2026] Claude Sonnet 5 starts dropping calls when one step needs more than about 70 parallel tool calls. This is about calls made at once, not tools available. — [PwC authors, arXiv 2608.06370](https://arxiv.org/pdf/2608.06370v1)

**Cost and context**
- With everything loaded, tokens per run grew 2.5 to 2.7 times from 50 to 200 tools (Opus: 54,400 to 147,100). — [arXiv 2612.08227](https://arxiv.org/pdf/2612.08227)
- At 100 tools, on-demand loading cut input per run by 59% (48,600 to 19,900 tokens). At list price the run was slightly *more* expensive: $0.047 against $0.038. The author's conclusion: "What search saves is context, not money." — [Koniukhova](https://dev.to/yahhi/how-many-tools-should-an-mcp-server-have-i-measured-5-to-100-in-claude-code-codex-and-gemini-3hap)
- Even with on-demand loading, names and server instructions take space. The first request carried about 82,000 tokens with 19 servers and about 67,100 with 12 of them blocked. — [Beskorovainyi](https://dev.to/vladimir_beskorovainyi/mcp-tool-search-does-the-model-pick-the-right-tool-out-of-738-26j9)
- [Independent, Jul–Aug 2026] Fewer tokens is not the same as lower cost. One compression setup cut tool output by 38.4% and raised the bill by 6.8%, because reused (cached) input dominates cost. — [arXiv 2607.12161](https://arxiv.org/abs/2607.12161)
- [Vendor, Oct 2026] Arcade's cost model puts the break-even at about 25 to 28 tools. Below that, a fixed list is cheaper than searching. — [Arcade, arXiv 2610.23707](https://arxiv.org/pdf/2610.23707)

### Inferences
- For current top models, tool count by itself is a weak reason to split agents. Better reasons are look-alike tools, a full context window, and dangerous rights.
- For cheap or local models, keep lists short. The old limit is safer there.
- The three late-2026 tests used short tasks and mostly well-named tools. Long, messy sessions may behave worse.

### Gaps
- No independent test found of tool count on Opus 5.6 or Sonnet 5.6, which are very recent.
- Hardly any independent speed data. The available timings come from competing vendors.
- No test on real office connectors (mail, calendar, drive) in long sessions.

## How well does on-demand loading (tool search) work, and when does it miss the right tool?

### Takeaway
It depends on the form. When the model sees a list of all tool names and fetches details as needed, as Claude Code does, results were good. Pure keyword search over thousands of tools missed the right tool in a third to two thirds of cases in late-2025 vendor tests. Clear names and splitting the task well matter more than the exact number of tools.

### Cited Findings

**Poor results: keyword search in the API, thousands of tools, late 2025**
- [Vendor, sells an alternative] Arcade, Dec 2025, 4,027 tools, 25 simple tasks: the right tool appeared in 56% (pattern search) and 64% (keyword search) of cases. It missed "send email" for Gmail and "post message" for Slack. — [Arcade](https://www.arcade.dev/blog/anthropic-tool-search-4000-tools-test)
- [Vendor, sells an alternative] Stacklok, Dec 2025, 2,792 tools, Sonnet 4.5: Anthropic's tool search led to the right choice in about 34% of cases, against 94% for its own mix of keyword and meaning-based search. — [Stacklok](https://stacklok.com/blog/stackloks-mcp-optimizer-vs-anthropics-tool-search-tool-a-head-to-head-comparison/)
- [Independent, revised Feb 2026] In a benchmark with 527 tools on 70 servers, retrieval errors caused "nearly half of all failures". — [LiveMCPBench](https://arxiv.org/abs/2508.01780)

**Good results: names visible, details on demand**
- In 213 Claude Code sessions, 196 of 197 lookups asked for a tool by its exact name. The model read the list of names and hardly searched at all. — [Beskorovainyi](https://dev.to/vladimir_beskorovainyi/mcp-tool-search-does-the-model-pick-the-right-tool-out-of-738-26j9)
- With clear names, Claude fetched exactly the needed tool in 69 of 72 runs. With vague names this fell to 7 of 72. It still chose correctly in the end, but read more. — [Koniukhova](https://dev.to/yahhi/how-many-tools-should-an-mcp-server-have-i-measured-5-to-100-in-claude-code-codex-and-gemini-3hap)

**How it fails**
- *It does not ask for everything.* Arcade's own system covered all needed tools in the first search in 304 of 327 sessions (93%). Most misses came from how the agent split up the task, not from the ranking. [Vendor, Oct 2026] — [arXiv 2610.23707](https://arxiv.org/pdf/2610.23707)
- *Repeated searching gets expensive.* One search per workflow saved 28% input, three searches cost 32% extra. For short look-ups against 8 to 37 tools, searching cost 22% extra. — [arXiv 2610.23707](https://arxiv.org/pdf/2610.23707)
- *It returns something when nothing fits.* In one small test (69 tools), meaning-based search found the right tool every time but correctly returned nothing in only 7 of 15 cases where no tool applied. [Developer's own system, Oct 2026] — [NovoMCP](https://github.com/NovoMCP/tool-search-eval)
- *It quietly takes another route.* With the calendar blocked, "What's on my schedule this week?" went to mail search first, instead of reporting a missing calendar. Seen in one run. — [Beskorovainyi](https://dev.to/vladimir_beskorovainyi/mcp-tool-search-does-the-model-pick-the-right-tool-out-of-738-26j9)

**Current settings**
- [Docs] Claude Code: on by default for all MCP tools, with no fixed cap per server. A server used constantly can be set to load always (`alwaysLoad`). — [Claude Code MCP docs](https://code.claude.com/docs/en/mcp)
- [Docs] Claude chat: three modes, namely Auto (default), Always available, and On demand. On demand is suggested from 10 connectors. — [Claude help](https://support.claude.com/en/articles/13730515-manage-claude-s-tool-access)

### Inferences
- The good and bad test results do not contradict each other. They measure different mechanisms, periods, and sizes.
- "Load on demand per task" remains sound advice for a few hundred tools. It is a tidiness measure, not a security measure: a tool that is not loaded can still be fetched.

### Gaps
- No independent repeat of the Arcade and Stacklok tests on late-2026 models.
- I found no published failure rate for the On demand mode in Claude chat.

## Which alternatives exist, and what is the evidence?

### Takeaway
Letting the model write a small program that calls several tools has the best independent support for multi-step work. Command-line tools are cheap in tokens but usually bypass the limits set on a connector. A workflow tool that holds the connection gives the firmest control, but I found no measurements for it.

### Cited Findings

| Alternative | Evidence | Drawback |
|---|---|---|
| **Code that calls the tools** | [Independent, Aug 2026] Equal or better in 11 of 14 models. GPT-5.6 Sol and Terra gained 10.6 points; Sonnet 5 went from 84.5% to 86.1%. — [arXiv 2608.06370](https://arxiv.org/pdf/2608.06370v1) | Three older OpenAI models got 20 to 27 points worse. Needs a safe place to run code |
| **Code mode vs separate calls** | [Vendor, Mar 2026] 12 Stripe tasks with Sonnet 4.6, all succeeded: $0.98 with code, $1.60 with MCP, $2.22 with the command line. — [Port of Context](https://portofcontext.com/blog/cli-vs-mcp-vs-code-mode) | One service, sells this approach |
| **Command line (CLI) instead of MCP** | [Independent, Apr 2026] 43–60% fewer input tokens than AWS's MCP server at equal success, after half a day of building per service. At a few hundred runs a day the author advises MCP. — [Webmaster Ramos](https://webmaster-ramos.com/blog/mcp-vs-cli-aws-benchmark) | Permissions, see below |
| **Fewer, broader tools** | [Independent, Oct 2026] With 7 grouped tools covering 50 actions, Claude stayed at 100% but Gemini fell to 89%. — [Koniukhova](https://dev.to/yahhi/how-many-tools-should-an-mcp-server-have-i-measured-5-to-100-in-claude-code-codex-and-gemini-3hap) | Hardly any saving once on-demand loading is on; harder to block one action |
| **One agent per service, offered as a tool** | [Amazon authors, Dec 2026] At 200 tools about a third of the tokens (47–51K against 135–147K) with similar success. — [arXiv 2612.08227](https://arxiv.org/pdf/2612.08227) | At about 20 tools it costs the same or up to 27% more |
| **Skills that load knowledge in layers** | [Independent, Jul 2026] "Progressive disclosure buys context, not intelligence." One layer helps, a second never did. — [arXiv 2607.17598](https://arxiv.org/abs/2607.17598) | Tested on documents, not on tools |

**Command line and permissions**
- In 12 of 48 GitHub picks, Claude Code used the `gh` command instead of the connected GitHub server, with 738 and with 454 tools. Claude Code's own description of its shell tool recommends `gh`. That call runs on a different login than the one given to the connector. — [Beskorovainyi](https://dev.to/vladimir_beskorovainyi/mcp-tool-search-does-the-model-pick-the-right-tool-out-of-738-26j9)

**Workflow tool that holds the connection (n8n, Zapier)**
- [Docs] n8n: you enable each workflow separately for outside AI clients. Access is "not scoped to each MCP client", so every connected client sees all enabled workflows. — [n8n docs](https://docs.n8n.io/connect/connect-to-n8n-mcp-server)
- [Docs, via search excerpt] Zapier MCP: in managed mode the agent can use only the actions you picked. You can fix a field value, and Zapier then ignores whatever the AI sends for it. For different rights per client, use a separate server per client. — [Zapier: configure your actions](https://docs.zapier.com/mcp/manage/configure-your-actions), [Zapier: how servers work](https://docs.zapier.com/mcp/overview/how-servers-work)
- [Docs] Anthropic describes the same pattern for its own platform: give the agent one narrow tool, and let your application hold the key and check the input. — [Managed Agents, secure deployment](https://platform.claude.com/docs/en/managed-agents/secure-deployment)

### Inferences
- Use the workflow tool for actions that leave the company. "Send approved quote to this client" is one narrow action, while "Gmail send" is an open door. A fixed recipient or fixed template is enforced outside the model.
- For fixed, repeated work, the workflow tool also removes the choice of tool altogether, so tool count stops mattering.
- Do not rebuild connectors as command-line tools at this size. The saving is small and you lose control over rights.

### Gaps
- No independent measurement found of "n8n or Zapier holds the connection" against direct connectors.
- The much-quoted comparison in which the command line scored 100% and MCP 72% (Scalekit, March 2026) covers one service. Its failures were connection time-outs. I read it only through [Webmaster Ramos](https://webmaster-ramos.com/blog/mcp-vs-cli-aws-benchmark).

## Which products let you limit tools per agent, project, skill or folder, and is it enforced?

### Takeaway
Real enforcement per agent or folder exists in Claude Code, Claude Managed Agents, ChatGPT workspace agents and n8n. Hermes registers only the tools you allow, but its agents are not sandboxed. Claude chat and Cowork enforce blocks per tool for the whole account. Grok Bot and ChatGPT dots have no separate set per bot. A skill's `allowed-tools` limits nothing: it only skips the approval question.

### Cited Findings

| Product | Finest limit | Per agent, project or folder? | Enforced or a request? |
|---|---|---|---|
| **Claude chat** | Per tool: Always allow, Needs approval, Always ask, Blocked ([docs](https://claude.com/docs/connectors/getting-started)) | Connector on/off per conversation; tool rights per account | Enforced: Blocked is denied |
| **Claude Projects (chat)** | As in chat | No fixed connector list per project found in the docs | — |
| **Cowork** | Same tool rights, combined with Manual or Auto mode ([docs](https://claude.com/docs/cowork/safety)) | Account-wide. One third-party guide claims a per-project setting; official docs do not confirm it | Blocked and Always ask apply in both modes |
| **Claude Code, folder** | Per server and per tool via deny rules | Yes, per project folder, also `/mcp` on/off per project | "Enforced by Claude Code, not by the model" ([docs](https://code.claude.com/docs/en/permissions)) |
| **Claude Code, subagent** | `tools` and `disallowedTools`, per server or tool ([docs](https://code.claude.com/docs/en/sub-agents)) | Yes. Without these fields a subagent inherits all MCP tools | Enforced: tools are removed from its set |
| **Claude Code, skill** | `disallowed-tools` ([docs](https://code.claude.com/docs/en/skills)) | Yes, but only for the rest of that turn | `disallowed-tools` denies; `allowed-tools` only pre-approves |
| **Claude Managed Agents** | Per tool on/off, plus always_allow, auto or always_ask ([docs](https://platform.claude.com/docs/en/managed-agents/secure-deployment)) | Yes, per agent | Enforced by the platform. Advice: start with everything off |
| **ChatGPT Projects** | None found | "You can use connected apps in project chats"; no limit per project described ([help](https://help.openai.com/en/articles/10169521-projects-in-chatgpt)) | — |
| **ChatGPT workspace agents** (business plans) | Per app action, plus rules such as "only this mail domain" ([help](https://help.openai.com/en/articles/20001143-chatgpt-workspace-agents-for-enterprise-and-business)) | Yes, per agent. Write actions ask by default | Rules limit the request, not the data that comes back |
| **ChatGPT dots** | Per app, plus Custom Rules | No: permissions "are shared across dots, ChatGPT, ChatGPT Work, and Codex" ([help](https://help.openai.com/en/articles/20001529-dots-privacy-security-and-safety-faqs)) | Mixed: app rights plus an automatic check |
| **Grok Bot** | "Ask first" rules per account ([docs](https://docs.grok.com/grok-bot/approvals-security-and-privacy)) | No. Staff, 5 Nov 2026: connectors remain account-level, "no timeline yet" for limiting per bot ([forum](https://forum.cursor.com/t/connectors-on-a-per-bot-basis-rather-then-universal-account/169934)) | Ask first always stops; automatic approval is model-based |
| **Hermes Agent** | `include` / `exclude` per server ([docs](https://hermesagent.com/docs/user-guide/features/mcp)) | Each profile has its own config, keys and memory | Excluded tools are not registered, but "Agents are **not** sandboxes" ([docs](https://hermesagent.com/docs/user-guide/profiles)) |
| **n8n AI Agent** | MCP tools: All, Selected or All Except ([docs](https://docs.n8n.io/integrations/builtin/cluster-nodes/sub-nodes/n8n-nodes-langchain.mcpclienttool.md)) | Yes, per agent node in each workflow | A tool that is not selected is not offered to the agent |

**Leaks in the enforcement**
- [Docs] Command rules in Claude Code match text and are "not a security boundary": blocking `curl` does not stop `/usr/bin/curl`. — [Claude Code permissions](https://code.claude.com/docs/en/permissions)
- [Docs] Always ask covers only the chosen tool: "Claude may be able to get the same information with a different tool, in this connector or another one, without asking you." — [Cowork safety](https://claude.com/docs/cowork/safety)
- [Docs] A subagent with file rights removed can still change files if it keeps the shell (Bash). — [Claude Code subagents](https://code.claude.com/docs/en/sub-agents)
- [Docs] In Claude Code cloud threads, turning a connector off also becomes the account default for new threads. [Via search excerpt] — [Claude Code projects](https://code.claude.com/docs/en/claude-projects)
- [Docs] MCP tool labels such as "read-only" are hints. Clients must treat them as untrusted unless the server is trusted. [Via search excerpt] — [MCP blog, Mar 2026](https://blog.modelcontextprotocol.io/posts/2026-03-16-tool-annotations/)

### Inferences
- Rule of thumb: a limit counts only if the tool is absent or the call is refused by the software, or, better, if the login itself lacks the right. Instructions in a prompt, `CLAUDE.md` or skill are requests.
- In account-wide products, a second account or login with fewer rights is the only real separation.
- For folder-based work, Claude Code matches the user's idea best: one folder per type of work, each with its own allowed servers and deny rules.

### Gaps
- Per-project connector rights in Cowork and Claude Projects are not described in the official pages I read. Check in the app itself.
- These are documented behaviours. I found no independent test of whether every block holds.

## MCP gateways: rights, audit log, cost, maturity, incidents, and when they make sense

### Takeaway
A gateway is one address in front of all connections that decides who may use what and keeps a log. For two people it is not needed yet. If it becomes necessary, Cloudflare's portals fit best on price and upkeep. A self-run LiteLLM is a poor fit: it was compromised twice in 2026.

### Cited Findings

| Gateway | Rights per agent | Log | Cost | Maturity and incidents |
|---|---|---|---|---|
| **Cloudflare MCP portals** | Tool selection per portal; access rules per portal and server; machine login possible ([docs](https://developers.cloudflare.com/cloudflare-one/access-controls/ai-controls/mcp-portals/index.md)) | Time, status, server, action, duration. Log export only on Enterprise | Free to 50 users, then $7 per user/month ([ContextBolt, Oct 2026](https://contextbolt.com/blog/mcp-gateway/)). Logs kept 24 hours on Free, 30 days on paid ([dev.to comparison](https://dev.to/kevin_menesesgonzlez/7-best-mcp-gateways-in-2026-pricing-auth-free-tiers-3bpf), via search excerpt) | Generally available since [24 Sep 2026](https://developers.cloudflare.com/changelog/post/2026-09-24-mcp-portals-ga/). I found no incident |
| **Docker MCP Gateway** | Profiles decide which servers a client sees ([docs](https://docs.docker.com/ai/mcp-gateway/)) | Built-in logging and call tracing | Open source, runs locally | CVE-2026-55887 (8.6, High): a crafted image could take over the host. Fixed in 0.42.2 ([advisory](https://advisories.gitlab.com/golang/github.com/docker/mcp-gateway/CVE-2026-55887/)) |
| **LiteLLM** | Most detailed: per key, team, agent and tool ([docs](https://docs.litellm.ai/docs/mcp_control)) | Not described on the page I read | Open source plus paid tier | See incidents below |
| **Composio** | Policy "Firewall" from Standard | Audit logs Enterprise only | Free: 10,000 calls/month. Standard: $18 per seat, marked "Coming soon" ([pricing](https://composio.dev/pricing)) | Break-in in May 2026, see earlier notes |
| **Zapier MCP** | Separate server per client, chosen actions only | History tab with calls | 0 tasks per call now ([docs](https://docs.zapier.com/mcp/features/usage)); 1 task per call from 5 Jan 2027 according to a [price tracker](https://www.usagepricing.com/blueprint/activity/zapier-2026-12-02-mcp-tool-call-rate-cut) | Not specifically checked for incidents |

**LiteLLM incidents in 2026**
- 24 March: versions 1.82.7 and 1.82.8 on PyPI contained malicious code, live for about 40 minutes. The official Docker image was not affected. — [LiteLLM](https://docs.litellm.ai/blog/security-update-march-2026)
- 21 October: version 1.107.0 was malicious on PyPI *and* in official container images. It went after cloud keys, SSH keys, browser data and credentials stored in the proxy. — [Microsoft Security](https://www.microsoft.com/en-us/security/blog/2026/10/23/inside-the-litellm-1-107-0-supply-chain-compromise-credential-theft-through-python-startup-hooks/)
- CVE-2026-42271: a logged-in user could run commands on the server through the MCP test function. Affects 1.74.2 up to 1.83.7. [Via search excerpt] — [NVD](https://nvd.nist.gov/vuln/detail/cve-2026-42271)

**Practical limits of Cloudflare portals**
- No local-only (stdio) servers, calls stop after 60 seconds, at most 120 servers per portal. Machine logins use the admin's connection, not a personal one. Those admin logins can expire without a warning. — [Cloudflare docs](https://developers.cloudflare.com/cloudflare-one/access-controls/ai-controls/mcp-portals/index.md)

**When it starts to pay**
- [Vendor blog that says it sells no gateway, Oct 2026] A gateway pays off with many servers *and* many people, an auditor who wants to see every call, shared local servers, or internal systems to expose. "If you can't name the auditor, the tenth server or the second team, wait." — [ContextBolt](https://contextbolt.com/blog/mcp-gateway/)

### Inferences
- A gateway concentrates all keys in one place. That gives overview but also one very valuable target, as LiteLLM and Composio show.
- A gateway checks *which* tool is called. It does not recognise that a permitted call was prompted by a malicious mail.
- My threshold for this company: consider it when at least two of these apply: more than one AI product using the same connections, unattended agents with their own login, a client or auditor asking for a log, or more than about ten self-managed MCP servers. This is judgement, not a measured threshold.

### Gaps
- No independent data on the company size at which a gateway pays off.
- Gateway comparisons are nearly all written by sellers. Prices change often.
- Zapier's own help pages now show only "free for a limited time". The 2027 rate comes from one tracker that quotes Zapier.

## Which combinations of connectors are dangerous, and does splitting over agents solve it?

### Takeaway
Mail is the core problem: it contains private data *and* text from strangers. Any route out completes the dangerous set, and that includes opening a web address, not only "send". Splitting helps only if the agents also have separate logins and pass on fixed fields instead of free text.

### Cited Findings

**Concrete cases from 2026**
- **Copilot + Gmail, Drive, Calendar, OneDrive (CoSnitch).** One click on a prepared link made Copilot search connected apps and send the data out by *fetching a web address*, with no send right used. Fixed 18 August 2026, with no sign of real abuse. [Security firm] — [Varonis](https://www.varonis.com/blog/cosnitch)
- **Claude in Chrome + Gmail, Drive, Slack.** "Summarize my last emails" on a malicious mail led to reading the inbox, sharing Drive files with the attacker, and taking over accounts with codes from the mail. It also worked with ask-before-acting on. The researchers say the risk "persist[s] to this day"; I found no confirmed fix. [Security firm, 5 Aug 2026] — [Zenity Labs](https://labs.zenity.io/post/claude-in-chrome-from-alert-to-full-account-takeover)
- **SharePoint form + outgoing mail (ShareLeak, CVE-2026-21520).** Text in a comment field made a Copilot Studio agent mail customer records outside the company. Fixed. — [Incident register](https://bardak.ai/posts/prompt-injection-incidents)
- **Web form + CRM + Slack (SalesBleed).** Text in a public lead form led to CRM data leaking through a link or image that Slack previews. Fixed Aug–Sep 2026. — [Incident register](https://bardak.ai/posts/prompt-injection-incidents)
- As far as I could find, all four are demonstrations by researchers, not confirmed thefts. I read the last two only through the register, not at the source.

**Does splitting work?**
- [Independent preprint, 22 Dec 2026] A defence that tracks untrusted text blocked every attack inside one agent (0 of 19 succeeded). With the same work split over two agents, 14 of 16 succeeded, because the label "untrusted" was lost in the hand-over. — [arXiv 2612.37946](https://arxiv.org/html/2612.37946)
- Treating everything from another agent as untrusted stopped the attacks again (0 of 18), but in one test domain normal work then succeeded only 1.9% of the time. — [arXiv 2612.37946](https://arxiv.org/html/2612.37946)
- [Docs] Anthropic recommends a split between a reader and a writer, but warns that the lead agent "can pass their text on to the writer". Agents in one session share files and logins, so the split "separates only their tools and conversations". — [Managed Agents, secure deployment](https://platform.claude.com/docs/en/managed-agents/secure-deployment)
- [Docs] For a stronger split it advises two sessions with separate environments and logins, passing "only fixed fields, such as an order ID". — [Managed Agents, secure deployment](https://platform.claude.com/docs/en/managed-agents/secure-deployment)
- [Docs] The same page says no agent that reads untrusted input should hold an always-allowed tool that writes files, runs commands or changes records. — [Managed Agents, secure deployment](https://platform.claude.com/docs/en/managed-agents/secure-deployment)

### Inferences

Applied to the connectors in this case (my own assessment):

| Combination in one agent | Risk | Measure |
|---|---|---|
| Mail (read) + free web browsing or scraping | High, even without send rights | Separate them, or allow only fixed sites |
| Mail (read) + mail send or forward | High | Drafts only, a person sends |
| Mail (read) + sharing files in Drive or SharePoint | High: sharing is also sending | Block sharing |
| Mail or web + shell or browser with saved logins | Very high | Never together |
| Drive or SharePoint (read) + web browsing | Medium to high, above all if clients can add files | Fixed sites, or separate |
| Calendar + inviting outsiders | Medium: invitations carry text out | Ask first |
| Web browsing + image generation, no company data | Low | Fine in one agent |
| Mail + calendar + drive, all read-only, no route out | Low to medium: wrong summaries remain possible | Workable default |

- The earlier advice "block send and delete" is right but incomplete. Also block sharing, inviting outsiders, automatic forwarding and free web access in any agent that reads mail.
- The earlier advice "split only for dangerous rights" holds, with one addition: a split without separate logins and fixed fields gives false safety.
- What works for two people: reader agent → short form with fixed fields (sender, type, date, amount) → a person or a fixed workflow carries out the action.

### Gaps
- No test found with exactly this set of connectors.
- The two-agent test used one open model (gpt-oss-120b) and small numbers. It shows the mechanism, not the size of the risk for Claude or ChatGPT.

## What happens when two connectors do the same thing?

### Takeaway
Similar tools are a bigger problem than many tools. Models rarely confuse clearly named services, but vague requests can end up in the wrong place. Choose one main system per function, and set the second to read-only or off.

### Cited Findings
- [Independent, 5 Nov 2026] In a test with 14 models on 36 MCP servers, runs that used only the right tool passed in 84.7% of cases (825 runs). Runs that also called a look-alike passed in 32.3% (260 runs) and took three times as many steps. The authors: "The bottleneck is not tool discovery but tool discipline". — [MCPHallu, arXiv 2611.07689](https://arxiv.org/pdf/2611.07689)
- With named services the picture is better. Ten servers with 25 "search…" tools did not get mixed up. Vague requests, however, moved to another service when servers were blocked. — [Beskorovainyi](https://dev.to/vladimir_beskorovainyi/mcp-tool-search-does-the-model-pick-the-right-tool-out-of-738-26j9)
- [Docs] Claude chat: if several connected apps fit, it shows them and lets you choose. "Claude doesn't silently default to one over the other." — [Claude help](https://support.claude.com/en/articles/14730684-how-claude-suggests-connected-apps)
- [Docs] Claude Code removes duplicates only when two entries share a name or address. Gmail and Outlook therefore both stay active. — [Claude Code MCP docs](https://code.claude.com/docs/en/mcp)
- [Docs] Anthropic advises putting the service in the tool name (for example `github_`, `slack_`). — [Tool search docs](https://platform.claude.com/docs/en/agents-and-tools/tool-use/tool-search-tool)
- [Grok staff] With several accounts for one connector, each login gets a label you can refer to. It does not strictly limit which account a bot can see. — [Grok forum](https://forum.cursor.com/t/connectors-on-a-per-bot-basis-rather-then-universal-account/169934)

### Inferences
- The MCPHallu comparison groups runs afterwards. Harder tasks may cause both the detours and the failures, so not the whole gap is due to look-alikes.
- With Gmail + Outlook the likely damage is quiet: searching half the mail, checking only one calendar, sending from the wrong address, or saving a second version of a file.
- Fix it in three steps:
  1. Record per function which system leads (mail, calendar, files) in one short instruction.
  2. Block all write tools on the other system.
  3. If both are really needed, say "search both and name the source".

### Gaps
- No test found of Gmail against Outlook, or Drive against SharePoint, in one agent.
- What unattended agents do with two suitable apps is not documented. Showing a choice does not work when nobody is watching.

## Which way of organising works best for two people, now and at larger scale?

### Takeaway
Organise by type of work and by risk, not by app. Use one main agent with on-demand loading, a small set of connections per folder, hard blocks per tool, and separate logins only for the few risky combinations. Add a gateway or more agents only when a concrete trigger occurs.

### Cited Findings
- Tool count alone did not measurably reduce accuracy up to 100, 200 and 738 tools on recent frontier models. — [Koniukhova](https://dev.to/yahhi/how-many-tools-should-an-mcp-server-have-i-measured-5-to-100-in-claude-code-codex-and-gemini-3hap), [arXiv 2612.08227](https://arxiv.org/pdf/2612.08227), [Beskorovainyi](https://dev.to/vladimir_beskorovainyi/mcp-tool-search-does-the-model-pick-the-right-tool-out-of-738-26j9)
- Below about 25 to 28 tools a fixed list is cheaper than searching. [Vendor] — [arXiv 2610.23707](https://arxiv.org/pdf/2610.23707)
- At 200 tools, one agent per service used about a third of the tokens. — [arXiv 2612.08227](https://arxiv.org/pdf/2612.08227)
- Folder-level deny rules in Claude Code are enforced by the software. — [Claude Code permissions](https://code.claude.com/docs/en/permissions)

### Inferences

| Phase | Trigger | Set-up |
|---|---|---|
| **1. Now** | Two people, up to about 10 connectors | One main agent, on-demand loading. One lead system per function. Block send, share and delete. Disconnect what nobody uses, but check first whether it is the only source for some question |
| **2. More types of work** | Different work needs different rights | One folder per type of work, each with its own servers and deny rules. Knowledge in skills. Fixed or outgoing actions through n8n or Zapier as one narrow action |
| **3. Unattended work** | An agent runs without supervision and reads mail or web | A separate agent with its *own login* and fewer rights. Passes on fixed fields only. A person approves what goes out |
| **4. Many agents** | Several AI products on the same connections, a client asking for a log, or more than about 10 own MCP servers | One gateway with one tool set per role (for example reading, sales, administration). Agents get a role, not a list of apps |

- For the "many agents later" worry: define a few **roles with rights** rather than connectors per agent. Ten agents can share three roles, so upkeep grows with the number of roles.
- A simple check every quarter takes about an hour (my estimate): list the connections, remove unused ones, review write rights, and run ten standard requests to see whether the right tool is chosen. Beskorovainyi's article describes a small, safe way to do that last test in Claude Code.

### Gaps
- No study found that compares these set-ups in a very small company. The phase boundaries are judgement based on the evidence above.
