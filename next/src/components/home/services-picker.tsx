"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { offers } from "@/lib/offers";

/** The problem each offer solves, in the visitor's own words. Keyed by offer id. */
const PROBLEMS: Record<string, string> = {
  website: "“Nobody can find us online.”",
  automation: "“We copy and paste all day.”",
  workshop: "“We have AI tools. Nobody uses them.”",
  "it-support": "“Our computers keep failing.”",
};

/**
 * Services as a problem picker: tabs on the left name the problem, the panel
 * shows the package, price and timeline from lib/offers.ts. Any link on the
 * page with data-picker="<offer id>" opens that tab.
 */
export default function ServicesPicker() {
  const [active, setActive] = useState(0);
  const [swapKey, setSwapKey] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const select = (i: number, focus = false) => {
    setActive(i);
    setSwapKey((k) => k + 1);
    if (focus) tabRefs.current[i]?.focus();
  };

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const link = (event.target as HTMLElement).closest<HTMLElement>("[data-picker]");
      if (!link) return;
      const i = offers.findIndex((offer) => offer.id === link.dataset.picker);
      if (i >= 0) {
        setActive(i);
        setSwapKey((k) => k + 1);
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const onKeyDown = (event: React.KeyboardEvent) => {
    const last = offers.length - 1;
    const keys: Record<string, number> = {
      ArrowDown: active === last ? 0 : active + 1,
      ArrowRight: active === last ? 0 : active + 1,
      ArrowUp: active === 0 ? last : active - 1,
      ArrowLeft: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    };
    if (event.key in keys) {
      event.preventDefault();
      select(keys[event.key], true);
    }
  };

  const offer = offers[active];

  return (
    <section className="ct-services" id="services" aria-labelledby="services-title">
      <div className="site-container">
        <div className="ct-sec-head" data-motion="section">
          <div>
            <p className="ct-eyebrow">01 · Services &amp; pricing</p>
            <h2 id="services-title">What’s slowing<br />you <span>down?</span></h2>
          </div>
          <p>
            Pick the problem that sounds like yours. Each one has a clear scope and an honest starting price. Not sure?{" "}
            <a href="#contact" data-service="other">Describe it</a> and I’ll recommend the simplest fix.
          </p>
        </div>

        <div className="ct-picker" data-motion="section">
          <div className="ct-tabs" role="tablist" aria-label="Services" aria-orientation="vertical" onKeyDown={onKeyDown}>
            {offers.map((item, i) => (
              <button
                key={item.id}
                ref={(el) => { tabRefs.current[i] = el; }}
                type="button"
                role="tab"
                id={`svc-tab-${item.id}`}
                aria-selected={i === active}
                aria-controls="svc-panel"
                tabIndex={i === active ? 0 : -1}
                className="ct-tab"
                onClick={() => select(i)}
              >
                <span className="ct-tab-n">{String(i + 1).padStart(2, "0")} · {item.label}</span>
                <span className="ct-tab-q">{PROBLEMS[item.id] ?? item.title}</span>
                <span className="ct-tab-s">{item.timeline} · from {item.price}</span>
              </button>
            ))}
          </div>

          <div
            className="ct-panel"
            role="tabpanel"
            id="svc-panel"
            aria-labelledby={`svc-tab-${offer.id}`}
            key={swapKey}
          >
            <div>
              <h3>{offer.label}</h3>
              <p className="ct-panel-sub">{offer.title}</p>
              <ul>
                {offer.includes.map((item) => <li key={item}>{item}</li>)}
              </ul>
              <Link href={`/services/${offer.slug}`} className="ct-text-link data-hover">
                Full scope &amp; FAQs <ArrowRight aria-hidden="true" />
              </Link>
            </div>
            <div className="ct-price">
              <p className="ct-price-from">Starting at</p>
              <p className="ct-price-amt">{offer.price}</p>
              <p className="ct-price-per">{offer.priceNote} · {offer.priceUsd}</p>
              <p className="ct-price-meta"><span>Timeline</span><strong>{offer.timeline}</strong></p>
              <a className="ct-btn ct-btn-sun data-hover" href="#contact" data-service={offer.id}>
                {offer.cta} →
              </a>
            </div>
          </div>
        </div>

        <p className="ct-fine">
          Starting prices are in Jamaican dollars; USD amounts are approximate. Your written quote confirms deliverables,
          schedule, third-party costs and any applicable tax.
        </p>

        <div className="ct-scope">
          <h3>What the starting prices cover</h3>
          {offers.map((item) => (
            <details key={item.id}>
              <summary>{item.label}: included scope and extras</summary>
              <ul>
                {item.scopeDetails.map((detail) => <li key={detail}>{detail}</li>)}
              </ul>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
