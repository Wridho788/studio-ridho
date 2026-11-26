# Studio Ridho --- Redesign & Development Specification

**Document type:** Product, UX/UI, and Development Specification\
**Version:** 1.0\
**Status:** Draft for implementation\
**Product:** Studio Ridho\
**Website:** https://studio-ridho.vercel.app/\
**Primary market:** Indonesia\
**Design direction:** Modern Digital Agency\
**Proposed stack:** Next.js + TypeScript + Tailwind CSS

------------------------------------------------------------------------

## 1. Executive Summary

Studio Ridho will be repositioned from a conventional personal developer
portfolio into a **modern digital agency website** that communicates
business value, demonstrates delivery capability, and converts qualified
visitors into project inquiries.

The website must appeal primarily to Indonesian business owners,
especially UMKM, while remaining credible to startups and businesses
that need custom digital products.

The redesign is not a cosmetic refresh. It must improve:

-   Positioning and clarity of the services offered.
-   Trust and credibility through verifiable work.
-   Portfolio presentation and project storytelling.
-   Discovery of relevant website examples by business category.
-   Conversion paths, especially WhatsApp inquiries.
-   Mobile usability, performance, accessibility, and SEO.

### Core positioning

> **Studio Ridho helps businesses grow through useful digital
> solutions.**

Suggested Indonesian-facing headline:

> **Bantu bisnis Anda berkembang di dunia digital.**

Supporting message:

> Kami membangun website dan aplikasi yang dirancang sesuai kebutuhan
> bisnis, mulai dari memperkenalkan usaha hingga membantu operasional
> sehari-hari.

The positioning should communicate practical outcomes rather than lead
with technology names.

------------------------------------------------------------------------

## 2. Goals and Non-Goals

### 2.1 Goals

1.  Explain what Studio Ridho does within the first 5--10 seconds of a
    visit.
2.  Make services understandable to non-technical business owners.
3.  Show actual projects separately from concept/demo websites.
4.  Present industry-specific website examples for potential UMKM
    clients.
5.  Make it easy to start a relevant project inquiry through WhatsApp.
6.  Establish a consistent visual system across desktop and mobile.
7.  Improve technical quality: performance, accessibility, SEO, and
    maintainability.
8.  Provide a scalable content structure so new projects and demo
    websites can be added without redesigning the site.

### 2.2 Non-goals for the initial release

-   Building a full CMS unless content editing proves difficult without
    one.
-   Implementing user accounts, payments, or a client portal.
-   Publishing unverified testimonials, customer counts, satisfaction
    percentages, or delivery guarantees.
-   Presenting concept work as commissioned client work.
-   Building every possible UMKM industry demo before launch.
-   Adding decorative animation that does not improve comprehension or
    interaction.

------------------------------------------------------------------------

## 3. Target Audiences

### Primary: Indonesian UMKM owners

Examples: - Café and restaurant owners. - Beauty and personal-care
businesses. - Automotive workshops and service providers. - Retail and
local stores. - Other service-based businesses.

Their likely questions:

-   Apa yang bisa dibuat untuk bisnis saya?
-   Apakah ada contoh website untuk bisnis seperti milik saya?
-   Berapa perkiraan biaya dan waktu pengerjaan?
-   Apakah website bisa dibuka dengan baik di HP?
-   Bagaimana pelanggan menghubungi atau memesan?
-   Bagaimana cara memulai?

### Secondary: Growing businesses and startups

They may need: - Company or product websites. - Web applications. -
Internal business systems. - Mobile applications. - Custom workflows and
integrations.

### UX implication

Use plain Indonesian for business-facing copy. English terms may remain
where they are familiar in the industry, such as *website*, *booking*,
*dashboard*, and *mobile application*. Avoid technical jargon unless it
is explained.

------------------------------------------------------------------------

## 4. Brand and Visual Direction

### 4.1 Design direction

**Modern Digital Agency** --- bold, colorful, clean, approachable, and
business-oriented.

The visual identity should feel professional and current without looking
like a generic AI-generated agency template.

