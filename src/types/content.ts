// Shapes of the data in src/content. Pages and components import these types from here.

// ---------- Services ----------
export type ServiceCategory = "AI & Automation" | "Development" | "Marketing" | "Design & Consulting";

export type Service = {
  slug: string;
  title: string;
  short: string; // one-line summary for cards
  category: ServiceCategory;
  icon: string; // key into components/ui/ServiceIcon
  tagline: string;
  intro: string;
  benefits: string[];
  tags: string[];
  offerings: { title: string; text: string }[];
  tools: string[];
  faqs: { q: string; a: string }[];
  related: string[]; // slugs
};

// ---------- Blog and long-form text ----------
/** One agent card in the "agentRelay" blog block */
export type RelayAgent = { role: string; title: string; text: string; steps: { label: string; approval?: string }[]; value: string; valueLabel: string; time: string };

/** One checked line in the "threeWayMatch" blog block: values for the PO, goods receipt and invoice. `flag` marks a difference on the invoice. */
export type MatchRow = { field: string; values: string[]; flag?: string };

/** One employee document in the "expiryTracker" blog block. `days` = days left before it expires (alerts at 60, 30 and 7 days) */
export type ExpiryRow = { doc: string; person: string; days: number };

/** One search result in the "guidedBuying" blog block. `pick` marks the AI recommendation, `note` is a small label such as "Approved supplier" */
export type BuyingItem = { name: string; supplier: string; price: string; pick?: boolean; note?: string };

export type Block =
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "tip"; title: string; text: string }
  | { type: "quote"; text: string }
  | { type: "table"; head: string[]; rows: string[][]; note?: string }
  /** In-article image: WebP in /public/blog/, with its real pixel size and descriptive alt text */
  | { type: "image"; src: string; alt: string; width: number; height: number; caption?: string }
  /** Animated "AI agent at work" demo: a message comes in, then each step runs. `approval` marks a step a person approves */
  | { type: "agentDemo"; title: string; channel: string; message: string; steps: { label: string; tool: string; approval?: string }[] }
  /** Row of numbers that count up when scrolled into view. Only use figures from a named, linked source */
  | { type: "agentHub"; request: string; result: string; trigger: string; caption: string }
  | { type: "agentRelay"; agents: RelayAgent[]; contextLabel: string; contextTitle: string; chips: string[]; outcomeTitle: string; outcomeText: string; caption: string }
  | { type: "threeWayMatch"; title: string; docs: { label: string; ref: string }[]; rows: MatchRow[]; approval: string; result: string; caption: string }
  /** Animated compliance check: each document is read, days left are shown and the 60/30/7-day alert goes out */
  | { type: "expiryTracker"; title: string; rows: ExpiryRow[]; result: string; caption: string }
  /** Animated guided buying portal: a search is typed, approved items appear, AI picks one, rules are checked, the request is sent */
  | { type: "guidedBuying"; title: string; query: string; items: BuyingItem[]; checks: string[]; result: string; caption: string }
  /** Animated New Year greeting: fireworks, glowing year, typed message and team members (names must match team.ts) */
  | { type: "newYearWish"; year: string; title: string; message: string; team: string[]; caption: string }
  /** Animated grid of numbered trend cards, each linking to a service page */
  | { type: "trendGrid"; title: string; items: TrendItem[]; caption: string }
  | { type: "stats"; items: { value: number; suffix?: string; when: string; label: string }[]; source?: string };

/** One card in a trendGrid block */
export type TrendItem = { icon: "agent" | "automation" | "chat" | "saas" | "search" | "web" | "app" | "marketing" | "invoice" | "security"; title: string; text: string; href: string; label: string };

export type BlogCategory =
  | "AI & Automation" | "Web Development" | "SEO" | "E-Commerce"
  | "Digital Marketing" | "Mobile Apps" | "Business Tips" | "Security";

/** A person credited on articles (writer or expert reviewer). Listed in src/content/people.ts */
export type Person = { id: string; name: string; role: string; photo: string; bio: string };

