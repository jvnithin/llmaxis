# LLM Axis SEO, AEO, GEO, performance, and discoverability audit

Audit date: 27 December 2026  
Public brand on the website: **LLM Axis** (legal name: LLM Axis Private Limited)  
Framework: Next.js 16.2.2 App Router, React 19.2.4, static export (`output: "export"`)  
Canonical host: **https://llmaxis.in**  
`https://www.llmaxis.in` permanently redirects to the apex.

This report does not claim rankings, indexing, or AI citations. Those can only be confirmed in Search Console, Bing Webmaster Tools, analytics, and live SERP checks after deployment.

### Follow-up after the Vercel host change

Later on 27 December 2026, www was redirected to the apex in Vercel. The live homepage then returned 200 on `https://llmaxis.in/`, while inner URLs, `robots.txt`, `sitemap.xml`, and `llms.txt` entered a 308 loop between apex and www. The loop came from the dashboard www→apex rule plus the previous `vercel.json` apex→www rule. Canonicals, sitemap, robots, JSON-LD, `llms.txt`, and public content links were switched to `https://llmaxis.in`, and `vercel.json` now permanently redirects www to the apex. Production still needs this deploy. Until then, live inner URLs remain in the loop and the live homepage still publishes www canonicals from the previous build.

---

## 1. Initial audit

### Existing implementation before this pass

The repository already had a substantial technical SEO foundation from earlier work:

- Next.js Metadata API via `lib/seo.ts` and per-page metadata
- `app/sitemap.ts` and `app/robots.ts`
- Organization, WebSite, Course, Service, FAQ, Article, and Breadcrumb JSON-LD
- Dedicated `/ai-training` and `/fde-training` pages
- Canonical host set to `https://www.llmaxis.in` because the apex currently redirects to www
- Cookie consent gating for Google tag and Meta Pixel
- Skip link, focus styles, dialog focus management, and a cookie banner using `role="region"`

### Live technical findings on 27 December 2026

| Check | Result |
|---|---|
| `https://llmaxis.in/` | **307 Temporary Redirect** to `https://www.llmaxis.in/` |
| `http://llmaxis.in/` | 308 to HTTPS apex, then 307 to www |
| `https://www.llmaxis.in/` | 200 |
| Trailing slash `/ai-training/` | 308 to `/ai-training` |
| `/programs` | 308 to `/learning` |
| Unknown URL | 404 |
| `/llms.txt` | 404 before this pass |
| `/events` | 200, indexable, canonicalized to homepage, no H1 |
| `/advertisment` | 200, indexable, canonicalized to `/learning` |
| 404 page | 200/404 with **index, follow** and homepage canonical |
| robots.txt | Allows public content, disallows `/api/` and `/brevo/`, sitemap on www |
| sitemap.xml | 332 URLs, all on www |

### Existing performance

PageSpeed Insights API returned HTTP 429 during this audit, so field Core Web Vitals from CrUX were not available.

Local Lighthouse laboratory run against the static export homepage, mobile form factor, after this pass:

- Performance: 68
- Accessibility: 100
- SEO: 100
- LCP: 1.2 s
- CLS: 0.001
- FCP: 1.2 s
- Speed Index: 4.0 s
- Total Blocking Time: 3,770 ms
- INP: not measured in this Lighthouse run

These are laboratory numbers from localhost, not real-user field data. They do not prove a production improvement.

### Existing accessibility

The live site previously scored about 97 in Lighthouse. Cookie banner ARIA was already changed to `role="region"`. Local Lighthouse accessibility after this pass scored 100, with one remaining label-in-name issue on the WhatsApp floating button. That issue was fixed in code after the Lighthouse run and needs a rebuild/redeploy to appear in production.

Muted body text `#626982` on the homepage background measured about 5.17:1, which meets WCAG AA for normal text.

### Existing structured data

Homepage JSON-LD already identified LLM Axis as an EducationalOrganization/Organization and WebSite. Training pages already included Course, Service, FAQ, and Breadcrumb markup. Two accuracy problems were present:

- Schema address used an HSR Layout address that is not the address published on `/contact`
- `sameAs` repeated the same LinkedIn URL and included tracking query parameters

### Existing crawlability

Public pages are statically generated and include titles, descriptions, canonicals, and H1s in HTML. `/blogs` HTML contains article links. Client-side tab state is used after load, but the catalog is present in the initial HTML.

### Major weaknesses found