### 4.2 Proposed color tokens

These are initial design tokens, not final brand assets. Validate
contrast and visual balance during implementation.

  -----------------------------------------------------------------------
  Token                   Hex                     Intended use
  ----------------------- ----------------------- -----------------------
  `color-background`      `#F8FAFC`               Main page background

  `color-surface`         `#FFFFFF`               Cards and content
                                                  surfaces

  `color-text`            `#172554`               Primary text and
                                                  headings

  `color-primary`         `#2563EB`               Primary actions, links,
                                                  emphasis

  `color-accent`          `#F97316`               Limited highlights and
                                                  secondary emphasis

  `color-muted`           `#64748B`               Supporting text

  `color-border`          `#E2E8F0`               Dividers and borders
  -----------------------------------------------------------------------

Usage rules: - Blue is the primary interaction color. - Orange is an
accent, not a second primary color. - Use white and light gray surfaces
to preserve clarity. - Avoid gradients as a default background
treatment. - Do not apply glow, blur, or glassmorphism without a clear
purpose. - Ensure text and controls meet WCAG AA contrast where
applicable.

### 4.3 Typography

  -----------------------------------------------------------------------
  Role                    Typeface                Guidance
  ----------------------- ----------------------- -----------------------
  Headings                Plus Jakarta Sans       Strong hierarchy; avoid
                                                  excessive oversized
                                                  text

  Body                    Inter                   Comfortable reading and
                                                  predictable UI
                                                  rendering

  UI labels               Inter                   Medium weight, concise
                                                  labels
  -----------------------------------------------------------------------

Suggested scale (adjust responsively): - Display:
`clamp(2.5rem, 5vw, 4.5rem)` - H1: `clamp(2.25rem, 4vw, 3.5rem)` - H2:
`clamp(1.75rem, 3vw, 2.5rem)` - H3: `1.25rem–1.5rem` - Body:
`1rem–1.125rem` - Caption: `0.8125rem–0.875rem`

### 4.4 Layout and component styling

-   Use a consistent content container, approximately 1120--1200px
    maximum width.
-   Use a 12-column desktop grid where useful.
-   Use a spacing scale based on 4px or 8px increments.
-   Card radius: approximately 12--16px.
-   Buttons: clear labels, high contrast, comfortable touch targets.
-   Shadows: subtle and reserved for elevation.
-   Use real project screenshots, product imagery, and relevant
    photography as primary visual assets.
-   Use consistent image ratios and avoid random image treatments.

### 4.5 Motion

Motion should clarify state or provide restrained feedback: - Button
hover and pressed states. - Navigation menu transitions. - Subtle reveal
transitions only where they do not delay access to content. - Respect
`prefers-reduced-motion`. - Avoid scroll-jacking, excessive parallax,
looping decorative animations, and animated background clutter.

------------------------------------------------------------------------

## 5. Information Architecture

### 5.1 Initial sitemap

``` text
/
├── /services
│   ├── /services/business-website
│   ├── /services/web-application
│   └── /services/mobile-application
├── /work
│   └── /work/[project-slug]
├── /website-concepts
│   └── /website-concepts/[concept-slug]
├── /about
└── /contact
```

The initial release may keep service details and About content on the
homepage if the content is still limited. Dedicated pages should be
added when they provide meaningful SEO or conversion value.

### 5.2 Navigation

Recommended desktop navigation: - Logo: Studio Ridho - Layanan -
Portfolio - Website UMKM - Tentang - CTA: Konsultasi

Mobile navigation: - Compact header with accessible menu button. - Keep
a clear path to the main CTA. - Do not permanently cover important page
content with a large sticky element.

------------------------------------------------------------------------

## 6. Homepage Specification

Recommended homepage order:

1.  Header / navigation
2.  Hero
3.  Services
4.  Selected works
5.  Website solutions for businesses
6.  Why Studio Ridho
7.  Work process
8.  About
9.  FAQ
10. Contact CTA
11. Footer

### 6.1 Header

**Purpose:** Let visitors navigate quickly and find the primary
conversion action.

