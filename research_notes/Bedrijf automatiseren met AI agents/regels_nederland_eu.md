# Dutch and EU rules for running a small company largely with AI agents (state: 26 December 2026)

*Background information, not legal advice. Status labels: **[in force]**, **[adopted, not yet applicable]**, **[proposal]**, **[guidance]**. "(secondary)" means the point rests on a secondary source or a search extract and the official text was not read. Dutch quotes are original; English explanations are mine.*

## Per department: what is allowed, what needs a human, what must be arranged first?

### Takeaway
Agents may prepare almost everything. No rule found forbids an AI-run back office as such. The hard limits are at the edges: unsolicited outreach, telling people they talk to AI, personal data in US tools without the right contracts, and anything that binds the company, pays money or decides about a person.

### Cited Findings
The table condenses the sections below; the full quotes and dates are there.

| Department | Agents may do | A human must do or approve | Arrange first |
|---|---|---|---|
| **Marketing** | Draft, plan and publish own-channel content; research | Editorial check on texts about matters of public interest if you want to skip the AI label ([Commission](https://digital-strategy.ec.europa.eu/en/policies/guidelines-ai-transparency-obligations)); LinkedIn actions, because AI agents that automate activity there are banned ([LinkedIn](https://www.linkedin.com/help/linkedin/answer/a1341387)) | Named editor; consent record for email marketing ([KVK](https://www.kvk.nl/over-kvk/direct-marketing-en-regelgeving/)) |
| **Creative** | Generate images, video and copy | Check whether an image is a deepfake or makes a product look better than it is ([Bird & Bird](https://www.twobirds.com/en/insights/2026/european-commission-adopts-final-guidelines-on-ai-act-article-50-transparency-obligations-first-impr)) | Labelling routine; a contract line on who labels, agency or client |
| **Sales** | Research, CRM updates, drafts, replies to inbound requests | Cold calls to companies with legal personality; sending offers | Consent evidence, opt-out list, permitted-target check ([Tw art. 11.7](https://wetten.overheid.nl/BWBR0009950/2026-08-15/#Hoofdstuk11_Paragraaf11.1_Artikel11.7)) |
| **Support / first contact** | Answer questions, collect information, book appointments | Escalation, complaints, promises, exceptions ([ACM/AP draft guideline](https://www.acm.nl/system/files/documents/acm-ap-leidraad-chatbots-voor-burger-klantcontact.pdf)) | AI notice at the start, route to a person, logs, DPIA check, privacy notice |
| **Operations / second brain** | Search, summarise, draft and file, on data you may use | Access rights, deletion, production changes, new plug-ins | Data map, processor agreements, client permission for sub-processors ([AP](https://autoriteitpersoonsgegevens.nl/themas/basis-avg/avg-algemeen/verwerkersovereenkomst)) |
| **Finance** | Read the books, categorise, draft invoices, flag anomalies | Approve bookings, send invoices, file VAT, release payments; the entrepreneur stays responsible for the return ([Belastingdienst](https://belastingdienst.nl/wps/wcm/connect/nl/ondernemers/content/gemakkelijk-administreren-aangifte-doen-en-betalen)) | Read-only connection first; accountant agrees the workflow; 7-year archive outside the agent |
| **HR, if ever** | Administrative drafts | Any selection or assessment of people; recruitment AI is in the high-risk list ([Annex III](https://artificialintelligenceact.eu/annex/3/)) | Lawyer first |

- The Grok Bot terms contractually require human review for exactly these edge cases: "Customer will use appropriate human review before permitting Agentic Actions, including those involving external communications, financial transactions, data deletion, permission changes, production systems, legal commitments, or material effects on third parties" [xAI Grok Bot Terms](https://x.ai/legal/grok-bot-terms).
- The AP tells organisations not to run OpenClaw-type agents on systems with access codes, bookkeeping, customer files or personnel data [AP, 12 Feb 2026](https://www.autoriteitpersoonsgegevens.nl/actueel/ap-waarschuwt-voor-grote-beveiligingsrisicos-bij-ai-agents-zoals-openclaw).

### Inferences
- A workable house rule: **agents draft and read; a person sends, signs, pays, deletes and decides about people.** Loosen this per task, starting with low-risk replies to inbound questions.
- Suggested order before going live: (1) data map and register of processing; (2) vendor DPAs and transfer check; (3) client contract addendum; (4) AI notice and human route on every bot; (5) approval gates; (6) insurer confirmation; (7) DPIA for the client-facing bot and for the memory layer.
- **Lawyer:** client contract and sub-processor clause, general terms for bot statements, outbound AI voice, and whether Grok Bot may be client-facing. **Accountant:** booking and VAT workflow, retention, authorisations.

### Gaps
- No official Dutch guidance was found that covers a company run mainly by agents as a whole; this table combines separate regimes.
- No Dutch guidance was found that sets a monetary or risk threshold for human approval.

## What does the EU AI Act require now, after the digital omnibus, and who supervises it in the Netherlands?

### Takeaway
For a small deployer two duties matter today: support AI literacy (art. 4) and be transparent (art. 50, since 2 August 2026). The high-risk rules moved to December 2027 and August 2028. Dutch supervisors are proposed but were not yet formally designated according to the latest sources found.

### Cited Findings
**What changed**
- **[in force]** Regulation (EU) 2026/1744 (Digital Omnibus on AI) of 8 July 2026 was published on 24 July 2026 and entered into force on the third day after publication [EUR-Lex](https://eur-lex.europa.eu/eli/reg/2026/1744/oj/eng).
- Per recital 40, the high-risk rules apply from **2 December 2027** for Annex III uses and **2 August 2028** for AI in regulated products (Annex I) [EUR-Lex](https://eur-lex.europa.eu/eli/reg/2026/1744/oj/eng).
- Annex III includes AI for "recruitment or selection of natural persons" and AI that evaluates the creditworthiness of natural persons [Annex III](https://artificialintelligenceact.eu/annex/3/). The other headings cover areas such as education, essential services, law enforcement and migration; marketing, bookkeeping and ordinary customer contact are not listed as such [Annex III](https://artificialintelligenceact.eu/annex/3/).

**AI literacy (art. 4) [in force]**
- New wording: "Providers and deployers of AI systems shall take measures to support the development of AI literacy of their staff and other persons dealing with the operation and use of AI systems on their behalf…" The article adds that it "does not require providers or deployers to guarantee any specific level of AI literacy of any individual" [EUR-Lex](https://eur-lex.europa.eu/eli/reg/2026/1744/oj/eng).

**Transparency (art. 50) [in force since 2 August 2026]**
- Providers must design systems so that people are told they interact with AI, and must add machine-readable marks to generated content. Deployers must disclose deepfakes and "Text publications on matters of public interest without human review or editorial control" [European Commission, updated 1 Dec 2026](https://digital-strategy.ec.europa.eu/en/policies/guidelines-ai-transparency-obligations).
- Providers with generative systems on the market before 2 August 2026 got four extra months for the marking duty (recital 38) [EUR-Lex](https://eur-lex.europa.eu/eli/reg/2026/1744/oj/eng). That ended on 2 December 2026 (secondary) [Beri](https://www.beri.net/article/eu-ai-act-article-50-2-marking-deadline-december-2-2026-legacy-generative-ai-systems-provider-vs-deployer-watermark-metadata-code-of-practice).
- **[guidance, non-binding]** The Commission guidelines are referenced as C(2026) 5054 final, 20 July 2026 [Regulation-AI.eu](https://www.regulation-ai.eu/en/transparency-obligations/guidelines/). What they say, according to law firms:
  - AI agents "must be designed and developed to disclose their artificial nature and the identity of the person on whose behalf they are acting" [Orrick, 14 Aug 2026](https://www.orrick.com/en/Insights/2026/08/EU-AI-Act-Transparency-OBLIGATIONS-for-AI-Generated-Content-Article-50).
  - AI-written replies must be disclosed unless "'properly' reviewed and sent by a human as the recipient's main interlocutor". A notice only in terms and conditions or a menu is not enough. Agent-to-agent back-end traffic is out of scope [Orrick](https://www.orrick.com/en/Insights/2026/08/EU-AI-Act-Transparency-OBLIGATIONS-for-AI-Generated-Content-Article-50).
  - Advertising copy needs no AI label unless it informs the public on matters of public interest, such as health or sustainability claims. The human-review exception needs a real review plus editorial responsibility [Orrick](https://www.orrick.com/en/Insights/2026/08/EU-AI-Act-Transparency-OBLIGATIONS-for-AI-Generated-Content-Article-50).
  - If a client only commissions work and does not control the AI use, "the obligation sits with the agency". A real product on an AI background is fine if not misleading. An AI image that makes the product look better than reality is a deepfake, and photorealistic invented people can also count [Bird & Bird, 22 Jul 2026](https://www.twobirds.com/en/insights/2026/european-commission-adopts-final-guidelines-on-ai-act-article-50-transparency-obligations-first-impr).

**Dutch chatbot guideline [guidance, consultation version of 30 November 2026]**
- ACM and AP: "Bedrijven en overheidsorganisaties die chatbots inzetten, zijn verantwoordelijk voor de output van de chatbot" and "Er moet daarom altijd een escalatieroute naar een medewerker aanwezig zijn" [ACM/AP](https://www.acm.nl/system/files/documents/acm-ap-leidraad-chatbots-voor-burger-klantcontact.pdf).
- "Dit gesprek wordt gevoerd met een chatbot" is clear. "Virtuele assistent", "digitale specialist" and "slimme assistent" are not. Avoid human names, avatars and "typt…". Voicebots say it aloud at the start and repeat it in longer calls [ACM/AP](https://www.acm.nl/system/files/documents/acm-ap-leidraad-chatbots-voor-burger-klantcontact.pdf).
- The guideline treats an organisation that has a chatbot developed under its own name, also for its own use, as a *provider*. It is aimed at citizens and consumers, not at B2B contact [ACM/AP](https://www.acm.nl/system/files/documents/acm-ap-leidraad-chatbots-voor-burger-klantcontact.pdf).

**Supervision in the Netherlands**
- **[proposal]** The bill (Uitvoeringswet AI-verordening) went into consultation on 20 April 2026: ten market surveillance authorities, with the AP responsible for transparency duties and the AP and RDI coordinating [Stibbe](https://www.stibbe.com/nl/publications-and-insights/nederlands-voorstel-voor-ai-toezicht-hybride-samenwerking-tussen).
- In October 2026 the AP was still "beoogd markttoezichthouder op AI, maar nog niet aangewezen" [Dutch IT Channel, 13 Oct 2026](https://www.dutchitchannel.nl/news/762460/ap-zet-volgende-stap-in-toezicht-op-ai). The 30 November guideline still says "beoogd" [ACM/AP](https://www.acm.nl/system/files/documents/acm-ap-leidraad-chatbots-voor-burger-klantcontact.pdf).

### Inferences
- The missing designation does not suspend the duties: the Regulation applies directly, and the AP (GDPR) and ACM (consumer law) already have powers in their own fields.
- An agency that builds bots under its own name is probably a *provider* for those bots, not only a deployer. The design duty in art. 50(1) then lies with the agency.
- B2B chat also needs the AI notice, because art. 50 protects natural persons in general. The ACM/AP design advice is a sensible standard even though it targets consumers.
- Minimum file for two people: a list of AI systems, who does what, a short training note per person, and a labelling rule.

### Gaps
- The amended tables in arts 111 and 113 could not be read in the fetched text; the dates rest on the recitals and secondary sources.
- Secondary sources disagree on the formal adoption of the guidelines, and one search extract mentions a later version, C(2026) 7702 final of 5 November 2026. Not verified.
- NOS reported that existing AI phone systems have until 2 December to identify themselves [NOS, 2 Aug 2026](https://nos.nl/artikel/2625224-geen-twijfel-ai-telefonist-moet-zich-voortaan-direct-prijsgeven). The Regulation's recital ties that transition to content marking only. The date has passed either way.
- No evidence was found that the Dutch bill reached the Tweede Kamer by December 2026.

## What does the GDPR/AVG require when client and personal data flow through agents, and how do the vendors compare?

### Takeaway
It is possible, but only with a processor agreement in every link, prior client permission for sub-processors, a transfer basis for the US, and working deletion. As documented, xAI is the hardest fit: its DPA allows personal data only through its zero-data-retention API.

### Cited Findings
**Core duties [in force]**
- A processor agreement is mandatory (art. 28(3)). "De verwerker schakelt geen subverwerker(s) in zonder uw voorafgaande schriftelijke toestemming." The processor passes on the same duties and stays fully liable for its sub-processors [AP](https://autoriteitpersoonsgegevens.nl/themas/basis-avg/avg-algemeen/verwerkersovereenkomst).
- Permission may be "prior specific or general written authorisation". With general permission the processor must announce changes so the client can object [GDPR art. 28](https://gdpr-info.eu/art-28-gdpr/).
- A DPIA is needed when high risk is likely; the rule of thumb is two or more of nine criteria, including new technology, linked datasets and sensitive data. You must be able to justify skipping it [AP](https://www.autoriteitpersoonsgegevens.nl/themas/basis-avg/praktisch-avg/data-protection-impact-assessment-dpia).
- Art. 22 gives people the right not to be subject to a decision "based solely on automated processing" with legal or similarly significant effects [GDPR art. 22](https://gdpr-info.eu/art-22-gdpr/). The AP adds: "Hoe minder tijd een medewerker heeft, hoe minder betekenisvol de menselijke tussenkomst zal zijn" [AP checklist, July 2026](https://autoriteitpersoonsgegevens.nl/system/files?file=2026-07/Hulpmiddel%20generatieve%20AI%20en%20de%20AVG_Autoriteit%20Persoonsgegevens.pdf).
- Requests, including erasure, must be answered within one month, extendable by two months for complex cases, and recipients must be informed where needed [EDPB SME guide](https://www.edpb.europa.eu/sme/be-compliant/respect-individuals-rights_nl).

**What the AP says about AI and agents [guidance]**
- On OpenClaw and similar agents: "De AP roept gebruikers en organisaties op om OpenClaw en vergelijkbare AI-agents niet te gebruiken op systemen met privacygevoelige of vertrouwelijke gegevens. Denk bijvoorbeeld aan toegangscodes, boekhouding, klantbestanden, personeelsgegevens, privédocumenten of identiteitsbewijzen." Running locally "betekent niet automatisch dat het systeem veilig is", and about a fifth of plug-ins contained malware [AP, 12 Feb 2026](https://www.autoriteitpersoonsgegevens.nl/actueel/ap-waarschuwt-voor-grote-beveiligingsrisicos-bij-ai-agents-zoals-openclaw).
- On memory: "Persoonsgegevens bewaren omdat dat 'handig' is voor de werking van een generatief AI-systeem, is bijvoorbeeld al snel onrechtmatig." You need insight into and control over storage places and retention, including metadata and telemetry, even if the vendor is unclear [AP checklist](https://autoriteitpersoonsgegevens.nl/system/files?file=2026-07/Hulpmiddel%20generatieve%20AI%20en%20de%20AVG_Autoriteit%20Persoonsgegevens.pdf).
- First examine whether generative AI can be used without personal data [AP, 13 Jul 2026](https://www.autoriteitpersoonsgegevens.nl/actueel/ap-helpt-ontwikkelaars-en-organisaties-met-nieuwe-avg-richtlijnen-voor-generatieve-ai).
- The AP found that a municipality's planned Microsoft 365 Copilot use "inbreuk zou maken op de AVG" unless measures were taken. If a vendor does not cooperate, it must be made to or cannot be used [AP advice Haarlemmermeer](https://autoriteitpersoonsgegevens.nl/system/files?file=2026-07/Voorafgaande%20raadpleging%20advies%20Copilot%20gemeente%20Haarlemmermeer.pdf).
- Entering personal data in an AI chatbot against company policy can be a data breach; where policy allows it, it is "geen datalek, maar vaak niet wettelijk toegestaan" [AP, 6 Aug 2024](https://www.autoriteitpersoonsgegevens.nl/actueel/let-op-gebruik-ai-chatbot-kan-leiden-tot-datalekken).

**US transfers**
- **[in force, contested]** The EU-US Data Privacy Framework still stands. The appeal in Latombe is pending (C-703/25 P) (secondary) [EUR-Lex notice](https://eur-lex.europa.eu/eli/C/2025/6610/oj/eng). After the US Supreme Court ruling in Trump v. Slaughter, the EDPB chair asked the Commission on 31 July 2026 to "closely assess" the consequences; standard contractual clauses (SCCs) remain an alternative [IAPP, 3 Aug 2026](https://iapp.org/news/a/edpb-requests-review-of-eu-us-data-privacy-framework-following-trump-v-slaughter).
- **[proposal]** The GDPR part of the digital omnibus is not law. The Council has a position, Parliament did not yet at the time of the source (secondary) [IAPP](https://iapp.org/news/a/eu-member-states-finalize-digital-omnibus-negotiating-stance).

**Vendor comparison (documents read December 2026)**

| Vendor | DPA and contract party | Training on business data | Storage / EU option | Watch out |
|---|---|---|---|---|
| **xAI**, now SpaceX Super Intelligence LLC | [DPA effective 22 Sep 2026](https://x.ai/legal/data-processing-addendum), SCCs; [US LLC](https://x.ai/legal/enterprise/faq) | [No, unless you opt in, e.g. for credits](https://x.ai/legal/enterprise/faq) | [30 days by default; global endpoint "does not guarantee a processing region"](https://docs.x.ai/developers/faq/security); [sub-processors listed in the US, one affiliate in the UK](https://spacexsi.com/legal/subprocessor-list) | Personal data only via the ZDR API |
| **Anthropic** | [DPA included; EEA customers contract with Anthropic Ireland](https://www.anthropic.com/legal/commercial-terms); [not for consumer plans](https://privacy.claude.com/en/articles/7996862) | ["may not train models on Customer Content"](https://www.anthropic.com/legal/commercial-terms) | [First-party API: workspace geo only "us"](https://platform.claude.com/docs/en/manage-claude/data-residency) | EU region runs via Amazon Bedrock or Google Cloud |
| **OpenAI** | [DPA effective 1 Jan 2026; EEA customers contract with OpenAI Ireland; SCCs or adequacy decision](https://openai.com/policies/data-processing-addendum/) | [No by default for business/API (secondary)](https://openai.com/business-data/) | [EU residency per project via sales, 10% uplift on newer models](https://developers.openai.com/api/docs/guides/data-residency) | System data not covered |
| **Composio** (Sampark Inc.) | [DPA version 17 Oct 2026, only for Pro and Enterprise Developer; SCCs](https://composio.dev/legal/dpa) | [Not on payload; de-identified metadata may be used](https://composio.dev/legal/dpa) | [Logs kept up to one year unless ZDR](https://composio.dev/legal/dpa); no EU option found | [ZDR does not cover third-party providers](https://docs.composio.dev/docs/security/vendor-security-review); stores your OAuth tokens |

- The xAI wording: "Customer agrees that it will process Personal Data through the Services only using SpaceXSI's ZDR-Enabled API… Customer's failure to use the ZDR-Enabled API to process Personal Data as required will constitute a material breach of the Agreement" [xAI DPA](https://x.ai/legal/data-processing-addendum).
- Grok Bot may keep customer data, credentials and memory in a persistent cloud environment. Bots of the same user "must not be treated as separate security boundaries", and "Deleting a Bot may not delete shared files, sessions, credentials, or routines" [xAI Grok Bot Terms](https://x.ai/legal/grok-bot-terms). Use is limited to "Customer's internal business purposes" [same](https://x.ai/legal/grok-bot-terms).

**Investigations of Grok/X (ongoing)**
- The Commission opened DSA proceedings on Grok in X on 26 January 2026 [Commission](https://digital-strategy.ec.europa.eu/en/news/commission-investigates-grok-and-xs-recommender-systems-under-digital-services-act). The Irish DPC opened a GDPR inquiry on 17 February 2026 into X Internet Unlimited Company [DPC](https://dataprotection.ie/en/news-media/press-releases/data-protection-commission-opens-investigation-x-xiuc).
- No finding or fine in the DPC case as of 14 September 2026 [Gage tracker](https://www.gage.academy/tools/eu-ai-act-enforcement-tracker/actions/AIT-2026-0004-dpc-x-grok-sexualised-images-inquiry).

### Inferences
- **Grok Bot as first contact for clients is the weakest point of the plan.** Persistent memory sits badly with a ZDR-only rule for personal data, and "internal business purposes" may not cover a public client bot. Ask xAI in writing or use another front door. This is my reading of the terms, not a confirmed breach.
- The probes concern X's consumer platform, not the enterprise API. They are a reputational and vendor-risk signal, not a ban.
- For client data, an EU region (Anthropic models through Bedrock/Google Cloud, or OpenAI EU residency) is easier to defend than first-party US endpoints. SCCs plus a short transfer assessment are safer than relying on the DPF alone.
- A second brain needs a design for deletion from day one: separate storage per client, source links, retention dates, and a way to purge notes, embeddings, logs and backups.
- Self-hosting reduces the number of processors but not your duties. If the self-hosted agent calls a US model API, the transfer still takes place.
- Keep passwords, ID documents and special-category data out of agents.

### Gaps
- No AP guidance found specifically on erasure from agent memory or vector stores.
- Not confirmed whether the xAI DPA and ZDR cover Grok Bot, or whether an EU region exists. xAI's regional-endpoints page returned 404.
- No DPF certification check was done per vendor; check dataprivacyframework.gov. The xAI DPA text read does not mention the DPF.
- The AP's December 2026 warning on AI-driven cyberattacks was seen only via news [Dutch IT Channel, 17 Dec 2026](https://www.dutchitchannel.nl/news/767758/ap-waarschuwt-voor-grootschalige-cyberaanvallen-met-ai).

## Which sales and marketing activities may agents carry out?

### Takeaway
Automated cold email is prohibited without prior consent, also to companies, except to addresses published for that purpose. Since 1 July 2026 cold calling is limited in practice to companies with legal personality. LinkedIn bans agents that automate activity on its site.

### Cited Findings
**Email and messages [in force]**
- Tw art. 11.7(1): "Het gebruik van automatische oproep- en communicatiesystemen zonder menselijke tussenkomst, faxen en elektronische berichten voor het overbrengen van ongevraagde communicatie voor commerciële… doeleinden is verboden, tenzij de verzender kan aantonen dat de desbetreffende eindgebruiker daarvoor voorafgaand toestemming heeft verleend" [Telecommunicatiewet, version 15 Aug 2026](https://wetten.overheid.nl/BWBR0009950/2026-08-15/#Hoofdstuk11_Paragraaf11.1_Artikel11.7).
- Business exception (lid 3): no consent needed if the sender uses contact details that the recipient has "bestemd en bekendgemaakt" for receiving unsolicited communication, used accordingly [Tw art. 11.7](https://wetten.overheid.nl/BWBR0009950/2026-08-15/#Hoofdstuk11_Paragraaf11.1_Artikel11.7).
- Existing customers (lid 4) may be emailed about your own similar products or services, with an opt-out at collection and in every message. Every message shows the real sender and an opt-out address (lid 7) [Tw art. 11.7](https://wetten.overheid.nl/BWBR0009950/2026-08-15/#Hoofdstuk11_Paragraaf11.1_Artikel11.7).
- KVK confirms that the ban covers email, phone messages, forums and social media, and that using trade-register data for email marketing needs prior, recorded consent [KVK, updated 10 Aug 2026](https://www.kvk.nl/over-kvk/direct-marketing-en-regelgeving/).

**Phone [in force since 1 July 2026]**
- Consumers and small businesses such as zzp and vof may only be called for sales with prior explicit consent; the exception for existing and former customers is gone [ACM, 25 Jun 2026](https://www.acm.nl/nl/publicaties/vanaf-1-juli-strengere-regels-voor-telemarketing-alleen-nog-maar-als-klant-toestemming-heeft-gegeven).
- Calling is allowed to "ondernemers met rechtspersoonlijkheid", not without consent to zzp, cv, vof or maatschap. Recording must be announced at the start with its purpose [Ondernemersplein](https://ondernemersplein.overheid.nl/wetten-en-regels/verkoop-per-telefoon-telemarketing/).

**AI voice agents**
- Grok Bot terms: "Customer may only call people who have agreed to hear from it" and "Customer may not use Calls for marketing or mass calls" [xAI Grok Bot Terms](https://x.ai/legal/grok-bot-terms).
- Voicebots must say at the start that they are AI [ACM/AP draft guideline](https://www.acm.nl/system/files/documents/acm-ap-leidraad-chatbots-voor-burger-klantcontact.pdf).

**LinkedIn (contract terms)**
- Not allowed: third-party software "including 'crawlers', bots, browser plug-ins/extensions, or AI agents that copy data, modify the appearance of, or automate activity on LinkedIn's website". Sanction: restricted features or account. Official APIs and "authorized agentic tools" are allowed [LinkedIn Help](https://www.linkedin.com/help/linkedin/answer/a1341387).

### Inferences
- An `info@` address on a website is probably not automatically "bestemd" for sales email. The safe reading is that the company must have invited such messages. Mass agent-run cold email to Dutch SMEs is therefore a poor plan.
- Many Dutch SMEs are zzp or vof. Any call list needs a check of legal form in the trade register first.
- **An autonomous AI sales call plausibly counts as an automatic calling system without human intervention.** Then prior consent is needed even for a BV, which is stricter than for a human caller. Ask a lawyer before testing this.
- What works legally: inbound (content, forms, booking links), agents that research and draft while a person calls or sends, newsletters with recorded opt-in, and inbound AI phone reception with disclosure.

### Gaps
- No ACM decision or guidance found on whether AI voicebots fall under art. 11.7(1). Vendor blogs contradict each other, so they are not cited as authority.
- No recent ACM fine for AI-driven outreach was found.
- The rules above are Dutch. Other EU countries differ.

## What may agents do in finance and administration?

### Takeaway
Agents may help with the books, but the entrepreneur stays responsible for administration and tax returns. Moneybird has an official connection that can be set to read-only; Exact and e-Boekhouden had none in autumn 2026. Keep payments and VAT filing with a person.

### Cited Findings
**Bookkeeping and tax [in force]**
- "U blijft altijd zelf verantwoordelijk voor uw aangifte. Ook als u uw aangifte laat verzorgen door uw fiscaal dienstverlener" [Belastingdienst](https://belastingdienst.nl/wps/wcm/connect/nl/ondernemers/content/gemakkelijk-administreren-aangifte-doen-en-betalen).
- Administration also includes contracts, agendas, messages, software and data files. An incomplete administration can lead to an estimated assessment and reversal of the burden of proof [Belastingdienst](https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/zakelijk/ondernemen/administratie/een_administratie_opzetten).
- Keep basic records for 7 years; 10 years for real estate and OSS (EU one-stop-shop VAT) records [Belastingdienst](https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/zakelijk/btw/administratie_bijhouden/administratie_bewaren).
- VAT can be filed through administration software; the tax portals need eHerkenning level EH3 [Belastingdienst](https://www.belastingdienst.nl/eherkenning).

**Accounting software and agents**
- **Moneybird** has an official MCP server with a read-only and a read-write endpoint; deletion is not supported. Its advice: "Start with `read_only`" and "Review assistant-drafted changes before confirming them" [Moneybird developer docs, 10 Nov 2026](https://developer.moneybird.com/tools/mcp).
- The login route defaults to read-only, but **a manually created token defaults to read and write**. Tokens can be limited per area (e.g. sales invoices, bank, incoming documents) [Moneybird help, 21 Dec 2026](https://www.moneybird.nl/helpcenter/nl/articles/960217-ai-koppeling-maken).
- AI-created Moneybird invoices stay drafts; sending, registering payments and filing VAT are not possible (secondary) [AIautomatiseren, state 14 Nov 2026](https://aiautomatiseren.com/moneybird-mcp/).
- Jortt (since 29 Aug 2026) and Paperdork also have official MCP servers. Paperdork's can send invoices and reminders. e-Boekhouden and SnelStart have none; Exact has announced one without a date (secondary) [AIautomatiseren](https://aiautomatiseren.com/moneybird-mcp/). A second source confirms no official Exact server on 14 October 2026 [LearnLLM](https://learnllm.nl/kennisbank/automatisering/mcp-boekhoudpakketten/).

**Payments**
- **[in force]** PSD2 with strong customer authentication still applies. **[adopted, not yet applicable]** Parliament approved PSD3 and the PSR on 15 December 2026; they apply 21 months after entry into force, expected late 2028 or early 2029 [Stibbe, 15 Dec 2026](https://www.stibbe.com/publications-and-insights/what-changes-now-that-the-european-parliament-has-adopted-psd3-and-the).
- For business accounts, PSD2 lets banks contractually deviate from the rules on proof and liability for disputed payments (secondary) [Hard2bit](https://hard2bit.com/en/blog/ai-agents-bank-accounts-psd2-burden-of-proof-bank/).

**E-invoicing**
- **[adopted, not yet applicable]** The EU's VAT in the Digital Age package (ViDA) requires e-invoicing and digital reporting for cross-border EU B2B from **1 July 2030**. **[proposal]** The cabinet wants domestic B2B e-invoicing from the same date and domestic reporting from 1 July 2031. A PDF by email is not an e-invoice [Ondernemersplein](https://ondernemersplein.overheid.nl/wetswijzigingen/e-factuur-verplicht-bij-transactie-tussen-ondernemers/).
- The Dutch bill was in consultation from 18 November to 16 December 2026 [Rendement](https://www.rendement.nl/facturen/nieuws/wetsvoorstel-elektronische-facturatie-nu-ter-consultatie.html).

### Inferences
- Good first setup: read-only connection for questions and checks, then draft invoices and draft bookings, with a weekly human review and a monthly reconciliation with bank and VAT.
- Do not give an agent bank credentials or the authentication device. Let it prepare a payment batch that a person approves in the bank app. Sharing credentials may break the bank's terms and weaken your position in a dispute.
- Agent logs that explain a booking may themselves be part of the administration. Export them; do not rely on a vendor that deletes after 30 days or a year.
- 7-year retention and GDPR deletion can coexist: keep the invoice, delete the rest.
- The Moneybird connection sends financial and customer data to the AI provider, so the vendor checks in the GDPR section apply here too.

### Gaps
- No guidance from DNB, EBA or the Betaalvereniging was found on AI agents with bank access. Bank terms were not reviewed.
- No Belastingdienst position on AI-made bookings was found.
- The e-Boekhouden status rests on one secondary source.
- An accountants' association page says the Tweede Kamer already adopted an e-invoicing bill in September 2026. This conflicts with the consultation dates and was not verified.

## Is the company bound by what its agent says or does, and is that insured?

### Takeaway
Assume yes. An agent has no legal personality; what it says counts as your statement if the other side could reasonably rely on it. Foreign courts have already held companies responsible for chatbot errors. Get cover for AI-related advice errors confirmed in writing.

### Cited Findings
**Contract**
- Dutch analysis: the AI agent has no legal personality and the deploying company "is, in principle, bound" if the other party could legitimately rely on the offer (arts 3:33 and 3:35 BW). Obvious mistakes can defeat reliance, but an agent that confirms the offer strengthens it. Advice: strict limits, thresholds, human review before confirmation, monitoring [ICTRecht, 12 Mar 2025](https://www.ictrecht.nl/en/blog/is-an-agreement-with-an-ai-agent-legally-binding).
- xAI places the risk with the customer, "whether or not such actions were intended" [Grok Bot Terms](https://x.ai/legal/grok-bot-terms).

**Cases (none Dutch)**
- Germany, OLG Hamm, 12 May 2026 (I-4 UKl 3/25): a clinic was responsible for its website chatbot inventing specialist titles; the question was foreseeable and the clinic controlled the bot [Verbraucherzentrale NRW](https://www.verbraucherzentrale.nrw/urteile/zurechnung-von-falschangaben-eines-kichatbots-auf-einer-webseite-123347). The defence that the bot was a third party failed [DLA Piper](https://www.dlapiper.com/en-us/insights/publications/2026/06/german-court-addresses-liability).
- Canada, Moffatt v. Air Canada, 2024 BCCRT 149: liable for wrong chatbot information; the "separate legal entity" argument was rejected [Civil Resolution Tribunal](https://decisions.civilresolutionbc.ca/crt/crtd/en/525448/1/document.do). Not binding in the Netherlands.

**Product liability**
- **[in force]** The Dutch act of 11 November 2026 implements the revised directive: software and AI systems count as products, for products put on the market from 9 December 2026. It covers damage to natural persons, not property used exclusively for professional purposes [Stb. 2026, 422](https://zoek.officielebekendmakingen.nl/stb-2026-422.html). Entry into force on 9 December 2026 (secondary) [NJB](https://www.njb.nl/wetgeving/staatsbladen/herziening-productaansprakelijkheid/).

**Insurance**
- Centraal Beheer: existing business liability policies cover property damage and injury linked to AI use. Financial loss from wrong AI-assisted advice "kan in veel gevallen worden verzekerd". Reputational damage is not covered [Ipsos/Centraal Beheer, 9 Jun 2026](https://www.ipsos.com/nl-nl/node/1077266).
- Wrong advice normally needs professional liability insurance (beroepsaansprakelijkheid), not only general liability [Ondernemersplein](https://ondernemersplein.overheid.nl/verzekering-bedrijfsaansprakelijkheid/).
- International trend: some insurers now add AI exclusions, including a professional-liability clause excluding claims "in any way involving any actual or alleged use of 'generative artificial intelligence' by the insured", while most cyber insurers clarify wording instead [Insurance Journal, 7 Dec 2026](https://www.insurancejournal.com/magazines/mag-features/2026/12/07/894423.htm).

### Inferences
- Bot texts should say that offers become binding only after written confirmation by a person. This helps but does not remove liability for wrong information. A lawyer should draft it.
- Give agents hard limits in the system (no discounts, no delivery dates, no acceptance of client terms), not only in the prompt.
- For pure B2B financial loss, contract and tort law govern, not the new product rules. A liability cap in the client contract matters most.
- An agency that sells an AI tool under its own name may be a manufacturer under the product rules if a consumer is harmed.
- Three written questions for the broker: Is damage from autonomous agent actions covered? Is there any AI exclusion or sublimit? Does cyber cover include a leak through a third-party AI vendor or prompt injection?

### Gaps
- No Dutch court ruling on a company bound by its chatbot or AI agent was found.
- Sources conflict on Hamm: law-firm reports said appeal to the BGH was allowed, while Verbraucherzentrale NRW, the claimant, now states "Das Urteil ist rechtskräftig" (final).
- No Dutch policy wording with an AI exclusion was found; policies were not reviewed.

## What should a small agency arrange with its clients on confidentiality and AI use?

### Takeaway
Tell clients before their data goes into any agent, get written permission for each AI vendor, and record it in the processor agreement and NDA. Without this the agency carries the liability for everything its vendors do.

### Cited Findings
- When the agency processes personal data for a client, it needs that client's prior written permission for sub-processors, passes on the same obligations, and stays fully liable to the client [AP](https://autoriteitpersoonsgegevens.nl/themas/basis-avg/avg-algemeen/verwerkersovereenkomst).
- Vendors require this too. If the xAI customer is itself a processor, it warrants that the controller authorised xAI, and xAI gives 15 days' notice of sub-processor changes [xAI DPA](https://x.ai/legal/data-processing-addendum). Composio offers a DPA with processor-to-processor clauses on its paid developer plans [Composio DPA](https://composio.dev/legal/dpa).
- The AP says to agree on roles, help with data-subject rights, further use, training and security with the AI vendor [AP checklist](https://autoriteitpersoonsgegevens.nl/system/files?file=2026-07/Hulpmiddel%20generatieve%20AI%20en%20de%20AVG_Autoriteit%20Persoonsgegevens.pdf).
- For meeting bots the customer must obtain all consents [xAI Grok Bot Terms](https://x.ai/legal/grok-bot-terms).
- **[in force since 15 August 2026]** The Cyberbeveiligingswet (the Dutch NIS2 act) in principle does not cover micro and small companies outside the designated sectors [Ondernemersplein](https://ondernemersplein.overheid.nl/wetswijzigingen/nis2-richtlijn-beschermt-netwerk-en-informatiesystemen-tegen-cyberbeveiligingsrisicos/).

### Inferences
Suggested client addendum (have a lawyer check it once, then reuse):
1. **What AI is used for** and what it is not used for.
2. **Vendor list** with country, purpose and retention; general permission plus an objection period longer than the vendor's own notice (xAI: 15 days).
3. **No training** on client data, and which data never goes in: passwords, ID documents, special-category data, trade secrets unless agreed.
4. **Separation** of data and memory per client; no reuse of one client's material for another.
5. **Retention and deletion** at the end, including memory, embeddings, logs and backups.
6. **Human review** of deliverables, and who is responsible for AI labels.
7. **Incident notice** within a fixed number of hours, so the client can meet its own deadlines.
8. **Liability cap** in line with the insurance.

- Existing NDAs often forbid sharing with third parties. An AI vendor is a third party, so check current NDAs before loading old client files into a second brain.
- Clients under the Cyberbeveiligingswet will probably pass security demands on to suppliers. A short security page (MFA, access, logging, backups, incident plan) prevents delays in sales.
- For an AI consultancy, a clean setup of its own is also a sales argument.

### Gaps
- No Dutch standard AI clause from NLdigital was found; the list above is my synthesis, not an official model.
- No check was made of the user's own contracts, NDAs, insurance or current vendor plans.
