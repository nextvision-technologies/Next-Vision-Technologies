// Central business details. Replace every value marked TODO before launch.

/** UK office address (76 High St, Croydon). Hidden on the owner's request; set to true to show it again
 *  in the footer, contact page and Google structured data. The UK is still named as a market we serve. */
export const SHOW_UK_ADDRESS = false;

const ukMapOffice = {
  key: "uk",
  heading: "Visit our UK office",
  address: "76 High St, Croydon CR0 1NA, United Kingdom",
  profileUrl: "https://share.google/670I4xWuyW7fS90jp",
  // The company name alone matches the Lahore listing first, so the UK map searches the Croydon address instead (no kgmid).
  mapQuery: "Next Vision Technologies Pvt. Ltd., 76 High St, Croydon CR0 1NA, United Kingdom",
  directionsQuery: "Next Vision Technologies Pvt. Ltd., 76 High St, Croydon CR0 1NA, United Kingdom",
};
export const ukProfileUrl = ukMapOffice.profileUrl;

export const site = {
  name: "Next Vision Technologies",
  shortName: "Next Vision",
  tagline: "A.I • SaaS • Website • Marketing",
  copyrightYear: 2026, // static so pages stay fully prerendered; bump each January
  description:
    "Next Vision Technologies builds AI automation, SaaS products, websites and digital marketing campaigns that help businesses worldwide grow.",
  url: "https://www.nextvision-technologies.com", // primary domain (the bare domain redirects here)
  gtmId: "GTM-PM9BTDMZ", // Google Tag Manager container (analytics and marketing tags are managed inside GTM)
  email: "nextvisiontechnologies.pvt.ltd@gmail.com", // temporary; switch to the business domain email (info@nextvision-technologies.com) once it is set up
  phones: [
    { label: "Pakistan", shortLabel: "PK", country: "PK", value: "+92 300 3209005", href: "https://wa.me/923003209005", whatsapp: true }, // the only phone number shown on the site (call and WhatsApp); the UK number is switched off
  ],
  whatsapp: "923003209005", // WhatsApp number, international format, digits only
  offices: [
    { label: "Pakistan Office", address: "28 Davis Road, Lahore, Punjab, Pakistan" }, // registered office (SECP/FBR documents)
    ...(SHOW_UK_ADDRESS ? [{ label: "UK Office", address: ukMapOffice.address }] : []),
  ],
  // Google Business Profile, shown as a map in the footer (no API key needed).
  // `kgmid` is the listing's Google Knowledge Graph ID: with `mapName` it pins only our listing and opens its info card.
  // (A name-only search also pins the similarly named "Nextech Vision" listing nearby.)
  google: {
    profileUrl: "https://share.google/EVQmjR9jFzx2MvSQc",
    mapName: "Next Vision Technologies Pvt. Ltd.",
    kgmid: "/g/11_1lpfmmp",
    directionsQuery: "Next Vision Technologies Pvt. Ltd., 28 Davis Road, Garhi Shahu, Lahore 54000",
  },
  // "Find us on Google" blocks in the footer, shown in this order (UK first, then Pakistan).
  // `mapQuery` is the address or place name Google Maps pins in the embed; leave it empty and the map is hidden.
  mapOffices: [
    ...(SHOW_UK_ADDRESS ? [ukMapOffice] : []),
    {
      key: "pk",
      heading: "Visit our Lahore office",
      address: "28 Davis Road, Lahore, Punjab, Pakistan",
      profileUrl: "https://share.google/EVQmjR9jFzx2MvSQc",
      mapQuery: "Next Vision Technologies Pvt. Ltd.",
      kgmid: "/g/11_1lpfmmp",
      directionsQuery: "Next Vision Technologies Pvt. Ltd., 28 Davis Road, Garhi Shahu, Lahore 54000",
    },
  ] as { key: string; heading: string; address: string; profileUrl: string; mapQuery: string; kgmid?: string; directionsQuery: string }[],
  socials: {
    facebook: "https://www.facebook.com/nextvisiontechnologies",
    instagram: "https://www.instagram.com/nextvisiontechnologies/",
    linkedin: "https://www.linkedin.com/company/next-vision-technologies-pvt-ltd/",
    youtube: "https://www.youtube.com/@nextvision-technologies",
  },
  stats: [
    { value: "100+", label: "Projects delivered", detail: "Websites, apps, AI tools and campaigns" },
    { value: "50+", label: "Happy clients", detail: "In Pakistan, the UK and beyond" },
    { value: "5+", label: "Years of experience", detail: "Building and growing digital products" },
    { value: "24h", label: "Quote turnaround", detail: "A clear plan and fixed price, fast" },
  ],
} as const;

export const whatsappLink = (text = "Hi Next Vision, I'd like to discuss a project.") =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

/** Ready-to-send email bodies, so enquiries arrive with the details we need */
export const emailBodies = {
  project: [
    "Hi Next Vision Technologies team,", "", "I'd like to discuss a project.", "",
    "Name:", "Company:", "Phone / WhatsApp:", "Service needed:", "", "Project details:", "", "", "Thank you",
  ].join("\n"),
  question: ["Hi Next Vision Technologies team,", "", "My question:", "", "", "Name:", "Phone / WhatsApp:"].join("\n"),
  verification: [
    "Hi Next Vision Technologies team,", "", "Someone contacted me in your name. Please confirm if this is genuine.", "",
    "Who contacted me (name / number / email):", "What they asked for:", "", "My name:", "Phone / WhatsApp:",
  ].join("\n"),
  job: (title: string, location: string) => [
    "Hi Next Vision Technologies team,", "", `I'd like to apply for the ${title} role (${location}). My CV is attached.`, "",
    "Name:", "Phone / WhatsApp:", "Current city:", "Years of experience:", "LinkedIn / portfolio:", "", "Thank you",
  ].join("\n"),
};

/** mailto: link that opens the visitor's email app with our address, a subject and a template filled in */
export const emailLink = (subject = "Project enquiry - Next Vision Technologies", body: string = emailBodies.project) =>
  `mailto:${site.email}?subject=${mailEncode(subject)}&body=${mailEncode(body)}`;

/** encodeURIComponent leaves ' ( ) unescaped; some email apps and our [text](link) parser need them encoded */
const mailEncode = (text: string) => encodeURIComponent(text).replace(/['()]/g, (c) => `%${c.charCodeAt(0).toString(16).toUpperCase()}`);
