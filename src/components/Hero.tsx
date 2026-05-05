"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Magnetic } from "./Magnetic";

const partners = [
  "Discord",
  "TikTok",
  "YouTube",
  "Steam",
  "Twitch",
  "Reddit",
  "Meta",
  "X",
];

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.3]);
  const auroraY = useTransform(scrollYProgress, [0, 1], [0, 220]);
  const gridY = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const marqueeOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section
      ref={ref}
      id="top"
      className="relative pt-32 pb-24 md:pt-44 md:pb-36 overflow-hidden"
    >
      {/* aurora layer (slow parallax) */}
      <motion.div
        style={{ y: auroraY }}
        className="absolute inset-0 overflow-hidden pointer-events-none"
      >
        <div className="aurora aurora-1 size-[420px] -top-32 -left-24 bg-violet/40" />
        <div className="aurora aurora-2 size-[520px] top-10 right-[-160px] bg-cyan/25" />
        <div className="aurora aurora-3 size-[360px] top-[280px] left-[40%] bg-violet/20" />
      </motion.div>

      {/* grid + noise (mid parallax) */}
      <motion.div
        style={{ y: gridY }}
        className="absolute inset-0 bg-grid opacity-50 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)] pointer-events-none"
      />
      <div className="absolute inset-0 bg-noise opacity-[0.18] mix-blend-overlay pointer-events-none" />

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative mx-auto max-w-6xl px-6"
      >
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm px-3 py-1 text-xs text-muted"
        >
          <span className="relative inline-flex size-1.5 rounded-full bg-cyan text-cyan dot-ping" />
          Now booking partners for Q3
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 text-balance text-4xl sm:text-6xl md:text-7xl font-semibold tracking-tight leading-[1.02]"
        >
          Marketing built for
          <br />
          <span className="text-gradient-violet">
            games and the players who love them.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 max-w-xl text-base sm:text-lg text-muted leading-relaxed"
        >
          SnzwLabs grows game studios and server communities through
          performance acquisition, creator partnerships, and brand work that
          actually fits the audience.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 flex flex-wrap items-center gap-3"
        >
          <Magnetic strength={0.35}>
            <a
              href="#contact"
              className="group relative inline-flex items-center gap-2 rounded-full text-black text-sm font-medium px-5 py-3 overflow-hidden transition-transform hover:scale-[1.02]"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-white via-violet-soft/95 to-cyan-soft/95 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <span className="absolute inset-0 bg-white group-hover:opacity-0 transition-opacity duration-500" />
              <span className="relative">Start a project</span>
              <svg className="relative transition-transform group-hover:translate-x-0.5" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
            </a>
          </Magnetic>
          <Magnetic strength={0.28}>
            <a
              href="#pricing"
              className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.02] hover:bg-white/[0.06] hover:border-white/25 text-foreground text-sm font-medium px-5 py-3 transition-all"
            >
              See pricing
              <svg className="opacity-60 transition-transform group-hover:translate-x-0.5" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
            </a>
          </Magnetic>
        </motion.div>

        <motion.div
          style={{ opacity: marqueeOpacity }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="mt-20"
        >
          <p className="text-xs uppercase tracking-[0.18em] text-muted/70">
            Channels we work across
          </p>
          <div className="mt-5 relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
            <div className="flex w-max gap-12 animate-marquee">
              {[...partners, ...partners].map((p, i) => (
                <span
                  key={`${p}-${i}`}
                  className="text-lg md:text-xl font-medium text-muted/80 hover:text-foreground transition-colors whitespace-nowrap"
                >
                  {p}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </motion.div>

      <motion.a
        href="#services"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted/70 hover:text-foreground transition-colors"
        aria-label="Scroll to next section"
      >
        <span className="text-[10px] uppercase tracking-[0.2em]">Scroll</span>
        <span className="scroll-cue inline-block">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14M5 12l7 7 7-7"/></svg>
        </span>
      </motion.a>
    </section>
  );
}