Content: - Studio Ridho wordmark or approved logo. - Links to Services,
Portfolio, Website UMKM, About. - Primary CTA: **Konsultasi Proyek**.

Requirements: - Clear active and hover states. - Keyboard-accessible
navigation. - Mobile menu with correct focus handling. - Header should
not dominate the viewport. - Use the same contact destination throughout
the site.

### 6.2 Hero

**Purpose:** Communicate audience, service, and value immediately.

Suggested copy:

**Eyebrow:** `WEB DEVELOPMENT · DIGITAL SOLUTIONS`

**Headline:**\
`Bantu bisnis Anda berkembang di dunia digital.`

**Supporting copy:**\
`Kami membangun website dan aplikasi yang dirancang sesuai kebutuhan bisnis, mulai dari memperkenalkan usaha hingga membantu operasional sehari-hari.`

**Primary CTA:** `Konsultasi Proyek`\
**Secondary CTA:** `Lihat Portfolio`

Visual: - One strong, relevant website/application composition. - Prefer
real work or a clearly labelled concept. - Avoid generic abstract 3D
illustrations and decorative floating UI. - Ensure the visual does not
compete with the headline.

Acceptance criteria: - Visitors can identify what Studio Ridho offers
without scrolling. - CTA destinations work. - Hero remains readable on
small screens. - No unverified statistics or client logos.

### 6.3 Services

Present services in business language, then explain technical scope.

#### Business Website

For businesses that need a professional online presence.

Possible deliverables: - Company or business profile. - Product/service
information. - Gallery and portfolio. - Location and operating hours. -
WhatsApp contact or inquiry flow. - Responsive design and basic SEO
setup.

#### Web Application

For businesses that need more than a public-facing website.

Possible deliverables: - Admin dashboard. - Inventory and operational
workflows. - Data management. - Reporting. - Role-based access where
required.

#### Mobile Application

For workflows that benefit from mobile access.

Possible deliverables: - Android/iOS application, depending on scope. -
Operational or customer-facing flows. - API integration. - Local/offline
capability where required and technically appropriate.

Do not imply that every feature is included in every project. Scope must
be defined per engagement.

### 6.4 Selected Works

**Purpose:** Demonstrate actual delivery capability.

Separate real projects from concepts.

Suggested project groups: - Client / Business Projects - Digital
Products - Internal or Experimental Projects (only if useful and clearly
labelled)

Each project card should contain: - Project name. - Category. - Status:
Live, In Development, Prototype, or Concept. - One-sentence summary. -
Actual screenshot or approved visual. - Link to case study or live
project, when available.

Each case study should include: 1. Overview. 2. Context or problem. 3.
Proposed solution. 4. Key features. 5. Project scope and contribution.
6. Technology stack, only when verified. 7. Screenshots. 8. Current
status. 9. Live link, if public and safe to share.

Do not invent client relationships, outcomes, metrics, or project
status.

### 6.5 Website Solutions for Your Business

**Purpose:** Help UMKM owners recognize a solution relevant to their
industry.

Initial concepts:

#### Restaurant & Café

-   Menu and pricing.
-   Food and venue gallery.
-   Location and operating hours.
-   WhatsApp ordering or reservation inquiry.
-   Clear mobile navigation.

#### Beauty & Personal Care

-   Treatment/service list.
-   Price list.
-   Gallery.
-   Team or practitioner information where approved.
-   Booking inquiry via WhatsApp.

#### Automotive Services

-   Service list.
-   Service explanations and indicative pricing where supplied.
-   Workshop location and operating hours.
-   WhatsApp consultation.
-   Clear contact and directions.

Each concept card must: - Be labelled `Website Concept` or `Demo`. -
Identify its industry. - Include a short business objective. - Link to a
working live demo where possible. - Never imply that the named business
commissioned or approved it unless that is true.

Start with three concepts, not ten. Validate which categories attract
meaningful inquiries before expanding.

### 6.6 Why Studio Ridho

Use concrete differentiators that can be supported.

