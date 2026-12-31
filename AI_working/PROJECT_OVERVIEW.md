# Next Vision Technologies website: project overview for AI assistants

> **Read this first.** It explains what every file does, where new code belongs and the traps that have already cost time.
> Keep it accurate: after every task, update the sections your change affects and add an entry to [CHANGELOG.md](CHANGELOG.md).
> Last updated: 2026-12-31

---

## 1. What this project is

The marketing website of **Next Vision Technologies (Pvt.) Ltd.**, a software house in Lahore (Pakistan) with a UK presence.
It sells AI automation, AI chatbots, SaaS/custom software, websites, e-commerce and digital marketing (SEO, Meta/Google ads).

- Live domain: `https://www.nextvision-technologies.com` (set in `src/content/site.ts`)
- Audience: business owners in Pakistan and the UK. English site; the chatbot also replies in Roman Urdu.
- The site owner usually writes instructions in Roman Urdu/English. Reply in the same style.

## 2. Tech stack

| Area | Choice |
|---|---|
| Framework | **Next.js 16.4** (App Router, Turbopack, **Cache Components**, Partial Prefetching) |
| UI | React 19, TypeScript (strict), Tailwind CSS 4 (`@theme` tokens in `globals.css`) |
| Font | **Plus Jakarta Sans** via `next/font/google` (`--font-jakarta`) for headings and body |
| Icons | `lucide-react`; brand logos from `simple-icons` |
| Smooth scroll | `lenis` (desktop only) |
| Email | Resend REST API from `src/app/api/contact/route.ts` (env vars below) |
| Images | WebP in `/public`, served through `next/image` |
| Analytics | **Google Tag Manager** `GTM-PM9BTDMZ` via `@next/third-parties/google` (`GoogleTagManager` in `layout.tsx`, ID in `site.ts`). Add GA4, Meta Pixel etc. inside GTM, not in code |

Commands: `npm run dev` (localhost:3000) · `npm run build` · `npm run start` · `npm run lint`.

Environment variables (`.env.example` → `.env.local`, and in Vercel): `RESEND_API_KEY`, `CONTACT_TO`, `CONTACT_FROM`.

## 3. Folder architecture and rules

```
/
├── AI_working/            Docs for AI assistants (this file, changelog, design previews, seo-off-page-kit.md for the owner)
│   └── design-previews/   Standalone HTML mock-ups shown to the owner for approval
│   └── company-profile/   Company profile PDF for clients (company-profile.html = source, company-profile.pdf = output)
├── Logo/00-Final/webp/    Master brand logo (source file, not served)
├── public/                Static files served at the site root
│   ├── brand/             Logos used by the site (header, OG image, app icons)
│   ├── company-docs/      SECP and FBR registration documents (A4 WebP) for /company-registration
│   ├── blog/              Blog cover images (16:9 WebP, ideally 3840x2160; at least 1920x1080)
│   ├── projects/          Projects Gallery screenshots (1440x900 WebP)
│   └── team/              Team photos
├── src/
│   ├── app/               ROUTES ONLY: pages, layouts, metadata, sitemap, robots, API
│   ├── components/        Shared building blocks used by several pages or features
│   │   ├── article/       Long-form text rendering (blog posts + legal pages)
│   │   ├── cards/         Cards reused across areas (ServiceCard)
│   │   ├── layout/        Header, Footer, MegaMenu, theme, smooth scroll, WhatsApp button
│   │   ├── sections/      Page-level sections (PageHero, CtaBand, Faq, PageSkeleton...)
│   │   ├── seo/           JSON-LD structured data
│   │   └── ui/            Small primitives (Button, SectionHeading, icons, RichText)
│   ├── features/          Code that belongs to ONE area of the site
│   ├── content/           ALL website text and data. Edit these to change the site
│   ├── hooks/             Reusable React hooks
│   ├── lib/               Plain helper functions (no React)
│   └── types/             TypeScript types for the content data
├── CLAUDE.md              Working rules for AI assistants
├── AGENTS.md              Next.js agent rules (auto-written by `next dev`, do not edit)
└── README.md              Human-facing setup guide
```