export type Post = {
  slug: string; // the URL: keep the focus keyword in it
  title: string; // the on-page H1: should contain the focus keyword
  excerpt: string;
  category: BlogCategory;
  date: string; // ISO
  updated?: string; // ISO, last meaningful update (shown as "Updated" and used as dateModified)
  readMinutes: number;
  /** SEO: the one search phrase this article targets */
  focusKeyword?: string;
  /** SEO: related search phrases for this article's <meta name="keywords">. Replaces the site-wide list on this page */
  keywords?: string[];
  /** SEO: <title> tag, about 50 to 60 characters. Defaults to `title` */
  seoTitle?: string;
  /** SEO: meta description, about 140 to 160 characters. Defaults to `excerpt` */
  metaDescription?: string;
  /** Cover image path. Defaults to /blog/<slug>.webp. Give a replaced image a NEW file name so browser and CDN caches pick it up */
  cover?: string;
  /** Alt text for the cover image. Defaults to `title` */
  coverAlt?: string;
  /** Person ids from src/content/people.ts. The reviewer defaults to the expert for the post's category */
  author?: string;
  reviewer?: string;
  draft?: boolean;
  service?: string; // related service slug, used for the in-article call to action
  /** Short topic labels shown as chips at the end of the post */
  tags?: string[];
  takeaways?: string[];
  faqs?: { q: string; a: string }[];
  body: Block[];
};

// ---------- Legal ----------
export type LegalSection = { heading: string; body: Block[] };
export type LegalPage = { slug: string; title: string; summary: string; sections: LegalSection[] };

// ---------- Navigation ----------
export type NavLink = { label: string; href: string; description?: string; icon?: string };
export type NavPromo = { eyebrow: string; title: string; text?: string; href: string; art: "browser" | "growth" | "book" | "shield" };
export type NavGroup = { label: string; href?: string; overview?: string; columns: 1 | 2; children: NavLink[]; footer?: NavLink[]; promo: NavPromo };

// ---------- Pricing, jobs, team ----------
export type PackageFeature = { text: string; included?: boolean }; // included defaults to true
export type Package = {
  name: string; icon: "medal" | "crown" | "gem"; tag: string; featured?: boolean;
  summary: string; price: number; was: number; currency: string;
  groups: { title: string; items: PackageFeature[] }[];
};

export type Job = {
  slug: string; title: string; type: string; location: string; summary: string; responsibilities: string[]; requirements: string[];
  /** ISO date the job was first published (JobPosting `datePosted`). Update it only for a genuinely new opening */
  posted: string;
  /** true when the role can be done from home in Pakistan (adds TELECOMMUTE to the job schema) */
  remote?: boolean;
  /** Optional hiring note shown on the job card and page, e.g. "Female candidates are preferred." */
  preference?: string;
};

export type TeamMember = {
  name: string;
  role: string;
  photo: string;
  /** Area of expertise, e.g. "SEO Expert" */
  specialty?: string;
  /** Degree and university */
  education?: string;
  /** Years of hands-on experience, e.g. "3+ years in SEO" */
  experience?: string;
  /** Short professional bio shown under the role */
  bio?: string;
  socials: { facebook?: string; instagram?: string; linkedin?: string; youtube?: string };
  /** Hidden from /team, About, "rest of the team", schema, sitemap and the chatbot. The profile page still works (noindex) so blog bylines keep their links. */
  hidden?: boolean;
};

// ---------- Chatbot ----------
export type Lang = "en" | "ur";
export type Reply = { text: string; chips?: string[]; action?: "lead" };
export type Intent = { id: string; keywords: string[]; en: Reply; ur: Reply };

// ---------- Courses ----------
export type Course = {
  slug: string;
  title: string;
  short: string; // one line for cards
  tagline: string;
  intro: string; // one paragraph for the detail page
  poster: string; // /public/courses path (the course poster)
  posterAlt: string;
  duration?: string; // only set when the owner has confirmed it
  mode?: string;
  learn: string[]; // what students learn
  tools?: string[];
  audience: string[];
  /** Roles/paths the skills prepare students for (shown in "After this course"). */
  careers: string[];
  includes: string[]; // what every student gets
  service: string; // related service slug (/services/<slug>)
  posts: string[]; // related blog slugs
  related: string[]; // other course slugs
  faqs: { q: string; a: string }[];
};

// ---------- Products ----------
export type Product = {
  slug: string; // also the section anchor on /products (#slug)
  name: string;
  icon: "hr" | "business" | "hospitality" | "healthcare" | "pos";
  tagline: string;
  summary: string; // one paragraph
  modules: { title: string; text: string }[]; // main modules / features
  audience: string[]; // who it suits
  benefits: string[];
  service: string; // related service slug (/services/<slug>)
  link?: { label: string; href: string }; // optional guide to read
};
