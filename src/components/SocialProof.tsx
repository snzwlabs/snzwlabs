"use client";

import { motion } from "framer-motion";
import { SectionHeader } from "./SectionHeader";

const placeholders = [
  {
    tag: "Roblox · Roleplay",
    title: "Case study coming soon",
    metric: "Server launch",
  },
  {
    tag: "Minecraft · SMP",
    title: "Case study coming soon",
    metric: "Community growth",
  },
  {
    tag: "Indie · Live game",
    title: "Case study coming soon",
    metric: "Season launch",
  },
];

export function SocialProof() {
  return (
    <section
      id="work"
      className="relative py-24 md:py-32 border-t border-white/5 overflow-hidden"
    >
      <div className="relative mx-auto max-w-6xl px-6">
        <SectionHeader
          eyebrow="Selected work"
          title="First case studies dropping with our partner cohort."
          description="We&apos;re publishing real numbers, real campaigns, and real player growth as our launch partners ship. No anonymous logos or borrowed credibility."
        />

        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-4">
          {placeholders.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.55, delay: i * 0.07, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -3 }}
              className="group relative aspect-[4/5] sm:aspect-[5/6] rounded-2xl border border-white/10 overflow-hidden bg-background-elev/60"
            >
              {/* gradient + grid backdrop */}
              <div
                className="absolute inset-0 opacity-80"
                style={{
                  background:
                    "radial-gradient(120% 80% at 30% 20%, rgba(139,92,246,0.18), transparent 60%), radial-gradient(120% 80% at 80% 90%, rgba(34,211,238,0.16), transparent 60%)",
                }}
              />
              <div className="absolute inset-0 bg-grid opacity-30 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />

              {/* shimmer */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                  background:
                    "linear-gradient(120deg, transparent 30%, rgba(255,255,255,0.05) 50%, transparent 70%)",
                  backgroundSize: "200% 100%",
                  animation: "shine 2.6s ease-in-out infinite",
                }}
              />

              <div className="relative h-full flex flex-col justify-between p-6">
                <span className="self-start text-[10px] uppercase tracking-[0.16em] text-muted/80 px-2 py-1 rounded-full border border-white/10 bg-white/[0.03]">
                  {p.tag}
                </span>

                <div>
                  <div className="flex items-center gap-2 text-xs text-muted/80">
                    <span className="size-1.5 rounded-full bg-cyan dot-ping inline-flex" />
                    Coming soon
                  </div>
                  <h3 className="mt-2 text-xl font-medium tracking-tight">
                    {p.title}
                  </h3>
                  <p className="mt-1 text-xs text-muted">{p.metric}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