Potential themes: - Solutions based on business needs. - Direct
communication with the person building the product. - Responsive,
practical interfaces. - Clear scope and project process. - Support after
launch, if this service is actually offered.

Avoid unsupported superlatives such as "best", "number one", or
"guaranteed results".

### 6.7 Work Process

Recommended four stages:

1.  **Diskusi kebutuhan** --- understand the business, audience, and
    problem.
2.  **Perencanaan** --- agree on scope, structure, timeline, and
    deliverables.
3.  **Design & Development** --- design, build, and review the solution.
4.  **Launch & Handover** --- deploy, hand over access/documentation,
    and provide agreed support.

Make it clear that timelines depend on project scope, content readiness,
feedback, and integrations.

### 6.8 About

Introduce Studio Ridho honestly as a small digital studio led by its
practitioner.

Potential content: - Short introduction. - Relevant professional
experience. - Core capabilities. - Working approach. - A real
professional photo if available and desired.

Do not imitate the scale of a large agency if the operating model is a
small studio. Direct access to the builder can be a strength.

### 6.9 FAQ

Initial questions: - Berapa biaya pembuatan website? - Berapa lama
pengerjaan website? - Apakah website bisa dibuka melalui HP? - Apakah
saya bisa mengubah konten sendiri? - Apakah domain dan hosting sudah
termasuk? - Apakah tersedia maintenance setelah website online? -
Bagaimana cara memulai proyek?

Answers must reflect the actual service model. If pricing is not
finalized, explain that estimates depend on scope rather than inventing
a starting price.

### 6.10 Contact CTA

Suggested heading:

`Punya rencana untuk mengembangkan bisnis secara digital?`

Supporting copy:
`Ceritakan kebutuhan bisnis Anda. Kita diskusikan solusi dan ruang lingkup yang paling sesuai.`

CTA: `Konsultasi via WhatsApp`

WhatsApp message should be prefilled with a concise, contextual message.
Example:

`Halo Studio Ridho, saya ingin konsultasi mengenai pembuatan website untuk bisnis saya.`

Use one verified WhatsApp number consistently across: - Header CTA. -
Service CTA. - Concept/demo CTA. - Contact section. - Footer.

### 6.11 Footer

Include: - Studio Ridho name and concise description. - Navigation
links. - Services. - Verified email and WhatsApp. - Relevant social
links. - Copyright year generated dynamically.

Remove duplicate or inconsistent contact details.

------------------------------------------------------------------------

## 7. Portfolio and Content Model

Use structured data rather than hardcoding repeated card markup.

### 7.1 Project model

Suggested TypeScript shape:

``` ts
type ProjectStatus =
  | "live"
  | "in-development"
  | "prototype"
  | "concept";

type ProjectCategory =
  | "business-project"
  | "digital-product"
  | "internal-tool";

type Project = {
  slug: string;
  name: string;
  summary: string;
  category: ProjectCategory;
  status: ProjectStatus;
  industry?: string;
  coverImage: string;
  screenshots?: string[];
  problem?: string;
  solution?: string;
  features?: string[];
  contribution?: string[];
  technologies?: string[];
  liveUrl?: string;
  featured: boolean;
};
```

Rules: - Only publish technologies that have been confirmed. - `liveUrl`
is optional and must be verified. - Use `in-development` when the
project is not publicly launched. - Do not expose private client data or
credentials in screenshots. - Distinguish personal/internal products
from commissioned client work.

### 7.2 Website concept model

``` ts
type WebsiteConcept = {
  slug: string;
  title: string;
  industry: string;
  summary: string;
  businessObjective: string;
  coverImage: string;
  previewUrl?: string;
  features: string[];
  label: "concept" | "demo";
};
```

A concept is a design/development demonstration, not proof of a client
engagement.

### 7.3 Initial content inventory

Before implementation, verify the current status and content for every
project.

Potential project inventory to review: - Gudangin - Arus - Hayya -
LapakBenz - Other portfolio projects that are approved for public
display

Do not automatically publish every project. Select work based on
relevance, visual quality, contribution clarity, and permission to
disclose.

------------------------------------------------------------------------