**Where does new code go?**
- Used by one area only → `src/features/<area>/`
- Used by two or more areas/pages → `src/components/<group>/`
- **A feature never imports from another feature.** If two features need it, move it to `components/`.
- No React, just a function → `src/lib/`
- Text, lists, prices, people, SEO copy → `src/content/` (one file per topic)
- A data shape → `src/types/content.ts`
- `node_modules/` and `.next/` must stay in the project root (Node/Next require it). They are hidden in VS Code via `.vscode/settings.json`.

## 4. File-by-file map

### 4.1 Routes: `src/app/`
| File | Purpose |
|---|---|
| `layout.tsx` | Root layout: Plus Jakarta Sans font, global metadata (incl. Google Search Console verification), theme-init script, Google Tag Manager (+ `<noscript>` iframe), Header, Footer, WhatsApp button, ChatBot, SmoothScroll, site JSON-LD |
| `globals.css` | Tailwind 4 `@theme` design tokens (colours, fonts, radius, shadows), dark mode overrides, utilities (`text-gradient`, `bg-logo-gradient`, `section-dark`), pinned-hero and hacker-terminal CSS, `prose-nv` article styles |
| `page.tsx` | Home: pinned hero, stats, services tabs, why-us bento, process, pricing, reviews (hidden until real), quote form, FAQ |
| `about/page.tsx` | About page |
| `services/page.tsx` | All services grouped by category |
| `services/[slug]/page.tsx` | One service (16 slugs). Reads `params` inside `<Suspense>` |
| `projects/page.tsx` | **Projects Gallery** (was `/portfolio`, 308 redirect in `next.config.ts`). Animated stat cards (`CountUp`) + `ProjectsGallery` + CollectionPage/ItemList JSON-LD |
| `blog/page.tsx` | Blog index: latest post as a wide card, then a 1/2/3-column grid |
| `blog/[slug]/page.tsx` | Blog post: hero with writer + reviewer, cover image, takeaways, body blocks, service CTA, FAQ, author/reviewer cards, BlogPosting + FAQPage JSON-LD. Reads `params` inside `<Suspense>` |
| `pricing/page.tsx` | Growth packages |
| `team/page.tsx` | Leadership team (cards: photo, name, title, social links, "View profile") |
| `team/[slug]/page.tsx` | Team member profile (`/team/ali-raza` etc.): about, background (role, expertise, education, experience), book/email buttons, rest of the team, ProfilePage + Person JSON-LD. Reads `params` inside `<Suspense>` |
| `products/page.tsx` | Our Products page: the five software products (view in `features/products/ProductsView.tsx`, data in `content/products.ts`) |
| `courses/page.tsx`, `courses/[slug]/page.tsx` | Course list and course detail pages (view in `features/courses/CourseView.tsx`, posters in `public/courses/`) |
| `jobs/page.tsx`, `jobs/[slug]/page.tsx` | Careers list and job detail (`[slug]` reads `params` inside `<Suspense>`). Job page shows `preference` (if set) and an `#apply` section with `JobApplyForm` |
| `contact/page.tsx`, `book-demo/page.tsx` | Contact form and demo booking |
| `(legal)/*/page.tsx` | Terms, privacy, refund, GDPR, security, cookies (all render `LegalView`) |
| `(legal)/company-registration/page.tsx` | **Company Registration**: registration details (no incorporation date card, owner's request), official documents (popup viewer, no download), verify steps, SECP online record, fraud notice, FAQ (renders `CompanyRegistrationView`). First item in the Legal menu and footer |
| `(locations)/*/page.tsx` | Local SEO pages: software-house-lahore, web-development-company-uk, ai-chatbot-development-uk, whatsapp-automation-uk, wordpress-development-uk (to add one: add an entry to `locations.ts` and a 5-line page.tsx; footer link optional) |
| `site-map/page.tsx` | Human-readable sitemap built from `content/seo.ts` |
| `sitemap.ts`, `robots.ts`, `manifest.ts` | sitemap.xml, robots.txt, web manifest |
| `opengraph-image.tsx` | Default social share image |
| `not-found.tsx` | 404 page |
| `api/contact/route.ts` | Receives contact, demo and chatbot lead submissions and emails them via Resend |
| `api/apply/route.ts` | Receives job applications (multipart form + CV: PDF/DOC/DOCX, max 4 MB) and emails them via Resend with the CV attached. Returns `cvSent: false` when `RESEND_API_KEY` is missing or the email fails, so the form asks the applicant to attach the CV in Gmail/WhatsApp |
| `favicon.ico`, `icon.png`, `apple-icon.png` | Favicons. `favicon.ico` holds 16/32/48 px; `icon.png` is 192x192 |

### 4.2 Shared components: `src/components/`
| File | Purpose |
|---|---|
| `layout/Header.tsx` | Top bar (email, phones, socials) + sticky nav: **Home** link, mega-menu groups (close immediately when a link inside is clicked), theme toggle, Book a Demo, mobile drawer (also closes on link tap). Logo: `/brand/logo-header.webp` (light) and `logo-header-white.webp` (dark) |
| `layout/MegaMenu.tsx` | Dropdown panel content + promo illustrations |
| `layout/NavigationProgress.tsx` | Logo-gradient loading bar at the top while a page loads (starts on internal link clicks, finishes on route change, 15 s safety timeout). Rendered in `layout.tsx` |
| `layout/Footer.tsx` | Footer (still uses `/brand/logo-tagline-white.svg`) + full-width "Find us on Google" band: address, View on Google, Get directions, lazy Google Maps iframe pinned to our listing |
| `layout/ThemeToggle.tsx` | Light/dark toggle + `themeInitScript` (runs before paint) |
| `layout/SmoothScroll.tsx` | Lenis smooth scrolling for desktop |
| `layout/WhatsAppButton.tsx` | Floating WhatsApp button |
| `layout/HolidayGreeting.tsx` + `.css` | Client: seasonal greeting. Every site open / refresh shows the full card (New Year countdown that turns into fireworks at midnight, "Book a free consultation" CTA, team sign-off, a typewriter title (`useTypewriter`), a flying Santa sleigh (inline SVG `SantaSleigh`, original drawing, hidden in New Year mode), auto-closes after 12 s, pauses on hover); after it closes a small bottom banner stays (closable for the visit). Sends GTM events (`holiday_card_*`, `holiday_banner_*`). Plain CSS with `nv-xmas-` prefix. Dates and text in `content/holiday.ts` (mounted in `app/layout.tsx`) |
| `layout/NewYearPoster.tsx` + `.css` | New Year poster shown inside the HolidayGreeting dialog from `newYear.from` (`holiday.ts`): canvas fireworks, gold ribbon, glowing year dropping in digit by digit, gold tagline, countdown to midnight (then "Welcome to 2027"), team row with large photos, names and roles, service chips, gold CTA. Only `.nv-ny-content` scrolls on short screens; wide screens up to 1000px tall get a two-column layout (`.nv-ny-col`) so it fits laptops. Prefix `nv-ny-` |
| `ui/Fireworks.tsx` | Shared canvas fireworks (`intense`, `active`, `className`); pauses when the tab is hidden, off for reduced motion. Used by NewYearPoster and NewYearWish |
| `sections/PageHero.tsx` | Dark page header with breadcrumb (+ `PixelCluster` motif) |
| `sections/Blocks.tsx` | CtaBand, Faq (answers support [text](link) and **bold**), process steps, stats, testimonials |
| `sections/PageSkeleton.tsx` | Suspense fallback for `[slug]` pages |
| `article/ArticleBlocks.tsx` | Renders content `Block`s (h2, h3, p, ul, ol, tip, quote, table, **image**: `{ type: "image", src, alt, width, height, caption? }`, **agentDemo**, **stats**) for blog and legal pages |
| `article/AgentDemo.tsx` | Client: animated "AI agent at work" panel for the `agentDemo` block (server HTML = finished state; loops only on screen; respects reduced motion) |
| `article/AgentHub.tsx` + `.css` | Pure-CSS animated AI hub illustration for the `agentHub` block (scales with `cqw`) |
| `article/AgentRelay.tsx` + `.css` | Client: three-agent relay animation for the `agentRelay` block (server HTML = finished state; loops only on screen) |
| `article/ThreeWayMatch.tsx` + `.css` | Client: animated three-way match (PO, goods receipt, invoice) for the `threeWayMatch` block; flags a price difference, waits for approval, then clears for payment (server HTML = finished state) |
| `article/ExpiryTracker.tsx` + `.css` | Client: animated document expiry check for the `expiryTracker` block (type `ExpiryRow` = doc, person, days left); each document is read, a bar shows days left and the 60/30/7-day alert badge appears (server HTML = finished state; `nv-exp-` prefix) |
| `article/GuidedBuying.tsx` + `.css` | Client: animated guided buying portal for the `guidedBuying` block (type `BuyingItem` = name, supplier, price, `pick`, `note`); a search is typed, approved items appear, AI marks its pick, policy checks tick, the request is sent (server HTML = finished state; `nv-gb-` prefix) |
| `article/NewYearWish.tsx` + `.css` | Blog block `newYearWish` (year, title, message, team names from `team.ts`, caption): fireworks, glowing year, typed message, team photos signing in. Animates only on screen; server HTML is the finished card. Prefix `nv-nyw-` |
| `article/TrendGrid.tsx` + `.css` | Blog block `trendGrid` (title, items of `TrendItem` {icon, title, text, href, label}, caption): numbered cards that rise in one by one on scroll, each linking to a service. Server HTML shows every card; still for reduced motion. Prefix `nv-tg-` |
| `article/StatsRow.tsx` | Client: count-up research numbers for the `stats` block (only use figures from a linked source) |
| `article/ArticleChrome.tsx` | Reading progress bar, table of contents, share buttons |
| `cards/ServiceCard.tsx` | Service card with per-category tint (services pages + location pages) |
| `seo/SiteJsonLd.tsx` | Organization, ProfessionalService (Lahore office), WebSite JSON-LD + `BreadcrumbJsonLd` + `JobPostingJsonLd` (jobs pages) |
| `ui/Button.tsx` | `Button` + `buttonClass()` variants |
| `ui/CountUp.tsx` | Number that counts up from 0 when scrolled into view (real value in HTML + screen-reader text; reduced motion shows the final value) |
| `ui/RichText.tsx` | Renders `[text](href)` links and `**bold**` inside content strings |
| `ui/ScrollReveal.tsx` | Animates `data-reveal` elements on scroll |
| `ui/SectionHeading.tsx`, `ui/ServiceIcon.tsx`, `ui/SocialIcons.tsx` | Heading block, icon tiles, brand social icons |

### 4.3 Features: `src/features/`
| Folder | Files |
|---|---|
| `home/` | `PinnedHero` (scroll-driven hero), `CodeTerminal` (**hacker SSH terminal**: boot sequence, decrypt bar, typed "Welcome to Next Vision Technologies", matrix rain canvas, pauses off-screen), `HeroAnimation` (CSS backdrop), `Typewriter` (hero words), `ServiceTabs`, `TechMarquee` |
| `projects/` | `ProjectsGallery` (client): filter chips (All / Websites / Software & Portals / AI) and project cards with browser-frame screenshots |
| `blog/` | `PostCard`, `PostByline` (writer + reviewer photos and names linked to team pages; `size` sm/md) |
| `chat/` | `ChatBot` (launcher), `ChatPanel` (lazy chat window), `engine.ts` (rule-based matching; no AI API is called) |
| `contact/` | `ContactForm`, `DemoBooking` |
| `jobs/` | `JobApplyForm` (client): name, phone, email, gender (optional), city, experience, LinkedIn, note, CV upload → `/api/apply`; then a "Send on Gmail" / "Send on WhatsApp" step with a pre-written message. GTM events `job_application`, `job_apply_channel` |
| `legal/` | `LegalView` (policy pages), `CompanyRegistrationView` (/company-registration), `DocumentGallery` (client: document cards + native `<dialog>` popup with Previous/Next and arrow keys; the document is fitted with `object-contain` so the whole page shows without scrolling, popup width follows the A4 ratio of the screen height) |
| `locations/` | `LocationView`: hero, stats, long-form sections, industries, reasons, services, process, FAQ + FAQPage JSON-LD |
| `pricing/` | `PricingCards` |
| `team/` | `TeamGrid` (simple cards, whole card links to the profile), `MemberProfile` (profile page body), `MemberSocials` (shows only links filled in `team.ts`) |

### 4.4 Content: `src/content/` (one topic per file)
| File | Holds |
|---|---|
| `company.ts` | Legal registration facts (legal name, SECP CUIN 0366776, FBR No. K680541, incorporation 17 Nov 2026, registered office), `secpRecord`, `companyDocuments`, trust points and FAQs. Values copied exactly from the documents |
| `holiday.ts` | `holidaySeasons`: one entry per greeting season (2026-27 and 2027-28 set up), each with its own `id`, `from`/`until`/`newYearAt` (visitor local time), card wording, CTA, signers (looked up in `team.ts` for photos), banner text and `autoCloseSeconds`. Add a new year by copying an entry with a new `id` |
| `site.ts` | Company name, URL, `emailLink(subject?, body?)` + `emailBodies` (every email link opens the mail app with our address, a subject and a template; never write `mailto:` by hand), GTM container ID (`gtmId`), Google Business Profile (`google`: share link, map name, `kgmid` /g/11_1lpfmmp, directions query), `mapOffices` (footer "Find us on Google" blocks, UK first then Lahore; empty `mapQuery` hides the map), email, phones, offices, socials, stats, `whatsappLink()` |
| `navigation.ts` | `mainNav` (mega menu groups) and `footerNav` |
| `services.ts` | 16 services, `getService()`, `serviceCategories` |
| `projects.ts` | `projectStats` (company totals: 100+ projects, 50+ websites, 30+ software & AI, 20+ industries) and 19 Projects Gallery entries (`type`: Website / Software / AI, `publicSite: false` hides the live link for login-only software) |
| `blog.ts` | Blog posts (published + drafts), `postImage()`, `postAuthor()`, `postReviewer()`, `draftSlugs` |
| `people.ts` | Blog writer/reviewers and `reviewerByCategory` |
| `seo.ts` | Title + meta description + sitemap settings for EVERY page. A page without an entry throws at build. `serviceSeo` = keyword titles for services, `descriptionOverrides` = hand-written descriptions for generated pages |
| `pricing.ts` | Silver/Gold/Platinum packages |
| `team.ts` | Leadership team (with specialty, education, experience, bio, socials), `memberSlug()`, `getMember()` `hidden: true` on a member hides them from /team, About, schema, sitemap and the chatbot (profile stays, noindex); use `visibleTeam` for any list shown to visitors. Ehtisham is hidden (2026-12-24). |
| `jobs.ts` | Open roles + `getJob()`. Each job needs `posted` (ISO date) for the JobPosting schema; `remote: true` adds work-from-home; optional `preference` (e.g. female candidates preferred) shows on the card and page but is kept out of the JobPosting schema |
| `products.ts` | The five software products shown on /products (modules, audience, benefits; no prices) |
| `courses.ts` | The six courses: details, related service, related posts, FAQs (no fees or dates until the owner confirms) |
| `testimonials.ts` | Client reviews (placeholders, hidden until real) |
| `locations.ts` | Location landing page copy (`LocationPage` type): title, heading, intro, sections, reasons, industries, process, faqs. Only true claims: no UK office address exists yet |
| `legal.ts` | Legal pages content + `legalUpdated` date |
| `chatbot.ts` | Chatbot intents and replies (EN + Roman Urdu) |

### 4.5 Other source
| File | Purpose |
|---|---|
| `types/content.ts` | All content types: Service, Block, **Post** (with `tags`, `focusKeyword`, `seoTitle`, `metaDescription`, `cover`, `coverAlt`, `author`, `reviewer`), Person, LegalPage, NavGroup, Package, Job, TeamMember, chatbot types |
| `lib/seo.ts` | `pageMetadata(path)`: title, description, canonical, Open Graph, Twitter from `content/seo.ts`. Adds " \| Next Vision Technologies" only when the title stays within 60 characters |
| `lib/format.ts` | `formatDate()`, `headingId()` |
| `lib/files.ts` | `publicFile()` (server only) |
| `hooks/useScroll.ts` | One shared rAF-throttled scroll listener |

### 4.6 Root config
| File | Purpose |
|---|---|
| `next.config.ts` | `cacheComponents`, `partialPrefetching`, `poweredByHeader: false`, security headers (HSTS, X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy; no COOP/CSP on purpose, see comments), redirects (`/portfolio` → `/projects` permanent; draft posts → `/blog` temporary), Turbopack CSS rule |
| `eslint.config.mjs`, `tsconfig.json` | Lint and TypeScript (`@/*` → `src/*`) |
| `.vscode/settings.json` | Hides `node_modules`, `.next` and generated files in the Explorer |

## 5. How to do common tasks

**Add a blog post** (`src/content/blog.ts`)
1. Add an object to `allPosts`: `slug` (contains the focus keyword), `title` (the H1, contains the keyword), `excerpt`, `category`, `date`, `readMinutes`, `service`, `focusKeyword`, `keywords` (related phrases for the page's meta keywords; without it the page uses only the focus keyword, never the site-wide list), `seoTitle` (≤ 60 chars), `metaDescription` (140-160 chars), `cover`, `coverAlt`, `takeaways`, `body`, `faqs`.
2. Writer defaults to Babar Ali. Reviewer comes from `reviewerByCategory` in `people.ts` (AI → Ehtisham Iftikhar, Web → Ali Raza, SEO/Marketing → Muhammad Ahsan Khan) unless `reviewer` is set. Exceptions set by the owner: `gemini-agent` and `custom-gpt-retirement` are reviewed by Ali Raza.
3. Put the cover at `/public/blog/<name>.webp`, 3840x2160, licensed for commercial use (Unsplash/Pexels).
4. SEO entry, sitemap and JSON-LD are generated automatically.

**Add a project**: add to `projects.ts` and save a 1440x900 WebP screenshot at `/public/projects/<slug>.webp`. Never show logins or passwords; blur them in screenshots.

**Add a page**: create `src/app/<route>/page.tsx`, export `metadata = pageMetadata("/<route>")`, and add a matching entry to `staticPages` in `content/seo.ts` (the build fails without it). Add it to `navigation.ts` if it belongs in the menu.

**Update the company profile PDF** (`AI_working/company-profile/`): edit `company-profile.html` (A4 pages, brand colours from `globals.css`, Plus Jakarta Sans from Google Fonts, logos from `public/brand/`), then render it with installed Chrome (needs internet for the font):
`"C:/Program Files/Google/Chrome/Application/chrome.exe" --headless=new --no-pdf-header-footer --virtual-time-budget=15000 --print-to-pdf=<abs path>\company-profile.pdf file:///<abs path>/company-profile.html`
Check every page as an image afterwards (`pypdfium2`), since content that overflows a page hides under the footer. When contacts, services or registration details change on the site, update the profile too.

## 6. Design system
- Colours (from the logo): deep indigo `#1F0A4D` / `#2A0E6B`, violet `#5B21B6`, magenta `#A21CAF`, logo gradient `#8B2BE2 → #F0437A → #FF9A3C`. All tokens live in `globals.css` `@theme`; dark mode via the `.dark` class.
- Use tokens (`text-heading`, `bg-card`, `border-line`, `text-brand-600`, `bg-primary`...) instead of raw hex in components.
- Font: Plus Jakarta Sans everywhere; headings use `letter-spacing: -0.02em`.
- Gradient is an accent only, never a background behind body text.
- Design changes are shown to the owner first as a standalone HTML file in `AI_working/design-previews/`, then implemented after approval.

## 7. Gotchas (learned the hard way)

- **Hero terminal sizing:** its font and height come from CSS in `globals.css` (container query units on `.pinned-hero__terminal`), not Tailwind text classes. Do not add `text-[..px]` to `.nv-terminal__code`: utilities would override the responsive size. The hero switches to its mobile layout below 1024px (CSS media queries and `lg:` classes in `PinnedHero.tsx` must stay in sync).

- **Favicon in Google results:** Google needs `/favicon.ico` or an icon whose size is a multiple of 48px (48, 96, 144, 192). A 512px-only icon shows as a grey globe in search results.
- **After `git pull`, run `npm install`:** teammates add packages (e.g. `@next/third-parties`); without it the dev server fails with "Module not found". Do not run `npm ci` while `npm run dev` is running on Windows: locked files make it delete half of node_modules.
1. **This is Next.js 16.4, not the version in your training data.** Read `node_modules/next/dist/docs/` before using an API (see `AGENTS.md`).
2. **Cache Components:** reading `params`/`searchParams` outside `<Suspense>` triggers the dev error "Next.js encountered URL data during prerendering". Pattern: a sync page renders `<Suspense fallback={<PageSkeleton />}><Content params={params} /></Suspense>`.
3. **Replacing an image?** Save it under a **new file name**. `next/image` caches optimised images by URL (about 4 hours), so overwriting a file keeps showing the old picture.
4. **Stale dev server:** after changing shared components (Header) or `next.config.ts`, a hydration mismatch ("server rendered `<button>`, client `<a>`") usually means the dev cache is stale: stop the server, delete `.next/dev`, restart.
5. Many source files use **CRLF** line endings. When editing with scripts, normalise to `\n`, edit, then restore `\r\n`.
6. React lint forbids calling `setState` directly inside `useEffect`; derive values during render instead.
7. `Math.random()`/`Date` in render cause hydration mismatches; only use them inside effects/timers.
8. **Never publish personal ID numbers.** The SECP record's "Applicant ID" is the director's CNIC; it is deliberately left off the site. Check any pasted government record for CNICs, phone numbers or signatures before publishing.
9. **`next/image` sizes:** give fixed-size images their *displayed* `width`/`height` (header logo: 211x44), not the file's pixel size, or Next serves a 1920 px version.
10. **Don't enable `experimental.inlineCss`.** Measured 2026-11-20: home HTML grew from 58 KB to 110 KB gzipped (CSS duplicated in the RSC payload) versus a 16.5 KB cacheable CSS file.
11. PageSpeed baseline (mobile, 2026-11-20): Performance 97, Accessibility/Best Practices/SEO 100. Remaining items are GTM's unused JS (third party), Next's built-in polyfills (not configurable) and Speed Index from the animated hero terminal (intentional).
12. **Google Maps embed:** a name-only `q=` also pins the nearby "Nextech Vision" listing. Use `q=<listing name>&kgmid=/g/11_1lpfmmp&output=embed` (no API key) to show only our listing with its info card. Don't automate Google Search; it returns a CAPTCHA.
13. **SEO title length:** Google shows about 60 characters. `pageMetadata` drops the brand suffix when it would push a title past 60, so write titles in `seo.ts` with the keyword first and keep them under 60 on their own. Meta descriptions: 120 to 160 characters (re-crawl and check after changes). Don't rename indexed blog slugs to fix wording; it loses rankings unless a 301 redirect is added.
14. **Phone layout zoomed out / empty strip on the right:** some element is wider than the screen (usually long unbreakable text like the Gmail address). `body { overflow-x: clip }` hides the scrollbar but mobile Chrome still widens the layout viewport. Long emails/URLs must be able to wrap (`overflow-wrap: anywhere`, set globally for mailto/http links). Test with Playwright at 320-430px: `document.documentElement.scrollWidth` must equal the viewport width. Check phones after any layout change, not only desktop.
15. **Gradient text in PDFs:** `background-clip: text` prints with stray box lines in Chrome's PDF output. In the company profile use solid brand colours for highlighted words; keep gradients for shapes only.
16. **Links inside a clickable card:** never wrap a card in `<Link>` if it holds other links (nested `<a>` is invalid HTML and breaks hydration). Make the card an `<article class="relative">`, stretch the title link with `after:absolute after:inset-0 after:content-['']`, and give inner links `relative z-10` (see `PostCard`).
17. **`AI_working` folder name case:** on disk the folder is `ai_working` (lowercase) but Git tracks `AI_working/`. Existing files are fine, but `git add` of a NEW file there shows it as untracked `ai_working/...` and adding it would create a second folder on Linux (Vercel). Add new files with `git update-index --add --cacheinfo 100644,$(git hash-object -w ai_working/<path>),AI_working/<path>`, or rename the disk folder back to `AI_working`.
18. **CSS Modules do not work here:** the Turbopack rule in `next.config.ts` (`"*.css"` -> `@tailwindcss/turbopack`, `as: "*.css"`) turns `*.module.css` into plain global CSS, so `import s from "./x.module.css"` gives `s.foo === undefined` (no error, styles just vanish). Write component CSS as a normal `.css` file imported in the component, with a unique class prefix (`nv-hub-`, `nv-relay-`, `nv-xmas-`), or use Tailwind classes.
19. **Gradient text (`background-clip: text`) paints hidden children too:** text inside it with `visibility: hidden` still shows, and borders/carets inside it are clipped away. For a typewriter on gradient text, put the gradient only on the typed span and reserve space with a separate hidden copy stacked in the same grid cell (see `.nv-xmas-title` in `HolidayGreeting.css`).
20. **Bold text inside dark article widgets:** the blog's prose styles colour `<b>`/`<strong>` dark, so a `<b>` inside a dark animated block turns nearly invisible. Give it an explicit colour in the widget CSS (see `.nv-exp-doc b`).
21. **One focus keyword per page:** `/blog/hr-automation-software` owns "HR automation software". Newer HR posts use a longer variant (`/blog/ai-hr-automation-software` → "AI HR automation software") and the two link to each other, so they do not compete on Google. Check `focusKeyword` in `blog.ts` before adding a post. New Year: `/blog/business-goals-for-2027` owns "business goals for 2027"; `/blog/technology-trends-2027` owns "technology trends 2027" (they link to each other). Procurement: `/blog/ai-procurement-automation-guide` owns "AI procurement automation" (and "automated procurement" in its SEO title and first H2); `/blog/ai-procurement-platform` owns "AI procurement platform".

22. **CVs cannot be attached through mailto:, Gmail or WhatsApp links.** The job form uploads the CV to `/api/apply`, which emails it via Resend. Without `RESEND_API_KEY` on Vercel the CV is NOT delivered (only logged), and the applicant is told to attach it in Gmail/WhatsApp. Vercel caps request bodies at 4.5 MB, hence the 4 MB CV limit.

## 8. Open items and owner decisions
- Holiday season `2026-27` ends 1 Jan 2027, 11:59 pm (`until` in `holiday.ts`). Extend it if the New Year card should show longer. Next season (2027-28) has no `newYear` block yet, so it shows the Christmas poster all season; copy the `newYear` block with the new year if wanted.
- The quote in `/blog/business-goals-for-2027` is attributed to Muhammad Ahsan Khan, Ali Raza and Babar Ali (owner asked for a message from the team). Change the wording if they want their own words.
- The quote in `/blog/technology-trends-2027` was also written for the team; change it if they want their own words.
- Jobs: check that `RESEND_API_KEY` is set on Vercel so uploaded CVs reach the inbox. Confirm the BDO job details (Lahore office, full-time, 1+ year or fresher, female preferred) and add salary if wanted.
- Team page still lists **"Ehtisham Iftikhar, CTO"**; on blogs the same person is credited as **"Ehtisham Iftikhar, AI Engineer"** (owner's instruction). Confirm whether the team page should change too.
- HR blog states the CV screening pipeline supports Rozee.pk, Indeed, LinkedIn, WhatsApp, OCR and keeps personal details out of scoring. **Owner must confirm these claims are true.**
- Team social links are set (`team.ts`). Members can also have `youtube` (Ali Raza shows the company channel). Ehtisham's Facebook `/people/Ehtisham-Iftikhar/` has no numeric ID and may not open; his Instagram is the company account by the owner's choice.
- Email is temporarily the Gmail address `nextvisiontechnologies.pvt.ltd@gmail.com` (`site.email`, also used by legal pages and as the default form recipient). Switch to the business domain email later; if Vercel has `CONTACT_TO` set, update it too.
- `testimonials.ts` holds placeholders; `site.ts` has a TODO UK street address (LinkedIn is now set) (Pakistan office is now the registered office, 28 Davis Road, Lahore).
- Home stats say "5+ years of experience" while the company was incorporated on 17 Nov 2026. Consider wording such as "5+ years of team experience" so visitors don't see a contradiction.
- The rank-on-Google cover source is 2566 px wide (upscaled to 4K).
- Footer still uses the older SVG logo (`logo-tagline-white.svg`).
- Blog `nano-banana-3` cover: `/blog/nano-banana-3-cover.webp` (generated by the owner with Nano Banana 3, 1344x756 source scaled to 1920x1080). The post covers a fast-moving topic: Google had not published Nano Banana 3's model ID, pricing or base model at launch; update the comparison table and FAQs when it does.
- `ai-agents-for-business` uses generated brand-colour graphics (`ai-agents-for-business-cover.webp` + 4 in-article `ai-agent*.webp`). It also uses the animated `agentDemo` and `stats` blocks and `tags` (preview: `design-previews/ai-agents-blog-animations.html`, approved).
- All published blogs now have owner-supplied feature images (`*-cover.webp`; the custom GPT one is `custom-gpt-retirement-cover-v2.webp`). No placeholders remain.
- Suggested: a dedicated "AI CV Screening" service page to rank for that keyword.
- GTM loads on every visit. For UK/EU visitors a cookie consent banner (GTM Consent Mode) is still needed before analytics/marketing tags fire.


## Note (2026-12-04)
- `AI_working/letterhead/` holds the company letterhead PDF. Blog series on AI chatbots started: pillar post `ai-chatbot-development-guide` (owner-supplied photo cover, 3840x2160 WebP).

- (2026-12-07) `LocationPage` has optional `metaDescription`, `quickAnswer`, `serviceType`; `LocationView` renders the quick-answer box and Service JSON-LD from them.
