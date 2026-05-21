"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, ShieldCheck } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/ui/container";
import { AnimatedGlow } from "./animated-glow";
import { WaitlistForm } from "./waitlist-form";

/**
 * Home hero. Composition:
 *   - Glow + grid background (decorative, behind everything)
 *   - Pill badge (signals trust anchor)
 *   - Display headline with gradient accent
 *   - Subheadline
 *   - Inline waitlist form (primary CTA) + secondary "See how it works"
 *   - Product mockup card on the right (or below on mobile)
 *   - Trust indicators row
 */
export function Hero() {
  return (
    <section className="relative overflow-hidden pt-20 pb-24 sm:pt-28 sm:pb-32">
      <AnimatedGlow />
      <Container>
        <div className="grid items-center gap-16 lg:grid-cols-[1.05fr_1fr]">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <Badge variant="gradient" className="mb-6">
                <Sparkles className="size-3" /> Early access opening in cohorts
              </Badge>
              <h1 className="font-display text-display-xl text-foreground sm:text-display-2xl">
                Build the{" "}
                <span className="text-gradient-brand">human skills</span>{" "}
                <br className="hidden sm:block" />
                your work demands.
              </h1>
              <p className="mt-6 max-w-xl text-balance text-base text-muted-foreground sm:text-lg">
                ShiftED AI is the digital de-compressor and practice sandbox
                that helps you grow your empathy, navigate difficult
                conversations, and stay grounded in your values — without
                absorbing the cost of the work.
              </p>
            </motion.div>

            <motion.div
              id="waitlist"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 max-w-xl"
            >
              <WaitlistForm />
              <p className="mt-3 text-xs text-muted-foreground">
                Free to join. No credit card. We email you when your slot opens.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 flex flex-wrap items-center gap-4 text-xs text-muted-foreground"
            >
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="size-4 text-primary" />
                Certified by psychologists via{" "}
                <a className="underline underline-offset-2 hover:text-foreground" href="https://my-pwb.co.uk" target="_blank" rel="noreferrer">
                  my-pwb.co.uk
                </a>
              </span>
              <span aria-hidden>·</span>
              <span>GDPR-ready · UK & EU hosting</span>
              <span aria-hidden>·</span>
              <Link href="/features" className="inline-flex items-center gap-1 underline underline-offset-2 hover:text-foreground">
                See how it works <ArrowRight className="size-3" />
              </Link>
            </motion.div>
          </div>

          <HeroMockup />
        </div>
      </Container>
    </section>
  );
}

function HeroMockup() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24, rotate: -1 }}
      animate={{ opacity: 1, y: 0, rotate: 0 }}
      transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      className="relative"
    >
      <div className="glass-card noise relative overflow-hidden p-5 sm:p-6 shadow-card">
        {/* Mock window chrome */}
        <div className="flex items-center gap-1.5">
          <span className="size-2.5 rounded-full bg-rose-400/70" />
          <span className="size-2.5 rounded-full bg-amber-400/70" />
          <span className="size-2.5 rounded-full bg-emerald-400/70" />
          <span className="ml-3 text-xs text-muted-foreground">
            shifted.ai · session · difficult-conversations
          </span>
        </div>

        <div className="mt-5 grid gap-4">
          {/* Scenario card */}
          <div className="rounded-xl border border-border/60 bg-background/40 p-4 backdrop-blur">
            <div className="text-xs font-semibold uppercase tracking-wider text-primary">
              Scenario · 02:14
            </div>
            <p className="mt-2 text-sm leading-relaxed text-foreground/90">
              "I noticed you missed the last two stand-ups. I want to check in —
              what's going on?"
            </p>
          </div>

          {/* Response choices */}
          <div className="grid gap-2">
            <ChoiceBar weight={88} label="Validate, then ask an open question" tone="good" />
            <ChoiceBar weight={62} label="Move to logistics and rescheduling" tone="mid" />
            <ChoiceBar weight={31} label="Flag performance concern directly" tone="low" />
          </div>

          {/* Confidence meter */}
          <div className="rounded-xl border border-border/60 bg-background/40 p-4">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>Confidence this quarter</span>
              <span className="font-mono text-foreground">7.4 / 10</span>
            </div>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-muted">
              <motion.div
                initial={{ width: "0%" }}
                animate={{ width: "74%" }}
                transition={{ duration: 1.4, delay: 0.5, ease: "easeOut" }}
                className="h-full bg-brand-gradient"
              />
            </div>
            <div className="mt-3 flex gap-1.5">
              {Array.from({ length: 14 }).map((_, i) => (
                <span
                  key={i}
                  className="h-6 flex-1 rounded-sm"
                  style={{
                    background:
                      i < 10
                        ? "linear-gradient(180deg, rgba(132,109,238,0.5), rgba(84,112,254,0.85))"
                        : "rgba(255,255,255,0.06)",
                  }}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Decorative glow ring */}
        <div
          aria-hidden
          className="pointer-events-none absolute -inset-px rounded-2xl"
          style={{
            background:
              "linear-gradient(135deg, rgba(250,102,198,0.4), transparent 40%, rgba(84,112,254,0.4))",
            mask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
            WebkitMask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
            WebkitMaskComposite: "xor",
            maskComposite: "exclude",
            padding: 1,
          }}
        />
      </div>
    </motion.div>
  );
}

function ChoiceBar({
  weight,
  label,
  tone,
}: {
  weight: number;
  label: string;
  tone: "good" | "mid" | "low";
}) {
  const accent =
    tone === "good"
      ? "from-emerald-400/60 to-emerald-300/30"
      : tone === "mid"
        ? "from-amber-400/60 to-amber-300/20"
        : "from-rose-400/60 to-rose-300/20";
  return (
    <div className="relative overflow-hidden rounded-lg border border-border/60 bg-card/40 px-3 py-2.5">
      <motion.span
        aria-hidden
        initial={{ scaleX: 0 }}
        animate={{ scaleX: weight / 100 }}
        transition={{ duration: 1.1, delay: 0.4, ease: "easeOut" }}
        className={`absolute inset-y-0 left-0 origin-left bg-gradient-to-r ${accent}`}
        style={{ width: "100%" }}
      />
      <div className="relative flex items-center justify-between text-xs">
        <span className="truncate pr-3">{label}</span>
        <span className="font-mono tabular-nums text-muted-foreground">{weight}%</span>
      </div>
    </div>
  );
}
