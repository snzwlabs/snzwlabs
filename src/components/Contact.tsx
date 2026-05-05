"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import { Magnetic } from "./Magnetic";

type Status = "idle" | "sending" | "ok" | "error";

export function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg(null);

    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) {
        throw new Error(json.error ?? "Something went wrong.");
      }
      setStatus("ok");
      form.reset();
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  return (
    <section
      id="contact"
      className="relative py-24 md:py-32 border-t border-white/5 overflow-hidden"
    >
      {/* aurora glows */}
      <div className="aurora aurora-1 size-[420px] -bottom-32 -left-32 bg-violet/25 pointer-events-none" />
      <div className="aurora aurora-2 size-[380px] -bottom-32 -right-32 bg-cyan/20 pointer-events-none" />

      <div className="relative mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <p className="text-xs uppercase tracking-[0.18em] text-muted/80">
              Get in touch
            </p>
            <h2 className="mt-3 text-balance text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight leading-[1.05]">
              Tell us about{" "}
              <span className="text-gradient-violet">your game.</span>
            </h2>
            <p className="mt-4 text-muted leading-relaxed max-w-md">
              Send a few details and we&apos;ll come back within two business days
              with a short note on whether we&apos;re the right fit, and what
              we&apos;d do first.
            </p>

            <div className="mt-10 space-y-3 text-sm text-muted">
              <div className="flex items-center gap-3">
                <span className="size-1.5 rounded-full bg-violet shadow-[0_0_10px_2px_rgba(139,92,246,0.6)]" />
                Every reply comes directly from the founder
              </div>
              <div className="flex items-center gap-3">
                <span className="size-1.5 rounded-full bg-cyan shadow-[0_0_10px_2px_rgba(34,211,238,0.6)]" />
                No pitch decks, no hard sell
              </div>
              <div className="flex items-center gap-3">
                <span className="size-1.5 rounded-full bg-violet-soft shadow-[0_0_10px_2px_rgba(167,139,250,0.6)]" />
                NDA on request
              </div>
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            onSubmit={handleSubmit}
            className="relative lg:col-span-7 rounded-2xl border border-white/10 bg-background-elev/80 backdrop-blur p-6 md:p-8 glow-ring"
          >
            {/* gradient ring */}
            <div className="absolute inset-0 rounded-2xl pointer-events-none [mask-image:linear-gradient(black,transparent_70%)]">
              <div className="absolute inset-0 rounded-2xl" style={{
                background: "linear-gradient(135deg, rgba(139,92,246,0.18), rgba(34,211,238,0.06) 50%, transparent)",
              }} />
            </div>

            <div className="relative grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field label="Name" name="name" placeholder="Alex Rivers" required />
              <Field
                label="Email"
                name="email"
                type="email"
                placeholder="alex@yourstudio.com"
                required
              />
              <Field
                label="Studio / Server"
                name="company"
                placeholder="Northwind Games"
              />
              <SelectField
                label="Monthly budget"
                name="budget"
                options={[
                  "Just exploring",
                  "$2k to $5k",
                  "$5k to $15k",
                  "$15k to $50k",
                  "$50k+",
                ]}
              />
            </div>

            <div className="relative mt-4">
              <Label htmlFor="message">Project</Label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                placeholder="What are you launching, and what does success look like?"
                className="field-accent mt-2 w-full resize-y rounded-lg bg-background/60 border border-white/10 px-3.5 py-3 text-sm text-foreground placeholder:text-muted/60 focus:outline-none transition-all"
              />
            </div>

            <div className="relative mt-6 flex items-center justify-between gap-4">
              <p className="text-xs text-muted">
                {status === "ok" && (
                  <span className="text-emerald-400">
                    Thanks. We&apos;ll be in touch shortly.
                  </span>
                )}
                {status === "error" && (
                  <span className="text-red-400">
                    {errorMsg ?? "Something went wrong."}
                  </span>
                )}
                {status === "idle" && "We reply within two business days."}
                {status === "sending" && "Sending…"}
              </p>
              <Magnetic strength={0.3}>
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="group relative inline-flex items-center gap-2 rounded-full text-black text-sm font-medium px-5 py-3 overflow-hidden transition-transform hover:scale-[1.02] disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100"
                >
                  <span className="absolute inset-0 bg-gradient-to-r from-white via-violet-soft/95 to-cyan-soft/95 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <span className="absolute inset-0 bg-white group-hover:opacity-0 transition-opacity duration-500" />
                  <span className="relative">
                    {status === "sending" ? "Sending…" : "Send message"}
                  </span>
                  <svg className="relative transition-transform group-hover:translate-x-0.5" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
                </button>
              </Magnetic>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

function Label({
  htmlFor,
  children,
}: {
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <label
      htmlFor={htmlFor}
      className="block text-xs uppercase tracking-[0.14em] text-muted/80"
    >
      {children}
    </label>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  required,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <div>
      <Label htmlFor={name}>{label}</Label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="field-accent mt-2 w-full rounded-lg bg-background/60 border border-white/10 px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted/60 focus:outline-none transition-all"
      />
    </div>
  );
}

function SelectField({
  label,
  name,
  options,
}: {
  label: string;
  name: string;
  options: string[];
}) {
  return (
    <div>
      <Label htmlFor={name}>{label}</Label>
      <select
        id={name}
        name={name}
        defaultValue=""
        className="field-accent mt-2 w-full rounded-lg bg-background/60 border border-white/10 px-3.5 py-2.5 text-sm text-foreground focus:outline-none transition-all appearance-none cursor-pointer"
      >
        <option value="" disabled>
          Select a range
        </option>
        {options.map((o) => (
          <option key={o} value={o} className="bg-background text-foreground">
            {o}
          </option>
        ))}
      </select>
    </div>
  );
}
