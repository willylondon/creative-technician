import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Github,
  Mail,
  CalendarDays,
  MapPin,
  MessageCircle,
} from "lucide-react";
import { formatPostDate, getAllPosts } from "@/lib/posts";
import SiteEffects from "@/components/site-effects";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import ContactForm from "@/components/contact-form";
import HomeHero from "@/components/home/home-hero";
import WorkflowStory from "@/components/home/workflow-story";
import ServicesPicker from "@/components/home/services-picker";
import MobileCta from "@/components/mobile-cta";
import TrackedLink from "@/components/tracked-link";
import { BOOKING_URL, WHATSAPP_URL } from "@/lib/offers";
import "./home.css";

// The homepage shows the newest client-relevant "builds" posts, so it always
// matches the /blog archive instead of drifting from a hand-picked list.
const FIELD_NOTE_COUNT = 3;

// Smaller client sites, shown after the detailed projects above. Lifestyle
// Hikers is deliberately absent: it is project 01 and was listed twice.
const clientBuilds = [
  {
    title: "Farika Atkins",
    description:
      "A polished academic portfolio and “Royal Educator” identity for a department head and creative strategist.",
    href: "https://www.farikaatkins.online",
    tags: "EDUCATION · PERSONAL BRAND · PORTFOLIO",
  },
  {
    title: "Master Bryan Kukibo",
    description:
      "A modern digital dojo that gives decades of martial-arts experience a credible online home.",
    href: "https://masterbryankukibo.online",
    tags: "MARTIAL ARTS · BRAND STORY · WEB",
  },
  {
    title: "The Source Arena JA",
    description:
      "A storefront for a Half Way Tree phone and accessories retailer, built around live WhatsApp stock checks and same-day pickup.",
    href: "https://thesourcearenaja.com",
    tags: "RETAIL · STOREFRONT · LOCAL SEO",
  },
];

const projects = [
  {
    index: "01",
    title: "Lifestyle Hikers",
    type: "Production platform / Community operations",
    description:
      "A live platform for Jamaican trails, events, galleries and stories, supported by Git-based publishing, GitHub Actions and n8n/Telegram automation.",
    image: "/assets/images/hero_image.webp",
    imageAlt: "Lifestyle Hikers at a waterfall in Jamaica",
    href: "/work/lifestyle-hikers",
    outcome: "Content goes live through Git",
    cta: "Read the case study",
    tags: ["Web platform", "GitHub Actions", "n8n", "Production"],
  },
  {
    index: "02",
    title: "AI Reporting Engine",
    type: "Automation architecture / AI operations",
    description:
      "A multi-route n8n system that validates media, extracts or transcribes content, shapes AI output, then delivers the finished report to email, Telegram and Drive.",
    image: "/assets/images/Screenshot 2026-04-30 at 11.40.41 AM.webp",
    imageAlt: "Multi-stage n8n reporting workflow built by Willard Wells",
    href: "/work/ai-reporting-engine",
    outcome: "Media in, report out",
    cta: "Read the case study",
    tags: ["n8n", "Whisper", "OpenRouter", "Google APIs"],
  },
  {
    index: "03",
    title: "Instagram Join Bot",
    type: "Meta API / Community automation",
    description:
      "A one-message onboarding route connecting Instagram, Meta permissions and automated replies to remove repetitive admin from a growing outdoor community.",
    image: "/assets/images/instagram-dm-autoresponder-connected-instagram.webp",
    imageAlt: "Instagram account connected to an automated onboarding workflow",
    href: "/work/instagram-join-bot",
    outcome: "Comment “join”, get a welcome DM",
    cta: "Read the case study",
    tags: ["Meta Graph API", "Instagram", "n8n", "Community ops"],
  },
];

const experience = [
  {
    years: "2010—NOW",
    company: "Hillel Academy",
    role: "IT Support Specialist / Systems Support Technician",
  },
  {
    years: "2025—NOW",
    company: "Jamaica Public Service",
    role: "AI Workshop Facilitator / Digital Skills Contributor",
  },
  {
    years: "CURRENT",
    company: "The Creative Technician",
    role: "Independent AI, Automation & Web Solutions Builder",
  },
  {
    years: "2003—2007",
    company: "Cape Cod Workers Program",
    role: "System Administrator",
  },
];