## 8. Google Maps Lead Discovery Workflow

Google Maps should be used to identify potential businesses and
understand their public online presence. It is a prospecting source, not
permission to represent a business as a client.

### 8.1 Workflow

1.  Search by industry and target area.
2.  Record publicly available business information that is relevant to
    outreach.
3.  Check whether the business already has a website.
4.  Review website quality and mobile usability.
5.  Identify a specific opportunity or gap.
6.  Prioritize businesses that have a clear need and enough public
    information to understand their offer.
7.  Create a generic industry demo or a private, clearly labelled
    concept.
8.  Contact the business through an appropriate public business channel.
9.  Explain that the concept is independent and ask permission before
    using the business name, logo, or photos publicly.

### 8.2 Prospect tracking fields

Suggested spreadsheet/CRM fields:

  -----------------------------------------------------------------------
  Field                               Description
  ----------------------------------- -----------------------------------
  Business name                       Public business name

  Industry                            Café, salon, workshop, retail, etc.

  Area                                City/neighbourhood

  Maps URL                            Public listing URL

  Existing website                    URL or `none-found`

  Contact channel                     Public business contact

  Opportunity                         Specific website improvement

  Priority                            High, Medium, Low

  Outreach status                     Not contacted, Contacted, Replied,
                                      Follow-up, Closed

  Notes                               Relevant observations
  -----------------------------------------------------------------------

Use public information responsibly. Do not collect unnecessary personal
data, scrape in ways that violate platform terms, or send repetitive
unsolicited messages.

### 8.3 Outreach principles

-   Personalize the message based on a real observation.
-   Do not claim the business website is broken without checking.
-   Do not imply endorsement or an existing relationship.
-   Do not send a generic mass message.
-   Do not publish a business-specific mockup without permission.
-   Provide an easy way for the recipient to decline further contact.

------------------------------------------------------------------------

## 9. UX, Responsive, and Accessibility Requirements

### 9.1 Responsive breakpoints

Use Tailwind defaults unless the current codebase has a documented
breakpoint system.

Test at minimum: - 360px mobile. - 390px mobile. - 768px tablet. -
1024px small desktop. - 1440px desktop.

### 9.2 Mobile-first requirements

-   No horizontal overflow.
-   Readable headings without awkward line breaks.
-   Cards stack logically.
-   Images use appropriate crops and aspect ratios.
-   Buttons have comfortable touch targets (prefer approximately 44px
    minimum).
-   Navigation works with keyboard and touch.
-   WhatsApp CTA remains discoverable without obstructing content.
-   Avoid oversized hero content that pushes all useful information too
    far down.

### 9.3 Accessibility

-   Semantic HTML landmarks and heading order.
-   Keyboard-accessible navigation and interactive components.
-   Visible focus indicators.
-   Descriptive link and button labels.
-   Alt text for informative images; empty alt for decorative images.
-   Sufficient color contrast.
-   Reduced-motion support.
-   Form labels and useful error messages if forms are added.

------------------------------------------------------------------------

## 10. Technical Implementation Specification

### 10.1 Proposed stack

-   Next.js (use the version already adopted by the repository unless an
    upgrade is explicitly planned).
-   TypeScript.
-   Tailwind CSS.
-   React components with clear separation between content and
    presentation.
-   Static or server-rendered content where appropriate.
-   Vercel deployment, subject to the existing project setup.

Do not upgrade major framework versions as part of the visual redesign
without a compatibility review.

### 10.2 Suggested folder structure

Adapt this to the current repository rather than replacing its structure
blindly.

``` text
src/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── services/
│   ├── work/
│   ├── website-concepts/
│   ├── about/
│   └── contact/
├── components/
│   ├── layout/
│   ├── navigation/
│   ├── sections/
│   ├── portfolio/
│   ├── concepts/
│   ├── services/
│   └── ui/
├── content/
│   ├── projects.ts
│   ├── services.ts
│   └── website-concepts.ts
├── lib/
│   ├── seo.ts
│   └── whatsapp.ts
└── styles/
    └── globals.css

public/
├── images/
│   ├── projects/
│   ├── concepts/
│   └── studio/
└── icons/
```

