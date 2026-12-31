/**
 * Seasonal greeting posters (src/components/layout/HolidayGreeting.tsx).
 * - The full card opens once a day per visitor; on later visits that day a small banner shows instead.
 * - Before `newYearAt` the card shows a live countdown and snow; from `newYearAt` it switches to the New Year
 *   wording and fireworks.
 * - All dates are in the visitor's local time. Outside every season nothing shows.
 * - Clicks are sent to Google Tag Manager as `holiday_*` events (see the component).
 * - From `newYear.from` (if set) the Christmas poster is replaced by the New Year poster
 *   (src/components/layout/NewYearPoster.tsx: canvas fireworks, glowing year, services, countdown to midnight).
 * To add a new year, copy a season with a new `id`, dates and wording.
 */
export type HolidaySeason = {
  id: string;
  from: string;
  until: string; // last minute it can open
  newYearAt: string; // midnight that starts the new year
  kicker: string;
  title: string;
  subtitle: string;
  newYearTitle: string;
  newYearSubtitle: string;
  message: string;
  countdownLabel: string;
  /** Main button. Only promise what the business really offers. */
  cta: { label: string; href: string };
  button: string;
  /** Team members shown at the bottom (names must match src/content/team.ts) with the first name to print */
  signers: { name: string; short: string }[];
  signOff: string;
  banner: { text: string; newYearText: string; cta: string };
  autoCloseSeconds: number;
  /** New Year poster. Shown from `from` until the season ends; before `newYearAt` it counts down, after it says welcome */
  newYear?: {
    from: string;
    year: string;
    ribbon: string;
    tagline: string;
    line: string;
    points: string[];
    services: { label: string; icon: "ai" | "saas" | "web" | "marketing" }[];
    message: string;
    countdownLabel: string;
    welcome: string;
  };
};

const shared = {
  kicker: "From Next Vision Technologies",
  title: "Happy Christmas",
  message: "Thank you for being part of our journey this year. Wishing you and your family a joyful Christmas and a happy, successful New Year.",
  cta: { label: "Book a free consultation", href: "/book-demo" },
  button: "Enter website",
  signers: [
    { name: "Muhammad Ahsan Khan", short: "Ahsan" },
    { name: "Ali Raza", short: "Ali" },
    { name: "Babar Ali", short: "Babar" },
  ],
  signOff: "With best wishes from",
  autoCloseSeconds: 12,
};

export const holidaySeasons: HolidaySeason[] = [
  {
    ...shared,
    id: "2026-27",
    from: "2026-12-23T00:00",
    until: "2027-01-01T23:59", // 1 January 2027, 11:59 pm
    newYearAt: "2027-01-01T00:00",
    subtitle: "& Happy New Year 2027",
    newYearTitle: "Happy New Year",
    newYearSubtitle: "Welcome to 2027",
    countdownLabel: "New Year 2027 starts in",
    newYear: {
      from: "2026-12-31T00:00",
      year: "2027",
      ribbon: "Happy New Year",
      tagline: "Empowering your next vision",
      line: "Step into 2027 with AI, SaaS & custom tech solutions",
      points: ["Accelerating innovation", "Automating growth", "Scaling global success"],
      services: [
        { label: "AI Automation & Agents", icon: "ai" },
        { label: "Custom SaaS & ERP", icon: "saas" },
        { label: "Web & App Development", icon: "web" },
        { label: "Digital Marketing", icon: "marketing" },
      ],
      message: "Thank you for trusting us in 2026. Let's automate, innovate and scale your business in 2027.",
      countdownLabel: "2027 starts in",
      welcome: "Welcome to 2027",
    },
    banner: { text: "Happy holidays from Next Vision Technologies", newYearText: "Happy New Year 2027 from Next Vision Technologies", cta: "Free consultation" },
  },
  {
    ...shared,
    id: "2027-28",
    from: "2027-12-23T00:00",
    until: "2028-01-01T23:59", // 1 January 2028, 11:59 pm
    newYearAt: "2028-01-01T00:00",
    subtitle: "& Happy New Year 2028",
    newYearTitle: "Happy New Year",
    newYearSubtitle: "Welcome to 2028",
    countdownLabel: "New Year 2028 starts in",
    banner: { text: "Happy holidays from Next Vision Technologies", newYearText: "Happy New Year 2028 from Next Vision Technologies", cta: "Free consultation" },
  },
];
