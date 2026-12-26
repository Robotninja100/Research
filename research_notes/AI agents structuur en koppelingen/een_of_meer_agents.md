# One agent with skills/folders, or several specialised agents? (evidence as of 26 December 2026)

## 1. What do the controlled comparisons say about one agent versus several?

### Takeaway
With current top models and a properly tuned single agent, several agents usually give equal or slightly worse quality at higher cost; the exceptions are real but narrow, and one business-task cell and one enterprise-procedure study favour a well-built multi-agent set-up. The quality of the instructions and hand-overs moves the result at least as much as the number of agents.

### Cited Findings

Labels: **[M]** = measured, **[V]** = vendor advice, **[I]** = own inference. "Points" = percentage points.

**a. "What Do Additional Agents Buy?" (Cambridge + Google Cloud AI Research, 17 Dec 2026, preprint v1), read in full**
- [M] Design: the single agent (SAS) and the multi-agent system (MAS) are both optimised from the same starting agent, on the same development tasks and budget. Each MAS workflow is also replayed inside one continuing context, to isolate what separate contexts add. Paired differences, 95% intervals, Holm correction. Models: Claude Sonnet 5 and Gemini 3.8 Flash (new), Sonnet 4.6 and Qwen3-235B (older/weaker). [arXiv 2612.28759](https://arxiv.org/html/2612.28759)
- [M] Most relevant task set is AutomationBench: business tasks across CRM, email and calendar APIs, 300 test tasks. MAS vs SAS: Sonnet 5 33.2 vs 37.5 (−4.3 [−8.0, −0.7]); Sonnet 4.6 26.0 vs 31.8 (−5.8 [−9.2, −2.3]); **Gemini 3.8 Flash 56.0 vs 47.2 (+8.8 [+5.2, +12.5]) in favour of the MAS**. [arXiv 2612.28759](https://arxiv.org/html/2612.28759)
- [M] The Gemini exception is not caused by separate contexts: that same workflow run in one context scored 55.5 vs 56.0, and the selected single agent had overfitted (it scored below its own starting point of 48.5). [arXiv 2612.28759](https://arxiv.org/html/2612.28759)
- [M] Real exception: long document research (BrowseComp-Plus). Separate contexts beat one context for the same workflow by 2.9 to 7.0 points on Sonnet 4.6 and 5, because the single context cut later phases short. Matching compute closed the gap on Sonnet 5 and Gemini. [arXiv 2612.28759](https://arxiv.org/html/2612.28759)
- [M] The benefit of extra agents shrinks with model strength. At 4× budget the MAS gain over simply continuing was +15.8 (Qwen3-235B), +5.4 (Sonnet 4.6), +1.6 not significant (Sonnet 5), −0.3 (Gemini 3.8 Flash). [arXiv 2612.28759](https://arxiv.org/html/2612.28759)
- [M] Cost and time on AutomationBench, SAS vs MAS: Sonnet 5 $0.26 vs $0.35 and 124 vs 167 seconds; Sonnet 4.6 $0.47 vs $1.06 and 170 vs 498 seconds. Parallel MAS did cut the slowest-case (p90) time to 0.65–0.88×. [arXiv 2612.28759](https://arxiv.org/html/2612.28759)
- [M] A strong coordinator with cheap workers (Sonnet 5 + Haiku 4.5) cost 0.39–0.56× but was much less accurate. [arXiv 2612.28759](https://arxiv.org/html/2612.28759)
- [M] Production Claude Code with subagents enabled started a subagent in 0 of 300 SWE-bench Lite runs. [arXiv 2612.28759](https://arxiv.org/html/2612.28759)
- Limits: nine-day-old preprint, no replication and no published critique found; tasks last minutes to an hour; no permissions, no large skill library, no weeks of operation. The abstract's "match or beat every MAS" hides the Gemini business cell. Absolute scores on business tasks are low (best 56%). [arXiv 2612.28759](https://arxiv.org/html/2612.28759)

**b. Amazon + University of Washington, enterprise procedures (7 Nov 2026, preprint), read in full. Closest direct test including skills**
- [M] 13 enterprise procedures (customer service, email intent, business verification, patient intake, etc.), 2,124 tasks per arm, one model (Claude Opus 4.8), simulated tools. [arXiv 2611.12953](https://arxiv.org/html/2611.12953)

| Set-up | Success | Tokens vs baseline | Time vs baseline |
|---|---|---|---|
| Single agent, procedure in prompt | 67.4% | 1× (24.9k) | 1× (24 s) |
| Single agent + good skills | 73.1% | 3.0× | 2.8× |
| Single agent + poor skills | 59.8% | 2.4× | 2.6× |
| Orchestrator v1 (workers get slices) | 58.2% | 1.4× | 2.6× |
| **Orchestrator v2 (workers get full procedure, output checks, one retry)** | **75.6%** | 4.7× | 3.1× |
| Peer "swarm", three variants | 65.4–70.5% | 1.9–2.7× | 4.2–5.8× |

  Source for table: [arXiv 2611.12953](https://arxiv.org/html/2611.12953)
- [M] Only orchestrator v2 significantly beat the baseline (odds ratio 1.72, p=0.007). Its 2.5-point lead over good skills is within noise. [arXiv 2611.12953](https://arxiv.org/html/2611.12953)
- [M] No universal best per procedure: customer service single 88, skills 81, orchestrator 90, swarms 94; email intent 87/91/96/90–91; business verification 39/86/60/57; dangerous goods 92/77/87/91. [arXiv 2611.12953](https://arxiv.org/html/2611.12953)
- [M] Giving workers only their slice of the procedure caused refusals: patient intake went from 13.6% to 98.5% once workers got the full procedure. [arXiv 2611.12953](https://arxiv.org/html/2611.12953)
- Authors' conclusion: single agent is the efficient default, and implementation quality outweighs the single/multi choice. [arXiv 2611.12953](https://arxiv.org/html/2611.12953)
- Limits: one model, one run per task, synthetic tools; every arm is handed the right procedure, so *choosing* among many departments' skills is untested. The paper contradicts itself: body says 13 procedures and 75.6 vs 67.4, conclusion says 12 and 74.4 vs 65.6. [arXiv 2611.12953](https://arxiv.org/html/2611.12953)

**c. "Subagents vs Agent Skills" (Cornell + Microsoft Research, 7 Sept 2026, preprint), text and figures read. Strongest direct evidence against "just load a skill"**
- [M] Same skill packages, either loaded into the main context or run in a fresh subagent context, on 64 SkillsBench tasks. With skills that state clear inputs and outputs, subagent execution wins; with ordinary human-written skills lacking that contract, loading them matches or beats subagents. [arXiv 2609.09233](https://arxiv.org/html/2609.09233)
- [M] The gain depends on model strength. Read off Figure 2/6 (approximate): with 263 distracting skills present, GPT-5.4-mini about 55% loaded vs 71% as subagent; Mistral Large 3.1 about 26% vs 55%; **GPT-5.3-codex about 85% vs 85%; Kimi K2.6 about 80% vs 77%**. With zero distractors GPT-5.4-mini is about 80% vs 82%. [arXiv 2609.09233 PDF](https://arxiv.org/pdf/2609.09233)
- [M] Subagent execution lowers peak context on over 80% of tasks for strong models but uses substantially more total tokens. [arXiv 2609.09233](https://arxiv.org/html/2609.09233)
- Limits: the winning skills were synthesised from successful runs on the same tasks, so absolute scores are flattered; no Claude model was tested as the executing agent. [arXiv 2609.09233](https://arxiv.org/html/2609.09233)

**d. Google Research / DeepMind / MIT, "Towards a Science of Scaling Agent Systems" (v3, 8 Apr 2026), figures checked in full text**
- [M] 260 configurations, 6 benchmarks, matched tokens, models of the GPT-5, Gemini 2.0–2.5 and Claude Sonnet 3.7–4.5 generation. On **workplace tasks (Workbench)** the best multi-agent form gained +5.6% (0.629 → 0.664) and centralised/hybrid lost 1.2%. Efficiency per token fell from 0.466 to 0.074 for the hybrid form. [arXiv 2512.08296v3](https://arxiv.org/html/2512.08296v3)
- [M] Financial analysis gained +80.8% with a coordinator (0.349 → 0.631); sequential planning lost 39–70%. [arXiv 2512.08296v3](https://arxiv.org/html/2512.08296v3)
- [M] The "stop adding agents once a single agent scores about 45%" rule survives the stricter statistics (p=0.004; Holm 0.018). The "more tools → multi-agent is worse" effect does **not** (p=0.205 cluster-robust). The model explains 37% of variance (R²=0.373). [arXiv 2512.08296v3](https://arxiv.org/html/2512.08296v3)
- Limit: prompts were identical, not tuned per architecture, so the finance gain is against an untuned single agent. [arXiv 2512.08296v3](https://arxiv.org/html/2512.08296v3)

**e. MAST, "Why do multi-agent systems fail?" (UC Berkeley, NeurIPS 2025), checked in full text**
- [M] 1,600+ traces, 7 frameworks, 41–86.7% failure, on GPT-4/4o, Claude 3.x and open models of that time. No single-agent baseline, so it is a catalogue of failures, **not a comparison**. Labels come from an LLM annotator. [arXiv 2503.13657v3](https://arxiv.org/html/2503.13657v3)
- [M] ChatDev, a simulated software company with CEO, CTO, programmer and tester, scored 25.0% on 30 small programs; better role prompts gave 34.4%, a new structure with stronger verification 40.6%. The gains are points (+9.4 and +15.6). [arXiv 2503.13657v3](https://arxiv.org/html/2503.13657v3)

**f. Other equal-compute comparisons**
- [M] Stanford (Apr 2026; Qwen3, DeepSeek-R1 distill, Gemini 2.5): single agents match or beat multi-agent on multi-hop reasoning at equal thinking tokens; multi-agent becomes competitive when context use is degraded (abstract read). [arXiv 2604.02460](https://arxiv.org/abs/2604.02460)
- [M] Amazon / UT Austin (Jan 2026): one agent simulating same-model workflows matches them on 7 benchmarks, cheaper through caching (abstract read). [arXiv 2601.12307](https://arxiv.org/abs/2601.12307)
- [M] Salesforce Research (June 2026; GPT-4o, GPT-5, GPT-OSS-120B, Gemini 2.5 Pro): automatically generated multi-agent systems underperform a single model with repeated sampling at up to 10× the cost. **But** expert-designed systems with fixed code orchestration beat the generated ones and did better on a decomposable finance set. [arXiv 2606.13003](https://arxiv.org/abs/2606.13003)
- [M] Compiling multi-agent systems into one agent with skills changed accuracy by −2 to +4% and saved 54% of tokens and 50% of time (Jan 2026; GPT-4o era; only 3–4 skills). Not possible where agents need true parallelism, private information, opposing aims or different models. [arXiv 2601.04748](https://arxiv.org/abs/2601.04748)

### Inferences
- [I] The apparent conflict between the +80.8% finance result (d) and the December result (a) is largely explained by tuning: (d) compared against an untuned single agent. Untuned is, however, how many small companies will actually run.
- [I] Studies (a), (b) and (c) agree on one thing: a separate context is a *tool for a long or noisy task*, not a reason to create a standing department agent. In (c) the "subagent" is literally the same skill folder run in a clean session.
- [I] The claim "one agent is always at least as good" is too strong. "A single agent is the right default; a carefully built multi-agent flow can win a few points at several times the tokens" is what the evidence supports.

### Gaps
- No replication or critique of 2612.28759 yet.
- 2609.09233 prints its main results only in figures; percentages above are read from the chart, about ±2 points.
- The newest models (Sonnet 5.5, Opus 5.5/5.6, Fable 5.x) are absent from all these comparisons.

## 2. What is the strongest case FOR several agents: where, how much gain, at what price?

### Takeaway
The strongest measured cases are wide parallel research, skills run in a clean context on mid-tier or cheap models, and complex high-value procedures with checked hand-overs. "A second agent checks" and "separate agents for access rights" are weaker than usually claimed unless built in a specific way.

### Cited Findings

**a. Context isolation and wide research**
- [M] ArcticSwarm (Snowflake, Nov 2026): 82.6% on BrowseComp-Plus with Qwen3.5-27B, against 48.4% for its single agent and 62.5% for majority voting over single-agent runs at the same token budget. The single agent used 0.05× the tokens. [arXiv 2609.01870](https://arxiv.org/html/2609.01870)
- [M] Long-horizon search study (rev. 25 Oct 2026): with extensive context, models give up or answer uncertainly long before the window is full. Isolation via sub-agent calls was best for the strong model (Qwen3.5-397B) but among the worst methods for the weaker GLM-4.7, where simple trimming with a summary worked better. [arXiv 2606.29718](https://arxiv.org/html/2606.29718)
- [V, internal test] Anthropic's research system (June 2025, Opus 4 generation) scored 90.2% higher than a single agent at about 15× the tokens of a chat. [Anthropic](https://www.anthropic.com/engineering/multi-agent-research-system)

**b. Long-running work**
- [V, small anecdotal test] Anthropic (24 Mar 2026): a planner/builder/checker set-up produced a working app where the solo run's core feature failed, at over 20× the cost. On the stronger Opus 4.6 the checker became "unnecessary overhead" for tasks within the model's own ability and stayed useful at the edge of it. [Anthropic](https://www.anthropic.com/engineering/harness-design-long-running-apps)
- [V] Anthropic (13 Nov 2026): an always-on agent needs inbox, timers, memory, permissions and outbox; the described pattern is one agent run in repeated short sessions with file memory, not a team. [Claude blog](https://claude.com/blog/building-always-on-agents)
- Secondary coverage only: Anthropic ran 1,000 agents on a formal maths proof, one lead and 999 helpers sharing a database and code repository, with a machine checker for each result. [Developers Digest](https://www.developersdigest.tech/blog/lance-martin-1000-claude-agents-fermat-memory-ai-engineer-2026)

**c. A second agent that checks**
- [M] Controlled study, single author, not peer-reviewed (rev. Oct 2026; 30 documents, 150 planted errors): a review in a fresh session scored F1 28.6% vs 21.7% for a second review in the same session (p=0.004), but was **not** significantly better than a single self-review (27.1%, p=0.26). [arXiv 2603.12123](https://arxiv.org/html/2603.12123)
- [M] Follow-up (Oct 2026, 900 sessions): one same-model plus one different-model review finds 56.7% of planted errors, against 42.7% for two same-model reviews (p=.006). A lightweight different model was no better than self-review. About 4 in 10 errors still slipped through. [arXiv 2610.01471](https://arxiv.org/html/2610.01471)
- [V] Cognition (22 Apr 2026): its clean-context code reviewer finds on average 2 bugs per change, about 58% severe. No comparison with self-review published. [Cognition](https://cognition.com/blog/multi-agents-working)
- [M] In MAST, incomplete (8.2%) and incorrect (9.1%) verification are themselves common failure types. [arXiv 2503.13657v3](https://arxiv.org/html/2503.13657v3)

**d. Permissions and security: evidence cuts both ways**
- [M] FinMAS (Vanguard / Toronto, 21 Dec 2026; mainly Claude Sonnet 4; 57 finance tasks): prompt-injection attacks succeeded in 36% of cases on a single agent, 49% star, 55% mesh, **73% on a reader→executor chain**. Splitting reduces how often the attack reaches the executor, but raises obedience from 36% to 85–96%, because the instruction now looks like a colleague's request. [arXiv 2612.35728](https://arxiv.org/html/2612.35728)
- [M] Hard limits work better than splitting: removing the tool the attack needs gave 0% in both forms; marking untrusted text gave 0% on the single agent but still 28–65% in the chain. [arXiv 2612.35728](https://arxiv.org/html/2612.35728)
- [M] Splitting **does** work when only typed fields (numbers, fixed choices), never free text, pass from reader to executor: attack success went from 63% to 0% on calendar scheduling (GPT-4o) with no loss of usefulness (90% → 91%), and from 98.9% to 0% on bug fixing (GPT-5.2) with a real loss (68.3% → 45.0%). [arXiv 2509.25926](https://arxiv.org/html/2509.25926)
- [M] Single agents also misbehave: across 6 models in mock Gmail/Slack/Calendar/Docs/Drive, unsafe actions occurred in 7–33% of cases (Apr 2026), so approval gates are needed whatever the structure. [arXiv 2604.05172](https://arxiv.org/abs/2604.05172)
- [V] Anthropic (22 Oct 2026): rights can be enforced in the tool, so one loop can serve users with different access without a separate agent per permission level. [Claude blog](https://claude.com/blog/building-agents-when-to-fold-subagents-into-your-main-agent-loop)
- [V] Okta: each agent should have its own identity, because shared credentials blur attribution and widen damage (search extract only; sells identity software). [Okta](https://www.okta.com/identity-101/how-to-implement-least-privilege-for-ai-agents/)

**e. Different models per role**
- [M] Mixed model strengths: centralised −12.6 points against a uniformly strong team, decentralised +2.0. [arXiv 2512.08296v3](https://arxiv.org/html/2512.08296v3)
- [V] Cognition: a "smart friend" from another top provider helped; a weak main model asking a strong one did not work reliably. [Cognition](https://cognition.com/blog/multi-agents-working)

**f. Price of multi-agent**
- [M] 1.4–4.7× tokens and 2.6–5.8× time on enterprise procedures. [arXiv 2611.12953](https://arxiv.org/html/2611.12953)
- [V] 3–10× tokens for equivalent tasks (Jan 2026). [Claude blog](https://claude.com/blog/building-multi-agent-systems-when-and-how-to-use-them)

### Inferences
- [I] The earlier rule "make a separate agent for an independent check" should become: "run the check in a fresh session, preferably with a different strong model, and use a hard rule, test or human wherever one exists". That is a step, not a standing colleague.
- [I] The earlier rule "make a separate agent for different access rights" holds only if the separation sits in credentials and tools and the hand-over is structured. Agents passing each other free-text messages can be *less* safe than one agent.
- [I] Organisational reasons (separate teams owning separate agents) barely apply to two people. Identity, logs and being able to switch off one function do apply.

### Gaps
- No study measures weeks or months of office operation in either structure.
- FinMAS used one attack type and an older main model (Sonnet 4).
- The Anthropic post on the 1,000-agent run was not read in the original; secondary sources disagree on run time and tokens.

## 3. What do Anthropic, OpenAI, Google, Microsoft and Cognition recommend now, and did they shift in 2026?

### Takeaway
All five now say start with one agent. Anthropic moved clearly towards one agent with skills during 2026; Cognition moved from "don't" to "yes, in a narrow form"; Google's product guide is friendlier to multi-agent than Google's own research.

### Cited Findings
- **Anthropic, Jan 2026** [V; sells Claude]: start single; go multi for context pollution, parallel work or specialisation. It presented a CRM agent plus marketing agent plus orchestrator as a good example with 40+ tools, while warning to split by context rather than by type of work. [Claude blog, 23 Jan 2026](https://claude.com/blog/building-multi-agent-systems-when-and-how-to-use-them)
- **Anthropic, Oct 2026** [V]: fold domain subagents into skills. A single agent with skills "frequently outperformed" on quality, often at lower cost and delay. It calls domain subagents a "copy of their org chart (Conway's law at work)". Keep subagents for measured context bloat, parallel work and conflicting instructions; it still calls them effective for verification and modular permissions. No data published, and in its own test the folded version broke a passing process in 1 of 2 runs. [Claude blog, 22 Oct 2026](https://claude.com/blog/building-agents-when-to-fold-subagents-into-your-main-agent-loop)
- **Anthropic product docs** [V]: agent teams are experimental and off by default; "for routine tasks, a single session is more cost-effective"; use teams for research, review and new feature work, starting with 3–5 members. [Claude Code docs](https://code.claude.com/docs/en/agent-teams.md)
- **OpenAI** [V; sells models, Codex]: "maximize a single agent's capabilities first"; split on complex branching or tool overload. Some agents handle more than 15 distinct tools, others struggle with fewer than 10 overlapping ones. [OpenAI guide](https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/)
- **OpenAI Codex** [V]: subagents since March 2026 for read-heavy parallel work; caution with parallel writing; more tokens. [Codex docs](https://developers.openai.com/codex/concepts/subagents.md)
- **OpenAI harness post** [V]: give the agent "a map, not a 1,000-page instruction manual": a short index file of about 100 lines pointing to documents. [OpenAI](https://openai.com/index/harness-engineering/)
- **Google Cloud** [V; sells agent platform]: start single, but consider multi-agent once there are "several distinct responsibilities", because delegating to specialised agents can improve resilience and performance (reviewed 28 May 2026). [Google Cloud](https://docs.cloud.google.com/architecture/choose-design-pattern-agentic-ai-system)
- **Microsoft** [V; sells Foundry, Copilot Studio]: use the lowest level of complexity; a single agent with tools is "often the right default for enterprise use cases"; go multi for cross-domain problems, distinct security boundaries or parallel specialisation. [Azure Architecture Center](https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/ai-agent-design-patterns)
- **Microsoft decision framework** [V]: "Start single; go multi-agent only for hard security/compliance boundaries, distinct owning teams, or planned modular growth." [Microsoft AI Decision Framework](https://microsoft.github.io/Microsoft-AI-Decision-Framework/docs/quick-reference.html)
- **Cognition** [V; sells Devin]: from "Don't Build Multi-Agents" (June 2025) to (22 Apr 2026) multi-agent works best when "writes stay single-threaded and the additional agents contribute intelligence rather than actions". A manager with child agents exists in the product, with known communication problems. Free swarms are "mostly a distraction". [Cognition](https://cognition.com/blog/multi-agents-working)

### Inferences
- [I] The convergence on "start single" is meaningful, because extra agents consume more tokens and so earn these vendors more. But skills also tie users to a vendor's product, so Anthropic's October advice is not neutral either.
- [I] The user's doubt is understandable: Anthropic itself showed department-style agents as a good example in January and argued against them in October.

### Gaps
- Microsoft's dedicated "single agent or multiple agents" page now returns different content, so its fuller wording could not be confirmed.
- No vendor published data behind its general recommendation.

## 4. How many skills or instruction sets can one agent handle?

### Takeaway
Current top models start choosing noticeably worse somewhere between about 50 and 200 visible skills, weaker models from about 25, and similar-sounding skills cause trouble much earlier. Automatic choice is unreliable even in small libraries, so calling a skill by name matters more than the total.

### Cited Findings

**Selection accuracy as the library grows**
- [M] SkillCoach (July 2026): number of distracting skills at which selection F1 has dropped 0.10 from the clean start: DeepSeek V4 Flash 26–27, Gemini 3.1 Pro 45–46, GPT-5.5 55–56, **Claude Opus 4.7 194–195**. [arXiv 2607.01874](https://arxiv.org/abs/2607.01874)
- [M] Similarity matters more than count: with 50 distractors, unrelated vs very similar skills gives F1 0.84 vs 0.59 (GPT-5.5) and 0.87 vs 0.71 (Opus 4.7). [arXiv 2607.01874](https://arxiv.org/abs/2607.01874)
- [M] Scaling laws of skills (May 2026; 15 models, 1,141 real skills): library size at which routing accuracy falls to 80%: Opus 4.6 96, Sonnet 4.6 50, Gemini 3.1 Pro 31, GPT-5.4-mini 183, GPT-5.4 1,246 (extrapolated past the tested 500). Accuracy falls with the logarithm of library size. [arXiv 2605.16508](https://arxiv.org/abs/2605.16508)
- [M] Vague, over-general skills attract requests that belong elsewhere. At 150 skills, rewriting boundaries raised accuracy from 71.3% to 84.1%, and removing the abstract ones to 91.7%. Authors work for a company active in this field. [arXiv 2605.16508](https://arxiv.org/abs/2605.16508)
- [M] Older models (GPT-4o era, Jan 2026): above 90% up to about 20 skills, declining after 30, about 20% at 200. A two-level menu (category, then skill) recovered 37–40 points on GPT-4o-mini and 9–10 on GPT-4o at 60+ skills. [arXiv 2601.04748](https://arxiv.org/abs/2601.04748)

**Conflict to note:** GPT-5.5 weakens at about 55 in one study, GPT-5.4 only at an extrapolated 1,246 in another. They use different metrics (multi-skill F1 vs single choice) and different skill sets. Treat the numbers as ranges, not limits.

**From choosing to finishing the job**
- [M] "Skills in the wild" (Apr 2026, Opus 4.6 in Claude Code): pass rate 55.4% when the right skills are force-loaded, 51.2% when the agent chooses, 43.5% with distractors, 35.4% without skills. All needed skills were loaded in only 49% of runs, 31% with distractors. [arXiv 2604.04323](https://arxiv.org/abs/2604.04323)
- [M] With 5 distractors, final success fell from 88% to 80% on Opus 4.7 and from 80% to 76% on GPT-5.5; without skills 18% and 24%. [arXiv 2607.01874](https://arxiv.org/abs/2607.01874)
- [M] With 263 distracting skills and clearly specified skills, GPT-5.3-codex barely changed (about 85%), GPT-5.4-mini fell from about 80% to 55%. Running the skill in its own context limited the fall to about 71%. [arXiv 2609.09233 PDF](https://arxiv.org/pdf/2609.09233)
- [M] SkillsBench (June 2026; 18 configurations): curated skills raise pass rate from 33.9% to 50.5%; office and white-collar tasks 40.5% → 53.0% (only 14 tasks). Two or three skills per task help most (+19.0 points), four or more less (+10.1). [arXiv 2602.12670](https://arxiv.org/abs/2602.12670)

**Number of instructions in one context**
- [M] IFScale (July 2025): best model followed 68.9% of 500 simultaneous instructions. [arXiv 2507.11538](https://arxiv.org/abs/2507.11538)
- [M, vendor rerun, not peer-reviewed, only tests whether keywords are included] May 2026: current top models reach 100% at 500, with a ceiling around 2,000; Opus 4.7 about half at 5,000. [Arize](https://arize.com/blog/llm-instruction-following-benchmark-2026/)

**Product limits**
- [V, documentation] Claude Code reserves 1% of the context window for the skill list and drops descriptions of the least-used skills first when it overflows; description plus "when to use" is cut at 1,536 characters; advice is under 500 lines per SKILL.md. `context: fork` runs a skill in its own subagent. [Claude Code docs](https://code.claude.com/docs/en/skills)

### Inferences
- [I] Planning ranges for "skills visible at the same time": up to about 20–30 clearly different skills is safe on current top models; from about 50 test and prune; from about 100 use a two-level menu or show each session only its own set.
- [I] Splitting into department agents does not remove the choice problem; it moves it to the router that picks the department. A two-level menu gives the same effect without agents passing messages.
- [I] Instruction count is no longer the binding limit for normal office use; vague or overlapping instructions are.

### Gaps
- Sonnet 5.x, Opus 5.x, Fable 5.x and GPT-6-class models have no published selection curve that I found.
- No measurement combines many skills with many connected apps at once.

## 5. Is a copy of the human org chart measurably worse, or only an opinion?

### Takeaway
It is supported indirectly, not proven: nobody has tested "department agents" against "one agent with department folders" in the same company. Measured evidence shows hand-over losses, no benefit from job titles and a cost for manager layers, while one study on small models favours a company-style hierarchy.

### Cited Findings

**Against the org chart**
- [M] EntCollabBench (May 2026): simulated company, 11 role agents in 6 departments with separated permissions, 300 tasks. Best model 62.0%, Claude Sonnet 4.6 52.7%, GPT-5.4 42.3%. Sonnet 4.6 completed 69% of role-level multi-step subtasks but only 50% of the full tasks. The main bottleneck was routing, passing context and coordination, not tool use. **No single-agent baseline.** [arXiv 2605.08761](https://arxiv.org/html/2605.08761)
- [M] Leiden University (Oct 2026; 43 paired business reports, five models): flat teams beat teams with a manager who can reject work, on usefulness (d=0.42, p=0.009) and clarity (d=0.34, p=0.030). The manager version used 51.5% more tokens, took 34.3% longer and hedged 53% more. Scored by LLM judges; a human check of 20 pairs was inconclusive. [arXiv 2609.14767](https://arxiv.org/html/2609.14767v2)
- [M] Role labels add nothing: all agents named "assistant" 54.4% vs expert roles 53.4%. [arXiv 2606.13003](https://arxiv.org/abs/2606.13003)
- [M] Expert personas gave no consistent accuracy gain on six models (Wharton, Dec 2025; search summary only). [arXiv 2512.05858](https://arxiv.org/abs/2512.05858)
- [M] 25,000 synthetic tasks, 8 models (single author, Mar 2026): agents choosing their own role in a fixed order beat a central coordinator by 14%; growing from 64 to 256 agents gave no quality gain at 4.6× the cost. The pattern reversed for weak models. No single-agent baseline. [arXiv 2603.28990](https://arxiv.org/html/2603.28990v1)
- [V] Anthropic (Oct 2026): observed a company with about a dozen specialist subagents that got inconsistent brand voice and slower answers. No data. [Claude blog](https://claude.com/blog/building-agents-when-to-fold-subagents-into-your-main-agent-loop)

**For the org chart**
- [M] OrgAgent (Apr 2026; GPT-5 mini, GPT-OSS-120B, Llama-3.1-8B): a company-style hierarchy generally beat both flat teams and a single agent on two reading/question-answering sets, using far fewer tokens than flat teams. Much of the gain came from declining unanswerable questions, which the single agent never did. The single agent was not tuned, and gains were limited on multiple-choice tests. [arXiv 2604.01020](https://arxiv.org/html/2604.01020)
- [M] In the Amazon study a coordinator with workers was the best arm, but the workers were split by procedure step and each held the full procedure, not by department. [arXiv 2611.12953](https://arxiv.org/html/2611.12953)

### Inferences
- [I] "Org-chart agents are measurably worse" is too strong. Correct wording: "there is measured evidence that hand-overs lose work, that job titles do not help and that manager layers cost more; the direct comparison has not been done".
- [I] Departments remain useful as a way for *people* to find, own and maintain instructions. That is what folders do. The harm starts when a customer request has to travel between agents.

### Gaps
- The direct experiment (same company, same tasks: department folders vs department agents) does not exist in anything I found.
- Consistency of tone, maintenance effort and founder oversight are not measured in any study.

## 6. Which results apply to a two-person company with ordinary office work?

### Takeaway
Use the business-task and skills studies; discount the coding, web-puzzle and maths results. Even the applicable studies show only about 35–75% success on demanding tasks, so human approval matters more than the structure chosen.

### Cited Findings

| Applies well | Why |
|---|---|
| [Amazon enterprise procedures](https://arxiv.org/html/2611.12953) | Customer service, email sorting, verification; includes skills |
| [AutomationBench in 2612.28759](https://arxiv.org/html/2612.28759) | CRM, email, calendar; Sonnet 5 generation |
| [Workbench in 2512.08296](https://arxiv.org/html/2512.08296v3) | Workplace tasks, though older models |
| [Skills in the wild](https://arxiv.org/abs/2604.04323), [SkillCoach](https://arxiv.org/abs/2607.01874), [SkillsBench](https://arxiv.org/abs/2602.12670) | Show what happens as the folder library grows |
| [ClawsBench](https://arxiv.org/abs/2604.05172), [FinMAS](https://arxiv.org/html/2612.35728) | Real app types and injection risk |

| Applies partly or poorly | Why |
|---|---|
| [ArcticSwarm](https://arxiv.org/html/2609.01870), [context rot in search](https://arxiv.org/html/2606.29718) | Only for deep research jobs |
| [Anthropic app-building harness](https://www.anthropic.com/engineering/harness-design-long-running-apps), [Cognition](https://cognition.com/blog/multi-agents-working) | Software building with automatic tests |
| [MAST](https://arxiv.org/html/2503.13657v3) | Models of 2024–early 2025, no baseline |
| [OrgAgent](https://arxiv.org/html/2604.01020), [2603.28990](https://arxiv.org/html/2603.28990v1) | Quiz-type or synthetic tasks |

- [V] Microsoft's reasons for multi-agent include "distinct owning teams" and "planned modular growth". [Microsoft](https://microsoft.github.io/Microsoft-AI-Decision-Framework/docs/quick-reference.html)

### Inferences
- [I] Per function, for this company: **sales, support, marketing text, operations**: one agent with folders, started per job in a fresh session. **Deep market or prospect research**: temporary parallel helpers are justified. **Finance and anything that pays, sends or deletes**: separate restricted access plus human approval. **Reading outside email or web pages**: no direct power to act; hand over fixed fields only. **Creative**: a different model or tool may be needed, which is a tool choice rather than a department agent.
- [I] "Distinct owning teams" does not apply to two people. "Planned growth" is a weak reason: folders written with clear inputs and outputs can later be run as separate agents without rewriting, as 2609.09233 shows by running the same packages both ways.
- [I] A **middle form** fits the wish for "many agents": several named starting points (sales, support, finance), each with its own schedule, visible tools and folders, sharing one company base and **not chatting with each other**. To the user these look like separate agents; technically each is a separate session of the same agent. This avoids the hand-over losses while keeping the tool list short.

### Gaps
- No study of companies under ten people.
- Dutch-language performance is not tested in these comparisons.

## 7. Verdict: when one, when several, and where does it flip?

### Takeaway
The earlier advice holds as a default but needs four corrections. The flip is not at a number of departments or tasks; it is triggered by how many similar skills are visible at once, by measured failure of one agent on a job, and by hard access boundaries.

### Cited Findings

**What survives**
- One agent with good skills is within noise of the best multi-agent form, at lower token cost (73.1% at 3.0× vs 75.6% at 4.7×). [arXiv 2611.12953](https://arxiv.org/html/2611.12953)
- On two of three models, a tuned single agent beat multi-agent on business tasks. [arXiv 2612.28759](https://arxiv.org/html/2612.28759)

**What needs correcting**
1. **Folders are not automatically better.** Poor skills scored 59.8%, below no skills at all (67.4%). [arXiv 2611.12953](https://arxiv.org/html/2611.12953)
2. **"Independent check" does not require a standing agent.** Fresh session plus a different strong model is what measurably helps. [arXiv 2610.01471](https://arxiv.org/html/2610.01471)
3. **"Different access rights" only works with hard limits.** A naive reader→executor chain doubled attack success (36% → 73%). [arXiv 2612.35728](https://arxiv.org/html/2612.35728) Fixed-field hand-over brought it to 0%. [arXiv 2509.25926](https://arxiv.org/html/2509.25926)
4. **Missing reason: a clean context.** On mid-tier models with a large library, running the skill separately gave about 71% vs 55%; on top models no difference. [arXiv 2609.09233 PDF](https://arxiv.org/pdf/2609.09233)

**Where it flips**

| Signal | One agent + folders | Change to | Basis |
|---|---|---|---|
| Visible skills | up to ~20–30 distinct | ~50+: prune, sharpen; ~100+: two-level menu or a set per starting point | [2607.01874](https://arxiv.org/abs/2607.01874), [2605.16508](https://arxiv.org/abs/2605.16508) |
| Single-agent score on own test cases | above ~45% | below ~45% **and** splittable into parallel parts: try several agents | [2512.08296](https://arxiv.org/html/2512.08296v3) |
| Job produces lots of noise (long research, many documents) | short jobs | temporary helpers with their own context | [2606.29718](https://arxiv.org/html/2606.29718), [2612.28759](https://arxiv.org/html/2612.28759) |
| Cheap or mid-tier model | top model | run skills as separate sessions | [2609.09233](https://arxiv.org/html/2609.09233) |
| Reads untrusted text and can act | approval per action | split with fixed fields and separate credentials | [2509.25926](https://arxiv.org/html/2509.25926) |
| High-value procedure with many branches | simple procedure | coordinator + workers that each get the full procedure, if 4.7× tokens is acceptable | [2611.12953](https://arxiv.org/html/2611.12953) |

### Inferences
- [I] **Verdict:** for this company now: one shared base with department folders, run as several separately started sessions that each see only their own tools and skills; temporary helpers for research; hard-limited access for money, sending and untrusted input. Do not build department agents that hand work to each other.
- [I] **Rewritten rule:** "Departments are folders. Start each job clean, with only that job's folder and tools. Make something truly separate only for (a) a hard access boundary, (b) parallel or noisy work, or (c) a job where a test on your own cases shows separate wins by enough to pay for itself."
- [I] **Decision test:** take 10–20 real past cases per job, run both forms, and split only if the gain is clear. With only 20 cases, even a difference of 25–30 points can be luck (own estimate), so treat it as a screening test and prefer the simpler form when in doubt.
- [I] **Confidence:** high that department agents chatting with each other are a poor starting point; moderate that one agent with folders is best for ordinary office work; low on exact skill thresholds, which move with each model generation.
- [I] **What would change this verdict:** a direct field comparison showing department agents ahead, an independent failure to replicate 2612.28759, or a company size at which different people own different functions.

### Gaps
- No direct test of the exact choice; the verdict combines several partial studies.
- Most studies are preprints from 2026, several by parties selling agents or models.
- Thresholds are for models up to Opus 4.7, GPT-5.5 and Sonnet 5; newer ones may shift them upward.