1. Apex-to-www redirect is temporary (307), not permanent.
2. Requested canonical `https://llmaxis.in` does not match the host Google currently crawls.
3. 404, `/events`, and `/advertisment` were indexable.
4. A post-build script stripped framework `noindex` tags, including on 404 documents.
5. Organization schema address did not match the public contact page.
6. No `llms.txt`.
7. OG image dimensions were declared as 1200×630, but `logo.jpeg` is 1536×1024.
8. Homepage business offers (corporate training, AI solutions, consulting) exist as cards/modals, not dedicated pages.
9. Default `npm run build` failed locally under Turbopack font resolution; webpack build succeeded.
10. Laboratory TBT is high. INP and field CWV remain unverified.

---

## 2. Implementation summary

### Parameter 1: Complete technical SEO

**Initial problems:** 307 apex redirect; indexable 404/campaign/events URLs; 404 `noindex` stripped after build; OG image dimensions inaccurate.

**Changes implemented:**

- Set the canonical host to `https://llmaxis.in` in `SITE_URL`, so metadata, sitemap, robots, JSON-LD, and Open Graph URLs use the apex.
- Replaced the old apex→www `vercel.json` rules with permanent www→apex redirects for `/` and `/:path*`.
- Set 404, `/events`, and `/advertisment` to `noindex, follow`.
- Added Vercel redirects from `/events` to `/`.
- Added `X-Robots-Tag: noindex, follow` for `/advertisment` and `/events`.
- Stopped the post-build script from stripping `noindex` on 404 documents.
- Corrected Open Graph image dimensions to 1536×1024.

**Files modified:** `app/not-found.tsx`, `app/events/layout.tsx`, `app/advertisment/layout.tsx`, `tools/remove-framework-noindex.mjs`, `vercel.json`, `lib/seo.ts`, `app/layout.tsx`, `app/programs/layout.tsx`, `public/llms.txt`

**Validation performed:** Live header checks after the Vercel www redirect; local static HTML inspection of titles, canonicals, and robots tags after the host switch.

**Remaining work:** Deploy this build. Confirm `https://www.llmaxis.in/*` permanently redirects to `https://llmaxis.in/*` with no loop, then resubmit `https://llmaxis.in/sitemap.xml`.

### Parameter 2: Content quality and topical authority

**Initial problems:** Homepage should not target every service keyword. Corporate training, AI solutions, and consulting are mentioned but do not have substantial dedicated pages. `/hire` is talent hiring, not implementation services.

**Changes implemented:**

- Left existing `/ai-training` and `/fde-training` pages in place.
- Did not create empty `/ai-solutions`, `/agentic-ai`, or `/forward-deployed-engineering` pages.
- Replaced a misleading `/hire` “AI solutions for business” link with a contact link for team training.
- Added contextual program links on `/blogs` and article pages.

**Files modified:** `app/ai-training/page.tsx`, `app/blogs/page.tsx`, `app/blogs/[slug]/page.tsx`, `components/blogs/BlogsExplorer.tsx`, `components/blogs/blogs.css`

**Validation performed:** Browser snapshots of homepage, AI training, FDE training, blogs, and contact.

**Remaining work:** Create corporate training / AI solutions pages only after real offer details are provided. Review unverified marketing claims on the resources hero, such as “180+ Enterprise Architecture Guides” and “62,000+ Active Engineers”.

### Parameter 3: Core Web Vitals and performance

**Initial problems:** Static export disables the Next.js image optimizer. Four Google font families load. Homepage includes canvas/animation work. Prompts hub HTML is large.

**Changes implemented:** No speculative component rewrites. Existing `next/font`, image dimensions, and consent-gated analytics were preserved. Build script now uses webpack, matching the existing `dev` script, because local Turbopack production builds failed on `next/font`.

**Files modified:** `package.json`

**Validation performed:** Webpack production build succeeded. Local Lighthouse mobile homepage: LCP 1.2 s, CLS 0.001, TBT 3,770 ms.

**Remaining work:** Measure production PageSpeed and Search Console CWV after deploy. Investigate main-thread work if field INP/TBT is poor. Do not treat localhost Lighthouse as field data.

### Parameter 4: AEO and GEO optimization

**Initial problems:** Important answers already existed on training pages, but entity details were inconsistent and `/llms.txt` was missing.

**Changes implemented:**

- Aligned Organization schema with the public contact address and both published phone numbers.
- Added ContactPage and CollectionPage markup.
- Published `public/llms.txt` with accurate public links.
- Kept training-page FAQs and direct explanations.

