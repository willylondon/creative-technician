/**
 * Service offers and lead-capture options.
 *
 * This file is the single place to edit prices, packages and the choices shown
 * in the contact form. Starting packages were reviewed against the Jamaican
 * market in October 2026; final costs and delivery dates depend on the quote.
 * Offer ids are also the values the form submits, so keep them stable once
 * leads start coming in.
 */

export interface OfferFaq {
  question: string;
  answer: string;
}

export interface Offer {
  id: string;
  slug: string;
  label: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  directAnswer: string;
  audience: string;
  includes: string[];
  /** Full package limits and separately quoted work, shown in the scope FAQ. */
  scopeDetails: string[];
  faqs: OfferFaq[];
  timeline: string;
  /** Display price in Jamaican dollars. */
  price: string;
  /** Approximate USD equivalent shown under the price (at ~J$158 = US$1). */
  priceUsd: string;
  /** Numeric JMD amount, used for structured data. */
  priceValue: number;
  priceNote: string;
  cta: string;
}

export const offers: Offer[] = [
  {
    id: "website",
    slug: "websites-jamaica",
    label: "Websites",
    title: "A fast, credible website that brings in enquiries.",
    metaTitle: "Web Design & Development in Jamaica (From J$75,000) | The Creative Technician",
    metaDescription:
      "Mobile-first websites for Jamaican small businesses, professionals and personal brands starting at J$75,000. Built by Willard Wells in Kingston with WhatsApp lead capture and local SEO.",
    directAnswer:
      "Small business and personal brand websites in Jamaica start at J$75,000 (≈ US$475) and typically launch in 2–3 weeks. Every build is mobile-first, includes up to 5 standard pages, WhatsApp and form enquiry flows, foundational local SEO, and a 45-minute handover.",
    audience: "Small businesses, professionals and personal brands.",
    includes: [
      "Up to 5 standard pages, mobile-first",
      "Contact form, WhatsApp & basic SEO",
      "2 revision rounds & 45-minute handover",
      "14-day defect-fix period",
    ],
    scopeDetails: [
      "One design direction, up to 5 standard pages, a contact form, WhatsApp links and basic SEO. Includes 2 consolidated revision rounds, a 45-minute handover and 14 days of defect fixes after delivery.",
      "You supply the copy and branding. Domain, hosting, email, paid plugins and ongoing maintenance cost extra. E-commerce, booking systems and custom integrations are quoted separately.",
    ],
    faqs: [
      {
        question: "How much does a small business website cost in Jamaica?",
        answer:
          "Starting packages at The Creative Technician begin at J$75,000 (approximately US$475) for up to 5 mobile-first pages, WhatsApp and form lead capture, and foundational SEO. Larger e-commerce or custom web applications are quoted in writing before work starts.",
      },
      {
        question: "How long does it take to launch a website?",
        answer:
          "Most 5-page business and portfolio websites are designed, built, reviewed across 2 revision rounds, and handed over within 2 to 3 weeks once your copy and branding are ready.",
      },
      {
        question: "Will my website work well on Jamaican mobile networks and show up on Google?",
        answer:
          "Yes. Every site is engineered mobile-first with fast static or prerendered delivery, clean semantic HTML, structured metadata, and WhatsApp-first conversion paths suited to how Jamaican customers actually enquire.",
      },
    ],
    timeline: "2–3 weeks",
    price: "J$75,000",
    priceUsd: "≈ US$475",
    priceValue: 75000,
    priceNote: "one-time",
    cta: "Start a website",
  },
  {
    id: "automation",
    slug: "ai-automation-n8n-jamaica",
    label: "Automation & AI",
    title: "Workflows that remove the repetitive admin.",
    metaTitle: "AI & n8n Workflow Automation in Jamaica (From J$60,000) | The Creative Technician",
    metaDescription:
      "Custom n8n and AI workflow automation for Jamaican businesses starting at J$60,000 per workflow. Connect WhatsApp, Instagram, Google Sheets, email and reporting without manual copy-paste.",
    directAnswer:
      "Custom n8n and AI workflow automations start at J$60,000 (≈ US$380) per workflow and are delivered in 1–3 weeks. Each starting package connects 2 existing apps with 1 trigger, up to 5 actions, failure alerts, an operating guide, and a 45-minute handover.",
    audience: "Teams drowning in copy-paste, follow-ups and reporting.",
    includes: [
      "1 workflow connecting 2 existing apps",
      "1 trigger and up to 5 actions",
      "Testing, failure alerts & operating guide",
      "1 refinement & 45-minute handover",
    ],
    scopeDetails: [
      "One workflow connecting 2 existing apps through standard integrations, with 1 trigger and up to 5 actions. Includes testing, basic failure alerts, an operating guide, 1 refinement, a 45-minute handover and 14 days of defect fixes after delivery.",
      "Software subscriptions and API usage cost extra. Complex branching, two-way sync, data migration, custom AI agents and ongoing monitoring are quoted separately.",
    ],
    faqs: [
      {
        question: "What business tasks can n8n and AI automation replace?",
        answer:
          "Common builds include automated Instagram and WhatsApp lead capture, scheduled reporting to email/Telegram/Google Drive, Google Sheets-to-website publishing pipelines, and AI-assisted content or document summaries.",
      },
      {
        question: "What happens if an API or workflow breaks later?",
        answer:
          "Every build includes basic failure alerts, a plain-English operating guide, and 14 days of post-delivery defect fixes. Ongoing monitoring and maintenance retainers are available if you want hands-off reliability.",
      },
      {
        question: "Do I own the workflows you build?",
        answer:
          "Yes. Workflows are documented and handed over on your accounts or agreed infrastructure so your team is never locked out of its own processes.",
      },
    ],
    timeline: "1–3 weeks per workflow",
    price: "J$60,000",
    priceUsd: "≈ US$380",
    priceValue: 60000,
    priceNote: "per workflow",
    cta: "Automate a process",
  },
  {
    id: "workshop",
    slug: "corporate-ai-workshops-jamaica",
    label: "Team AI workshops",
    title: "Hands-on AI training your staff will actually use.",
    metaTitle: "Corporate AI Workshops & Team Training in Jamaica (From J$175,000) | The Creative Technician",
    metaDescription:
      "Practical, hands-on corporate AI training in Jamaica starting at J$175,000 per online half-day for up to 10 staff. Delivered by Willard Wells (trusted by Jamaica Public Service).",
    directAnswer:
      "Corporate AI workshops in Jamaica start at J$175,000 (≈ US$1,100) for a 4-hour live online session covering up to 10 participants and 2 tailored team use cases. Sessions are hands-on—staff leave with finished work, reusable prompts, and a 30-day follow-up call.",
    audience: "Organisations that want capable staff, not just licences.",
    includes: [
      "4 hours live online, including breaks",
      "Up to 10 people and 2 team use cases",
      "45-minute planning call & materials",
      "45-minute follow-up within 30 days",
    ],
    scopeDetails: [
      "The base workshop is live online: 4 hours including breaks, for up to 10 participants. Includes a 45-minute planning call, preparation for up to 2 team use cases, materials and a 45-minute follow-up within 30 days.",
      "On-site delivery, travel, venue and catering are quoted separately. Larger groups, additional use cases and full-day sessions need a separate quote.",
    ],
    faqs: [
      {
        question: "How is this different from a generic AI slide presentation?",
        answer:
          "Participants work directly on real tasks from their own department—drafting, scripting, editing, or automating—using an interactive guide and receiving individual feedback rather than passively watching slides.",
      },
      {
        question: "Can you deliver AI training on-site in Kingston or across Jamaica?",
        answer:
          "Yes. The base J$175,000 package covers a 4-hour live online session for up to 10 staff; on-site corporate sessions, full-day workshops, and larger teams across Jamaica are quoted separately.",
      },
      {
        question: "Have you run corporate AI workshops for Jamaican organisations?",
        answer:
          "Yes. Willard Wells designed and delivered hands-on AI content-creation workshops for Jamaica Public Service (JPS) across two consecutive years.",
      },
    ],
    timeline: "4-hour live online session",
    price: "J$175,000",
    priceUsd: "≈ US$1,100",
    priceValue: 175000,
    priceNote: "per online half-day",
    cta: "Book a workshop",
  },
  {
    id: "it-support",
    slug: "it-support-kingston-jamaica",
    label: "IT support retainer",
    title: "Dependable systems without a full-time IT hire.",
    metaTitle: "IT Support Retainer in Kingston, Jamaica (From J$25,000/mo) | The Creative Technician",
    metaDescription:
      "Reliable monthly IT support for Kingston offices, schools and small teams starting at J$25,000/month. Backed by 20+ years of Google Workspace, networking and systems administration experience.",
    directAnswer:
      "Small-team IT support retainers in Kingston start at J$25,000 (≈ US$160) per month for up to 5 users and 5 computers, including 4 remote support hours, a monthly check-in, and a systems health report—cancelable anytime with extra hours billed only on approval.",
    audience: "Offices, schools and small teams in Kingston.",
    includes: [
      "Up to 5 users and 5 computers",
      "4 remote support hours per month",
      "Monthly check-in & health report included",
      "Extra time only with your approval",
    ],
    scopeDetails: [
      "Up to 5 users and 5 computers, with 4 remote support hours each month including the monthly check-in and report. Unused hours do not roll over. Support hours and response arrangements are confirmed in your written quote.",
      "Extra time is J$7,500 per hour, billed in 30-minute increments and only after your approval. Hardware, licences, on-site visits, migrations, server administration, incident response and after-hours work are quoted separately.",
    ],
    faqs: [
      {
        question: "What systems does the IT support retainer cover?",
        answer:
          "Day-to-day remote troubleshooting for up to 5 users and 5 computers, Google Workspace administration, account permissions, email setup, basic network troubleshooting, and proactive monthly health checks.",
      },
      {
        question: "Are we locked into a long-term contract?",
        answer:
          "No. The IT support retainer is billed monthly and can be cancelled anytime. Extra support hours beyond the 4 included hours are J$7,500/hour and only billed with your prior approval.",
      },
      {
        question: "Do you handle urgent admin recoveries or on-site visits in Kingston?",
        answer:
          "Yes. On-site visits, migrations, incident response, and after-hours recoveries in Kingston can be scheduled and quoted separately.",
      },
    ],
    timeline: "Monthly, cancel anytime",
    price: "J$25,000",
    priceUsd: "≈ US$160",
    priceValue: 25000,
    priceNote: "per month",
    cta: "Discuss support",
  },
];

