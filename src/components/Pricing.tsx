"use client";

import { motion } from "framer-motion";
import { SectionHeader } from "./SectionHeader";
import { Magnetic } from "./Magnetic";

type Tier = {
  name: string;
  price: string;
  cadence: string;
  description: string;
  features: string[];
  badge?: "Most popular" | "Best value";
  cta: string;
  accent: "violet" | "cyan" | "violet-strong" | "cyan-strong";
};

const tiers: Tier[] = [
  {
    name: "Starter Launch",
    price: "$199",
    cadence: "one-time",
    description:
      "For new servers just getting off the ground. We build a custom promo content pack and run a focused one-week campaign across Discord and server listing sites to land your first wave of players.",
    features: [
      "Custom promo content pack",
      "1-week launch campaign",
      "Discord + server listings",
    ],
    cta: "Start small",
    accent: "violet",
  },
  {
    name: "Growth Plan",
    price: "$599",
    cadence: "/month",
    description:
      "For servers ready to grow consistently month over month. We handle ongoing social content, weekly Discord promotion, and community growth strategy so marketing runs in the background.",
    features: [
      "Ongoing social content",
      "Weekly Discord promotion",
      "Community growth strategy",
    ],
    cta: "Plan growth",
    accent: "cyan",
  },
  {
    name: "Season Launch",
    price: "$799",
    cadence: "one-time",
    description:
      "Built for servers dropping a new season or major update. A full hype campaign with AI-generated trailer, multi-platform pushes across Discord, TikTok and Reddit, plus micro-influencer outreach.",
    features: [
      "AI-generated trailer",
      "Multi-platform campaign",
      "Micro-influencer outreach",
    ],
    badge: "Most popular",
    cta: "Launch a season",
    accent: "violet-strong",
  },
  {
    name: "Elite Partner",
    price: "$1,499",
    cadence: "/month",
    description:
      "Our full-service growth partnership. Content, ads, influencer management, community growth, weekly check-ins, and a free Season Launch every quarter.",
    features: [
      "Everything in Growth Plan",
      "Paid ads & influencer mgmt",
      "Free quarterly Season Launch",
    ],
    badge: "Best value",
    cta: "Become a partner",
    accent: "cyan-strong",
  },
];

const accentMap: Record<Tier["accent"], { ring: string; glow: string; pill: string; text: string }> = {
  violet: {
    ring: "ring-violet/20",
    glow: "rgba(139, 92, 246, 0.18)",
    pill: "bg-violet/15 text-violet-soft border-violet/30",
    text: "text-violet-soft",
  },
  cyan: {
    ring: "ring-cyan/20",
    glow: "rgba(34, 211, 238, 0.18)",
    pill: "bg-cyan/15 text-cyan-soft border-cyan/30",
    text: "text-cyan-soft",
  },
  "violet-strong": {
    ring: "ring-violet/50",
    glow: "rgba(139, 92, 246, 0.45)",
    pill: "bg-violet/25 text-violet-soft border-violet/50",
    text: "text-violet-soft",
  },
  "cyan-strong": {
    ring: "ring-cyan/50",
    glow: "rgba(34, 211, 238, 0.4)",
    pill: "bg-cyan/25 text-cyan-soft border-cyan/50",
    text: "text-cyan-soft",
  },
};

