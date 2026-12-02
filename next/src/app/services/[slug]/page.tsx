import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Mail, MessageCircle } from "lucide-react";
import { getOfferBySlug, offers, WHATSAPP_URL } from "@/lib/offers";
import { caseStudies } from "@/lib/case-studies";
import { formatPostDate, getAllPosts } from "@/lib/posts";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import SiteEffects from "@/components/site-effects";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import MobileCta from "@/components/mobile-cta";
import TrackedLink from "@/components/tracked-link";

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return offers.map((offer) => ({ slug: offer.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const offer = getOfferBySlug(slug);
  if (!offer) return { title: `Service not found | ${SITE_NAME}` };

  const canonical = `/services/${offer.slug}`;
  return {
    title: offer.metaTitle,
    description: offer.metaDescription,
    alternates: { canonical },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      title: offer.metaTitle,
      description: offer.metaDescription,
      url: canonical,
      images: [{ url: "/assets/images/willard-wells-hero.webp", width: 1200, height: 630, alt: `${offer.label} — ${SITE_NAME}` }],
    },
    twitter: {
      card: "summary_large_image",
      site: "@willylondon",
      title: offer.metaTitle,
      description: offer.metaDescription,
      images: ["/assets/images/willard-wells-hero.webp"],
    },
  };
}

function relatedBuildPosts(offerId: string) {
  const buildPosts = getAllPosts().filter((p) => p.topic === "builds");
  const pattern =
    offerId === "workshop"
      ? /workshop|teaching|training|ai tools|jps/i
      : offerId === "it-support"
        ? /admin|it support|troubleshoot|recovering|network/i
        : offerId === "website"
          ? /website|web\b|cms|seo|blog/i
          : /n8n|automation|instagram|linkedin|workflow|bot/i;

  const matched = buildPosts.filter((p) => pattern.test(`${p.title} ${(p.categories ?? []).join(" ")}`));
  return (matched.length ? matched : buildPosts).slice(0, 4);
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params;
  const offer = getOfferBySlug(slug);
  if (!offer) notFound();

  const matchingStudies = caseStudies.filter((study) => study.service === offer.id);
  const posts = relatedBuildPosts(offer.id);
  const otherOffers = offers.filter((item) => item.id !== offer.id);
  const serviceUrl = `${SITE_URL}/services/${offer.slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${serviceUrl}#service`,
        name: `${offer.label} — Jamaica`,
        description: offer.metaDescription,
        url: serviceUrl,
        areaServed: { "@type": "Country", name: "Jamaica" },
        provider: { "@id": `${SITE_URL}/#business` },
        offers: {
          "@type": "Offer",
          price: offer.priceValue,
          priceCurrency: "JMD",
          url: serviceUrl,
          availability: "https://schema.org/InStock",
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: offer.label, item: serviceUrl },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: offer.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <main className="portfolio-shell">
      <SiteEffects />
      <SiteHeader />

      <div id="main-content">
        <section className="case-hero" id="top">
          <div className="site-container">
            <Link href="/#services" className="case-back data-hover">
              <ArrowLeft aria-hidden="true" />All services
            </Link>
            <p className="mono-label case-kicker">Service / {offer.label} in Jamaica</p>
            <h1>{offer.title}</h1>
            <p className="case-summary">{offer.directAnswer}</p>

            <dl className="case-meta">
              <div><dt>Starting at</dt><dd>{offer.price} ({offer.priceNote} · {offer.priceUsd})</dd></div>
              <div><dt>Typical timeline</dt><dd>{offer.timeline}</dd></div>
              <div><dt>Best for</dt><dd>{offer.audience}</dd></div>
              <div><dt>Location</dt><dd>Kingston, Jamaica &amp; remote</dd></div>
            </dl>
          </div>
        </section>

        <section className="case-body">
          <div className="site-container case-grid">
            <div className="section-marker"><span>01</span><p>What is included</p></div>
            <ul className="case-results">
              {offer.includes.map((item) => (
                <li key={item}><Check aria-hidden="true" />{item}</li>
              ))}
            </ul>

            <div className="section-marker"><span>02</span><p>Scope &amp; transparent pricing</p></div>
            <div className="case-prose">
              {offer.scopeDetails.map((detail) => (
                <p key={detail}>{detail}</p>
              ))}
            </div>

            {matchingStudies.length > 0 && (
              <>
                <div className="section-marker"><span>03</span><p>Working proof</p></div>
                <div className="case-prose">
                  <div className="notes-list">
                    {matchingStudies.map((study) => (
                      <Link key={study.slug} href={`/work/${study.slug}`} className="note-row data-hover">
                        <span>Case study</span>
                        <div>
                          <p>{study.client} · {study.year}</p>
                          <h3>{study.title}</h3>
                        </div>
                        <ArrowRight aria-hidden="true" />
                      </Link>
                    ))}
                  </div>
                </div>
              </>
            )}

            <div className="section-marker"><span>04</span><p>Frequently asked questions</p></div>
            <ol className="case-steps">
              {offer.faqs.map((faq, index) => (
                <li key={faq.question}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <h2>{faq.question}</h2>
                    <p>{faq.answer}</p>
                  </div>
                </li>
              ))}
            </ol>

            {posts.length > 0 && (
              <>
                <div className="section-marker"><span>05</span><p>Related build notes</p></div>
                <div className="case-prose">
                  <div className="notes-list">
                    {posts.map((post) => (
                      <Link key={post.slug} href={`/blog/${post.slug}`} className="note-row data-hover">
                        <span>Builds</span>
                        <div>
                          <p>{formatPostDate(post.date, { year: "numeric", month: "short", day: "numeric" })}</p>
                          <h3>{post.title}</h3>
                        </div>
                        <ArrowUpRight aria-hidden="true" />
                      </Link>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
        </section>

        <section className="case-cta" id="contact">
          <div className="site-container">
            <p className="mono-label">Ready to get started?</p>
            <h2>Let’s make <br /><span>something work.</span></h2>
            <p className="case-cta-copy">
              {offer.label} packages start at <strong>{offer.price}</strong> {offer.priceNote}. Share what you need and I’ll send a clear written proposal.
            </p>
            <div className="contact-quick">
              <Link className="button button-signal data-hover" href={`/?service=${offer.id}#contact`}>
                {offer.cta} <Mail aria-hidden="true" />
              </Link>
              <TrackedLink
                className="button button-wire data-hover"
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                event="whatsapp_click"
                eventParams={{ location: `service_${offer.id}` }}
              >
                WhatsApp me <MessageCircle aria-hidden="true" />
              </TrackedLink>
            </div>

            <div className="case-links mt-10">
              {otherOffers.map((item) => (
                <Link key={item.id} href={`/services/${item.slug}`} className="text-link data-hover">
                  {item.label} ({item.price}) <ArrowRight aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
        </section>
      </div>

      <SiteFooter />
      <MobileCta />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </main>
  );
}
