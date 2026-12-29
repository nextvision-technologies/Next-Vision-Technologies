// Open roles shown on /jobs and /jobs/[slug].
import type { Job } from "@/types/content";

export const jobs: Job[] = [
  {
    slug: "business-development-officer", title: "Business Development Officer (BDO)", type: "Full-time", location: "Lahore", posted: "2026-12-29",
    summary: "Find new clients for our AI, software and digital marketing services and turn leads into long-term business.",
    preference: "Open to male and female candidates. Female candidates are preferred.",
    responsibilities: [
      "Find and reach new business clients by phone, WhatsApp, email and LinkedIn",
      "Follow up on inbound leads and book meetings and demos",
      "Understand each client's needs and share the right service or package",
      "Prepare simple proposals and quotations with the team",
      "Keep leads, calls and follow-ups up to date in the CRM",
      "Report weekly on leads, meetings and closed deals",
    ],
    requirements: [
      "Bachelor's degree in business, marketing or a related field (or equivalent experience)",
      "1+ year in business development, sales or client handling (freshers with strong communication can apply)",
      "Clear spoken and written English and Urdu",
      "Confident on calls and in client meetings",
      "Basic computer skills: email, Google Sheets or Excel",
      "Interest in IT, AI and digital marketing services",
    ],
  },
  {
    slug: "senior-sales-closer", title: "Senior Sales Closer", type: "Full-time", location: "Lahore / Remote", posted: "2026-11-19", remote: true,
    summary: "Close qualified deals for our AI, software and marketing services.",
    responsibilities: ["Run discovery and proposal calls", "Close inbound and outbound leads", "Keep the CRM up to date", "Work with delivery teams on scope"],
    requirements: ["3+ years in B2B sales", "Excellent spoken English", "Experience selling IT or agency services"],
  },
  {
    slug: "calling-agent", title: "Calling Agent", type: "Full-time", location: "Lahore", posted: "2026-11-19",
    summary: "Make first contact with prospects and book meetings for the sales team.",
    responsibilities: ["Call and follow up with leads", "Qualify prospects with a script", "Book meetings in the calendar"],
    requirements: ["Clear communication in English and Urdu", "Comfort with targets", "Basic computer skills"],
  },
];
export const getJob = (slug: string) => jobs.find((j) => j.slug === slug);
