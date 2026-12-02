import { caseStudies } from "@/lib/case-studies";
import { offers, CONTACT_EMAIL, CONTACT_PHONE_DISPLAY } from "@/lib/offers";
import { getAllPosts } from "@/lib/posts";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
  const buildPosts = getAllPosts().filter((post) => post.topic === "builds");

  const lines = [
    `# ${SITE_NAME}`,
    "",
    "> Portfolio and service practice of Willard Wells — Kingston, Jamaica-based IT support specialist, n8n and AI workflow automation builder, web developer, and corporate AI workshop facilitator with 20+ years of systems experience.",
    "",
    "## Contact & Location",
    "- Principal: Willard Wells (Willy London)",
    "- Location: Kingston, Jamaica (remote & on-site across Jamaica)",
    `- Phone / WhatsApp: ${CONTACT_PHONE_DISPLAY}`,
    `- Email: ${CONTACT_EMAIL}`,
    `- Website: ${SITE_URL}`,
    "",
    "## Core Services (JMD Starting Prices)",
    ...offers.map(
      (offer) =>
        `- [${offer.label} — Starting at ${offer.price} ${offer.priceNote}](${SITE_URL}/services/${offer.slug}): ${offer.directAnswer}`,
    ),
    "",
    "## Production Case Studies",
    ...caseStudies.map(
      (study) =>
        `- [${study.title} (${study.client}, ${study.year})](${SITE_URL}/work/${study.slug}): ${study.summary}`,
    ),
    "",
    "## Technical Build Notes & AI/Automation Guides",
    ...buildPosts.map(
      (post) =>
        `- [${post.title}](${SITE_URL}/blog/${post.slug}): ${post.excerpt ?? ""}`,
    ),
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
