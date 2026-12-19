"use client";

import { ChevronDown } from "lucide-react";
import { FAQS } from "../lib/faq";
import { Reveal } from "./Reveal";

/**
 * FAQ: concise answers to common multi-monitor Windows colour questions.
 * Uses native <details>/<summary> so every answer is present in static HTML
 * for crawlers and works without JavaScript.
 */
export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="scroll-mt-16 border-t border-border">
      <div className="mx-auto grid max-w-[1200px] gap-12 px-6 py-20 sm:px-10 sm:py-28 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div>
          <h2 id="faq-title" className="t-h1 max-w-[14ch] text-foreground">
            Common questions.
          </h2>
          <p className="t-body mt-5 max-w-[40ch] text-muted">
            How ChromaDeck handles multi-GPU setups, HDR, locked monitors, and hardware backlight.
          </p>
        </div>

        <div className="border-t border-border">
          {FAQS.map((item, i) => (
            <Reveal key={item.question} staggerMs={(i % 3) * 40}>
              <details
                open={i === 0}
                className="group border-b border-border"
              >
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 py-5 text-[var(--t-md)] font-semibold text-foreground transition-colors hover:text-primary [&::-webkit-details-marker]:hidden">
                  <span>{item.question}</span>
                  <ChevronDown
                    size={18}
                    strokeWidth={2}
                    aria-hidden="true"
                    className="mt-1 shrink-0 text-subtle transition-transform duration-200 group-open:rotate-180 group-open:text-primary"
                  />
                </summary>
                <p className="pb-6 pr-8 text-[var(--t-sm)] leading-relaxed text-muted">
                  {item.answer}
                </p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