### 10.3 Component principles

-   Build reusable components only where repetition or shared behavior
    exists.
-   Avoid a single giant homepage component.
-   Keep content data separate from layout.
-   Use semantic HTML before adding ARIA.
-   Use `next/image` or the framework's recommended image optimization
    path.
-   Set explicit image dimensions or aspect ratios to reduce layout
    shift.
-   Use local or properly optimized fonts.
-   Keep dependencies lean.
-   Avoid adding animation libraries unless the interaction requires
    them.

### 10.4 WhatsApp URL utility

Create one utility to generate WhatsApp links from the verified business
number and an encoded message.

Do not hardcode different numbers across components.

The number must be stored in one configuration location and validated
before release.

### 10.5 SEO

Minimum requirements: - Unique page title and meta description. -
Canonical URL. - Open Graph metadata. - Descriptive page headings. -
Descriptive image alt text. - XML sitemap. - `robots.txt`. - Favicon and
social sharing image. - Structured data only where accurate and
applicable.

Potential structured data: - `Organization` or an appropriate local
business entity only if the real-world business details support it. -
`Service` for actual services. - `CreativeWork` or project-related
markup only where appropriate.

Do not add fake address, opening hours, ratings, reviews, or service
areas.

### 10.6 Performance

Targets (not guarantees; verify with testing): - Aim for Lighthouse
Performance 90+ on representative pages. - Aim for Accessibility 90+. -
Aim for Best Practices 90+. - Aim for SEO 90+.

Core Web Vitals goals: - LCP ≤ 2.5s. - INP ≤ 200ms. - CLS ≤ 0.1.

Optimization: - Compress and resize images. - Use modern image formats
where supported. - Avoid loading below-the-fold assets eagerly. - Limit
font weights and font files. - Avoid unnecessary client components. -
Avoid large decorative videos and third-party scripts. - Test on mobile
network throttling.

------------------------------------------------------------------------

## 11. Analytics and Conversion Measurement

Track only events that help evaluate the website's business purpose.

Suggested events: - `hero_primary_cta_click` - `hero_portfolio_click` -
`service_detail_click` - `project_card_click` -
`concept_preview_click` - `whatsapp_click` - `email_click`

Suggested dimensions: - Page path. - CTA location. - Service category. -
Project/concept slug.

Do not treat a WhatsApp click as a confirmed lead. It indicates intent
to open a conversation, not proof that a message was sent or a sale
occurred.

Before adding an analytics provider: - Choose a provider. - Review its
privacy implications. - Configure consent and disclosures where legally
required. - Avoid collecting sensitive information.

------------------------------------------------------------------------

## 12. Development Milestones

The milestones below are proposed for one developer. Estimates are
planning ranges, not delivery guarantees. Actual timing depends on the
state of the current codebase, content readiness, and feedback
turnaround.

### Milestone 0 --- Repository and Content Audit

**Estimate:** 0.5--1 day

Tasks: - Inspect current repository and deployment. - Identify framework
and dependency versions. - Review existing routes, components, assets,
and styling. - Capture current desktop and mobile screenshots. -
Inventory current portfolio projects and their status. - Verify email,
WhatsApp, social links, and domain. - Identify claims and content that
must be removed or corrected.

Deliverables: - Technical audit notes. - Content inventory. - List of
reusable components/assets. - Confirmed contact details. - Risk and
dependency list.

Exit criteria: - Current implementation and content are understood. - No
assumptions are made about unverified project details. - A safe
implementation baseline exists.

### Milestone 1 --- UX Structure and Wireframes

**Estimate:** 1--2 days

Tasks: - Confirm sitemap and navigation. - Define homepage section
order. - Create desktop wireframe. - Create mobile wireframe. - Define
project card and concept card information. - Define CTA destinations and
inquiry flow. - Review content hierarchy for UMKM owners.

Deliverables: - Sitemap. - Homepage wireframe. - Mobile wireframe. -
Page and section content outline. - CTA flow.

