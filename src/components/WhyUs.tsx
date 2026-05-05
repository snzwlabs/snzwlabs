"use client";

import { motion } from "framer-motion";
import { SectionHeader } from "./SectionHeader";

const principles = [
  {
    title: "You work direct with us.",
    body: "No junior layer, no agency-shaped hand-offs. The person you brief is the person who builds the strategy and ships the work.",
    accent: "from-violet/20 to-transparent",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 21v-1.5a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4V21" />
        <circle cx="9" cy="7" r="3.5" />
        <path d="M22 12l-3 3-3-3" />
      </svg>
    ),
  },
  {
    title: "We actually play games.",
    body: "Hands-on community experience: running and being part of the kinds of servers and live games you're trying to grow. We brief you like a player, not an outside vendor.",
    accent: "from-cyan/20 to-transparent",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="7" width="20" height="11" rx="3" />
        <path d="M8 12h2M9 11v2" />
        <path d="M15 12h0M17 12h0M16 11v2" />
      </svg>
    ),
  },
  {
    title: "Numbers we can defend.",
    body: "Installs, retention, LTV, real Discord activity, measured, not assumed. We'd rather report a small honest win than a big vanity metric.",
    accent: "from-violet/15 to-transparent",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 3v18h18" />
        <path d="M7 14l4-4 4 4 5-7" />
      </svg>
    ),
  },
];

export function WhyUs() {
  return (
    <section
      id="why"
      className="relative py-24 md:py-32 border-t border-white/5 overflow-hidden"
    >
      <div className="aurora aurora-2 size-[500px] -top-40 right-[-200px] bg-violet/15 pointer-events-none" />
      <div className="aurora aurora-3 size-[400px] -bottom-32 left-[-160px] bg-cyan/12 pointer-events-none" />

      <div className="relative mx-auto max-w-6xl px-6">
        <SectionHeader
          eyebrow="Why SnzwLabs"
          title="Built direct. Built honest."
          description="Lean on purpose. You work directly with the founder. Same person who builds the strategy actually runs it. No junior layer, no agency theatre, no claims we can&apos;t back up."
        />

        {/* manifesto strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mt-12 relative rounded-2xl border border-white/10 bg-background-elev/60 p-6 md:p-10 overflow-hidden"
        >
          <div
            className="absolute inset-0 opacity-60 pointer-events-none"
            style={{
              background:
                "radial-gradient(80% 60% at 0% 0%, rgba(139,92,246,0.16), transparent 60%), radial-gradient(80% 60% at 100% 100%, rgba(34,211,238,0.14), transparent 60%)",
            }}
          />
          <p className="relative text-balance text-xl md:text-2xl leading-snug font-medium tracking-tight">
            We&apos;d rather earn a few honest wins than rent borrowed credibility. So we keep
            the team small, the work direct, and the reporting{" "}
            <span className="text-gradient-violet">painfully transparent</span>.
          </p>
        </motion.div>

        {/* principles grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-4">
          {principles.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              whileHover={{ y: -3 }}
              className="relative overflow-hidden rounded-xl border border-white/10 bg-white/[0.02] hover:border-white/20 p-6 transition-colors"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${p.accent} opacity-50 pointer-events-none`} />
              <div className="relative">
                <div className="size-9 rounded-lg border border-white/10 bg-white/[0.03] text-foreground/90 flex items-center justify-center">
                  {p.icon}
                </div>
                <h3 className="mt-4 text-base font-medium tracking-tight">{p.title}</h3>
                <p className="mt-2 text-sm text-muted leading-relaxed">{p.body}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
