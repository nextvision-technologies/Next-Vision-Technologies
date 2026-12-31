# AI work log

Newest first. One entry per task: what changed, which files, and anything the owner still needs to decide.
Format: `## YYYY-MM-DD: short title`, then bullets.

---

## 2026-12-31: New blog post "Technology Trends 2027" for the first day of 2027
- Owner asked for a first-day-of-2027 post based on our services, with best wishes, written to rank.
- New post `/blog/technology-trends-2027` in `src/content/blog.ts`: focus keyword "technology trends 2027", date 2027-01-01, category Business Tips, writer Babar Ali, reviewer Ali Raza. Contents: Happy New Year intro, `newYearWish` block ("Welcome to 2027", Ahsan, Ali, Babar), 10 trends as H3s each linked to a service page (AI automation, chatbots, custom SaaS/ERP/CRM, AI search and SEO, websites, apps, marketing, e-invoicing, security), a goal → trend → first step table, a 4-step action plan image and list, a checklist, a team quote, CTA and 5 FAQs. SEO title 53 characters, meta description 149.
- New animated block `trendGrid` (`src/components/article/TrendGrid.tsx` + `.css`, prefix `nv-tg-`; `TrendItem` type in `src/types/content.ts`; registered in `ArticleBlocks.tsx`): numbered trend cards that rise in one by one with glowing icons and a scanning header line, each card linking to a service.
- New images (generated, WebP): `public/blog/technology-trends-2027-cover-team.webp` (3840x2160, tech/circuit style: title and the 10 trends on the left, team photos on a glowing orbit around "Hello 2027" on the right; redesigned at the owner's request so it does not look like the 31 Dec cover) and `public/blog/technology-trends-2027-action-plan.webp`.
- Owner to decide: the post date is 1 Jan 2027, so if it is pushed on 31 Dec it shows tomorrow's date for a few hours. The team quote was written for the team; change it if they want their own words. After it is live, request indexing for the URL in Search Console.

## 2026-12-31: New Year popup fits laptop screens
- Owner reported the popup opened cut off on a laptop (1366x645): the top (logo, ribbon, 2027) was scrolled out of view and the card was too tall.
- Cause 1: focusing the CTA button scrolled the poster down. Fixed with `focus({ preventScroll: true })` in `HolidayGreeting.tsx`.
- Cause 2: single-column poster taller than short screens. On screens at least 900px wide and up to 1000px tall, `NewYearPoster.css` now uses two columns (left: logo, ribbon, 2027, tagline, countdown; right: team photos, services, message, buttons); under 620px tall the points line and message are hidden. Content is wrapped in two `.nv-ny-col` divs in `NewYearPoster.tsx`. Checked at 1366x645, 1280x600, 1536x730, 1920x950 and 390x844.

## 2026-12-31: Team photos on the New Year popup
- Owner asked for the team's photos on the New Year popup. `NewYearPoster.tsx` now shows a "With best wishes from our team" row after the countdown: Muhammad Ahsan Khan, Ali Raza and Babar Ali with large photos in spinning gold rings, names and roles (from `team.ts`). It replaces the small faces at the bottom. `HolidayGreeting.tsx` passes each signer's role.
- Mobile fix: the poster no longer scrolls as a whole; only `.nv-ny-content` scrolls, so the fireworks, gold frame, close button and timer bar stay in place (`NewYearPoster.css`).

## 2026-12-31: New Year 2027 poster + New Year blog post with team wishes
- **Holiday card is now a New Year poster** (owner sent a reference poster and asked for a premium "VIP" version with fireworks). From `newYear.from` = 31 Dec 2026 the Christmas card is replaced by `src/components/layout/NewYearPoster.tsx` + `.css`: real canvas fireworks, gold "Happy New Year" ribbon, glowing 2027 that drops in digit by digit, "Empowering your next vision" in gold, countdown to midnight (then "Welcome to 2027"), 4 service chips, gold CTA and team sign-off, animated gold frame. Wording in `src/content/holiday.ts` (new optional `newYear` block). `HolidayGreeting.tsx` picks the poster and shows the New Year banner text; banner countdown no longer shows "0d".
- New shared `src/components/ui/Fireworks.tsx` (canvas fireworks).
- **New blog post** `/blog/business-goals-for-2027` (focus keyword "business goals for 2027", date 2026-12-31, writer Babar Ali, reviewer Ali Raza): Happy New Year message from the team, 10 goals with H3s and internal links, quarter-by-quarter plan and table, checklist, 5 FAQs. New animated block `newYearWish` (`src/components/article/NewYearWish.tsx` + `.css`, typed in `src/types/content.ts`, registered in `ArticleBlocks.tsx`) shows fireworks, 2027, a typed wish and the team photos (Ahsan, Ali, Babar).
- New images: `public/blog/business-goals-for-2027-happy-new-year-cover.webp` (team photos on the cover), `10-business-goals-for-2027.webp`, `business-goals-for-2027-quarterly-plan.webp`.
- **Owner to check:** the team quote in the post is written for them; the holiday season ends 1 Jan 2027, 11:59 pm unless extended.

## 2026-12-29: BDO job added + online apply form with CV upload on every job page
- New job `business-development-officer` "Business Development Officer (BDO)", full-time, Lahore, posted 2026-12-29, in `src/content/jobs.ts`. Note on card and page: "Open to male and female candidates. Female candidates are preferred." (new optional `preference` field on `Job` in `src/types/content.ts`; not put in the JobPosting schema).
- New `src/features/jobs/JobApplyForm.tsx`: applicant fills name, WhatsApp/phone, email, gender (optional), city, experience, LinkedIn, note and uploads a CV (PDF/Word, 4 MB). After submitting they choose **Send on Gmail** (Gmail compose, new `gmailLink()` in `src/content/site.ts`) or **Send on WhatsApp**, both with their details pre-written.
- New `src/app/api/apply/route.ts`: validates the form and emails the application with the CV attached via Resend (same env vars as the contact form).
- `src/app/jobs/[slug]/page.tsx`: shows the preference note, "Apply now" jumps to the new `#apply` form section. `src/app/jobs/page.tsx`: preference badge on the card. Chatbot jobs answer and job meta descriptions updated (`chatbot.ts`, `seo.ts`).
- **Owner to check:** `RESEND_API_KEY` must be set on Vercel, otherwise uploaded CVs are not delivered and applicants are asked to attach the CV in Gmail/WhatsApp. Confirm the BDO details and whether to show a salary.

## 2026-12-30: Procurement posts now cover 9 countries, each in its own currency
- Owner asked that the procurement content target the UK, USA, Pakistan, UAE, Saudi Arabia, Qatar, Kuwait, Oman and Bahrain, not mainly the UAE, using each country's own currency. Advised against 9 separate country posts (near-duplicate "doorway" pages hurt rankings, and Search Console shows no country searches yet); owner agreed to one strong section instead.
- `/blog/ai-procurement-platform`: new H2 "AI procurement platform in the UK, USA, UAE, Saudi Arabia, Qatar, Kuwait, Oman, Bahrain and Pakistan" with a country table (currency, tax and e-invoicing, what the platform must support), 9 H3s "AI procurement platform in <country> (<currency>)", each with an example in local currency (GBP, USD, AED, SAR, QAR, KWD to 3 decimals, OMR, BHD, PKR). New image `ai-procurement-platform-by-country.webp`, a new takeaway, a currency FAQ, country keywords and tags; read time 14 min.
- `/blog/ai-procurement-automation-guide`: Bahrain added (H2, intro and CTA country lists, table row, H3 "Qatar, Kuwait and Bahrain", keyword). Country image replaced with a new file `procurement-e-invoicing-rules-9-countries.webp` (the old `e-invoicing-rules-by-country.webp` is no longer used).
- Facts checked by web search on 30 Dec 2026: Bahrain VAT 10%, no e-invoicing date confirmed by the NBR; Qatar draft e-invoicing law approved May 2026, start date not confirmed by the GTA; Kuwait no VAT and no e-invoicing; Pakistan sales tax registered persons integrate with FBR through a licensed integrator. KWD, BHD and OMR use three decimals.

## 2026-12-30: New blog post "AI procurement platform" with guided buying animation
- Source: the owner's PDF "AI procurement platform article" (Search Console data showed procurement queries on pages 4 to 9).
- `src/content/blog.ts`: new post `ai-procurement-platform` (date 2026-12-30 as the owner asked, writer Babar Ali, reviewer Ali Raza, 11 min). Focus keyword "AI procurement platform" in slug, H1, SEO title (54 chars), meta description (154), first paragraph, 6 of 7 article H2s (the guided buying H2 uses the GSC query "AI procurement portal" instead), H3s and all 5 image alts. 7 FAQs. Different from the existing procurement guide (focus: platform, guided buying, source to pay, AI vs RPA), and the two link to each other.
- Old post `ai-procurement-automation-guide` (as the PDF asked): SEO title now "AI Procurement Automation: Automated Procurement Guide", first H2 now "What is AI procurement automation? Automated procurement explained", `updated: 2026-12-30`, plus a link to the new post.
- Animations: new `guidedBuying` block (`src/components/article/GuidedBuying.tsx` + `.css`, type `BuyingItem`, registered in `ArticleBlocks.tsx`) and an `agentDemo` (WhatsApp laptop request to purchase order).
- Images (new WebP in `public/blog/`): `ai-procurement-platform-cover.webp`, `ai-procurement-platform-source-to-pay-stages.webp`, `ai-procurement-platform-must-have-features.webp`, `ai-vs-rpa-vs-e-procurement-platform.webp`, `how-we-build-an-ai-procurement-platform.webp`.
- Not done: the PDF's CTA link `/services/ai-procurement-automation` does not exist, so the CTA goes to /book-demo and /services/ai-automation. Owner to decide if a procurement service page should be built. The PDF's [client result] placeholder was left out (nothing invented).

## 2026-12-29: New blog post "AI HR automation software" with document expiry animation
- Source: the owner's PDF "Best HR automation software article". An HR post with the focus keyword "HR automation software" already existed (`/blog/hr-automation-software`), so to avoid keyword cannibalisation the new post targets **"AI HR automation software"** (contains the main phrase) with a slightly different angle (modules, day-to-day examples, country rules). Agreed with the owner.
- `src/content/blog.ts`: new post `ai-hr-automation-software` (2026-12-29, writer Babar Ali, reviewer Ali Raza, 12 min). Focus keyword in slug, H1, SEO title (50 chars), meta description (159 chars), first paragraph, all 8 article H2s, 6 H3s and all 5 image alts. 7 FAQs (FAQPage schema), sources linked (GOV.UK, USCIS, IRS, MOHRE, GOSI, EOBI). Old HR post now links to the new one, and the new one links back.
- Animations: `agentRelay` (recruitment → interview → offer agents), `agentDemo` (WhatsApp HR assistant for leave), and a new `expiryTracker` block.
- New `src/components/article/ExpiryTracker.tsx` + `ExpiryTracker.css`; type `ExpiryRow` in `src/types/content.ts`; registered in `ArticleBlocks.tsx`.
- Images (new WebP files in `public/blog/`): `ai-hr-automation-software-cover.webp`, `ai-hr-automation-software-modules.webp`, `ai-hr-automation-hiring-onboarding-flow.webp`, `hr-automation-software-rules-by-country.webp`, `ready-made-vs-custom-ai-hr-automation-software.webp` (own branded graphics).
- Left out on purpose (the PDF had blanks in [brackets], nothing invented): starting price, typical timeline, care agency project result, client testimonial. Owner can send real figures to add later.

## 2026-12-24: UK address restored
- Owner asked to reverse the UK address hiding (commit e0b4169).
- `src/content/site.ts`, `src/components/layout/Footer.tsx`, `src/components/seo/SiteJsonLd.tsx`: back to exactly how they were before that change (`SHOW_UK_ADDRESS` switch removed). The Croydon address, its footer map and the `#uk-office` JSON-LD entity are shown again.
- `AI_working/PROJECT_OVERVIEW.md`: `site.ts` row and open-items line restored.
- Holiday card work from the same commit is unchanged.

## 2026-12-24: UK address hidden
- Owner asked to hide the UK address right away.
- `src/content/site.ts`: new `SHOW_UK_ADDRESS = false` switch; the Croydon office (76 High St, CR0 1NA) is kept in one `ukMapOffice` object and only added to `offices` / `mapOffices` when the switch is on. `ukProfileUrl` exported for JSON-LD.
- `src/components/layout/Footer.tsx`: with one office the locations block is full width (Lahore text, then its map).
- `src/components/seo/SiteJsonLd.tsx`: UK `PostalAddress`, the `#uk-office` ProfessionalService entity and its `location` link are only output when the switch is on.
- Verified: no built HTML page contains "Croydon" or "CR0 1NA"; Lahore address still on contact page and footer.
- Unchanged on purpose: the UK is still named as a market (UK service pages, "Pakistan and the UK" wording, legal pages). Owner to say if those should change too.

## 2026-12-24: Holiday greeting upgrade (6 improvements)
- `src/content/holiday.ts`: seasons now carry `newYearAt`, New Year title/subtitle, countdown label, CTA ("Book a free consultation" → /book-demo), signers, banner text and `autoCloseSeconds` (12).
- `src/components/layout/HolidayGreeting.tsx` + `.css`:
  1. Full card on every site open / refresh (owner wants it every time; a once-a-day rule was tried and dropped because the owner then could not see the card). After the card closes, a small bottom banner stays (closable for the session).
  2. Primary CTA to /book-demo plus an "Enter website" button.
  3. Live countdown to New Year; at midnight the title switches to "Happy New Year" and fireworks replace the snow.
  4. Team photo sign-off: "With best wishes from Ahsan, Ali & Babar".
  5. Banner with countdown and CTA; sits above the WhatsApp/chat buttons on mobile.
  6. GTM events: `holiday_card_view/close/auto_close/enter_click/cta_click`, `holiday_banner_view/cta_click/close`.
- Auto-close 12 s, paused while hovered/focused/touched.
- Santa Claus on a sleigh with two reindeer (own inline SVG drawing, `SantaSleigh` in `HolidayGreeting.tsx`, keyframes `nv-xmas-fly`) flies across the top of the card every 9 s; hidden once New Year fireworks start; parked still for reduced-motion users.
- Title "Happy Christmas" (and "Happy New Year" after midnight) types itself letter by letter with a blinking caret, holds 3.5 s, deletes and types again (`useTypewriter`). Reduced-motion users see the full title.
- Owner to decide: whether to add a real seasonal offer to the CTA later (none invented).

## 2026-12-24: Team cards centred; footer locations above links
- `src/features/team/TeamGrid.tsx`: cards now use `flex flex-wrap justify-center` with fixed widths (1 / 2 / 3 per row; 4 per row on xl only when there are 4+ members), so the 3 visible leaders sit centred on /team and About instead of left-aligned in a 4-column grid.
- `src/components/layout/Footer.tsx`: order is now gradient bar, office locations, then the logo / contact / link columns, then the copyright bar. Locations are one grid (`lg:grid-flow-col lg:grid-rows-[auto_auto]`): on desktop the UK and Lahore addresses sit side by side with each map under its own address (maps line up); on mobile each address is followed by its map. An office without `mapQuery` gets an empty cell so the layout does not shift.

## 2026-12-24: Ehtisham Iftikhar hidden from the team page
- Owner asked to hide Ehtisham's data from the team page and chose "only the team page" (keep his blog reviews and profile link working).
- New optional `TeamMember.hidden` (`src/types/content.ts`) and `visibleTeam` export in `src/content/team.ts`; Ehtisham has `hidden: true`.
- Hidden members are left out of: `/team` and About leadership (`src/features/team/TeamGrid.tsx`), "Meet the rest of the team" (`MemberProfile.tsx`), Organization `employee` schema (`src/components/seo/SiteJsonLd.tsx`), `sitemap.xml` and `/site-map` (`src/content/seo.ts`), the /team meta description and the chatbot's team answer (`src/content/chatbot.ts`).
- `/team/ehtisham-iftikhar` still works so the 8 blog posts he reviewed keep their links, but it is now `noindex` (`src/app/team/[slug]/page.tsx`). He is still the default reviewer for new "AI & Automation" posts in `src/content/people.ts`.
- To show him again: delete `hidden: true` in `src/content/team.ts` (and restore his name in the chatbot answer and /team description if wanted).

## 2026-12-24: New blog post: AI procurement automation guide
- Owner sent the article as a PDF ("AI procurement automation article.pdf") and asked for it with animations, images, a feature image and strong keywords for the UK, USA, UAE, Pakistan, Qatar, Kuwait and Oman.
- New post `ai-procurement-automation-guide` in `src/content/blog.ts` (date 2026-12-24, writer Babar Ali, reviewer Ali Raza, `service: "ai-automation"`). Focus keyword **AI procurement automation** (slug, H1, SEO title, meta description, first paragraph, H2s, cover alt). SEO title 53 chars, meta description 159 chars. 23 keywords incl. procurement automation software, purchase order / invoice processing / accounts payable automation, three-way match, UAE e-invoicing 2027, ZATCA and FBR e-invoicing and one country term per market. 8 FAQs, 5 takeaways, tags.
- PDF placeholders in [square brackets] (client result, our timeline) were removed, not invented. The PDF's `/services/ai-procurement-automation` link does not exist, so the main CTA uses `/services/ai-automation` and `/book-demo`. `/blog/how-to-automate-business-processes` and `/blog/ai-agents-for-business` are linked.
- Added and fact-checked (web search, 24 Dec 2026): UAE e-invoicing 1 Jan 2027 (AED 50m+) / 1 Jul 2027; Oman Fawtara 1 Apr 2027 / 1 Oct 2027 (Decision 189/2026); Qatar e-invoicing law approved May 2026, no VAT; Kuwait no VAT or mandate; UK MTD now and e-invoicing 1 Apr 2029; USA no federal mandate; Pakistan FBR e-invoicing through licensed integrators. Sources linked at the end of the post.
- Animations: existing `agentDemo` (accounts payable agent) and `agentRelay` (request, sourcing, invoice agents), plus a new `threeWayMatch` block: `src/components/article/ThreeWayMatch.tsx` + `ThreeWayMatch.css`, types `MatchRow` and the block in `src/types/content.ts`, case in `ArticleBlocks.tsx`.
- Images (WebP, our own graphics, generated with sharp): `public/blog/ai-procurement-automation-cover.webp` (1920x1080, with logo), `manual-procurement-problems.webp`, `procure-to-pay-automation-flow.webp`, `e-invoicing-rules-by-country.webp`, `procurement-automation-steps.webp` (1600x900).
- Not measured: keyword search volume and difficulty (the HYPD SEO connector still needs authorising). Owner may want a real client result added later; that would strengthen the page.

## 2026-12-23: Blog featured image shown in full; holiday poster on every refresh
- `src/app/blog/page.tsx`: the "Latest article" image no longer stretches to the text column height on desktop (that cropped the cover's left and right). It now keeps 16:9, sits centred with a small margin and rounded corners, so the whole cover is visible.
- `src/components/layout/HolidayGreeting.tsx`: owner asked for the poster on every refresh, so the once-per-browser localStorage check was removed. It now opens on every full page load (opening the site or refreshing) inside the season dates, but not when moving between pages inside the site.

## 2026-12-23: Holiday poster for New Year 2028 added
- `src/content/holiday.ts` is now a list, `holidaySeasons`. 2026-27 is unchanged ("& Happy New Year 2027", 23 Dec 2026 to 1 Jan 2027 11:59 pm). New 2027-28 season: "& Happy New Year 2028", 23 Dec 2027 to 1 Jan 2028 11:59 pm, its own `id` so every visitor sees it once again.
- `src/components/layout/HolidayGreeting.tsx` picks whichever season is running now; outside both windows nothing renders.
- Owner can change the 2028 start date or wording in `holiday.ts` any time before December 2027.

## 2026-12-23: AI hub + agent relay animations, new cover, holiday greeting poster
- **New blog cover:** owner's own image converted to `public/blog/ai-agents-business-cover-v2.webp` (1600x900) and set as the cover of `ai-agents-for-business` in `src/content/blog.ts` (alt text unchanged, it matches the new image). The old `ai-agents-for-business-cover.webp` and `ai-agent-how-it-works.webp` are no longer used.
- **Two new animated blocks** (owner asked for animations like the competitor's, in our colours; preview `AI_working/design-previews/ai-agents-relay-and-hub.html`). Layout, words and icons are our own.
  - `agentHub` -> `src/components/article/AgentHub.tsx` + `AgentHub.css` (pure CSS, server component): AI hub in the logo gradient with rotating rays, wires with travelling light pulses to CRM, chat, helpdesk board (a card moves across columns), ticket and workflow bubbles. Scales with `cqw` units. Replaces the first static image of the post.
  - `agentRelay` -> `src/components/article/AgentRelay.tsx` + `AgentRelay.css` (client): three agent cards tick their steps, dashed lines light up into a shared "One customer record" card, the outcome flips Waiting -> Resolved. Loops only on screen; server HTML is the finished state; reduced motion = still. Added under "How does an AI agent work?" with a new intro paragraph. Card numbers are labelled illustrative.
  - Types: `agentHub`, `agentRelay` blocks and `RelayAgent` in `src/types/content.ts`; cases in `ArticleBlocks.tsx`.
- **Holiday greeting poster:** `src/components/layout/HolidayGreeting.tsx` + `HolidayGreeting.css`, mounted in `src/app/layout.tsx`, text and dates in `src/content/holiday.ts`. "From Next Vision Technologies / Happy Christmas / & Happy New Year 2027", snow, ornaments, "Enter website" button, closes itself after 8 s (or X, Esc, click outside). Opens **once per browser** (localStorage `nv-holiday-2026-27`) from 23 Dec 2026 00:00 to 1 Jan 2027 23:59, visitor's local time; after that it never renders.
- Found: CSS Modules do not work in this project (gotcha 18 in PROJECT_OVERVIEW), so component CSS is plain global CSS with a unique class prefix.
- Owner to decide: delete the poster code after 1 January, or keep it and change `id`/dates for next season.

## 2026-12-23: Animated blog blocks and tags (approved by owner)
- Owner approved the preview ("animation meri website k hisab se lgao, copyright na aay"), so all three pieces were built in the site's own design system (section-dark panel, logo gradient, Plus Jakarta Sans, existing `animate-soft-pulse` / `animate-rise` / `CountUp`). All original.
- New block types in `src/types/content.ts`: `agentDemo` (animated "AI agent at work" panel) and `stats` (count-up research numbers). New optional `Post.tags`.
- New `src/components/article/AgentDemo.tsx` (client): message types in, steps run one by one, pauses on the approval step, loops only while on screen. Server HTML shows the finished state; reduced-motion visitors see it still.
- New `src/components/article/StatsRow.tsx` (client): cards rise in with a stagger, numbers count up (`CountUp`), a logo-gradient bar fills under each card.
- `src/components/article/ArticleBlocks.tsx`: renders the two new blocks. `src/app/blog/[slug]/page.tsx`: tag chips (not links, no tag pages yet) after the FAQ.
- `src/content/blog.ts`: `ai-agents-for-business` now uses `agentDemo` (after "What are AI agents for business?"), `stats` (research section) and `tags`.
- Open: tag chips are plain labels. If the owner wants clickable tag pages later, add a filtered `/blog` view (needs a Suspense boundary for `searchParams`).

## 2026-12-23: New blog "AI agents for business" (competitor-inspired, original content)
- Owner asked for a better, original blog on the topic of a competitor page (ConnectWise `/platform/ai-agents`, a product landing page about agentic AI for service desks). Nothing was copied: own structure, wording and graphics.
- `src/content/blog.ts`: new post `ai-agents-for-business` (23 Dec 2026, AI & Automation, writer Babar Ali, reviewer Ali Raza). Focus keyword in slug, H1, SEO title (56 chars), meta description (157 chars), first paragraph, H2s and image alts. 19 keywords incl. country terms (USA, UK, UAE, Saudi Arabia, Qatar, Kuwait, Oman, Pakistan). FAQ (6), takeaways, internal links to `/custom-ai-agent-development`, `/services/ai-automation`, `/services/ai-chatbot-development`, related blogs and `/book-demo`.
- Facts checked: Gartner press releases of 5 Mar 2025 (80% of common service issues by 2029, 30% cost cut) and 25 Jun 2025 (40%+ agentic AI projects cancelled by end of 2027; 15% of decisions and 33% of enterprise apps by 2028). Country data-law table: Pakistan has no comprehensive data protection act passed yet (late 2026, secondary sources); Kuwait's CITRA Reg. 26/2024 covers CITRA licensees only. Marked as not legal advice.
- New brand-colour graphics (generated from SVG with sharp, script kept in the session scratchpad): `public/blog/ai-agents-for-business-cover.webp` (1920x1080), `ai-agent-how-it-works.webp`, `ai-agent-use-cases.webp`, `ai-agents-by-country.webp`, `ai-agent-deployment-steps.webp` (1600x900).
- Design preview for animations + tags: `AI_working/design-previews/ai-agents-blog-animations.html` (A: animated "AI agent at work" demo, B: count-up research stats, C: tag chips). Approved and implemented the same day (see entry above).
- Keyword volume/difficulty not measured: the HYPD SEO connector still needs authorising.

## 2026-12-22: Photos in the blog card byline
- `src/features/blog/PostByline.tsx`: now shows each person's round photo, with a check badge before "Reviewed by" (same look as the post page hero). Photo + name together are the link to `/team/<slug>`. New `size` prop: `sm` (cards, 28px photos) and `md` (featured card on `/blog`, 36px).
- Long reviewer names (Ehtisham Iftikhar, Muhammad Ahsan Khan) wrap onto a second line in the 3-column grid; that is expected.

## 2026-12-22: Writer and reviewer names on blog cards, linked to team pages
- New `src/features/blog/PostByline.tsx`: "By <writer> · Reviewed by <reviewer>", each name links to `/team/<slug>` (uses `postAuthor`, `postReviewer`, `memberSlug`).
- `src/features/blog/PostCard.tsx` and the featured card in `src/app/blog/page.tsx` are now `<article>`s: the title link is stretched over the card (`after:absolute after:inset-0`), so the whole card still opens the post, and the name links sit above it (`relative z-10`). No nested `<a>`.
- Shows on `/blog` and in "related articles" on each post page.

## 2026-12-22: Blog dates and reviewers for the Gemini agent and custom GPT posts
- `src/content/blog.ts`: `custom-gpt-retirement` date moved to 2026-12-21; `gemini-agent` stays 2026-12-22 (owner asked for one post on each day).
- Both posts now have `reviewer: "ali-raza"` instead of Ehtisham Iftikhar (owner's choice; overrides the AI → Ehtisham category rule for these two posts).

## 2026-12-22: Feature images for problem identification + new custom GPT cover
- `problem-identification`: owner's image set as cover (`public/blog/problem-identification-cover.webp`, 1920x1080); placeholder removed.
- `custom-gpt-retirement`: replaced by the owner's new image without flags, under a new file name for cache busting (`custom-gpt-retirement-cover-v2.webp`); old cover removed. Alt texts updated with the focus keywords.

## 2026-12-22: Custom GPT retirement cover
- Owner's image (1344x756) set as the `custom-gpt-retirement` cover: `public/blog/custom-gpt-retirement-cover.webp` (1920x1080, 132 KB); placeholder removed; alt text includes the focus keyword.
- Flagged to owner: the Saudi flag in the image has AI-garbled Arabic script, and a small card reads "Futuristic Upgrade" misspelled.

## 2026-12-22: Per-post keywords + Gemini agent cover
- Blog pages no longer output the site-wide keyword list (CRM, WordPress...). New `Post.keywords` (`types/content.ts`); `pageMetadata()` accepts `keywords` (`lib/seo.ts`); `blog/[slug]/page.tsx` passes the post's list, or its focus keyword. BlogPosting JSON-LD uses the same list.
- Keyword lists added for `gemini-agent` (12) and `custom-gpt-retirement` (11). Chosen as specific, long-tail and question phrases; KD and volume were not measured (the HYPD SEO connector is not authorised in this environment).
- Owner's Gemini image (1344x756) set as the `gemini-agent` cover: `public/blog/gemini-agent-cover.webp` (1920x1080); placeholder removed; alt text includes the focus keyword.

## 2026-12-22: Gemini agent + custom GPT retirement blogs, in-article images
- New `image` block for posts (`types/content.ts`, rendered as a `<figure>` with next/image + caption in `components/article/ArticleBlocks.tsx`).
- `/blog/gemini-agent`: focus keyword "Gemini agent" (URL, SEO title 54, meta 155, H1, first paragraph, 8 of 13 H2s, image alts). Facts from Google's Gemini release notes (14-15 Dec 2026: Gemini agent, next-gen Gemini Live, Mac computer use + Apple apps, Windows mini chat). Note: the release notes were read in an Urdu locale; facts are paraphrased, not quoted.
- `/blog/custom-gpt-retirement`: focus keyword "custom GPT retirement". Facts from OpenAI's custom GPT retirement and migration FAQ (retired 11 Dec 2026 10 AM PT; deferrals to 28 Feb 2027; what transfers to plugins; Projects as alternative). The owner's infographic said "retiring tomorrow" and suggested downloading files; both were out of date, so the post explains the situation after retirement instead.
- Original branded infographics: `gemini-agent-how-it-works.webp`, `gemini-december-2026-updates.webp`, `custom-gpt-retirement-timeline.webp`, `custom-gpt-migration-what-transfers.webp`; temporary heroes `gemini-agent-placeholder.webp`, `custom-gpt-retirement-placeholder.webp`.

## 2026-12-29: New /products page (5 software products)
- New route `src/app/products/page.tsx` + `src/features/products/ProductsView.tsx`; data in `src/content/products.ts`, type `Product` in `src/types/content.ts`. One page with a section per product (anchors `#hr-automation-software`, `#business-management-system`, `#hotel-restaurant-management-software`, `#hospital-pharmacy-healthcare-management-software`, `#pos-billing-software`): summary, 6 modules, who it is for, benefits, demo and WhatsApp buttons, link to the matching service, shared FAQ, CTA.
- SEO entry for `/products` in `src/content/seo.ts` (so sitemap and HTML sitemap list it); schema: CollectionPage, ItemList of SoftwareApplication (no prices), FAQPage.
- Links added: main menu (Company > Our Products, new `boxes` icon in `MegaMenu.tsx`), footer quick links (`navigation.ts`), chatbot "products" answer (EN + Roman Urdu).
- Owner to confirm: the module lists, audiences and benefits were written by the assistant from the product names, so check they match each real product; no pricing, client names or screenshots were added. Add product screenshots (WebP) later if available.

---

## 2026-12-21: UK phone number removed everywhere, Pakistan number only
- `src/content/site.ts`: `phones` is now only **+92 300 3209005** (call and WhatsApp, `wa.me/923003209005`); `whatsapp` number updated. Everything that reads `site.phones` / `whatsappLink()` follows automatically: header, footer, contact page, home contact card, service pages, WhatsApp button, chatbot, schema (telephone + ContactPoint, now areaServed PK), SEO description of /contact.
- `src/content/chatbot.ts`, `src/app/page.tsx`: removed "UK (WhatsApp)" / "WhatsApp UK" labels. `ContactForm.tsx`, `ChatPanel.tsx`: phone examples now +92. `src/content/locations.ts`: UK pages no longer mention a "UK WhatsApp number".
- The UK **address** (Croydon) is unchanged. Checked the built home, contact, about and a service page: 0 matches for the old number. `AI_working/seo-off-page-kit.md` updated; the old number remains only in old changelog text and `design-previews/ui-ux-before-after-demo.html` (internal, not published).
- Owner to confirm: the Google Business Profile for Croydon and any social profiles may still list the old UK number; update them outside the code. The ContactPoint says English and Urdu.

---

## 2026-12-17: Structured data (schema) completed on all pages
- `src/components/seo/SiteJsonLd.tsx`: new `FaqJsonLd`, `PageJsonLd` (WebPage / ContactPage / AboutPage / CollectionPage), `personLd` and `personId`. Organization now has the full UK address (76 High St, Croydon), `location` links to both offices, and `employee` + `founder` Person entries for the team. New `ProfessionalService` entity for the UK office with its own Google listing as `hasMap`.
- `src/components/sections/Blocks.tsx`: `Faq` now outputs FAQPage schema itself (new `schema` prop, default on). Blog posts and location pages already had their own, so they pass `schema={false}` (checked: exactly one FAQPage per page). Pages that gained FAQPage: home, pricing, all services, all courses, company registration.
- `/contact` = ContactPage, `/about` = AboutPage, `/pricing` = WebPage, `/services`, `/blog`, `/courses`, `/team` = CollectionPage (all link to the Organization and WebSite).
- Person: team profile pages, blog author/reviewer and the Organization now share one Person `@id` per member (`/team/<slug>#person`), with profile URL, photo and social links.
- Blog: BlogPosting gets `inLanguage` and the Organization `@id`. Courses: Course gets provider `@id`, `inLanguage` and `hasCourseInstance` (online mode and P3M workload only for the AI course, because the owner has published nothing else).
- Still missing on purpose (not invented): opening hours, geo coordinates, price range, course prices. Add them when the owner confirms; check the site in Google's Rich Results Test and Search Console after deploying.

---

## 2026-12-17: UK footer map showed the Lahore office
- Cause: the UK map searched only the company name ("Next Vision Technologies Pvt. Ltd."), which Google matches to the Lahore listing, so the Croydon block showed Lahore.
- `src/content/site.ts`: UK `mapQuery` now includes the Croydon address and the `kgmid` was removed. If Google still pins the wrong place, use Google Maps > Share > Embed a map for the Croydon listing and put that URL in the footer.

---

## 2026-12-17: Animated stat counters on the home page
- `src/app/page.tsx`: the stats card under the hero now counts up when it scrolls into view (100+, 50+, 5+, 24h), with an icon per stat, a hover accent line and a staggered start.
- `src/components/ui/CountUp.tsx`: smoother exponential ease-out, new `delay` prop for staggering, small "pop" when the number lands. Reduced-motion visitors still see the final value at once; real numbers stay in the HTML for SEO and screen readers.
- `src/components/sections/Blocks.tsx`: `parseStat` and `statIcons` are now exported; `StatsStrip` (About page etc.) uses the same stagger.

---

## 2026-12-17: Light mode is now the default
- `src/components/layout/ThemeToggle.tsx`: theme init script no longer follows the visitor's system dark setting; the site opens in light unless the visitor chose dark with the toggle (saved in localStorage `nv-theme`).
- `src/app/layout.tsx`: browser bar colour is light only.

---

## 2026-12-17: Two new blog posts (focus keywords from AnswerThePublic)
- `src/content/blog.ts`: `automate-business-processes-with-ai` (focus keyword "automate business processes"; covers meaning, AI, examples, onboarding, recruiting app, CRM + email, admin, tools, "Is ChatGPT an automation tool?", BPM vs BPO, identifying processes) and `best-practices-for-online-marketing` (10 practices, measures table, 90-day plan). Both use the owner's AnswerThePublic / Google suggestion phrases as headings and FAQs.
- To avoid competing with the existing `how-to-automate-business-processes` and `online-marketing-in-pakistan-best-practices` posts, the new ones take a different angle and link to them.
- Covers: `public/blog/automate-business-processes-with-ai.webp` and `best-practices-for-online-marketing.webp` (3840x2160, drawn in the brand style with HTML and Chrome; no stock photo or paid generator used). Replace with photos if preferred, under a new file name.
- Owner to check: tool list (Power Automate, Zapier, Make, n8n, Salesforce Flow) has no prices on purpose; writer/reviewer are Babar Ali / Ehtisham Iftikhar and Muhammad Ahsan Khan; sitemap and SEO entries are automatic.

---

## 2026-12-16: SEO audit of all 66 pages + worldwide targeting
- Audited every sitemap URL (title, description, H1, canonical, og:image, alt text, JSON-LD, duplicates): no missing or duplicate items.
- `src/content/seo.ts`, `blog.ts`, `locations.ts`: trimmed 8 meta descriptions that were 161 to 168 characters; service and home descriptions now say "worldwide" instead of "UK and Pakistani" (titles keep the UK/Pakistan keywords from Search Console on purpose).
- `src/lib/seo.ts`: every page now outputs `hreflang="en"` and `x-default` alternates.
- `src/app/services/[slug]/page.tsx`: Service schema `areaServed` now includes "Worldwide". `src/content/site.ts`: description mentions worldwide.
- Owner to decide: whether to also drop "UK & Pakistan" from service titles (not done, it would risk the rankings those keywords bring).
- Gotcha: an audit that counts characters in the HTML shows `&` as `&amp;` (+4), so it falsely flags titles of about 60 characters.

---

## 2026-12-16: Courses list buttons + career/trust sections
- `src/app/courses/page.tsx`: card buttons on one line ("Details" / "Enrol now"); poster images removed from the list (dark header with tagline).
- `src/app/courses/page.tsx`: each card header now has a course-specific icon (Bot, Code, Search, Globe, Megaphone, ShoppingBag), a large faint background icon and tool chips.
- `src/features/courses/CourseView.tsx`: highlights strip under the hero (live classes, real projects, certificate, internship & job ready); new "After this course" section (internship ready, job ready, start freelancing, roles list, no-guarantee note); hero eyebrow updated.
- `src/types/content.ts` + `src/content/courses.ts`: new `careers` field on every course.
- Owner to confirm: the roles lists (written by the assistant) and the "no job guarantee" wording.

---

## 2026-12-16: Full Stack course extended (basics, Linux, VPS, Docker)
- `src/content/courses.ts` (`full-stack-development-course`): syllabus grew from 8 to 17 topics (web/HTML/CSS/JS basics, MySQL, Git, Linux basics, VPS setup and hardening, Nginx/Apache + SSL, Docker and Compose, deploying on a VPS, backups/logs); more tools; two new FAQs; intro and short text updated.
- `src/content/seo.ts`: course meta description mentions Linux VPS and Docker.
- Owner to confirm: these topics are beyond the poster, so reprint the poster if it should list them; confirm they match the real syllabus.

---

## 2026-12-16: Six courses with detail pages
- New `/courses/<slug>` pages for: AI & Automation, Full Stack Development, SEO, WordPress, Digital Marketing (Meta & Google Ads), Shopify. Data in `src/content/courses.ts` (type `Course` in `types/content.ts`), view in `src/features/courses/CourseView.tsx`, routes `src/app/courses/page.tsx` (poster cards) and `src/app/courses/[slug]/page.tsx`. Posters saved as WebP in `public/courses/`.
- Internal links: each course links to its service (`/services/...`), 3-4 related blog posts, related courses and `/pricing`; each matching service page now has a "Learn it yourself" card linking to its course. SEO titles/descriptions in `seo.ts` (`courseSeo`), so they appear in the sitemap; Course JSON-LD on every detail page. Chatbot course answer updated to list all six.
- Facts come only from the posters. **Only the AI course states a duration (3 months, online).** Fees, schedule and start dates are not published; pages say "contact us". Enrol buttons use the site WhatsApp (UK number); the posters show 03003209005, which is not on the website (owner decision).
- Intro paragraphs and "who it's for" lists were written by the assistant; owner to review. The old four placeholder courses (with made-up week counts) were removed.
- `npm run lint` and `npm run build` pass.


## 2026-12-07: UK address added (76 High St, Croydon CR0 1NA)
- Address taken from the owner's Google listing screenshot (kgmid `/g/11_1n7dn5v`). `src/content/site.ts`: `offices` UK address and `mapOffices` UK entry now have address, Google link (https://share.google/670I4xWuyW7fS90jp), map pin (`kgmid`) and directions, so the footer shows the UK map like Lahore.
- `company-profile/company-profile.html` + PDF: UK office box shows the Croydon address; cover footer lists both. Rendered again (6 pages).
- `npm run lint` and `npm run build` pass. Not yet checked in the browser.


## 2026-12-07: Company profile PDF updated (company-profile.html -> company-profile.pdf)
- `AI_working/company-profile/company-profile.html` edited and re-rendered to `company-profile.pdf` (now 6 pages): cover shows "Pakistan · United Kingdom"; About has a longer story; **new Team page (page 5)** with photos, roles, education and bios from `team.ts`; Contact now lists the **Pakistan number +92 300 3209005 only** (UK WhatsApp removed from the profile) and **both offices** (UK first, then Pakistan).
- Vision, mission and values were already in the profile and are unchanged.
- My earlier separate reportlab PDF was deleted so there is one source of truth.
- **Owner still has to give:** the full UK street address (the UK office shows "United Kingdom" + the Google listing link). The Pakistan number is not shown on the website, only in this profile and `seo-off-page-kit.md`.

## 2026-12-07: Footer "Find us on Google" now shows UK office first, then Pakistan
- `src/content/site.ts`: new `mapOffices` list (UK first, then Lahore). Each has heading, address, Google share link, `mapQuery`, optional `kgmid`, `directionsQuery`. `site.google` is kept for structured data.
- `src/components/layout/Footer.tsx`: the single Lahore block became a loop over `mapOffices`. The map and "Get directions" button are hidden while `mapQuery` / `directionsQuery` are empty.
- **Owner still has to give:** the full UK street address. The share link (https://share.google/uQ3wj8Drjy2h9X36D) needs JavaScript so it could not be read. Until `address`, `mapQuery` and `directionsQuery` for `key: "uk"` are filled in, the UK block shows "United Kingdom" and a "View on Google" button only. Also set `offices[1].address`.
- Blog covers: the four new posts use flat purple illustrations. Photo generation failed (Higgsfield plan too low); owner to choose between upgrading, supplying photos, or a redesign.
- `npm run lint` and `npm run build` pass.

## 2026-12-07: Keywords from the owner's second Search Console report (Gezora data)
The report is for another site (Gezora: roleplay chatbot, procurement AI, digital transformation, RAG). Only the keywords that fit Next Vision's real services were taken.
- **2 new solution pages** (`locations.ts` + `(locations)/<slug>/page.tsx`): `/digital-transformation-consultant` (built on the IT consulting service) and `/custom-ai-agent-development` (built on AI automation). Same template as the UK pages: quick answer, Service + FAQ schema, WhatsApp CTA.
- **2 new blog posts** (`blog.ts`, writer Babar Ali, reviewer Ehtisham Iftikhar): `how-to-automate-business-processes` and `rag-data-sources-explained`, with 4K original-graphic covers `how-to-automate-business-processes.webp` and `rag-data-sources-explained.webp`. They link to each other, to the new pages, the chatbot guide and the HR automation post.
- Footer links added; keywords added to `seo.ts`.
- **Deliberately skipped**: "best ai chatbot for roleplay" (biggest traffic, but entertainment users with no buying intent and off-brand), "gezora" brand queries (another company), procurement AI (not a Next Vision service), voice agents for restaurants (no such service is listed; add the service first if it is real), "KSA" (no presence there).

## 2026-12-07: Search Console keyword work (UK pages, GEO/AIO blocks, 2 blogs)
Based on the owner's Search Console queries (AI chatbot UK/London, WhatsApp automation UK, custom WordPress UK, online marketing in Pakistan, startups, brand queries).
- **3 new UK landing pages** (content in `src/content/locations.ts`, routes `src/app/(locations)/<slug>/page.tsx`): `/ai-chatbot-development-uk`, `/whatsapp-automation-uk`, `/wordpress-development-uk`. Each has a keyword title, a custom `metaDescription`, a "quick answer" box, 5 FAQs (FAQPage JSON-LD), reasons, process and internal links to services, the GDPR page and blogs. London is mentioned as a served area only (no London office is claimed).
- **LocationView** (`features/locations/LocationView.tsx`): new optional fields `metaDescription`, `quickAnswer`, `serviceType` on `LocationPage` (now exported). Added a Service JSON-LD (areaServed UK, or Pakistan + UK), an "In short" answer box with a visible "Last updated" date (SXO / GEO / AIO), and a WhatsApp CTA next to "Get a free quote". The two existing location pages also got a quick answer.
- **seo.ts**: location entries use `metaDescription` when set; service titles now lead with the searched phrases (AI automation services Pakistan & UK, AI lead generation Pakistan & UK, care recruitment software UK, SEO expert Lahore/Pakistan/UK); more keywords; `SITE_UPDATED` = 2026-12-07.
- **Footer**: links to the three new UK pages (internal linking).
- **2 new blog posts** (`blog.ts`, written by Babar Ali, reviewer Muhammad Ahsan Khan via category): `online-marketing-in-pakistan-best-practices` and `digital-marketing-for-startups-in-pakistan`, each with FAQs, table, internal links. Covers are original 3840x2160 WebP graphics. The Day 1 chatbot pillar post now links to the UK chatbot and WhatsApp pages.
- **Not done / owner to decide**: no Croydon page (no Croydon office exists, a page would be misleading); no chatbot-cost post (no verified prices exist; add real package prices first); naming of "Ehtisham Malik" vs "Iftikhar" still unresolved (people search both); UK street address still missing; Google Business Profile and review collection are off-site tasks; request indexing of the new URLs in Search Console after deploy.
## 2026-12-09: Nano Banana 3 cover image
- Owner generated the cover with Nano Banana 3 in Gemini (1344x756). Saved as `public/blog/nano-banana-3-cover.webp` (1920x1080, lanczos + light sharpen, 119 KB); placeholder deleted; alt text says the image was made with Nano Banana 3.
- `src/app/blog/[slug]/page.tsx`: removed the hard-coded 3840x2160 size from the BlogPosting ImageObject (covers now vary in size).

## 2026-12-09: Nano Banana 3 blog
- New post `/blog/nano-banana-3` in `src/content/blog.ts` (AI & Automation, writer Babar Ali, reviewer Ehtisham Iftikhar). Focus keyword "Nano Banana 3"; secondary: Nano Banana Pro, Nano Banana 2, nano banana ai/gemini, Pro vs 2, release date. SEO title 57 chars, meta 160 chars, 13 H2, 14 H3, 2 tables, 6 FAQs.
- Facts only from Google's official posts (launch 8 Dec 2026, layers, object isolation, hex colors/fonts, transparent PNG, SVG in API/Flow, native 1K/2K with 4K/8K upscale, batch 4/10 images, SynthID + C2PA); sources linked at the end of the post. Not stated by Google, so not claimed: model ID, pricing, base model.
- Temporary cover `public/blog/nano-banana-3-placeholder.webp`.

## 2026-12-08: Problem identification blog + CTO name
- New post `/blog/problem-identification` in `src/content/blog.ts` (category Business Tips, service it-consulting). Writer Babar Ali, reviewer Ehtisham Iftikhar. Focus keyword "problem identification"; secondary: framework, corrective action, chart, problem identified, in research. Written for SEO + AEO (40-word definition, question headings, 5 FAQs) + GEO (clear definitions, numbered framework, tables, quotable lines, no invented statistics). SEO title 57 chars, meta 157 chars, about 1,900 words.
- Temporary branded cover `public/blog/problem-identification-placeholder.webp` until the owner supplies a Pexels photo.
- CTO renamed "Ehtisham Malik" → "Ehtisham Iftikhar" in `team.ts`, `seo.ts` (team description + profile override), `chatbot.ts` and README. `/team/ehtisham-malik` 308-redirects to `/team/ehtisham-iftikhar` (`next.config.ts`).

## 2026-12-04: Reviewer photo in blog header
- `app/blog/[slug]/page.tsx`: the byline now shows the reviewer's round photo next to "Reviewed by <name>", matching the writer's. (The author/reviewer cards at the bottom already showed both photos.)

## 2026-12-04: Our Team page visible again
- `src/content/team.ts`: `SHOW_TEAM = true`. This one flag restores the /team page (no more redirect to /about), the "Our Team" menu and footer links, the About leadership section, the sitemap entries and the chatbot "Our team" chip.
- Reminder: the team page still lists "Ehtisham Malik, CTO" while blogs credit "Ehtisham Iftikhar, AI Engineer" (open item below). Owner to confirm.

## 2026-12-04: Off-page SEO cover, top bar phone removed
- `blog.ts`: Off-page SEO post now uses `/blog/off-page-seo-backlinks-guide-pakistan-hd.webp` (owner's SEO photo, zoomed crop on "EO" + arrow so it differs from the ranking post's full-letters crop), 3840x2160; old cover deleted.
- `components/layout/Header.tsx`: removed the UK phone/WhatsApp number from the top bar (the number remains on contact, home, footer, chatbot and schema).

## 2026-12-04: New HD cover for the SEO ranking post
- `blog.ts`: "How to Rank Your Website on Google" now uses `/blog/rank-your-website-on-google-seo.webp` (owner-supplied photo, cropped 16:9, 3840x2160) with new alt text; old `rank-your-website-on-google.webp` deleted.
- WordPress vs Shopify post: new 3840x2160 cover `/blog/wordpress-vs-shopify-hd.webp` (official WordPress and Shopify logo marks from the simple-icons package, rendered in Chrome); old cover deleted. Logos are trademarks used editorially to name the two platforms.

## 2026-12-04: AI chatbot blog series, Day 1 pillar post + PDF letterhead
- Added the pillar post `ai-chatbot-development-guide` ("AI Chatbot Development: The Complete Guide for Businesses") to `src/content/blog.ts`. Focus keyword "AI chatbot development"; written by Babar Ali, reviewed by Ehtisham Iftikhar; links to the AI chatbot, CRM, web, Meta ads and AI automation services, `/contact` and `/book-demo`; 5 FAQs.
- Cover `public/blog/ai-chatbot-development-guide-tablet.webp`: owner-supplied photo cropped to 16:9, 3840x2160 WebP (replaced the first illustration cover).
- Series plan (agreed in chat): one post per day, each with a unique primary keyword and industry angle, all linking to `/services/ai-chatbot-development` and this pillar. Next: AI chatbot cost in Pakistan, how an AI chatbot works, then industry posts.
- Added `AI_working/letterhead/Next-Vision-Technologies-Letterhead.pdf` (A4 company letterhead).
- Owner to decide: confirm the UK street address for the letterhead footer; the pillar post makes no price or ROI claims (none were verified).
## 2026-12-04: Company profile PDF + pulled latest main
- New `AI_working/company-profile/company-profile.html` (source) and `company-profile.pdf` (5 A4 pages): cover, About us (story, mission, values, SECP/FBR registration), Services (15 services in 4 groups), How we work (process, why us, industries), Contact (UK WhatsApp, email, Lahore office, website, socials). Uses the site's logo SVGs, colour tokens and Plus Jakarta Sans. Render steps in PROJECT_OVERVIEW section 5.
- Revision (owner feedback, same day): all UK mentions removed (cover pill now "Lahore · Pakistan", "Where we are: Lahore, Pakistan", WhatsApp label without "UK", "Pakistan & UK coverage" replaced by "Fast response"). Readability: body 11pt, card text 9.4-10pt in darker `#433a5c`, white-on-dark text at 78-88% opacity, header rule on inner pages, socials as a one-column list, new "What happens next" 3-step block on the contact page. The WhatsApp number shown is still +44 7448 091908, the only number on the site.
- Added "Our vision" card on the About page (replaces the "Where we are" card; the address stays on the cover and contact page). Vision wording is new and not on the website; owner to confirm.
- Deliberately left out: the website's stats ("100+ projects", "50+ clients", "5+ years"), because the company was incorporated on 17 Nov 2026 and the numbers are not backed by listed work; and the Pakistani number, which was removed from the site on 30 Nov.
- Git: local uncommitted edits to `src/features/home/PinnedHero.tsx` blocked `git pull`. They were stashed (`stash@{0}`, "local PinnedHero mobile layout edits") and main was fast-forwarded to `d3e0d32`. The stashed edit uses a CSS class `pinned-hero__intro-inner` that does not exist in `globals.css`, so it looks unfinished.
- Open (owner): drop or restore the stash; switch the profile email to the business domain once it exists; add a Pakistani WhatsApp number and the UK street address when available (then the PK/UK WhatsApp menu from commit `8d6e065` can return); confirm or correct the site stats.

## 2026-12-03: Mobile responsive fix (page zoomed out on phones)
- Cause: the long Gmail address (`site.email`) cannot break, so its ~340px min-content width widened grids/cards on the home contact section, /contact, legal pages and job pages. Mobile Chrome then widened the layout viewport (home rendered at 478px) and zoomed the whole page out, leaving an empty strip on the right.
- `app/globals.css` (base layer): `a[href^="mailto:"], a[href^="http"] { overflow-wrap: anywhere; }`. `app/jobs/[slug]/page.tsx`: the plain-text email gets `[overflow-wrap:anywhere]`.
- `components/layout/Header.tsx`: below 375px the logo is `h-8` and gaps are smaller (`gap-3`, `gap-2`), so the logo, theme toggle and menu fit on 320px phones.
- Verified with Playwright (installed Chrome) on all 44 sitemap pages at 320, 360, 375, 390, 412 and 430px: no element wider than the screen, scrollWidth = viewport everywhere. Screenshots checked at 320/390px.
- Also on 2026-12-03: the domain was suspended by Namecheap for unverified registrant contact (old UMT student email). Owner verified it and set nameservers back to `ns1/ns2.vercel-dns.com`. Open: change the registrant email to the company email and turn on auto-renew for the domain and privacy.

## 2026-11-20: SEO content: location pages, two new blog posts, off-page kit
- Location pages rewritten from ~430 to ~1,100 words: `content/locations.ts` now has sections, reasons, industries, process and FAQs per page; `features/locations/LocationView.tsx` renders them with an industries sidebar, process steps, FAQ and FAQPage JSON-LD. Claims follow the Terms (code/designs owned once paid in full) and avoid a UK office address.
- `components/sections/Blocks.tsx`: `Faq` answers now render [text](link) and **bold** via `RichText`.
- Two drafts published in `content/blog.ts` (about 1,900 words each, covers already in `public/blog/`): "WordPress vs Shopify: Which Is Better for Your Online Store?" (`wordpress-vs-shopify-which-is-better-for-pakistan`) and "Off-Page SEO in 2026: Every Type of Backlink Explained" (`off-page-seo-backlinks-guide-pakistan`), both dated 2026-11-20 with takeaways, tables, tips and FAQs. Blog now has 6 posts.
- New `AI_working/seo-off-page-kit.md` for the owner: exact business details (NAP), short/long descriptions, Google Business Profile checklist, review request messages (English + Roman Urdu), directory list and a monthly routine.
- Checked on a local production build: 49 pages, all 200, titles ≤ 60, descriptions 115-160, one H1 each, no duplicate titles.
- Open (owner): confirm the two draft covers are licensed (Unsplash/Pexels like the others); the Shopify article says Shopify Payments is not available in Pakistan and that local gateways offer WooCommerce plugins (correct as of writing; re-check yearly). Work through the off-page kit; send the Google review link and opening hours.

## 2026-11-20: SEO audit + on-page and local schema fixes
- Audit of all 47 live pages: all 200, indexable, canonical correct, one H1 each. Weak areas: titles over 60 characters (26 pages), a few short descriptions, thin content (4 blog posts, 2 location pages), unclaimed Google Business Profile, no reviews.
- `lib/seo.ts`: " | Next Vision Technologies" is only added when the title stays within 60 characters (titles now render as absolute). Home title → "Next Vision Technologies | Software House in Lahore & UK" (`content/seo.ts`, `app/layout.tsx` default).
- `content/seo.ts`: keyword titles/descriptions for `web-development`, `ai-lead-generation`, `it-consulting`; new `descriptionOverrides` for `/cookie-policy` and `/team/ehtisham-malik`. All pages now have titles ≤ 60 and descriptions 115-160 characters (checked on a local production build).
- `components/seo/SiteJsonLd.tsx`: new ProfessionalService entity for the Lahore office (address with Garhi Shahu, 54000, linked to the Google Business Profile) and `JobPostingJsonLd`, used on `app/jobs/[slug]/page.tsx`. `Job` type has `posted` and optional `remote` (`types/content.ts`, `content/jobs.ts`; both jobs dated 2026-11-19, the date they were added).
- Open (owner): claim/verify the Google Business Profile, add the website link and ask clients for reviews; real testimonials in `testimonials.ts`; opening hours (to add to the schema); UK street address; confirm the job posting dates. Content plan still needed (more blog posts and location pages). After deploy, test a job page in Google's Rich Results Test.

## 2026-11-20: More prominent pricing
- `features/pricing/PricingCards.tsx`: the price now sits in its own panel with a soft gradient, shadow and glow. Regular price is larger with a thick red strike-through and a "Regular" label; "SAVE X%" is a solid green badge (dark-green text on dark surfaces for contrast); the offer price is bigger (up to 7xl) with gradient text (light cards) or a pink glow (Gold card); new "You save $X every month" line. Screen readers hear "Regular price" / "Offer price".

## 2026-11-20: About stats with counters + SEO for Search Console queries
- `StatsStrip` (`components/sections/Blocks.tsx`) redesigned: icon, number counting up (`CountUp`), label and a short detail line per stat (`detail` added to `site.stats` in `content/site.ts`). Used on /about (new "By the numbers" heading) and location pages.
- `content/seo.ts`: new `serviceSeo` map with keyword-targeted titles and descriptions for 10 service pages, based on the Search Console queries of the old selectionstechnologies.com site (bespoke CRM development UK, Shopify developers UK, custom WordPress UK, WhatsApp/AI chatbot development, chatbot automation, PPC, digital marketing for startups). Global `keywords` extended.
- Open: the old site ranked for Croydon searches (SEO/Google Ads/IT company Croydon). Add a UK office address only if the company really has one there; a UK location page could then target Croydon. Blog ideas from the queries: digital marketing for startups in Pakistan, off-page SEO / guest posting (draft exists), marketing growth OKRs.

## 2026-11-20: Responsive hero code terminal
- The terminal had a fixed 14-line height and was clipped at the top on laptops and short screens. `globals.css` (Pinned expanding hero): `.pinned-hero__terminal` is now a size container; the code font scales with the card width (`clamp(9px, (100cqi - 2.5rem)/29, 12.5px)`), the welcome text too (`/15`), and the screen height is capped by `--term-max` so it always fits inside the card.
- Hero mobile layout (terminal on top, text below) now applies below **1024px** instead of 820px (`PinnedHero.tsx` uses `lg:`), so tablets get a full-width terminal. Phones under 860px tall show 5 lines; under 700px tall the terminal is hidden.
- "Pakistan · United Kingdom" badge hidden below 1024px (it overlapped the terminal on phones).
- `Header.tsx`: nav item padding `px-2.5 xl:px-3.5`, so "Book a Demo" is no longer cut off at 1024px.
- Checked at 1920×900, 1366×650, 1280×720, 1024×600, 820×1100, 412×915, 390×750 and 360×640.

## 2026-11-20: Favicon for Google search results
- Google showed a grey globe instead of the logo: `/favicon.ico` returned 404 and `icon.png` was 512x512 (Google needs a square multiple of 48px).
- Added `src/app/favicon.ico` (16/32/48 PNG entries) and resized `src/app/icon.png` to 192x192. Next.js now outputs both `<link rel="icon">` tags.
- Owner: after deploy, request indexing of the home page in Search Console. Google can take days to a few weeks to refresh the favicon.

## 2026-11-20: Ali Raza LinkedIn + YouTube
- `team.ts`: Ali Raza's LinkedIn added, plus the company YouTube channel (`site.socials.youtube`). `TeamMember.socials` now supports `youtube` (`types/content.ts`, red style in `MemberSocials.tsx`).

## 2026-11-20: Team social links
- `src/content/team.ts`: Facebook/Instagram/LinkedIn for Muhammad Ahsan Khan, Babar Ali and Ehtisham (Instagram = company account, `site.socials.instagram`); Facebook + Instagram for Ali Raza. Shown on /team cards and profile pages (11 icons).
- Open: Ali Raza's LinkedIn URL; confirm Ehtisham's Facebook link (missing numeric ID).

## 2026-11-20: Team profile pages
- `/team` cards now show only photo, name, title, social links and "View profile" (`src/features/team/TeamGrid.tsx`, links in `MemberSocials.tsx`).
- New profile pages `/team/[slug]` (`src/app/team/[slug]/page.tsx`, `src/features/team/MemberProfile.tsx`): about, background (role, expertise, education, experience), "Book a meeting" and "Send an email" (subject with the member's name), rest of the team, ProfilePage/Person JSON-LD. SEO entries generated in `content/seo.ts`; `lib/seo.ts` accepts `type: "profile"`.
- Open: owner to provide each member's LinkedIn/Facebook/Instagram URLs; blog author cards could link to these profiles.

## 2026-11-20: Projects stats counter + email links with subject
- `/projects`: stats are now company totals from `projectStats` in `src/content/projects.ts` (100+ projects delivered, 50+ business websites, 30+ software & AI systems, 20+ industries), shown as cards that count up from 0 (`src/components/ui/CountUp.tsx`). "Live projects" was renamed "Projects delivered" because the gallery lists 19 live projects.
- New `emailLink()` + `emailBodies` in `src/content/site.ts`: every email link (header, footer, home, contact, legal pages, Company Registration, jobs, chatbot) opens the visitor's mail app with our address, a context-specific subject and a short template (name, company, phone, details).
- Verified: counter goes 0 → 100 in about 1.6 s; decoded mailto links show the right subject and full body.

## 2026-11-20: Gmail address + LinkedIn
- `src/content/site.ts`: email → `nextvisiontechnologies.pvt.ltd@gmail.com` (temporary, until the business email is ready); LinkedIn → https://www.linkedin.com/company/next-vision-technologies-pvt-ltd/ (icon now shows in the header top bar and footer; also added to the mobile menu).
- `src/content/legal.ts` now reads the contact email from `site.email` instead of a hard-coded address. `.env.example` and the API route comment updated.
- `Header.tsx` top bar: no wrapping; the UK WhatsApp number hides below 1024 px to keep one line with the longer email.
- Open: if `CONTACT_TO` is set in Vercel, update it; switch to the business email later (one line in `site.ts`).

## 2026-11-20: Google Business Profile map in the footer
- `src/components/layout/Footer.tsx`: new full-width "Find us on Google" band with the registered address, "View on Google" (share link) and "Get directions" buttons, and a lazy-loaded Google Maps iframe (no API key).
- `src/content/site.ts`: `google` block (profile share link https://share.google/EVQmjR9jFzx2MvSQc, listing name, kgmid `/g/11_1lpfmmp`, directions query). `SiteJsonLd.tsx`: profile added to `sameAs` + `hasMap`.
- Owner first sent a link to the "NEXTECH VISION (PRIVATE) LIMITED" listing, then the correct "Next Vision Technologies Pvt. Ltd." one. The map uses `kgmid` so only the correct listing is pinned.
- Open (owner, in Google Business Profile): listing shows "Own this business?" (claim/verify it), no website, no reviews, and the address reads "A, Next Vision Technologies, 28 Davis Road, A". The Google Maps iframe sets Google cookies (consent banner still open).

## 2026-11-20: PageSpeed improvements
- Header logo now requests a 256/640 px image instead of 1920 px (`width={211} height={44}` in `Header.tsx`): about 2-7 KB instead of 48 KB.
- `next.config.ts`: security headers on every response (HSTS, X-Frame-Options SAMEORIGIN, X-Content-Type-Options, Referrer-Policy, Permissions-Policy) and `poweredByHeader: false`.
- Tested and rejected `experimental.inlineCss` (HTML 58 KB → 110 KB gzipped). Reason kept as a comment in `next.config.ts`.
- Not changed (explained to owner): GTM unused JS (77 KB, third party), Next's polyfills, Speed Index from the hero animation, COOP/CSP.
- Open: owner may choose to delay GTM until first interaction; a CSP with GTM nonces.

## 2026-11-20: Menu closes on click + page loading bar
- `src/components/layout/Header.tsx`: the mega menu panel and the mobile drawer now close the moment a link inside them is clicked (before, they stayed open until the next page finished loading because the pointer was still over the panel).
- New `src/components/layout/NavigationProgress.tsx` (rendered in `src/app/layout.tsx`): thin logo-gradient bar at the top of the window during page loads.
- Verified in a headless browser: menu closed 30 ms after clicking a service link; bar completed and reset after the new page rendered.

## 2026-11-20: Document popup fits the screen
- `src/features/legal/DocumentGallery.tsx`: the popup now shows the whole document at once (no scrolling) on desktop and mobile: image uses `fill` + `object-contain`, popup height 94dvh and width derived from the A4 ratio. Subtitle wraps to two lines instead of being cut off.

## 2026-11-20: Company Registration page tweaks
- Removed the Download links; "View document" (and clicking a thumbnail) now opens the document in a popup on the same page: `src/features/legal/DocumentGallery.tsx` (native `<dialog>`, Esc/backdrop closes, Previous/Next + arrow keys).
- Removed the "Date of incorporation" card; "Registered office" now spans two columns.
- Official documents section moved directly below Registration details.
- Note: the incorporation date still appears inside the documents, on each document card and in the SECP record table.

## 2026-11-20: Company Registration page
- New page `/company-registration` (`src/app/(legal)/company-registration/page.tsx`, `src/features/legal/CompanyRegistrationView.tsx`, data in `src/content/company.ts`).
- Shows SECP incorporation (CUIN 0366776) and FBR registration (K680541) details, steps to verify, SECP online record, the three official documents (view full size / download), what registration means for clients, a fraud notice and FAQs.
- Renamed the owner's documents in `public/company-docs/` to URL-safe names (`secp-certificate-of-incorporation.webp`, `secp-acknowledgement-of-filing.webp`, `fbr-taxpayer-registration-certificate.webp`).
- Added the page to the Legal mega menu (first item, `badgecheck` icon in `MegaMenu.tsx`), the footer support links and `content/seo.ts`.
- `site.ts`: Pakistan office address set to the registered office. `SiteJsonLd.tsx`: `legalName`, `taxID`, SECP identifier and street address.
- The SECP record's Applicant ID (a CNIC) is intentionally not shown.
- Open: owner said "principle page"; implemented as "Company Registration". Rename if a different title was meant. The "5+ years" stat vs. 2026 incorporation.

## 2026-11-19: Google Tag Manager
- Installed `@next/third-parties@16.4.6` (exact, matches Next 16.4.6) and added `<GoogleTagManager gtmId={site.gtmId} />` plus the `<noscript>` iframe to `src/app/layout.tsx`.
- Container ID `GTM-PM9BTDMZ` stored in `src/content/site.ts` (`gtmId`).
- Used the official component instead of the pasted snippet, which was missing GTM's `gtm.start` event.
- Open: cookie consent banner for UK/EU visitors.

## 2026-11-19: Project architecture cleanup and AI docs
- Split `src/content/misc.ts` into `pricing.ts`, `jobs.ts`, `courses.ts`, `team.ts`, `testimonials.ts`, `locations.ts` (content copied verbatim) and updated all imports.
- Moved shared code out of features so no feature imports another feature:
  `features/blog/ArticleBlocks.tsx` + `ArticleChrome.tsx` → `components/article/`, `features/services/ServiceCard.tsx` → `components/cards/`.
- Removed unused `features/home/HeroVisual.tsx`.
- Moved `docs/*.html` design previews → `AI_working/design-previews/`.
- Added `.vscode/settings.json` hiding `node_modules`, `.next` and generated files (they cannot be moved: Node and Next require them in the root).
- Added `AI_working/PROJECT_OVERVIEW.md`, this changelog, and `CLAUDE.md`.

## 2026-11-19: Hacker terminal in the hero + logo master file
- Rewrote `features/home/CodeTerminal.tsx`: SSH-style boot, decrypt progress bar, typed "Welcome to Next Vision Technologies", matrix rain, CRT scanlines, loop. CSS in `globals.css` (`nv-terminal--hack`, `nv-scanlines`, `nv-hack-welcome`, `nv-hack-grad`).
- Moved the root `logo.webp` to `Logo/00-Final/webp/horizontal-tagline-full.webp`.

## 2026-11-19: Home link, dev error fixes
- Added a **Home** link to the desktop navbar (`components/layout/Header.tsx`).
- Fixed "encountered URL data during prerendering": blog, services and jobs `[slug]` pages read `params` inside `<Suspense>` with `components/sections/PageSkeleton.tsx`.
- Hydration mismatch on the Home link was a stale dev cache: deleted `.next/dev`; restart the dev server after such changes.

## 2026-11-19: Blog upgrades
- HR blog `hr-automation-software` (focus keyword "HR automation software") with an AI CV screening pipeline section, tables, FAQs.
- Writer/reviewer system: `content/people.ts`, `Post.author`/`reviewer`, byline + author cards + Person JSON-LD (`reviewedBy`).
- SEO fields on posts: `focusKeyword`, `seoTitle`, `metaDescription`, `cover`, `coverAlt`.
- New HD covers from Unsplash/Pexels saved under new file names (cache busting).
- Blog index grid: 3 columns on desktop.

## 2026-11-19: Projects Gallery, font and header logo
- `/portfolio` → `/projects` (308 redirect) with 19 real projects and live screenshots (`content/projects.ts`, `features/projects/ProjectsGallery.tsx`). Software credentials are never shown.
- Font changed from Cormorant Garamond to Plus Jakarta Sans (approved via `AI_working/design-previews/font-options.html`).
- Header logo: transparent light/dark WebP versions of the new logo in `public/brand/`.