export default async function Home() {
  const selectedPosts = getAllPosts()
    .filter((post) => post.topic === "builds")
    .slice(0, FIELD_NOTE_COUNT);

  return (
    <main className="portfolio-shell">
      <SiteEffects />

      <SiteHeader />

      <div id="main-content">
        <HomeHero />

        <WorkflowStory />

        <ServicesPicker />

        <section className="ct-work" id="work" aria-labelledby="work-title">
          <div className="site-container">
            <div className="ct-sec-head" data-motion="section">
              <div>
                <p className="ct-eyebrow">02 · Selected work</p>
                <h2 id="work-title">Working proof,<br /><span>not concepts.</span></h2>
              </div>
              <p>Each case leads with what changed, then how it was built.</p>
            </div>

            <div className="ct-cases">
              {projects.map((project, i) => (
                <Link
                  key={project.title}
                  href={project.href}
                  className={`ct-case data-hover${i === 0 ? " ct-case-big" : ""}`}
                  data-motion="project"
                >
                  <div className="ct-case-img">
                    <Image
                      src={project.image}
                      alt={project.imageAlt}
                      fill
                      sizes={i === 0 ? "(max-width: 960px) 94vw, 56vw" : "(max-width: 960px) 94vw, 46vw"}
                    />
                  </div>
                  <div className="ct-case-body">
                    <span className="ct-outcome">{project.outcome}</span>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    <p className="ct-case-stack">{project.tags.join(" · ")}</p>
                    <span className="ct-text-link">{project.cta} <ArrowUpRight aria-hidden="true" /></span>
                  </div>
                </Link>
              ))}
            </div>

            <Link href="/work/jps-ai-workshop" className="ct-featured data-hover" data-motion="section">
              <p className="ct-eyebrow">Selected training · Jamaica Public Service</p>
              <h3>Hands-on AI training. Invited back a second year.</h3>
              <p>AI-assisted scripting, phone-shot video and CapCut editing, delivered for JPS in 2025 and 2026. Every participant makes something during the session.</p>
              <span className="ct-text-link">Read the JPS case study <ArrowUpRight aria-hidden="true" /></span>
            </Link>

            <div className="ct-quotes" data-motion="section">
              <figure>
                <blockquote>He wasn’t just a developer; he was a true creative partner.</blockquote>
                <figcaption>Lifestyle Hikers · outdoor community</figcaption>
              </figure>
              <figure>
                <blockquote>One person doing the work of an entire agency.</blockquote>
                <figcaption>Master Bryan Kukibo · martial arts educator</figcaption>
              </figure>
            </div>

            <div className="ct-more" data-motion="section">
              <p className="ct-eyebrow">More client builds</p>
              <div className="ct-more-list">
                {clientBuilds.map((build) => (
                  <a key={build.title} href={build.href} target="_blank" rel="noopener noreferrer" className="data-hover">
                    <h3>{build.title} <ArrowUpRight aria-hidden="true" /></h3>
                    <p>{build.description}</p>
                    <small>{build.tags}</small>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="experience-section" id="experience" data-motion="section">
          <div className="site-container">
            <div className="section-marker"><span>03</span><p>Experience</p></div>
            <div className="experience-layout">
              <div className="experience-intro">
                <h2>Built on <br /><span>showing up.</span></h2>
                <p>New tools expand the foundation. They do not replace it: listen, diagnose, explain, deliver, verify.</p>
                <a className="text-link data-hover" href="/Willard-Wells-CV.pdf" download>Open the full résumé <ArrowRight aria-hidden="true" /></a>
                <div className="cert-block"><small>CORE CREDENTIALS</small><strong>CompTIA A+ · Network+ · CCNA training</strong></div>
              </div>
              <div className="timeline">
                {experience.map((item) => (
                  <article key={`${item.company}-${item.years}`}>
                    <time>{item.years}</time>
                    <div><p>{item.company}</p><h3>{item.role}</h3></div>
                  </article>
                ))}
              </div>
            </div>
            <figure className="workshop-evidence" data-motion="section">
              <div className="workshop-photos">
                <Image
                  src="/assets/images/jps-workshop-2026-1.webp"
                  alt="Willard Wells facilitating a hands-on AI workshop for Jamaica Public Service staff, August 2026 — participants working on laptops in a boardroom"
                  width={1400}
                  height={654}
                  loading="lazy"
                  sizes="(max-width: 900px) 94vw, 1200px"
                />
                <Image
                  src="/assets/images/jps-workshop-2026/room.jpg"
                  alt="JPS workshop participants applying AI tools on laptops during the hands-on session"
                  width={960}
                  height={1280}
                  loading="lazy"
                  sizes="(max-width: 900px) 94vw, 600px"
                />
              </div>
              <figcaption>
                <strong>AI content-creation workshop · Jamaica Public Service · August 2026.</strong>{" "}
                Hands-on session — every participant building, not just watching.{" "}
                <Link href="/work/jps-ai-workshop" className="data-hover">Read the case study →</Link>
              </figcaption>
            </figure>
          </div>
        </section>

        {selectedPosts.length > 0 && (
          <section className="notes-section" data-motion="section">
            <div className="site-container">
              <div className="section-marker"><span>04</span><p>Field notes</p></div>
              <div className="notes-head"><h2>The messy middle, <br />documented.</h2><Link href="/blog" className="text-link data-hover">Browse all notes <ArrowRight aria-hidden="true" /></Link></div>
              <div className="notes-list">
                {selectedPosts.map((post, index) => (
                  <Link key={post.slug} href={`/blog/${post.slug}`} className="note-row data-hover">
                    <span>0{index + 1}</span>
                    <div><p>{post.date ? formatPostDate(post.date, { month: "short", year: "numeric" }) : "Field note"}</p><h3>{post.title}</h3></div>
                    <ArrowUpRight aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
        <section className="ct-how" id="how" aria-labelledby="how-title">
          <div className="site-container">
            <div className="ct-sec-head" data-motion="section">
              <div>
                <p className="ct-eyebrow">How it works</p>
                <h2 id="how-title">No <span>surprises.</span></h2>
              </div>
              <p>You know the scope and price in writing before anything is billed.</p>
            </div>
            <ol className="ct-steps" data-motion="section">
              <li><span>01</span><h3>Tell me the problem</h3><p>Send the details on the form or WhatsApp. It takes two minutes, and you don’t need to know which service you need.</p></li>
              <li><span>02</span><h3>A short call</h3><p>I reply within one business day to set up a short call about what’s slowing you down.</p></li>
              <li><span>03</span><h3>A written proposal</h3><p>You get scope, price and dates in writing. Nothing is billed before you agree to it.</p></li>
            </ol>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="site-container contact-layout" data-motion="section">
            <div className="contact-copy">
              <p className="mono-label">Open channel / Kingston, Jamaica</p>
              <h2>Let’s make <br /><span>something work.</span></h2>
              <p>Need someone who can support what exists, improve what is struggling and build what comes next? I’d like to hear about it.</p>
              <p className="workshop-offer">
                I also run <strong>hands-on AI workshops for teams</strong> — like the repeat engagements delivered for Jamaica Public Service. If your organisation wants staff who can actually use these tools,{" "}
                <a href="#contact-form" data-service="workshop">get in touch about a session</a>.
              </p>
              <div className="contact-quick">
                <TrackedLink
                  className="button button-dark data-hover"
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  event="whatsapp_click"
                  eventParams={{ location: "contact" }}
                >
                  WhatsApp me <MessageCircle aria-hidden="true" />
                </TrackedLink>
                {BOOKING_URL && (
                  <TrackedLink
                    className="button button-dark-wire data-hover"
                    href={BOOKING_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    event="booking_click"
                    eventParams={{ location: "contact" }}
                  >
                    Book a 20-min call <CalendarDays aria-hidden="true" />
                  </TrackedLink>
                )}
              </div>
              <div className="contact-links">
                <TrackedLink href="mailto:willardwells@gmail.com" event="email_click" eventParams={{ location: "contact" }}><Mail aria-hidden="true" />willardwells@gmail.com</TrackedLink>
                <a href="https://github.com/willylondon" target="_blank" rel="noopener noreferrer"><Github aria-hidden="true" />github.com/willylondon</a>
                <span><MapPin aria-hidden="true" />Kingston, Jamaica</span>
              </div>
            </div>
            <div id="contact-form"><ContactForm /></div>
          </div>
        </section>

      </div>

      <SiteFooter />
      <MobileCta />
    </main>
  );
}
