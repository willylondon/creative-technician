import Image from "next/image";
import { MessageCircle } from "lucide-react";
import TrackedLink from "@/components/tracked-link";
import { WHATSAPP_URL } from "@/lib/offers";

/**
 * Homepage hero and trust bar. Load motion is pure CSS (see home.css) so it
 * runs before hydration and is switched off under prefers-reduced-motion.
 */
export default function HomeHero() {
  return (
    <>
      <section className="ct-hero" id="top" aria-labelledby="hero-title">
        <div className="site-container ct-hero-grid">
          <div className="ct-hero-copy">
            <p className="ct-eyebrow">Websites · Automation · AI training</p>
            <h1 id="hero-title">
              <span className="ct-ln"><span>Get <span className="ct-hl">hours back</span></span></span>
              <span className="ct-ln"><span>every week.</span></span>
            </h1>
            <p className="ct-lede">
              I build websites, automate the admin your team repeats by hand, and train staff to use AI properly.{" "}
              <strong>20+ years keeping real systems running</strong> is behind every build.
            </p>
            <div className="ct-hero-cta">
              <a className="ct-btn ct-btn-sun data-hover" href="#services">Find the right service →</a>
              <TrackedLink
                className="ct-btn ct-btn-wa data-hover"
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                event="whatsapp_click"
                eventParams={{ location: "hero" }}
              >
                WhatsApp me <MessageCircle aria-hidden="true" />
              </TrackedLink>
            </div>
            <p className="ct-hero-trust">
              <span className="ct-pulse" aria-hidden="true" />
              Replies within one business day · Written quote before any billing
            </p>
          </div>

          <div className="ct-photo">
            <span className="ct-corner ct-c1" aria-hidden="true" />
            <span className="ct-corner ct-c2" aria-hidden="true" />
            <div className="ct-photo-frame">
              <Image
                src="/assets/images/jps-workshop-2026/hero.jpg"
                alt="Willard Wells running a hands-on AI workshop for Jamaica Public Service staff, who are working on laptops around a boardroom table"
                fill
                priority
                fetchPriority="high"
                sizes="(max-width: 960px) 94vw, 44vw"
              />
            </div>
            <div className="ct-flow" aria-hidden="true">drive <i>→</i> n8n <i>→</i> telegram</div>
            <div className="ct-proof">
              <p className="ct-proof-tag">Jamaica Public Service</p>
              <p className="ct-proof-k">Invited back</p>
              <p className="ct-proof-l">The hands-on AI workshop ran in August 2025, and JPS booked it again for 2026.</p>
            </div>
          </div>
        </div>
      </section>

      <div className="ct-trustbar">
        <div className="site-container ct-trustbar-inner">
          <p className="ct-trustbar-label">Recent work for</p>
          <ul className="ct-logos">
            <li>JPS<small>AI training, 2025–26</small></li>
            <li>Hillel Academy<small>IT support since 2010</small></li>
            <li>Lifestyle Hikers<small>Platform &amp; automation</small></li>
            <li>The Source Arena<small>Retail storefront</small></li>
          </ul>
        </div>
      </div>
    </>
  );
}