Exit criteria: - Every section has a clear user purpose. - Actual
projects and concepts are separated. - Primary conversion path is
defined.

### Milestone 2 --- Design System and UI Foundation

**Estimate:** 1--2 days

Tasks: - Implement color and typography tokens. - Define spacing,
container, radius, and shadow rules. - Build buttons, links, badges,
cards, section headers, and containers. - Define responsive behavior. -
Define hover, focus, active, and disabled states. - Establish image
treatment and aspect ratios.

Deliverables: - Design token implementation. - Reusable UI primitives. -
Responsive layout foundation. - Component usage rules.

Exit criteria: - Shared components are visually consistent. - Color
contrast and focus states are checked. - Desktop and mobile foundations
are ready.

### Milestone 3 --- Homepage Implementation

**Estimate:** 2--3 days

Tasks: - Build navigation and mobile menu. - Build hero. - Build
services. - Build selected works. - Build website concept showcase. -
Build differentiators and process. - Build About, FAQ, contact CTA, and
footer. - Add responsive behavior and interaction states.

Deliverables: - Complete responsive homepage. - Working navigation. -
Working CTA links. - Content driven by structured data where
appropriate.

Exit criteria: - Homepage is usable at all target breakpoints. - No
placeholder or fabricated claims remain. - Contact details are
consistent. - No major visual or interaction defects remain.

### Milestone 4 --- Portfolio and Concept Detail Pages

**Estimate:** 2--3 days

Tasks: - Implement project detail template. - Implement website concept
detail template. - Add status and category labels. - Add screenshot
galleries. - Add live preview links where available. - Add related
projects/concepts navigation. - Add metadata for each page.

Deliverables: - Reusable project detail page. - Reusable concept detail
page. - Initial approved project entries. - Initial three industry
concepts, subject to content and asset readiness.

Exit criteria: - Project status and contribution are accurate. -
Concepts are clearly labelled. - Links and screenshots are verified. -
Detail pages work on mobile.

### Milestone 5 --- SEO, Analytics, and Performance

**Estimate:** 1--2 days

Tasks: - Add metadata and Open Graph. - Add sitemap and robots
configuration. - Add structured data only where justified. - Add
selected conversion events. - Optimize images and fonts. - Review
client/server component boundaries. - Run Lighthouse and Core Web Vitals
checks.

Deliverables: - SEO baseline. - Analytics event implementation. -
Performance report. - List of remaining technical issues.

Exit criteria: - Metadata is unique and valid. - Analytics events fire
as expected. - No major performance regression. - No fabricated
structured data.

### Milestone 6 --- QA, Content Review, and Launch

**Estimate:** 1--2 days

Tasks: - Test responsive layouts. - Test navigation and all CTA
destinations. - Test WhatsApp message encoding. - Test image loading and
missing-image states. - Check keyboard navigation and focus. - Check
console errors and broken links. - Verify spelling and Indonesian
copy. - Verify project permissions and concept disclaimers. - Deploy to
preview, review, then production.

Deliverables: - QA checklist. - Preview sign-off. - Production
deployment. - Launch notes and known limitations.

Exit criteria: - No critical or high-severity defects. - All public
content is approved and accurate. - Primary inquiry path works. -
Production deployment is verified.

### Milestone 7 --- Post-launch Improvement

**Timing:** 1--2 weeks after launch, then ongoing

Tasks: - Review page visits and CTA clicks. - Identify the most visited
service and concept pages. - Review inquiry quality. - Improve weak
sections based on observed behavior. - Prioritize additional industry
demos based on prospect demand. - Add case studies as real work becomes
available.

Deliverables: - Initial performance and conversion review. - Prioritized
improvement backlog. - Recommendation for the next demo category.

Exit criteria: - Improvements are based on actual usage or prospect
feedback, not visual preference alone.

