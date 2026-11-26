# Studio Ridho — M5–M7 Launch and Measurement

**Updated:** 15 November 2026  
**Status:** M5 implemented in source. M6 local technical checks complete; visual QA and production launch remain pending. M7 measurement plan prepared; actual post-launch review requires live traffic.

## M5 — SEO, analytics, and performance

### Implemented

- Per-page metadata, title templates, descriptions, canonical URLs, Open Graph, and Twitter sharing metadata.
- `public/og-studio-ridho.png` (1200 × 630) and `public/icon.svg`.
- Generated `sitemap.xml` and `robots.txt` routes based on `SITE_URL`.
- Project detail URLs stay `noindex` and are left out of the sitemap until publication permission is confirmed.
- Vercel Web Analytics custom event integration for hero CTA, portfolio navigation/cards, service CTA, concept preview, WhatsApp, and email clicks. Event data is limited to click location and a service/project/concept slug; no contact details or message contents are recorded.
- Optional Vercel Speed Insights integration for Core Web Vitals.
- Privacy disclosure at `/privacy`.
- Provider flags in `.env.example`; both analytics integrations default to disabled.

### Deployment setup still required

Set `NEXT_PUBLIC_SITE_URL` to the final canonical domain in Vercel. Enable Web Analytics and Speed Insights in the Vercel project dashboard, then set the corresponding `NEXT_PUBLIC_*_ENABLED=true` variables and deploy. Vercel documents Web Analytics as anonymous and cookie-free; custom events require a Pro or Enterprise plan. Speed Insights is available on all plans. See [Vercel Analytics](https://vercel.com/docs/analytics), [custom events](https://vercel.com/docs/analytics/custom-events), and [Speed Insights](https://vercel.com/docs/speed-insights).

### Event dictionary

| Event | Trigger | Dimensions |
|---|---|---|
| `hero_primary_cta_click` | Hero consultation CTA | location |
| `hero_portfolio_click` | Hero or selected-work portfolio link | location |
| `service_detail_click` | Service inquiry CTA | location, service slug |
| `project_card_click` | Portfolio card | location, project slug |
| `concept_preview_click` | Website concept card | location, concept slug |
| `whatsapp_click` | Other WhatsApp CTAs | location, item slug when relevant |
| `email_click` | Email CTA | location |

A WhatsApp click indicates the visitor opened a conversation link; it does not confirm that a message was sent or a lead became a client.

## M6 — QA and release

### Completed checks

- ESLint on `src/app`, `src/components`, `src/content`, and `src/lib`.
- `next build`, including TypeScript checks and static generation for project and concept detail routes.
- Project detail pages without publication approval are marked `noindex`; the sitemap only includes approved project details.

### Still required before production

- Visual review at 360, 390, 768, 1024, and 1440 px; keyboard/touch review; focus order; and reduced-motion check. Browser access was unavailable during this work, so these have not been visually verified.
- Verify WhatsApp URL and prefilled text on an actual device, plus email/contact links.
- Confirm each project's contribution, status, technology, screenshot safety, and permission to publish. Featured project entries are currently still under review.
- Review all Indonesian copy, real profile photo, pricing, maintenance scope, and payment terms with the business owner.
- Confirm the production domain and Vercel project settings. The public deployment has not been changed by this work.
- Enable analytics only after the Vercel dashboard settings and privacy disclosure are reviewed.
- Check live production links, page metadata, sitemap/robots responses, image loading, and console errors on the preview deployment.

## M7 — Post-launch review template

Complete this section 7–14 days after production launch, then repeat as useful.

| Measure | Observation |
|---|---|
| Review period | YYYY-MM-DD to YYYY-MM-DD |
| Total page views / visitors | |
| Top visited service or project routes | |
| Most viewed website concept | |
| Hero consultation clicks | |
| WhatsApp clicks by page/section | |
| Email clicks | |
| Qualified inquiries received | |
| Inquiry categories and recurring questions | |
| Performance metrics / Core Web Vitals | |
| Content or interaction issues observed | |
| Prioritized changes | |

Use click events as an intent signal and compare them with actual inquiries handled through WhatsApp/email. Do not report WhatsApp clicks as confirmed leads or sales. Choose the next website concept based on meaningful inquiry patterns and prospect feedback.