**Files modified:** `lib/seo.ts`, `app/contact/layout.tsx`, `app/blogs/page.tsx`, `public/llms.txt`

**Validation performed:** Local HTML contains Bellandur / 560103 and no HSR Layout schema address. `out/llms.txt` is present.

**Remaining work:** AI citation, ChatGPT Search, Perplexity, and AI Overview visibility cannot be verified from the codebase.

### Parameter 5: Structured data and Schema.org

**Initial problems:** Address mismatch, duplicate LinkedIn `sameAs`, JSON-LD arrays in a single script, contact page missing ContactPage markup.

**Changes implemented:**

- Address and phone alignment
- Deduplicated and cleaned `sameAs` URLs
- Emitted one JSON-LD script per entity
- Added ContactPage + breadcrumbs on `/contact`
- Marked `/blogs` as CollectionPage

**Files modified:** `lib/seo.ts`, `components/seo/JsonLd.tsx`, `app/contact/layout.tsx`, `app/blogs/page.tsx`

**Validation performed:** Local HTML JSON-LD types inspected. External Rich Results / Schema.org validator checks still need to be run on the deployed URLs.

**Remaining work:** Validate live URLs after deploy. Do not treat valid JSON-LD as guaranteed rich-result eligibility. Course markup is present for the training program; Google Course rich-result eligibility is not claimed.

### Parameter 6: Backlinks and brand authority

**Initial problems:** Authority cannot be increased by code alone. No backlinks were created in this pass.

**Changes implemented:** Strategy documented in section 7. No spam, PBNs, fake listings, or purchased links.

**Remaining work:** Execute legitimate publishing, partnerships, and original research.

### Parameter 7: Image and video SEO

**Initial problems:** OG image dimensions were wrong. Decorative images generally already used empty alt text. Logo alt text is present.

**Changes implemented:** Corrected OG dimensions. No videos were invented.

**Remaining work:** Compress large marketing images if PageSpeed flags them. Add VideoObject markup only if real educational videos are published with titles, descriptions, and captions.

### Parameter 8: Bing and alternative search engines

**Initial problems:** Bing can use the same sitemap, robots, and canonicals. Bing verification token was not in the repo. IndexNow needs a server-side key; this project is a static export.

**Changes implemented:**

- Explicit Bingbot allow rules retained
- Optional Bing verification via `NEXT_PUBLIC_BING_SITE_VERIFICATION`
- IndexNow not implemented, because a private key and a secure submission endpoint are required

**Files modified:** `app/layout.tsx`, `app/robots.ts`

**Remaining work:** Verify the site in Bing Webmaster Tools, submit the sitemap, and decide whether IndexNow is worth a small server endpoint.

### Parameter 9: AI crawler accessibility

**Initial problems:** Public content is crawlable. GPTBot and OAI-SearchBot were already allowed. `llms.txt` was missing.

**Changes implemented:** Added `llms.txt`. Added an explicit PerplexityBot allow rule. Did not create hidden AI-only content. Did not add fake WebMCP tools.

**Files modified:** `public/llms.txt`, `app/robots.ts`

**Remaining work:** Confirm CDN/WAF rules in Vercel. Decide whether GPTBot training access should remain allowed; it is currently allowed.

### Parameter 10: Local and international SEO

**Initial problems:** The site targets India plus online international learners. Contact page publishes a Bengaluru address. No hreflang is appropriate because there is only an English site.

**Changes implemented:** Schema address now matches the contact page. No city doorway pages were created.

**Remaining work:** Confirm the current public address with the business. If the HSR address is still the registered office, update the contact page and schema together.

### Parameter 11: Analytics and conversion tracking

**Initial problems:** Google tag and Meta Pixel are consent-gated. The fallback tag ID is `GTM-M3N8RFRG`, but the loader uses gtag.js. That can fail if production actually uses a GTM container rather than a GA4 measurement ID.

**Changes implemented:** No tracking rewrite, to avoid breaking an existing integration. Conversion events already exist for curriculum download and payment funnel steps.

**Remaining work:** Confirm whether production uses `G-` or `GTM-`. If it is GTM, load the GTM container snippet. Add GA4 events for contact, hire, and training enquiry submissions if they are not already mapped in GTM/GA4. Do not invent analytics numbers.

### Parameter 12: Accessibility and user experience

**Initial problems:** Cookie banner ARIA had already been corrected. WhatsApp button visible text did not match its accessible name.

