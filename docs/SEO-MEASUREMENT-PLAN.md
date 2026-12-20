# SEO Measurement & Iteration Plan — Phase 7

**Project:** Raheel Jamal portfolio  
**Property:** https://raheeljamal.vercel.app/  
**Measurement date:** 20 December 2026  
**Search Console reporting window:** 17 September–17 December 2026 (final data)  
**Status:** Baseline captured; monthly measurement plan prepared. Production remains unchanged.

## 1. Executive readout

The site currently earns branded discovery, not measurable non-branded service discovery. In the latest three-month Search Console window, Google recorded 135 homepage impressions and 13 clicks (9.63% CTR; average position 11.8). The query report returned 8 visible rows; “raheel jamal” accounted for 58 impressions and 12 clicks (20.69% CTR; average position 5.8). The other visible queries were unrelated project/domain or portal-name searches. No service-intent query appeared in the returned query rows.

The priority is to get the new service, project and guide pages released to production before judging their organic performance. They are currently implemented on the SEO branch, not live production URLs.

## 2. Search Console baseline

Source: connected Google Search Console property, queried through OpenSEO. Dates are Pacific Time and final data state.

### Site / page performance

| Metric | 17 Sep–17 Dec 2026 |
|---|---:|
| Homepage impressions | 135 |
| Homepage clicks | 13 |
| Homepage CTR | 9.63% |
| Homepage average position | 11.8 |
| Visible query rows | 8 |
| “raheel jamal” impressions | 58 |
| “raheel jamal” clicks | 12 |
| “raheel jamal” CTR | 20.69% |
| “raheel jamal” average position | 5.8 |

The query table does not necessarily sum to the page total: Search Console can omit anonymized/low-volume queries. Do not treat the visible query rows as the complete set.

### Country distribution

| Country | Impressions | Clicks | CTR | Average position |
|---|---:|---:|---:|---:|
| Pakistan | 52 | 12 | 23.08% | 5.5 |
| United States | 47 | 0 | 0% | 17.1 |
| United Kingdom | 6 | 0 | 0% | 6.7 |
| India | 11 | 0 | 0% | 22.1 |

Other countries had very small impression counts. Do not infer demand from one or two impressions. The US has early visibility but no clicks in this sample; inspect the actual query mix and snippet before making page changes.

### Device distribution

| Device | Impressions | Clicks | CTR | Average position |
|---|---:|---:|---:|---:|
| Desktop | 84 | 7 | 8.33% | 12.2 |
| Mobile | 49 | 6 | 12.24% | 11.0 |
| Tablet | 2 | 0 | 0% | 11.0 |

These are separate dimension reports. Do not add totals across page, country, device and query tables; each is a different grouping of the same search activity.

## 3. Index coverage check

Google URL Inspection was run on 10 URLs on 20 December 2026.

- Homepage: **Submitted and indexed**, robots allowed, successful mobile crawl, Google canonical matches the declared canonical. Last recorded crawl: 10 December 2026.
- Five service pages, the System Flows case study, two guides, and the Taskly case study: **URL is unknown to Google** at the time of inspection.

Important context: these new pages are in the unmerged SEO branch and have not been released to the production domain. Their unknown status is expected at this stage, not evidence of a technical indexing failure. Do not request indexing for branch-only URLs. After the user approves release, verify the production sitemap and inspect the live canonical URLs again.

The previous December 19 crawl audit is not a reliable post-change validation: it fetched only the homepage, did not render JavaScript, reported zero words and flagged possible JavaScript-dependent content. This warning does not prove Google cannot index the page. Repeat the crawl after production release with JavaScript rendering enabled and Lighthouse where available.

## 4. Analytics and conversion measurement

Google Analytics is **not connected to this OpenSEO project**. The connected-account property list returned no Google accounts, so there is no selectable GA4 property to bind. The user must connect the correct Google account on the project's Integrations page, then select the portfolio's GA4 property.

Integration page:
https://app.openseo.so/p/e3fa0893-4375-4bb5-8f07-bba6a946f7b7/settings/integrations

After GA4 is connected, verify measurement health and confirm that events actually fire. Do not report conversions until the events have been tested.

