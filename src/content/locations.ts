import { SHOW_TEAM } from "./team";

// Local SEO landing pages: /software-house-lahore and /web-development-company-uk.
// Each page targets one local search phrase. Keep every claim true: only real offices, services and projects.

export type LocationPage = {
  title: string; // <title> and breadcrumb; contains the target phrase
  heading: string; // H1
  intro: string; // hero text, also the meta description source
  metaDescription?: string; // 120-160 characters; used instead of `intro` when set
  quickAnswer?: string; // direct 2-3 sentence answer under the hero (helps featured snippets and AI answers)
  serviceType?: string; // schema.org Service "serviceType"
  sections: { heading: string; paragraphs: string[] }[];
  reasons: { title: string; text: string }[];
  industries: string[];
  process: { title: string; text: string }[];
  faqs: { q: string; a: string }[];
};

export const locations = {
  "software-house-lahore": {
    title: "Software House in Lahore",
    heading: "A software house in Lahore building AI, web and SaaS products",
    intro: "Next Vision Technologies works with businesses in Lahore and across Pakistan on websites, custom software, AI automation and marketing.",
    quickAnswer: "Next Vision Technologies is a registered software house in Lahore (28 Davis Road, Garhi Shahu) building custom software, websites, mobile apps, AI chatbots and marketing for businesses in Pakistan and the UK, with a fixed written quote within 24 hours.",
    serviceType: "Software development",
    sections: [
      {
        heading: "Your software house in Lahore, from idea to launch",
        paragraphs: [
          "Next Vision Technologies is a registered software house in Lahore. Our office is at 28 Davis Road, Garhi Shahu, and our team of developers, AI engineers, designers and marketers works on projects for businesses in Lahore, across Pakistan and in the United Kingdom.",
          "We build the systems a growing business actually runs on: [custom software](/services/custom-software-development) such as courier, clinic and POS billing systems, [business websites](/services/web-development), [Shopify](/services/shopify-development) and [WooCommerce stores](/services/ecommerce-solutions), [mobile apps](/services/mobile-app-development) and [AI chatbots](/services/ai-chatbot-development) that answer customers on WhatsApp around the clock.",
          "Because design, development and marketing sit under one roof, you deal with one team and one plan. The people who build your website also set up its SEO and tracking, so it is ready to bring in customers from the day it goes live.",
        ],
      },
      {
        heading: "Software built for how Lahore businesses work",
        paragraphs: [
          "Most of our clients in Pakistan sell through WhatsApp, take cash on delivery and work with local couriers. We design around that: order and COD tracking, courier accounts, WhatsApp notifications and reports in the format your accounts team already uses.",
          "We talk to you in English or Urdu, explain technical choices in plain language and give you a fixed quote with a written scope before any work starts, so the price does not grow halfway through the project.",
          "You own what we build. Once the project is paid in full, the final code, designs and content are yours, the domain and hosting can be registered in your name, and we hand everything over with training for your team.",
        ],
      },
      {
        heading: "A registered company you can verify",
        paragraphs: [
          "Next Vision Technologies (Private) Limited is incorporated with the SECP and registered with the FBR. You can check both records yourself on our [company registration page](/company-registration) before you work with us.",
          SHOW_TEAM
            ? "See what we have built for hotels, clinics, couriers, retailers and other businesses in our [projects gallery](/projects), or [meet the leadership team](/team)."
            : "See what we have built for hotels, clinics, couriers, retailers and other businesses in our [projects gallery](/projects).",
        ],
      },
    ],
    reasons: [
      { title: "One team for everything", text: "Software, websites, AI and marketing from one office, so nothing falls between two agencies." },
      { title: "Fixed quotes in 24 hours", text: "A clear scope and price within a day of your first message, with no hidden extras." },
      { title: "Local know-how", text: "COD, local couriers, WhatsApp selling and Urdu-speaking customers built into the plan." },
      { title: "Meet us in Lahore", text: "Visit our Garhi Shahu office to discuss your project face to face. Message us first to book a time." },
      { title: "You own your system", text: "Code, designs and content are yours once paid in full, with handover and training." },
      { title: "Support after launch", text: "Updates, backups, fixes and new features when your business needs them." },
    ],
    industries: ["Logistics & couriers", "Clinics & hospitals", "Hotels & guest houses", "Retail & POS", "Real estate", "Restaurants", "Construction", "Fitness & gyms", "Automotive"],
    process: [
      { title: "Free consultation", text: "Tell us your goals on a call, on WhatsApp or at our office." },
      { title: "Fixed quote", text: "A written scope, timeline and price within 24 hours." },
      { title: "Design & build", text: "Regular progress updates and a preview you can test before launch." },
      { title: "Launch & grow", text: "Go live, then SEO, marketing and support to bring in customers." },
    ],
    faqs: [
      { q: "Where is your office in Lahore?", a: "Our registered office is at 28 Davis Road, Garhi Shahu, Lahore. It is also on Google Maps; see the map at the bottom of this page. Please message us before visiting so the right person is available." },
      { q: "Do you only work with Lahore businesses?", a: "No. We work with businesses in Lahore, across Pakistan and in the United Kingdom. Most projects run smoothly over WhatsApp and video calls." },
      { q: "How much does custom software cost in Lahore?", a: "It depends on the features you need. We give you a fixed written quote within 24 hours of understanding your requirements. For websites, our guide on [website costs](/blog/how-much-does-a-website-cost-in-pakistan) explains the main price drivers." },
      { q: "Can you add an AI chatbot to my existing website or WhatsApp?", a: "Yes. We train the chatbot on your own business information and connect it to your website, WhatsApp, Facebook or Instagram, with a hand-over to your team when a person is needed." },
      { q: "Is Next Vision Technologies a registered company?", a: "Yes. Next Vision Technologies (Private) Limited is registered with the SECP and the FBR. The details and documents are on our company registration page." },
    ],
  },
  "web-development-company-uk": {
    title: "Web Development Company UK",
    heading: "Web development for UK businesses",
    intro: "UK businesses work with Next Vision Technologies for fast websites, web apps and AI automation, with UK-hours support.",
    quickAnswer: "Next Vision Technologies is a web development company serving UK businesses with fast websites, web apps, WordPress and Shopify stores, CRMs and AI automation. Projects start with a fixed written quote within 24 hours and support is available in UK working hours.",
    serviceType: "Web development",
    sections: [
      {
        heading: "A web development company for UK businesses",
        paragraphs: [
          "Next Vision Technologies builds websites, web applications and automation for small and growing businesses across the United Kingdom. You get a dedicated team of developers, designers and marketers, available during UK working hours on WhatsApp, email and video calls.",
          "We build [fast, mobile-first websites](/services/web-development) with on-page SEO built in, [Shopify stores](/services/shopify-development) and [custom WordPress sites](/services/wordpress-development) you can manage yourself, and [bespoke software and CRMs](/services/crm-development) that replace spreadsheets and manual admin.",
          "Our development team is based in Lahore, which keeps projects cost-effective without cutting corners on quality, communication or ownership.",
        ],
      },
      {
        heading: "Built for the way UK businesses work",
        paragraphs: [
          "For UK care agencies we offer a [recruitment and compliance system](/services/care-agency-recruitment-compliance-system) with applicant tracking, DBS and document expiry alerts and audit-ready reports. For service businesses we connect websites to booking, payments and CRMs, so enquiries do not get lost in an inbox.",
          "We follow UK GDPR principles in what we build: clear privacy notices, cookie controls and only the data you actually need. Read more on our [GDPR page](/gdpr).",
          "Every project starts with a fixed written quote. Once it is paid in full, the website, code and content are yours, and the domain and hosting can be registered in your name.",
        ],
      },
      {
        heading: "AI and automation for UK teams",
        paragraphs: [
          "Many UK clients come to us for more than a website. [AI chatbots](/services/ai-chatbot-development) answer customer questions and book appointments out of hours, and [AI automation](/services/ai-automation) connects your apps so routine admin runs on its own.",
          "To grow traffic after launch, we also run [SEO](/services/seo) and [Google and Meta ads](/services/meta-google-ads) campaigns with monthly reports.",
        ],
      },
    ],
    reasons: [
      { title: "UK-hours support", text: "Reach us on our UK WhatsApp number, email or video call during your working day." },
      { title: "Fixed, written quotes", text: "A clear scope and price within 24 hours, so the budget does not creep." },
      { title: "Cost-effective delivery", text: "An experienced team in Lahore keeps prices fair without lowering quality." },
      { title: "SEO from day one", text: "Fast pages, clean structure and tracking built in before launch." },
      { title: "You own everything", text: "Code, designs and content are yours once paid in full." },
      { title: "Registered company", text: "Next Vision Technologies (Private) Limited, registered with the SECP and FBR." },
    ],
    industries: ["Care agencies", "Healthcare & clinics", "E-commerce brands", "Professional services", "Hospitality", "Construction & trades", "Startups & SaaS", "Recruitment"],
    process: [
      { title: "Discovery call", text: "A video call at a time that suits you in the UK." },
      { title: "Fixed quote", text: "A written scope, timeline and price within 24 hours." },
      { title: "Design & build", text: "Regular updates and a preview link to review before launch." },
      { title: "Launch & support", text: "Go live, then ongoing updates, SEO and marketing." },
    ],
    faqs: [
      { q: "How can UK clients reach you?", a: "On our UK WhatsApp number, by email or on a video call during UK working hours. All contact details are on our [contact page](/contact)." },
      { q: "How do we communicate during the project?", a: "On WhatsApp, by email and on video calls, whichever suits you. You get regular progress updates and a preview link so you can see the work before it goes live." },
      { q: "Will my website be GDPR-friendly?", a: "Yes. We add a privacy notice, cookie controls and secure forms, and we only collect the data your business needs. Your own GDPR obligations as the data controller still apply." },
      { q: "Can you take over and improve an existing website?", a: "Yes. We can audit your current site for speed, SEO and security, fix problems and add features, or rebuild it if that is better value." },
      { q: "How quickly can you start?", a: "Usually within a few days of agreeing the quote. A typical business website takes two to four weeks from the first call to launch." },
    ],
  },
  "ai-chatbot-development-uk": {
    title: "AI Chatbot Development UK",
    heading: "AI chatbot development for UK businesses",
    intro: "Next Vision Technologies builds AI chatbots for UK businesses that answer customers on your website and WhatsApp, capture leads and book appointments 24/7.",
    metaDescription: "AI chatbot development for UK businesses, including London: website and WhatsApp chatbots that answer customers 24/7, capture leads and book appointments.",
    serviceType: "AI chatbot development",
    quickAnswer: "AI chatbot development is the process of building a chatbot that understands customers' questions and answers them from your own business information. Next Vision Technologies builds website and WhatsApp chatbots for UK businesses, including London, with a fixed written quote within 24 hours and UK-hours support.",
    sections: [
      {
        heading: "AI chatbot development for UK businesses",
        paragraphs: [
          "UK customers expect a reply in minutes, not the next working day. An [AI chatbot](/services/ai-chatbot-development) answers questions about your services, prices and opening hours at any time, collects the customer's details and passes warm leads to your team.",
          "We build chatbots for businesses across the United Kingdom, including London, Manchester, Birmingham and beyond. Everything is delivered remotely, so you work with the same team wherever you are, on WhatsApp, email or a video call in UK hours.",
          "Our chatbots are trained on your own content, so the answers match what your team would say. When a question is too complex, or the customer asks for a person, the bot hands over to your staff with the conversation attached.",
        ],
      },
      {
        heading: "Where your chatbot can work",
        paragraphs: [
          "A website chatbot greets visitors on your pricing and service pages. A [WhatsApp chatbot](/whatsapp-automation-uk) replies to the messages customers already send you. Facebook and Instagram bots handle the burst of messages that follow an ad campaign.",
          "We can connect the chatbot to your [CRM](/services/crm-development), calendar and spreadsheets, so leads and bookings land where your team already works, instead of in a separate inbox.",
        ],
      },
      {
        heading: "Built with UK GDPR in mind",
        paragraphs: [
          "We design chatbots to collect only the data your business needs, show a clear privacy notice and avoid asking for sensitive details in chat. As the data controller you stay responsible for your own GDPR obligations, and we explain the choices in plain language. See our [GDPR page](/gdpr).",
          "New to chatbots? Read our [complete guide to AI chatbot development](/blog/ai-chatbot-development-guide) for the build steps, the cost factors and the mistakes to avoid.",
        ],
      },
    ],
    reasons: [
      { title: "Trained on your content", text: "Answers come from your services, prices and policies, not a generic script." },
      { title: "Website and WhatsApp", text: "One bot design that works on the channels your customers already use." },
      { title: "Human hand-over", text: "Complex questions go to your team with the full chat attached." },
      { title: "Fixed written quote", text: "A clear scope and price within 24 hours of your first message." },
      { title: "UK-hours support", text: "Reach us on WhatsApp, email or a video call during your working day." },
      { title: "You own the content", text: "Your training content and chat data stay yours, with a clean hand-over." },
    ],
    industries: ["Care agencies", "Clinics & dental", "Estate agents", "E-commerce brands", "Restaurants", "Recruitment", "Professional services", "Education"],
    process: [
      { title: "Discovery call", text: "We agree the goal, the channel and the questions customers ask most." },
      { title: "Fixed quote", text: "A written scope, timeline and price within 24 hours." },
      { title: "Train and test", text: "We train the bot on your content and test it with real questions." },
      { title: "Launch and improve", text: "Go live, then review conversations and improve the answers." },
    ],
    faqs: [
      { q: "What does AI chatbot development involve?", a: "We define the bot's job, collect and organise your business content, design the conversation, connect it to your website, WhatsApp or CRM, test it with real questions and launch it. After launch we review conversations and improve the answers." },
      { q: "Do you build chatbots for businesses in London?", a: "Yes. We build chatbots for UK businesses in London and across the country. Work is delivered remotely, with calls and support during UK working hours." },
      { q: "How much does an AI chatbot cost in the UK?", a: "It depends on the channels, integrations, languages and the amount of content. We give a fixed written quote within 24 hours of understanding your requirements. The [chatbot development guide](/blog/ai-chatbot-development-guide) explains what moves the price." },
      { q: "How long does it take to build a chatbot?", a: "A focused bot for one channel usually goes live in two to four weeks, including training and testing. Multi-channel bots with integrations take longer." },
      { q: "Can the chatbot connect to WhatsApp?", a: "Yes. We build WhatsApp chatbots that answer customers, capture leads and send reminders. See our [WhatsApp automation page](/whatsapp-automation-uk)." },
    ],
  },
  "whatsapp-automation-uk": {
    title: "WhatsApp Automation UK",
    heading: "WhatsApp automation for UK businesses",
    intro: "Next Vision Technologies sets up WhatsApp automation for UK businesses: instant replies, lead capture, booking and reminders on WhatsApp Business.",
    metaDescription: "WhatsApp automation for UK businesses: instant replies, lead capture, appointment booking and reminders on WhatsApp Business. Fixed quote in 24 hours.",
    serviceType: "WhatsApp automation",
    quickAnswer: "WhatsApp automation uses a chatbot and workflows on WhatsApp Business to reply to customers instantly, capture leads, book appointments and send reminders. Next Vision Technologies sets this up for UK businesses with a fixed written quote within 24 hours.",
    sections: [
      {
        heading: "WhatsApp automation that saves your team hours",
        paragraphs: [
          "Many customers now message a business on WhatsApp before they pick up the phone. If nobody replies for hours, they move on. WhatsApp automation answers straight away, collects what your team needs and keeps the conversation going.",
          "We connect WhatsApp Business to an [AI chatbot](/services/ai-chatbot-development) and your other tools through [AI automation](/services/ai-automation). The result is faster replies for customers and fewer repetitive messages for your staff.",
        ],
      },
      {
        heading: "What we can automate on WhatsApp",
        paragraphs: [
          "Instant answers to common questions about services, prices, opening hours and locations. Lead capture, with the customer's name, number and requirement saved to your CRM or spreadsheet. Appointment booking and reminders to cut no-shows. Order and enquiry updates, and a clean hand-over to a person when the customer needs one.",
          "Every automated message follows WhatsApp's business messaging rules, and we set up opt-in and opt-out properly so you stay on the right side of both WhatsApp and UK GDPR. Read more on our [GDPR page](/gdpr).",
        ],
      },
      {
        heading: "How the project works",
        paragraphs: [
          "We start with a call to understand the conversations you have most often. We write a fixed quote, set up the WhatsApp Business connection, train the bot on your content, test it and go live. You can start with one job, such as answering FAQs, and add booking or follow-ups later.",
          "For a broader overview of how chatbots work, see our [guide to AI chatbot development](/blog/ai-chatbot-development-guide) or the [UK chatbot development page](/ai-chatbot-development-uk).",
        ],
      },
    ],
    reasons: [
      { title: "Instant replies", text: "Customers get an answer in seconds, including evenings and weekends." },
      { title: "Leads saved for you", text: "Names, numbers and requirements land in your CRM or sheet." },
      { title: "Fewer no-shows", text: "Appointment reminders sent automatically on WhatsApp." },
      { title: "Human hand-over", text: "Your team takes over with the full conversation when needed." },
      { title: "Proper opt-in", text: "Set up to follow WhatsApp business rules and UK GDPR principles." },
      { title: "UK-hours support", text: "Message us on WhatsApp, email or video call in your working day." },
    ],
    industries: ["Clinics & dental", "Salons & beauty", "Estate agents", "Care agencies", "E-commerce brands", "Restaurants", "Recruitment", "Trades & services"],
    process: [
      { title: "Discovery call", text: "We list the messages you answer most often." },
      { title: "Fixed quote", text: "A written scope and price within 24 hours." },
      { title: "Set up and test", text: "WhatsApp Business connection, bot training and testing." },
      { title: "Launch and improve", text: "Go live and refine from real conversations." },
    ],
    faqs: [
      { q: "What is WhatsApp automation?", a: "It is software that replies to customers on WhatsApp Business automatically: answering common questions, capturing leads, booking appointments and sending reminders, while handing complex chats to a person." },
      { q: "Can you automate WhatsApp for a UK business?", a: "Yes. We set up WhatsApp automation for UK businesses and support you during UK working hours. Everything is delivered remotely." },
      { q: "Do I need the WhatsApp Business API?", a: "For automated replies at scale, usually yes. We explain the options, set up the connection for you and help you follow WhatsApp's business messaging rules." },
      { q: "Is it compliant with UK GDPR?", a: "We design it around UK GDPR principles: clear opt-in, only the data you need, and easy opt-out. As the data controller you remain responsible for your own obligations." },
      { q: "How much does it cost?", a: "It depends on the number of flows, integrations and message volume. You get a fixed written quote within 24 hours of your first call." },
    ],
  },
  "wordpress-development-uk": {
    title: "Custom WordPress Development UK",
    heading: "Custom WordPress development for UK businesses",
    intro: "Next Vision Technologies builds custom WordPress websites, themes and WooCommerce stores for UK businesses, with SEO, speed and automation built in.",
    metaDescription: "Custom WordPress development for UK businesses: bespoke themes, plugins, WooCommerce stores and WordPress automation you can manage yourself. Free quote.",
    serviceType: "WordPress development",
    quickAnswer: "Custom WordPress development means building a website's theme and features around your business instead of using an off-the-shelf template. Next Vision Technologies builds custom WordPress sites, plugins, WooCommerce stores and WordPress automation for UK businesses, with a fixed written quote within 24 hours.",
    sections: [
      {
        heading: "Custom WordPress websites for UK businesses",
        paragraphs: [
          "A custom WordPress website is designed around your brand and your customers, not squeezed into a ready-made template. You get a fast, secure site that you can edit yourself, with SEO structure and tracking built in before launch.",
          "Our [WordPress development service](/services/wordpress-development) covers bespoke themes, custom plugins, WooCommerce stores, migrations from other platforms and rebuilds of slow or outdated sites. We also build with [Shopify](/services/shopify-development) when that suits an online store better.",
        ],
      },
      {
        heading: "WordPress automation and integrations",
        paragraphs: [
          "WordPress works harder when it is connected to the rest of your business. We link forms, bookings and orders to your [CRM](/services/crm-development), send enquiries to the right person automatically and add [AI chatbots](/ai-chatbot-development-uk) that answer visitors on your site.",
          "If you are comparing platforms, our guide on [WordPress vs Shopify](/blog/wordpress-vs-shopify-which-is-better-for-pakistan) explains which suits which kind of store.",
        ],
      },
      {
        heading: "Fast, secure and yours",
        paragraphs: [
          "We build lightweight pages, optimise images and set up caching so your site loads quickly on mobile. Security hardening, backups and updates are part of the plan. Once the project is paid in full, the website, code and content are yours, and the domain and hosting can be registered in your name.",
          "Also see our [web development for UK businesses](/web-development-company-uk).",
        ],
      },
    ],
    reasons: [
      { title: "Bespoke design", text: "A site built around your brand, not a recycled template." },
      { title: "Edit it yourself", text: "A clear editor and a short training session at hand-over." },
      { title: "SEO built in", text: "Clean structure, fast pages and tracking from day one." },
      { title: "WooCommerce ready", text: "Online stores with UK payments and delivery options." },
      { title: "Automation included", text: "Forms, CRM and chatbots connected to your workflow." },
      { title: "You own everything", text: "Code, designs and content are yours once paid in full." },
    ],
    industries: ["Professional services", "Care agencies", "E-commerce brands", "Hospitality", "Construction & trades", "Healthcare", "Education", "Startups"],
    process: [
      { title: "Discovery call", text: "A video call at a time that suits you in the UK." },
      { title: "Fixed quote", text: "A written scope, timeline and price within 24 hours." },
      { title: "Design and build", text: "Regular updates and a preview link before launch." },
      { title: "Launch and support", text: "Go live with training, then updates and SEO support." },
    ],
    faqs: [
      { q: "What is custom WordPress development?", a: "It is building a WordPress site with a bespoke theme and features designed for your business, instead of using an unmodified template. It gives you better speed, branding and flexibility." },
      { q: "Do you build WooCommerce stores for UK businesses?", a: "Yes. We build WooCommerce stores with UK payment methods, delivery options and VAT settings, and we can add an AI chatbot and automation." },
      { q: "Can you rebuild or speed up my existing WordPress site?", a: "Yes. We audit speed, security and SEO, fix the problems and add features, or rebuild the site if that is better value." },
      { q: "What is WordPress automation?", a: "It means connecting your site to other tools so routine tasks run on their own, for example sending form enquiries to your CRM, notifying staff and following up with customers." },
      { q: "How long does a custom WordPress website take?", a: "A typical business site takes two to four weeks from the first call to launch. Larger stores and custom plugins take longer." },
    ],
  },
  "digital-transformation-consultant": {
    title: "Digital Transformation Consultant",
    heading: "Digital transformation consulting for growing businesses",
    intro: "Next Vision Technologies advises businesses on digital transformation: which processes to digitise, where AI helps, and a practical roadmap your team can follow.",
    metaDescription: "Digital transformation consulting for small and mid-size businesses: process audit, AI readiness, automation roadmap and vendor-neutral advice. Free consultation.",
    serviceType: "Digital transformation consulting",
    quickAnswer: "A digital transformation consultant helps a business replace manual, paper-based or disconnected processes with connected digital systems and automation. Next Vision Technologies audits your current processes, shows where AI and automation pay off, and gives you a practical, vendor-neutral roadmap, with a free consultation first.",
    sections: [
      {
        heading: "What a digital transformation consultant does",
        paragraphs: [
          "Digital transformation is not buying software for its own sake. It means looking at how your business actually runs, from taking enquiries and quoting to delivery, invoicing and reporting, and deciding which steps should be digital, automated or left alone.",
          "As your consultant, we review your current tools and workflows, interview the people who use them, rank the opportunities by effort and payoff, and write a roadmap in plain language. Our advice sits within our [IT consulting service](/services/it-consulting) and is vendor-neutral, so you can implement it with us or anyone else.",
        ],
      },
      {
        heading: "What is included",
        paragraphs: [
          "A process and technology audit with a ranked list of improvements. An AI readiness review that shows where [AI automation](/services/ai-automation) can help and where it cannot. Cloud and security checks, tool and vendor selection, and a phased plan with clear owners and timelines.",
          "If you want help with the build, we can deliver the systems too: [custom software](/services/custom-software-development), [CRM](/services/crm-development), [AI chatbots](/services/ai-chatbot-development) and workflow automation. For ongoing guidance, a fractional CTO arrangement gives you senior technical leadership without a full-time hire.",
        ],
      },
      {
        heading: "Who it suits",
        paragraphs: [
          "Small and mid-size businesses in Pakistan and the UK that rely on spreadsheets, WhatsApp threads and manual follow-ups, and want a sensible first step instead of a big-bang IT project. Start with our guide on [how to automate business processes](/blog/how-to-automate-business-processes) to see the approach in practice.",
        ],
      },
    ],
    reasons: [
      { title: "Vendor-neutral advice", text: "We recommend what fits you, and you are free to implement with anyone." },
      { title: "Practical roadmap", text: "Small, ordered steps your team can actually follow." },
      { title: "AI where it helps", text: "Honest advice on where AI pays off and where it does not." },
      { title: "Plain language", text: "No jargon, with clear costs, owners and timelines." },
      { title: "Can also build it", text: "If you want, we deliver the software, automation and chatbots too." },
      { title: "Free first call", text: "A free consultation and a clear plan within 24 hours." },
    ],
    industries: ["Professional services", "Care agencies", "Clinics", "Logistics", "Retail & e-commerce", "Recruitment", "Education", "Startups & SMEs"],
    process: [
      { title: "Free consultation", text: "We learn how your business runs and where it hurts." },
      { title: "Audit", text: "Review of processes, tools, costs and risks." },
      { title: "Roadmap", text: "A ranked, phased plan with timelines and budgets." },
      { title: "Support", text: "Optional build, training and fractional CTO guidance." },
    ],
    faqs: [
      { q: "What is a digital transformation consultant?", a: "A digital transformation consultant reviews how your business runs and advises which processes to digitise or automate, which tools to use and in what order, so technology investment pays off." },
      { q: "What does digital transformation consulting include?", a: "Typically a process and technology audit, an AI readiness review, cloud and security checks, vendor selection and a phased roadmap. We can also support the implementation." },
      { q: "Is digital transformation only for large companies?", a: "No. Small and mid-size businesses often see the quickest gains because a few well-chosen automations replace a lot of manual work." },
      { q: "Do you only recommend your own services?", a: "No. Our consulting advice is independent, and you are free to implement it with anyone." },
      { q: "How do we start?", a: "Book a free consultation. We will talk through your goals and suggest a starting plan within 24 hours. Use our [contact page](/contact) or [book a demo](/book-demo)." },
    ],
  },
  "custom-ai-agent-development": {
    title: "Custom AI Agent Development",
    heading: "Custom AI agent development for your business",
    intro: "Next Vision Technologies builds custom AI agents that read, decide and act on your business data, connected to your tools, with humans kept in control.",
    metaDescription: "Custom AI agent development: AI agents that read documents, answer customers, update your CRM and run workflows, built around your data. Free consultation.",
    serviceType: "Custom AI agent development",
    quickAnswer: "A custom AI agent is software that uses a language model to understand a task, use your tools and data, and complete the work with a person approving the important steps. Next Vision Technologies designs, builds and tests custom AI agents for support, sales, documents and internal workflows, starting with a free consultation.",
    sections: [
      {
        heading: "What is a custom AI agent?",
        paragraphs: [
          "A chatbot answers questions. An AI agent goes further: it can read an email or invoice, look up information in your systems, decide the next step, update your CRM or sheet, and tell a person when it needs approval. It is built around your data and your rules, not a generic template.",
          "Typical examples are support agents that answer from your knowledge base, sales agents that qualify and route leads, document agents that extract data from invoices and forms, and internal assistants that summarise reports and chase follow-ups.",
        ],
      },
      {
        heading: "How we build AI agents",
        paragraphs: [
          "We start with one narrow, valuable job and map the steps, data and tools it needs. We connect the agent to your data safely, often using retrieval so answers come from your own content (see our guide to [RAG data sources](/blog/rag-data-sources-explained)), then test it on real examples before it touches live work.",
          "We add guardrails: access controls, approval steps for sensitive actions, logs you can review and a clear hand-over to your team. It is delivered as part of our [AI automation](/services/ai-automation) work, and many agents power a customer-facing [AI chatbot](/services/ai-chatbot-development).",
        ],
      },
      {
        heading: "Is a custom AI agent worth it?",
        paragraphs: [
          "It is worth it when the task is frequent, rule-based enough to describe, and costs your team real hours every week. It is not worth it for rare tasks or for decisions that need human judgement every time. We will tell you honestly after a short audit, and sometimes a simple workflow automation is the better, cheaper answer.",
        ],
      },
    ],
    reasons: [
      { title: "Built around your data", text: "Answers and actions come from your own content and systems." },
      { title: "Humans stay in control", text: "Approval steps and logs for anything sensitive." },
      { title: "Works with your tools", text: "CRM, WhatsApp, email, sheets and internal systems." },
      { title: "Start small", text: "One valuable job first, then expand once it works." },
      { title: "Honest advice", text: "We say when a simpler automation is the better choice." },
      { title: "Fixed written quote", text: "A clear scope and price within 24 hours." },
    ],
    industries: ["Care agencies", "Clinics", "Recruitment", "Logistics", "E-commerce", "Professional services", "Education", "Startups & SaaS"],
    process: [
      { title: "Discovery", text: "Pick one job, list the steps, data and tools it needs." },
      { title: "Fixed quote", text: "A written scope, timeline and price within 24 hours." },
      { title: "Build and test", text: "Connect the data and test on real examples." },
      { title: "Launch and monitor", text: "Go live with logs, approvals and weekly review." },
    ],
    faqs: [
      { q: "What is custom AI agent development?", a: "It is designing and building an AI agent tailored to your business: one that understands a task, uses your data and tools, and completes the work with human approval where needed." },
      { q: "How is an AI agent different from a chatbot?", a: "A chatbot mainly answers questions. An agent can also take actions, such as updating a CRM, filing a document or sending a follow-up, using the tools you connect to it." },
      { q: "Is custom AI agent development worth it for businesses?", a: "It is worth it for frequent, well-defined tasks that cost your team real hours. We run a short audit first and tell you honestly if a simpler automation would do." },
      { q: "Is my data safe?", a: "We use secure, access-controlled connections and only send an AI provider the data a task needs. We design approval steps and logs for sensitive actions." },
      { q: "How long does it take?", a: "Most first agents go live in two to four weeks. More complex multi-step agents take longer." },
    ],
  },
} satisfies Record<string, LocationPage>;