**Changes implemented:** Marked the WhatsApp tooltip text `aria-hidden="true"` so the accessible name remains “Chat with us on WhatsApp”.

**Files modified:** `components/layout/Footer.tsx`

**Validation performed:** Local Lighthouse accessibility 100 before this last label fix. Browser snapshots confirmed skip link, landmarks, labelled form fields, and cookie region.

**Remaining work:** Full WCAG 2.2 AA requires manual keyboard, zoom, and screen-reader testing at 320 / 375 / 768 / 1024 / 1440. Lighthouse is not a complete compliance audit. Existing ESLint errors in unrelated form/learning files were left unchanged.

---

## 3. Keyword mapping

Brand note: public copy uses **LLM Axis**. The domain is `llmaxis.in`. Do not rebrand pages to “LLMaxis” unless the business decides to change the public name.

| Keyword | Intent | Primary page | Secondary support | Coverage | Cannibalization risk |
|---|---|---|---|---|---|
| AI Training | Commercial | `/ai-training` | `/learning`, homepage | Strong | Keep homepage as overview |
| Artificial Intelligence Training | Commercial | `/ai-training` | `/learning` | Strong | Do not create a duplicate page |
| Practical AI Training | Commercial | `/ai-training` | `/learning` | Strong | Same page |
| Generative AI Training | Commercial | `/ai-training` | `/learning`, generative AI articles | Strong | `/learning` is the enrollable program |
| AI Engineering Training | Commercial | `/ai-training` | `/learning` | Medium | Same program, different wording |
| AI Training Programs | Commercial | `/ai-training` | `/learning` | Strong | Same page |
| Forward Deployed Engineering | Informational + commercial | `/fde-training` | FDE roadmap article | Strong for training intent | A future “what is FDE” article should support, not replace, the training page |
| Forward Deployed Engineer | Career / training | `/fde-training` | `/blogs/forward-deployed-engineer-roadmap` | Strong | Keep roadmap informational |
| FDE Engineering | Career / training | `/fde-training` | FDE roadmap | Medium | Same intent |
| Forward Deployed AI Engineering | Career / training | `/fde-training` | FDE page + roadmap | Medium | Same page |
| Enterprise AI Implementation | Commercial / B2B | None | Homepage business cards, `/contact` | Weak | Do not target `/hire` |
| AI Engineering Services | Commercial / B2B | None | `/hire` is talent hiring | Weak | Needs a real services page |
| Applied AI | Informational | `/ai-training`, `/learning` | Articles | Medium | No separate page |
| AI Agent Development | Informational + training | `/ai-training` | agentic AI articles | Medium | No separate product page |
| Agentic AI Solutions | Mixed | `/ai-training` | `/blogs/what-is-agentic-ai-how-it-works` | Medium | Do not create an empty solutions page |
| Generative AI Solutions | Mixed | `/ai-training` | generative AI articles | Medium | Same |
| Hire AI talent | Commercial | `/hire` | Careers | Strong for hiring intent | Not an implementation page |

Homepage role: brand + overview, with links to `/ai-training` and `/fde-training`.

### Missing content opportunities

Create these only with real offer details:

1. Corporate / workforce AI training
2. Enterprise AI implementation and AI engineering services
3. AI consulting / transformation
4. AI solutions for business workflows

### Blog opportunity report

Do not auto-publish these. Write them only with original, accurate material.