Recommended events to configure and test:
- `generate_lead`: successful contact-form submission (only if a form exists).
- `contact_click`: click on a contact CTA.
- `email_click`: click on an email link.
- `whatsapp_click`: click on a WhatsApp contact link, if present.
- `outbound_project_click`: click from the portfolio to a live project/demo or source repository.

Use consistent event parameters where appropriate: `link_url`, `link_text`, `page_location`, and `page_title`. Mark genuine lead completion as a GA4 key event; do not mark every outbound click as a lead. Avoid collecting personal data in event parameters.

For social and directory traffic, use consistent UTM tags on links you control. Keep source, medium and campaign values lowercase and consistent. Do not add UTMs to internal links.

## 5. Monthly scorecard

Review the last 28 complete days against the preceding comparable 28-day period. Also keep a rolling three-month view to avoid overreacting to small samples.

| Area | KPI | Source | Decision |
|---|---|---|---|
| Organic reach | Impressions by query and page | GSC | Which pages/topics are becoming visible? |
| Organic acquisition | Clicks and CTR by query/page | GSC | Which snippets/pages earn visits? |
| Ranking trend | Average position trend, not one-day rank checks | GSC | Is visibility improving over time? |
| Brand | Branded vs non-branded queries | GSC, when classification is available | Is new audience discovery growing beyond name searches? |
| Geography | Clicks/impressions by country | GSC | Is Pakistan and international visibility relevant? |
| Device | Clicks/CTR by device | GSC | Are mobile and desktop experiences serving searchers? |
| Indexation | Indexed status and canonical selection for priority URLs | GSC URL Inspection | Are released pages eligible and discovered? |
| Engagement | Organic landing sessions and engaged sessions | GA4, after connection | Do search visitors engage with the page? |
| Leads | Tested lead key events and contact clicks | GA4, after event setup | Do visits create real enquiries? |
| Authority | Referring domains and editorial mentions | Manual verified log / backlink source | Are relevant, genuine mentions being earned? |

### Interpretation rules

- Prioritize impressions and clicks over average position alone. Average position is an aggregate and can vary by query, country, device and search layout.
- Compare equivalent date windows and use final data where possible; recent days can be incomplete.
- Separate branded from non-branded queries. A rise in branded clicks alone does not prove service-page discovery has improved.
- Treat low-volume rows as directional, not conclusive.
- When impressions rise but clicks do not, inspect the query intent and result snippet before rewriting.
- When a page has no impressions, first confirm it is live, indexable, internally linked and in the sitemap; do not immediately rewrite its content.
- Annotate major releases and page changes so later comparisons have context.

## 6. Priority actions

1. **Release gate:** Review PR #3 and its protected preview. Keep it draft until the user approves. Do not merge or promote automatically.
2. **After release:** Check the live sitemap, inspect the 10 priority URLs, and request indexing only for live, canonical, indexable pages when appropriate.
3. **GA4:** Connect the correct Google account/property, then test lead and contact events. No GA4 data is available in this baseline.
4. **First post-release review:** Wait for sufficient crawl and search data; review GSC after 28 complete days and again at 90 days.
5. **Optimize by evidence:** Use actual non-branded queries and landing-page performance to decide which service page, guide, title or description needs revision.

## 7. Current blockers and boundaries

- GA4 connection is absent in this OpenSEO project; no landing-page engagement or lead-conversion data can be reported yet.
- New SEO pages are branch-only and unknown to Google until they are released to production.
- The current Search Console query sample contains branded and unrelated project/domain queries, not clear service-intent demand.
- No backlink acquisition, ranking gain, traffic uplift or lead increase is claimed.
- No paid keyword/backlink research or credit-consuming audit was run for this phase.
- Production website, main branch and Vercel deployment state were not changed by Phase 7.

## 8. Source and methodology

- Google Search Console connected property: https://raheeljamal.vercel.app/
- Query, page, country and device dimensions queried for 17 September–17 December 2026 using final data.
- URL Inspection run for the homepage and nine planned SEO URLs.
- Google Analytics connected-account property list returned no accounts.
- Google documents that the Performance report supports query, page, country and device analysis, and recommends reading trends rather than relying on average position alone:
  - https://support.google.com/webmasters/answer/7576553
  - https://support.google.com/webmasters/answer/17010961
  - https://support.google.com/webmasters/answer/7042828
