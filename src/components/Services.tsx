"use client";

import { motion } from "framer-motion";
import { SectionHeader } from "./SectionHeader";

const services = [
  {
    title: "Player Acquisition",
    description:
      "Paid media built around real player intent. We run performance campaigns across Meta, TikTok, YouTube and Reddit, optimised for installs, signups and active retention, not vanity clicks.",
    points: ["Creative testing", "Funnel & LTV modeling", "Geo & device strategy"],
    icon: IconTarget,
    accent: "violet",
    glow: "rgba(139, 92, 246, 0.35)",
  },
  {
    title: "Community Growth",
    description:
      "Game servers and live games live or die on community. We help you scale Discords, in-game retention loops, and the moments that turn first-time players into regulars.",
    points: ["Discord systems", "Onboarding flows", "Event programming"],
    icon: IconUsers,
    accent: "cyan",
    glow: "rgba(34, 211, 238, 0.35)",
  },
  {
    title: "Creator Partnerships",
    description:
      "Vetted creators who actually play your genre. We handle outreach, briefs, deliverables and reporting so the right voices show up in the right feeds.",
    points: ["Creator vetting", "Brief & deliverables", "Performance reporting"],
    icon: IconSparkle,
    accent: "violet",
    glow: "rgba(139, 92, 246, 0.35)",
  },
  {
    title: "Brand & Positioning",
    description:
      "A clear story for your game or server, without leaning on tired gamer aesthetics. Naming, voice, visual systems and pages that hold up next to AAA.",
    points: ["Positioning", "Visual identity", "Landing pages"],
    icon: IconLayers,
    accent: "cyan",
    glow: "rgba(34, 211, 238, 0.35)",
  },
];

const accentClasses: Record<string, { ring: string; bg: string; text: string }> = {
  violet: {
    ring: "ring-violet/40",
    bg: "bg-violet/10",
    text: "text-violet-soft",
  },
  cyan: {
    ring: "ring-cyan/40",
    bg: "bg-cyan/10",
    text: "text-cyan-soft",
  },
};

export function Services() {
  return (
    <section id="services" className="relative py-24 md:py-32">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />

      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader
          eyebrow="What we do"
          title="A focused stack of services for games and game servers."
          description="Four disciplines that actually move metrics. We pick the mix that fits your stage, then keep iterating until the numbers do too."
        />

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-4">
          {services.map((s, i) => {
            const classes = accentClasses[s.accent];
            return (
              <motion.article
                key={s.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.55, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -4 }}
                style={{ "--glow": s.glow } as React.CSSProperties}
                className="group relative rounded-2xl border border-white/10 bg-background-elev/60 p-8 md:p-10 overflow-hidden gradient-border transition-shadow duration-500 hover:shadow-[0_24px_80px_-20px_var(--glow)]"
              >
                <div
                  className="absolute -top-24 -right-24 size-64 rounded-full blur-3xl opacity-0 group-hover:opacity-60 transition-opacity duration-500"
                  style={{ background: s.glow }}
                />

                <div className="relative flex items-center gap-3">
                  <div
                    className={`size-11 rounded-xl border border-white/10 ${classes.bg} ${classes.text} flex items-center justify-center ring-1 ${classes.ring} transition-transform duration-500 group-hover:scale-110 group-hover:rotate-[-3deg]`}
                  >
                    <s.icon />
                  </div>
                  <h3 className="text-lg font-medium tracking-tight">
                    {s.title}
                  </h3>
                </div>
                <p className="relative mt-4 text-muted text-[15px] leading-relaxed max-w-md">
                  {s.description}
                </p>
                <ul className="relative mt-6 flex flex-wrap gap-2">
                  {s.points.map((p) => (
                    <li
                      key={p}
                      className="text-xs text-muted/90 px-2.5 py-1 rounded-full border border-white/10 bg-white/[0.02] transition-colors group-hover:border-white/20"
                    >
                      {p}
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function IconTarget() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="12" cy="12" r="1.5" fill="currentColor" />
    </svg>
  );
}

function IconUsers() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 21v-1.5a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4V21" />
      <circle cx="9" cy="7" r="3.5" />
      <path d="M22 21v-1.5a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}

function IconSparkle() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8L12 3z" />
      <path d="M19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9z" />
    </svg>
  );
}

function IconLayers() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3l9 5-9 5-9-5 9-5z" />
      <path d="M3 13l9 5 9-5" />
      <path d="M3 17l9 5 9-5" />
    </svg>
  );
}