export function Pricing() {
  return (
    <section
      id="pricing"
      className="relative py-24 md:py-32 border-t border-white/5 overflow-hidden"
    >
      <div className="aurora aurora-1 size-[460px] -top-40 left-[-180px] bg-violet/15 pointer-events-none" />
      <div className="aurora aurora-2 size-[420px] -bottom-32 right-[-160px] bg-cyan/15 pointer-events-none" />

      <div className="relative mx-auto max-w-6xl px-6">
        <SectionHeader
          eyebrow="Pricing"
          title="Clear packages. Honest pricing."
          description="Pick the package that matches your stage. Every tier ladders into the next. Start small, scale when the work proves itself."
        />

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
          {tiers.map((t, i) => {
            const a = accentMap[t.accent];
            const featured = !!t.badge;
            return (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.55, delay: i * 0.07, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -4 }}
                style={{ "--glow": a.glow } as React.CSSProperties}
                className={`group relative flex flex-col h-full rounded-2xl border bg-background-elev/60 overflow-hidden transition-shadow duration-500 hover:shadow-[0_24px_80px_-20px_var(--glow)] ${
                  featured
                    ? `border-white/15 ring-1 ${a.ring}`
                    : "border-white/10"
                }`}
              >
                {/* badge slot, fixed height so all cards align */}
                <div className="relative h-9 px-6 pt-6 flex items-start justify-end">
                  {t.badge && (
                    <span
                      className={`text-[10px] uppercase tracking-[0.14em] px-2 py-1 rounded-full border ${a.pill}`}
                    >
                      {t.badge}
                    </span>
                  )}
                </div>

                {/* corner glow */}
                <div
                  className="absolute -top-24 -right-24 size-64 rounded-full blur-3xl opacity-0 group-hover:opacity-70 transition-opacity duration-500"
                  style={{ background: a.glow }}
                />
                {featured && (
                  <div
                    className="absolute inset-0 pointer-events-none opacity-50"
                    style={{
                      background: `radial-gradient(120% 80% at 50% 0%, ${a.glow}, transparent 60%)`,
                    }}
                  />
                )}

                <div className="relative flex flex-col flex-1 px-6 md:px-7 pt-3 pb-7">
                  {/* title + price (fixed slot) */}
                  <div>
                    <h3 className="text-base font-medium tracking-tight">
                      {t.name}
                    </h3>
                    <div className="mt-3 flex items-baseline gap-1.5">
                      <span
                        className={`text-3xl md:text-4xl font-semibold tracking-tight ${a.text}`}
                      >
                        {t.price}
                      </span>
                      <span className="text-xs text-muted">{t.cadence}</span>
                    </div>
                  </div>

                  {/* description, fixed min-height so features align across cards */}
                  <p className="mt-5 text-sm text-muted leading-relaxed lg:min-h-[11.25rem]">
                    {t.description}
                  </p>

                  {/* features */}
                  <ul className="mt-5 space-y-2.5 text-sm">
                    {t.features.map((f) => (
                      <li
                        key={f}
                        className="flex items-start gap-2.5 text-foreground/90"
                      >
                        <svg
                          className={`mt-0.5 shrink-0 ${a.text}`}
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M5 12l5 5L20 7" />
                        </svg>
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA pinned to bottom */}
                  <div className="mt-auto pt-6 border-t border-white/5 flex">
                    <Magnetic strength={0.25} className="block w-full">
                      <a
                        href="#contact"
                        className={`group/btn relative inline-flex w-full items-center justify-center gap-2 rounded-full text-sm font-medium px-4 py-2.5 overflow-hidden transition-all ${
                          featured
                            ? "text-black"
                            : "text-foreground border border-white/15 bg-white/[0.02] hover:bg-white/[0.06] hover:border-white/25"
                        }`}
                      >
                        {featured && (
                          <>
                            <span className="absolute inset-0 bg-gradient-to-r from-white via-violet-soft/95 to-cyan-soft/95 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-500" />
                            <span className="absolute inset-0 bg-white group-hover/btn:opacity-0 transition-opacity duration-500" />
                          </>
                        )}
                        <span className="relative">{t.cta}</span>
                        <svg
                          className="relative transition-transform group-hover/btn:translate-x-0.5"
                          width="12"
                          height="12"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M5 12h14M13 5l7 7-7 7" />
                        </svg>
                      </a>
                    </Magnetic>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        <p className="mt-8 text-center text-xs text-muted/70">
          Need a custom blend?{" "}
          <a
            href="#contact"
            className="text-foreground hover:text-violet-soft transition-colors"
          >
            Tell us about your game
          </a>{" "}
          and we&apos;ll shape a fit.
        </p>
      </div>
    </section>
  );
}
