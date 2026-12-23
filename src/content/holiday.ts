/**
 * Seasonal greeting poster. It opens once per visitor (per browser) between `from` and `until`,
 * then the site carries on as normal. Change `id` for a new season so returning visitors see it again.
 */
export const holidayGreeting = {
  id: "2026-27",
  from: "2026-12-23T00:00", // starts today (visitor's local time)
  until: "2027-01-01T23:59", // last moment it can open: 1 January 2027, 11:59 pm (visitor's local time)
  kicker: "From Next Vision Technologies",
  title: "Happy Christmas",
  subtitle: "& Happy New Year 2027",
  message: "Thank you for being part of our journey this year. Wishing you and your family a joyful Christmas and a happy, successful New Year.",
  button: "Enter website",
  autoCloseSeconds: 8,
};