| SEO title | Target keyword | Intent | Slug | Meta description | Outline | Internal links | Sources to research |
|---|---|---|---|---|---|---|---|
| What Is Forward Deployed Engineering? | Forward Deployed Engineering | Informational | `/blogs/what-is-forward-deployed-engineering` | A plain-language explanation of Forward Deployed Engineering and how it differs from staff augmentation. | Definition; where it is used; delivery loop; skills; how training maps to the role | `/fde-training`, FDE roadmap | Palantir public FDE descriptions; company engineering blogs |
| What Does a Forward Deployed Engineer Do? | Forward Deployed Engineer | Informational | `/blogs/what-does-a-forward-deployed-engineer-do` | Day-to-day responsibilities of a Forward Deployed Engineer, from discovery to production support. | Discovery; scoping; build; integrate; deploy; support | `/fde-training`, `/learning` | Public FDE job descriptions |
| Forward Deployed Engineering vs Software Engineering | Forward Deployed Engineering | Informational | `/blogs/forward-deployed-engineering-vs-software-engineering` | How Forward Deployed Engineering differs from traditional software engineering roles. | Ownership; customer proximity; success measures; overlap | `/blogs/from-software-engineer-to-ai-engineer` | Engineering career guides |
| How Businesses Can Implement AI Agents | AI agent development | Informational | existing `/blogs/how-ai-agents-are-used-in-enterprise-businesses` | Practical steps for evaluating and implementing AI agents in a business workflow. | Use-case selection; data; tools; evaluation; rollout | `/ai-training` | Vendor docs for the frameworks already taught |
| Practical Applications of Generative AI | Generative AI | Informational | existing `/blogs/what-is-generative-ai-real-world-applications` | Real-world generative AI applications and the limits teams should plan for. | Use cases; evaluation; risks | `/ai-training` | NIST / vendor docs already cited in existing articles |
| AI Training for Software Engineers | AI training for software engineers | Commercial investigation | `/blogs/ai-training-for-software-engineers` | How software engineers can use structured AI training to add LLM, RAG, and agent skills. | Skill gap; project path; portfolio | `/ai-training`, `/blogs/from-software-engineer-to-ai-engineer` | Existing LLM Axis curriculum pages |
| Enterprise AI Implementation Strategies | Enterprise AI implementation | Informational | only after a real services page exists | A practical sequence for moving from AI experiments to production workflows. | Use cases; data; evaluation; change management | future services page | Public enterprise AI implementation guides |

Existing articles already cover generative AI, agentic AI, RAG, MCP, and the FDE roadmap. Prefer updating those over publishing near-duplicates.

---

## 4. Technical SEO status

| Item | Status |
|---|---|
| Sitemap | `https://llmaxis.in/sitemap.xml` — canonical apex URLs; excludes `/programs`, `/events`, `/advertisment` |
| Robots.txt | Allows public pages; disallows `/api/` and `/brevo/`; references apex sitemap |
| Canonical URLs | Absolute `https://llmaxis.in` URLs on indexable pages |
| Redirects | HTTP→HTTPS permanent; trailing slash removed; `/programs` → `/learning`; www → apex permanent. Deploy must remove the old apex→www rule or inner pages loop. |
| Indexability | Money pages `index, follow`; 404 / events / campaign `noindex, follow` after this pass |
| Structured data | Organization, WebSite, WebPage/ContactPage/CollectionPage, Course, Service, FAQ, Article, Breadcrumb |
| Internal links | Homepage, footer, training pages, blogs hub, and articles now connect training and program URLs |
| 404 | Custom page with recovery links; `noindex` retained |
| llms.txt | `/llms.txt` |

Private API routes are disallowed in robots.txt. Robots.txt is not access control.

---

## 5. Performance status

### Laboratory measurements

Source: local Lighthouse, mobile, homepage static export, 27 December 2026.

| Metric | Result | Target |
|---|---|---|
| LCP | 1.2 s | ≤ 2.5 s |
| CLS | 0.001 | ≤ 0.1 |
| TBT | 3,770 ms | lower is better; not the same as INP |
| INP | Not measured | ≤ 200 ms |
| FCP | 1.2 s | — |
| Speed Index | 4.0 s | — |
| Performance score | 68 | — |

### Real-user field data

Not available in this audit. PageSpeed Insights API quota was exhausted (HTTP 429). Search Console CWV was not accessible from the codebase.

Do not treat the laboratory LCP/CLS numbers as proof that production Core Web Vitals improved.

---

## 6. AEO/GEO readiness

What helps answer engines and generative search:

- Public HTML contains the main explanations, FAQs, and internal links
- Training pages answer “what is this program / what does FDE mean” directly
- Organization identity is more consistent after the address and `sameAs` cleanup
- robots.txt allows major search and AI discovery crawlers
- `llms.txt` gives a concise public summary

What cannot be verified from the codebase:

- Whether ChatGPT, Gemini, Copilot, or Perplexity cite LLM Axis
- Whether Google AI Overviews use these pages
- Whether crawlers are blocked by a WAF or bot rule outside this repo
- Whether `llms.txt` is consumed by any given provider

No hidden AI-only copy was added.

---

## 7. Backlink and authority strategy

No backlinks were created in this pass.

Legitimate options:

- Publish original notes from real LLM Axis labs, capstones, or teaching observations
- Contribute technical tutorials to relevant engineering publications
- Share public roadmaps in practitioner communities without spam
- Pursue genuine training or hiring partnerships
- Speak at local Bengaluru / India AI meetups if the team actually participates
- Keep LinkedIn, Instagram, and Facebook profiles consistent with the site
- List the company only in directories where the business is eligible and the details are true

