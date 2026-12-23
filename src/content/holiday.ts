/**
 * Seasonal greeting posters. Each season opens once per visitor (per browser) between `from` and `until`
 * (both in the visitor's local time), then the site carries on as normal. Outside every season nothing shows.
 * To add a new year, copy a season and give it a new `id` so returning visitors see it again.
 */
export type HolidaySeason = {
  id: string;
  from: string;
  until: string; // last minute it can open
  kicker: string;
  title: string;
  subtitle: string;
  message: string;
  button: string;
  autoCloseSeconds: number;
};

const shared = {
  kicker: "From Next Vision Technologies",
  title: "Happy Christmas",
  button: "Enter website",
  autoCloseSeconds: 8,
};

export const holidaySeasons: HolidaySeason[] = [
  {
    ...shared,
    id: "2026-27",
    from: "2026-12-23T00:00",
    until: "2027-01-01T23:59", // 1 January 2027, 11:59 pm
    subtitle: "& Happy New Year 2027",
    message: "Thank you for being part of our journey this year. Wishing you and your family a joyful Christmas and a happy, successful New Year.",
  },
  {
    ...shared,
    id: "2027-28",
    from: "2027-12-23T00:00",
    until: "2028-01-01T23:59", // 1 January 2028, 11:59 pm
    subtitle: "& Happy New Year 2028",
    message: "Thank you for being part of our journey this year. Wishing you and your family a joyful Christmas and a happy, successful New Year.",
  },
];
