# Portfolio SEO Roadmap

## Project

- Brand: Raheel Jamal
- Website: https://raheeljamal.vercel.app/
- LinkedIn: https://www.linkedin.com/in/Raheel-Jamal-dev/
- Repository: https://github.com/Raheelshah045/Portfolio
- Primary language: English
- Target markets: Pakistan and international remote clients
- Audiences: businesses/organizations and individuals

## Positioning

An individual software and automation problem-solver who understands practical needs and builds websites, custom software, workflow automation, and useful AI integrations. Use real project evidence and clear scope. Do not present the portfolio as a large agency.

Keep employment facts accurate: current banking role is ADC Operations Officer at United Bank Limited. Do not imply UBL endorsement or disclose confidential banking information. Do not invent clients, testimonials, credentials, project outcomes, pricing, or guarantees.

## Phase plan

### Phase 0 — Baseline and measurement
- Connect Google Search Console and GA4 to the SEO workspace.
- Verify Google Search Console ownership and sitemap submission.
- Establish indexed-page, query, click, impression, CTR, country, device, and inquiry baselines.
- Add Bing Webmaster Tools and verify sitemap access.

### Phase 1 — Technical SEO foundation
- Align homepage title, meta description, Open Graph and Twitter metadata with actual services.
- Keep Person, WebSite and WebPage structured data accurate and consistent.
- Make important content and navigation available to crawlers without depending solely on client-side JavaScript.
- Validate rendered HTML, canonical URLs, robots directives, sitemap, image metadata, mobile experience, accessibility, and Core Web Vitals.
- Preserve the current visual design while improving crawlability.

### Phase 2 — Keyword research and intent mapping
- Research Pakistan and selected international markets separately.
- Prioritize high-fit service and problem-solving searches over broad, low-intent traffic.
- Cluster terms by search intent and map each cluster to one page.
- Validate demand, difficulty, and live SERPs before committing to page targets.

Initial hypotheses only (not yet validated with volume/difficulty data):
- Custom software and web application development.
- Website development and website fixes.
- Workflow and business-process automation.
- Excel/reporting and repetitive-task automation.
- AI integration and practical AI assistants.
- Website/software troubleshooting and technical assistance.
- Branded searches for Raheel Jamal and his projects.

**Current Phase 2 discovery:** Search Console baseline and first SERP review are documented in [SEO-KEYWORD-MAP.md](./SEO-KEYWORD-MAP.md). The available GSC sample is primarily branded; service-intent queries have not yet surfaced. Search-volume and keyword-difficulty validation remains pending. GA4 is not currently visible to the OpenSEO project, so organic landing-page engagement and key-event data cannot yet be joined to GSC opportunities.

### Phase 3 — Site architecture
- Create focused, indexable service pages for software development, website development, workflow automation, AI integration, and website/software troubleshooting.
- Create individual project case studies for Taskly, System Architecture Designer, and FinFlow.
- Link service pages from a dedicated Services section on the homepage and add a Services navigation item.
- Link project cards to their detailed case studies and connect related services/projects with contextual internal links.
- Give every page a unique title, meta description, canonical URL, semantic H1/H2 hierarchy, relevant JSON-LD, and a responsive standalone page layout.
- Add every canonical page to the XML sitemap and link the pages from the crawlable homepage fallback.

Use one strong English version for international audiences. Add genuinely useful Karachi/Pakistan context where relevant; do not create duplicate country pages or doorway pages.

### Phase 4 — Content and on-page optimization
- [x] Expand all five service pages with distinct buyer-intent content, scope, process, deliverables, constraints, examples and FAQs.
- [x] Expand the Taskly, System Architecture Designer and FinFlow case studies with product decisions, implementation context, limitations and related service links; no unverified outcomes are claimed.
- [x] Publish two original practical guides: workflow automation scoping and system architecture diagram design.
- [x] Add contextual internal links, guide links from the homepage fallback and service/project pages, and clearer page-specific enquiry guidance.
- [x] Add both guides to the XML sitemap with canonical URLs.
- [x] Validate all Phase 4 routes on a fresh preview, inspect initial HTML metadata and crawlable content, and verify the sitemap and shared stylesheet return successfully.