### 12.1 Milestone summary

  Milestone   Focus                             Estimate
  ----------- ----------------------------- ------------
  M0          Audit                           0.5--1 day
  M1          UX and wireframes                1--2 days
  M2          Design system                    1--2 days
  M3          Homepage                         2--3 days
  M4          Portfolio and concepts           2--3 days
  M5          SEO, analytics, performance      1--2 days
  M6          QA and launch                    1--2 days
  M7          Post-launch                        Ongoing

**Estimated implementation range:** approximately 9--15 working days,
excluding delays caused by missing content, assets, approvals, or scope
changes.

------------------------------------------------------------------------

## 13. Definition of Done

The redesign is ready for launch when:

### Brand and content

-   [ ] Modern Digital Agency positioning is clear.
-   [ ] Indonesian business owners can understand the services.
-   [ ] No unsupported metrics, testimonials, or client claims remain.
-   [ ] Project statuses and contributions are verified.
-   [ ] Concept/demo projects are labelled clearly.
-   [ ] Contact information is consistent.

### UX and UI

-   [ ] Desktop and mobile layouts are complete.
-   [ ] Navigation and CTAs work.
-   [ ] Portfolio and concept categories are distinct.
-   [ ] Visual hierarchy is consistent.
-   [ ] No unnecessary decorative UI remains.
-   [ ] Focus and interaction states are implemented.

### Technical

-   [ ] No TypeScript or build errors.
-   [ ] No critical browser console errors.
-   [ ] No broken internal links.
-   [ ] Images are optimized.
-   [ ] Metadata and sitemap are valid.
-   [ ] Analytics events are tested, if enabled.
-   [ ] Accessibility and responsive checks are complete.

### Business conversion

-   [ ] WhatsApp link uses the verified number.
-   [ ] Prefilled message is relevant.
-   [ ] Service and concept CTAs have clear destinations.
-   [ ] Inquiry path is tested on mobile and desktop.

------------------------------------------------------------------------

## 14. Risks and Decisions to Confirm

The following items must be confirmed before or during implementation:

  -----------------------------------------------------------------------
  Item                    Why it matters          Required action
  ----------------------- ----------------------- -----------------------
  Existing codebase       Avoid unnecessary       Audit repository first
  structure               rewrite                 

  Final logo/wordmark     Brand consistency       Reuse approved asset or
                                                  define a text wordmark

  WhatsApp number and     Conversion reliability  Verify and centralize
  email                                           

  Project statuses        Portfolio accuracy      Confirm each project

  Project screenshots     Visual credibility      Capture approved
                                                  current product screens

  Project permissions     Public disclosure       Confirm what may be
                                                  shown

  Pricing model           FAQ and sales           Decide whether to
                          expectations            publish packages or
                                                  quote by scope

  Domain and metadata     SEO and canonical URLs  Verify production
                                                  domain

  Analytics provider      Measurement and privacy Select only if useful
                                                  and configure correctly

  UMKM concept assets     Rights and authenticity Use owned/licensed
                                                  assets or obtain
                                                  permission
  -----------------------------------------------------------------------

------------------------------------------------------------------------

## 15. Recommended Execution Order

Do not build all concept websites before the Studio Ridho redesign is
live.

Recommended order:

1.  Audit and correct the existing website.
2.  Finalize positioning, wireframes, and design system.
3.  Launch the redesigned Studio Ridho homepage with verified projects.
4.  Build the first restaurant/café concept.
5.  Build the beauty/personal-care concept.
6.  Build the automotive-services concept.
7.  Start targeted prospect discovery using Google Maps.
8.  Measure which concept and industry produce meaningful inquiries.
9.  Expand the portfolio and demo library based on demand.

This order reduces the risk of spending significant development time on
demo websites before the agency's own conversion path is ready.

------------------------------------------------------------------------

## 16. Final Product Principle

Studio Ridho should not merely claim that it can build professional
websites and applications. Its own website must demonstrate that
capability.

A business owner should be able to:

1.  Understand the services.
2.  Find an example relevant to their business.
3.  Inspect the quality of the work.
4.  Understand how the project process works.
5.  Start a conversation without friction.

**The redesign succeeds when it improves clarity, credibility, and
qualified inquiries---not merely when it looks more modern.**