export function getOfferBySlug(slug: string): Offer | undefined {
  return offers.find((offer) => offer.slug === slug);
}

export const otherServiceOption = { id: "other", label: "Something else / not sure yet" };

export const serviceOptions = [
  ...offers.map(({ id, label }) => ({ id, label })),
  otherServiceOption,
];

export const budgetOptions = [
  { id: "under-50k", label: "Under J$50,000" },
  { id: "50k-150k", label: "J$50,000 – 150,000" },
  { id: "150k-500k", label: "J$150,000 – 500,000" },
  { id: "500k-plus", label: "J$500,000+" },
  { id: "unsure", label: "Not sure yet" },
];

export const timelineOptions = [
  { id: "asap", label: "As soon as possible" },
  { id: "1-month", label: "Within a month" },
  { id: "1-3-months", label: "1–3 months" },
  { id: "exploring", label: "Just exploring" },
];

export function labelFor(options: { id: string; label: string }[], id: string): string {
  return options.find((option) => option.id === id)?.label ?? id;
}

/** International format, digits only, for wa.me links. */
export const WHATSAPP_NUMBER = "18768617153";
export const CONTACT_PHONE_DISPLAY = "+1 876 861 7153";

export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Hi Willard, I found you through The Creative Technician and I’d like to talk about a project.",
)}`;

/** Optional Cal.com / Calendly link; the booking buttons are hidden when unset. */
export const BOOKING_URL = process.env.NEXT_PUBLIC_BOOKING_URL || "";

export const CONTACT_EMAIL = "willardwells@gmail.com";