### Phase 5 — LinkedIn SEO
- Align the public headline, About, Experience, Skills, Featured section, and profile URL with the website positioning.
- Prepare profile copy and a manual update checklist; do not claim LinkedIn profile changes have been published unless the user applies them.
- Keep the current job title accurate.
- Link the portfolio and strongest public projects.
- Enable appropriate public-profile visibility and maintain a consistent professional identity.

### Phase 6 — Authority and distribution
- Prioritize the public System Flows editor and its architecture-diagram guide as the main linkable assets.
- Pursue relevant editorial inclusion in curated software-architecture tool directories, starting with Awesome Architecture Diagrams and Software Architecture Tools.
- Prepare a factual GitHub contribution for architecture-tool lists, with the project affiliation disclosed and capabilities supported by the public repository README.
- Publish useful technical walkthroughs and project releases on developer communities. Treat self-published posts as referral/discovery channels, not independent editorial endorsements.
- Build links to useful case studies and resources only after the relevant portfolio URLs are live in production.
- Avoid paid spam links, automated link schemes, mass directory submissions, fabricated reviews, and unsolicited bulk outreach.
- Track prospect status, contact path, target asset, and outcome in `docs/SEO-AUTHORITY-OUTREACH.md`.

### Phase 7 — Measurement and iteration
- [x] Capture a current three-month Search Console baseline by query, page, country and device.
- [x] Inspect the homepage and nine planned service/project/guide URLs for Google index status.
- [x] Confirm whether GA4 is connected and whether an eligible property is selectable.
- [x] Document monthly KPIs, comparison rules, lead-event recommendations and release-gated next actions in `docs/SEO-MEASUREMENT-PLAN.md`.
- [ ] Connect the correct GA4 account/property and test real lead/contact events.
- [ ] Release approved SEO pages to production, then re-inspect live URLs and sitemap.
- [ ] Review GSC after 28 complete post-release days and again at 90 days.
- [ ] Refresh pages based on actual search intent and user questions.
- [ ] Track branded visibility separately from non-branded service discovery.

**Phase 7 baseline (20 December 2026):** For 17 September–17 December 2026, the homepage recorded 135 impressions, 13 clicks, 9.63% CTR and average position 11.8. The visible query rows were mostly branded or unrelated project/domain searches; no clear service-intent query surfaced. Pakistan generated 52 impressions / 12 clicks; the USA 47 / 0. The homepage is indexed, but the nine planned new URLs are currently unknown to Google because they remain branch-only. GA4 is not connected and no account/property is available to select. Full baseline, caveats and next actions are in `docs/SEO-MEASUREMENT-PLAN.md`.

## Implementation status