Do not buy links, use PBNs, generate automated comments, invent reviews, or create fake directory listings.

Useful external references already present in live JSON-LD include the public LinkedIn, Instagram, and Facebook URLs configured in environment variables.

---

## 8. External configuration checklist

These items need account access or a business decision:

1. **Vercel domains:** keep www → `https://llmaxis.in` as a permanent redirect. Deploy the updated `vercel.json` so apex pages no longer redirect back to www. Until that deploy, inner URLs loop.
2. **Google Search Console:** Domain property for `llmaxis.in`; submit `https://llmaxis.in/sitemap.xml`; inspect `/`, `/ai-training`, `/fde-training`, `/learning`, `/blogs`.
3. **Bing Webmaster Tools:** verify the site, optionally set `NEXT_PUBLIC_BING_SITE_VERIFICATION`, submit the same sitemap.  
   https://www.bing.com/webmasters/
4. **GA4 / GTM:** confirm the production tag ID and whether the current gtag.js loader is correct.
5. **Microsoft Clarity:** not present; add only if the business wants session analytics and consent coverage.
6. **IndexNow:** generate a key, host it, and submit updates from a secure server process if desired.  
   https://www.indexnow.org/
7. **DNS / HTTPS:** already serving HTTPS; confirm HSTS remains enabled.
8. **Address confirmation:** contact page says Bellandur / 560103; older schema used HSR Layout / 560102.
9. **Social URLs:** confirm the Facebook share URL is the intended public profile.

Manual validation URLs after deploy:

- https://search.google.com/test/rich-results
- https://validator.schema.org/
- https://pagespeed.web.dev/
- https://www.bing.com/webmasters/
- https://search.google.com/search-console

---

## 9. Validation results

| Check | Result |
|---|---|
| TypeScript `npx tsc --noEmit` | Passed |
| `npm run lint` | Failed with 40 pre-existing errors and 56 warnings in unrelated files; no new lint errors were introduced in the SEO files changed here |
| Default Turbopack `next build` | Failed locally on `next/font` resolution |
| `npm run build` after switching the script to webpack | Succeeded, 352 static pages, postbuild completed |
| Post-build noindex cleanup | Ran; 404 documents kept `noindex` |
| Local HTML metadata | Homepage, training, contact, and article canonicals use `https://llmaxis.in` |
| Local robots / sitemap / llms.txt | Generated on the apex host; sitemap has 332 URLs and no www URLs |
| Browser checks | Homepage, `/ai-training`, `/fde-training`, `/blogs`, `/contact`, 404 |
| PageSpeed Insights | Not available (HTTP 429) |
| External rich-result validation | Not run against production, because these changes are not deployed yet |

Existing business functionality was not intentionally changed. The inquiry API file had an unrelated local edit before this work and was left alone.

---

## 10. Prioritized next steps

### Critical

1. Deploy this build so inner URLs stop looping between apex and www, and so live canonicals match `https://llmaxis.in`.
2. After deploy, confirm www permanently redirects to the apex, then resubmit `https://llmaxis.in/sitemap.xml` in Google Search Console and Bing Webmaster Tools.
3. Confirm the public business address and keep contact page + schema identical.

### High priority

1. Confirm GA4 vs GTM and fix the tag loader if production uses a GTM container.
2. Measure production PageSpeed / Search Console CWV, especially INP and TBT.
3. Review unverified resource-page marketing metrics before relying on them for trust.
4. Validate structured data on the live URLs after deploy.

### Medium priority

1. Add dedicated corporate training / AI solutions pages only with real offer details.
2. Publish the FDE explainer articles from the blog opportunity report.
3. Add Bing verification and consider IndexNow.
4. Reduce homepage main-thread work if field data confirms an INP problem.

### Long-term growth

1. Original research, public project write-ups, and genuine partnerships.
2. Keep roadmaps and articles updated instead of publishing near-duplicates.
3. Monthly reporting from Search Console, Bing, GA4, and enquiry quality.
4. Re-test accessibility manually beyond Lighthouse.

---

## Monthly SEO report template

Collect these from real tools only:

- Organic clicks, impressions, CTR, average position
- Indexed pages and coverage issues
- Top organic landing pages
- Enquiry conversion rate and qualified enquiries
- Query visibility for AI training and FDE terms
- Referral traffic
- AI referral traffic where the source is identifiable
- AI citations only where a tool or manual check can actually observe them
