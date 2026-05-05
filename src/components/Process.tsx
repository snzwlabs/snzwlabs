"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { SectionHeader } from "./SectionHeader";

const steps = [
  {
    n: "01",
    title: "Discovery",
    body: "We dig into your game, players, and current funnel. What's working, what's leaking, and where the leverage is.",
    color: "from-violet to-violet-soft",
    dot: "bg-violet",
  },
  {
    n: "02",
    title: "Strategy",
    body: "A 30-day plan with clear bets across acquisition, community, and creators, sized to your stage and budget.",
    color: "from-violet-soft to-cyan",
    dot: "bg-violet-soft",
  },
  {
    n: "03",
    title: "Build & launch",
    body: "Creative, landing pages, ad accounts, Discord systems. We ship the assets and infrastructure to execute.",
    color: "from-cyan to-cyan-soft",
    dot: "bg-cyan",
  },
  {
    n: "04",
    title: "Iterate",
    body: "Weekly reporting, ruthless creative testing, and monthly strategy reviews. Compounding gains, not one-off wins.",
    color: "from-cyan-soft to-violet",
    dot: "bg-cyan-soft",
  },
];

export function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.4"],
  });
  const lineWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section
      id="process"
      className="relative py-24 md:py-32 border-t border-white/5"
    >
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader
          eyebrow="How we work"
          title="A four-step engagement, designed to compound."
          description="No 12-month retainers required. We start small, prove the work, then scale what's working."
        />

        <div ref={ref} className="mt-14 relative">
          <div className="hidden lg:block absolute left-0 right-0 top-7 h-px bg-white/10" />
          <motion.div
            style={{ width: lineWidth }}
            className="hidden lg:block absolute left-0 top-7 h-px bg-gradient-to-r from-violet via-violet-soft to-cyan"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {steps.map((s, i) => (
              <motion.div
                key={s.n}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.55, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -3 }}
                className="relative"
              >
                <div className="hidden lg:flex absolute left-0 top-7 -translate-y-1/2 size-3.5 items-center justify-center">
                  <span className={`size-2 rounded-full ${s.dot} ring-4 ring-background`} />
                </div>

                <div className="lg:pt-12">
                  <div className={`inline-flex items-center justify-center px-2 py-0.5 rounded-md font-mono text-[11px] bg-gradient-to-r ${s.color} text-black`}>
                    {s.n}
                  </div>
                  <div className="mt-3 rounded-xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.04] hover:border-white/20 p-6 transition-colors">
                    <h3 className="text-lg font-medium tracking-tight">{s.title}</h3>
                    <p className="mt-2 text-sm text-muted leading-relaxed">{s.body}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
