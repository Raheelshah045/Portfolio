# SEO Keyword Map — Phase 2 Discovery

**Research date:** 19 December 2026  
**Website:** https://raheeljamal.vercel.app/  
**Markets:** Pakistan first, with international remote-client discovery  
**Language:** English  
**Positioning:** Individual software developer and automation problem-solver, not a software house or agency.

## 1. Search Console baseline

Google Search Console property selected for this project: `https://raheeljamal.vercel.app/`.

Last three months available in the connected property: **16 September–16 December 2026**.

| Metric | Observed result |
|---|---:|
| Homepage impressions | 132 |
| Homepage clicks | 13 |
| Homepage CTR | 9.85% |
| Homepage average position | 12.0 |
| `raheel jamal` query | 56 impressions, 12 clicks, average position 6.0 |
| Pakistan | 50 impressions, 12 clicks |
| United States | 46 impressions, 0 clicks |
| India | 11 impressions, 0 clicks |
| United Kingdom | 6 impressions, 0 clicks |
| Desktop | 83 impressions, 7 clicks |
| Mobile | 47 impressions, 6 clicks |

The other visible queries were mostly low-volume searches containing project or external domain names (for example, Balancify and student-portal project names). No meaningful non-branded service-intent query appeared in the returned top-query sample. The branded/non-branded classification endpoint returned no rows, so the table above must not be treated as a complete branded split.

**Interpretation:** Current search visibility is primarily branded. The immediate SEO opportunity is to create useful, focused service and project pages that can earn non-branded impressions, while continuing to strengthen the Raheel Jamal brand result.

## 2. Keyword clusters and proposed page mapping

These are **target hypotheses**, not validated volume or difficulty metrics. One primary page should own each cluster to avoid competing pages.

| Cluster | Candidate searches | Proposed page | Priority |
|---|---|---|---|
| Personal brand | Raheel Jamal, Raheel Jamal software developer, Raheel Jamal portfolio | Homepage / About | Maintain |
| Custom software | custom software development Pakistan, custom software developer Karachi, web application development Pakistan | `/software-development/` | High |
| Website development | website development Karachi, business website development Pakistan, website fixes and maintenance | `/website-development/` | High |
| Workflow automation | business process automation Pakistan, workflow automation services, automate Excel reports | `/business-automation/` | High |
| AI integration | AI integration services, AI workflow automation, AI assistant integration | `/ai-integration/` | Medium |
| Technical assistance | website troubleshooting, web application bug fixing, software technical assistance | `/technical-support/` | Medium |
| Proof / portfolio | Taskly, System Architecture Designer, FinFlow ERP | `/projects/` plus individual case studies | High |

Do not create every page as a thin keyword landing page. Each page must have a distinct purpose, honest service scope, real examples, a clear process, and a useful contact path. If a cluster cannot be supported by genuine experience or project evidence, merge it into a broader page or omit it.

## 3. Search intent observations

- **Commercial investigation:** People comparing developers or providers need clear scope, technologies, examples, process, ownership, and how to request an estimate.
- **Problem-solving:** People with repetitive spreadsheets, manual reporting, or disconnected tools need examples of what can be automated and what information is needed to scope it.
- **Transactional / hire intent:** People looking for website development, custom web applications, or bug fixing need a direct contact path and a realistic description of deliverables.
- **Informational:** Guides should answer specific questions with original examples, not generic AI-written definitions.

## 4. SERP benchmark observations

A spot-check of visible Pakistan/Karachi results shows established providers separating custom software, web development, automation, and AI into focused service pages, using buyer-problem language and explaining process and deliverables.

Examples reviewed:
- [WebZebel — Software Development](https://www.webzebel.com/services/software-development)
- [Softnict](https://softnict.com/)
- [Techsion — Custom Software Development](https://techsion.net/services/custom-software-development)
- [Optix Technologies — Software Development](https://optixtechnologies.pk/services/software-development/)
- [Zobix Solutions — Custom Software Development](https://www.zobixsolutions.com/services/custom-software-development)

These are SERP examples, not a complete competitor census or proof of keyword volume. Benchmark the clarity of their service-page structure; do not copy their claims, team size, client portfolio, guarantees, or service breadth.

## 5. Data gaps and next validation

- GA4 is **not currently available to this OpenSEO project**: its connected-property listing returned no Google Analytics accounts, and analytics reads returned `analytics_not_connected`. The user may have connected GA4 elsewhere, but this project cannot read it yet.
- GSC branded classification returned no rows; use the query sample cautiously.
- Search-volume and keyword-difficulty values have not been validated. Do not publish volume, difficulty, ranking, or traffic claims based on this discovery work.
- After GA4 is visible in the OpenSEO project, compare organic landing-page engagement and key events with GSC page/query demand. Then prioritize pages by demand, service fit, and evidence.
- Quantitative keyword metrics can be added when keyword-research credits are available.

## 6. Phase 4 content delivered (20 December 2026)

The SEO feature branch now includes:
- Expanded service-page content for custom software, website development, workflow automation, AI integration and technical troubleshooting, with distinct scope guidance and enquiry prompts.
- Expanded case studies for Taskly, System Architecture Designer and FinFlow, including product decisions, implementation context, limitations and contextual links. No unverified outcomes or customer metrics are claimed.
- Two practical guides: [workflow automation scoping checklist](https://raheeljamal.vercel.app/guides/workflow-automation-checklist/) and [system architecture diagram guide](https://raheeljamal.vercel.app/guides/system-architecture-diagram/).
- Contextual links from the homepage's crawlable fallback, relevant service/project pages and the XML sitemap.

These URLs are implemented on the SEO feature branch and are not yet production URLs. They require a successful preview build and route/HTML validation before any production release.

## 7. Content and accuracy guardrails

- Keep the site English-first for both Pakistan and international remote clients.
- Mention Karachi/Pakistan naturally where it helps establish context; do not generate duplicate country doorway pages.
- Present Raheel as an individual developer. Do not describe the portfolio as an agency.
- UBL experience may explain familiarity with operational workflows, but must not imply UBL endorsement or reveal confidential banking details.
- Do not invent clients, testimonials, case-study outcomes, certifications, pricing, or guarantees.
- Technical support means website, application, and software troubleshooting within a clearly agreed scope; do not imply general hardware or managed IT support.