- Vercel automatic Git deployments: disabled using the supported `git.deploymentEnabled: false` configuration; live production domain retained.
- Phase 1 work is being developed on `seo/phase-1-technical-foundation`.
- Initial changes: homepage metadata and structured-data positioning corrected; sitemap last-modified date refreshed; hero role rotation aligned; progressive HTML fallback added for crawler-visible content.
- Latest Phase 1 preview deployment is READY and returns HTTP 200. It is a protected, noindex preview; production remains unchanged.
- Google Search Console is connected to the SEO project. The homepage is indexed, robots are allowed, Google and declared canonicals match, and the last recorded Google crawl was 10 December 2026 (mobile crawler).
- GA4 is not yet connected/visible to the SEO project. Reconnect or grant access to the correct GA4 property through the project's Integrations page before using engagement and key-event metrics.
- Phase 2 discovery and keyword-cluster mapping are documented in `docs/SEO-KEYWORD-MAP.md`; volume and difficulty metrics remain unverified.
- Phase 3 implementation is now on the SEO branch: five service landing pages (`/software-development/`, `/website-development/`, `/business-automation/`, `/ai-integration/`, `/technical-support/`) and three project case studies (`/projects/taskly/`, `/projects/system-architecture-designer/`, `/projects/finflow/`).
- Added shared responsive styles in `public/seo-pages.css`, a Services section and navigation entry in the React homepage, internal links from project cards, crawlable homepage fallback links, and sitemap entries for all eight new pages.
- Manual Vercel preview deployment for the Phase 3 branch reached READY. The homepage, all five service routes, all three project case-study routes, shared stylesheet, and sitemap returned HTTP 200 in route checks.
- Preview responses include Vercel's expected `X-Robots-Tag: noindex` because preview protection is enabled; production pages retain their authored `index,follow` meta directives. Preview is for review only and has not been promoted.
- Automatic Vercel Git deployments remain disabled; no production merge or promotion is authorized.
- Phase 4 content implementation was added to the existing draft SEO PR on 20 December 2026. A fresh preview for commit `45ccbe98333642619f0dcae5d3fb7e7a8a0b61aa` reached READY at `https://portfolio-ed9bw0uhv-raheel-jamals-projects.vercel.app/`. All 13 checked routes (homepage, five service pages, three case studies, two guides, shared CSS and sitemap) returned HTTP 200. Initial HTML includes unique page titles, descriptions, canonicals and index/follow directives on the standalone pages; the guides include Article JSON-LD. The preview is protected/noindex and is for validation only; production remains unchanged.
- No production SEO release or main-branch merge is authorized by this roadmap alone.

## Validation rules

- Never invent keyword volumes, rankings, traffic, testimonials, or outcomes.
- Distinguish research hypotheses from measured data.
- Keep public claims accurate and supported by portfolio evidence.
- Do not expose confidential banking information or imply employer endorsement.
- Preserve the existing visual identity unless a change is necessary for usability or crawlability.


## Phase 6 research status (20 December 2026)

- The strongest linkable asset is System Flows, the public visual workflow and system-architecture editor, supported by its public source repository and the planned portfolio case study / architecture guide.
- Two highly relevant curated directories were verified: Awesome Architecture Diagrams (GitHub contribution process and explicit inclusion criteria) and Software Architecture Tools (a “Your favourite tool missing?” submission form). A third GitHub list, software-architecture-tools, explicitly welcomes contributions.
- No external submission, outreach message, or third-party PR has been sent. Prospects and ready-to-personalize drafts are documented in `docs/SEO-AUTHORITY-OUTREACH.md`.
- The portfolio case-study and guide URLs are implemented on the SEO branch only. Do not pitch those URLs until the PR is reviewed, merged and production deployment is explicitly approved. For now, use the live System Flows app and public source repository as evidence.
- OpenSEO backlink/SERP metrics were unavailable because the connected account had only 1 credit remaining. No referring-domain counts, search volumes, ranking claims, or link acquisition results are asserted.
- The Phase 6 work is documentation and outreach preparation only. Production remains unchanged and the SEO PR remains draft/unmerged.


## Phase 7 research status (20 December 2026)

- Search Console final-data window: 2026-09-17 to 2026-12-17.
- Homepage: 135 impressions, 13 clicks, 9.63% CTR, average position 11.8.
- Top visible query “raheel jamal”: 58 impressions, 12 clicks, 20.69% CTR, average position 5.8. No clear service-intent query surfaced in the returned visible rows.
- Country sample: Pakistan 52 impressions / 12 clicks; USA 47 / 0; UK 6 / 0; India 11 / 0.
- URL Inspection: homepage submitted and indexed; nine planned new URLs returned “URL is unknown to Google”. These pages are implemented on the SEO branch only and are not yet released to production.
- GA4: not connected; connected Google account list returned no available accounts/properties. User must connect the correct Google account on the OpenSEO Integrations page before GA4 reporting can begin.
- The earlier crawl audit did not render JavaScript and reported zero words; it is not a post-release audit. Re-run a rendered audit only after production release.
- No credit-consuming keyword/backlink research or new paid audit was run. No production deployment, main-branch merge, or live website changes were made.
