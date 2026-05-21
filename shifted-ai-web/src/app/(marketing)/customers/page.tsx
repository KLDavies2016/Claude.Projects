import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Quote } from "lucide-react";

import { Container } from "@/components/ui/container";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AnimatedGlow } from "@/components/marketing/animated-glow";
import { LogoWall } from "@/components/marketing/logo-wall";
import { Reveal } from "@/components/marketing/reveal";
import { CtaBanner } from "@/components/marketing/cta-banner";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Customers — the organisations protecting their people",
  description:
    "Health systems, NGOs and people-first employers using ShiftED AI to protect the human in the workforce.",
  path: "/customers",
});

const stories = [
  {
    org: "Hartwell NHS Trust",
    sector: "Healthcare",
    headline: "Cut compassion-fatigue claims by a third in 12 weeks.",
    body: "Hartwell paired Empathy Practice with a clinical-supervision pilot for paediatric leads. Self-reported empathy scores rose 28%, and HR saw a 33% drop in compassion-fatigue claims in the same cohort.",
    person: "Dr. Aisha Mensah · Clinical Lead",
  },
  {
    org: "Northwind Aid",
    sector: "Humanitarian",
    headline: "Kept their best field workers in the mission longer.",
    body: "Northwind rolled out Moral Injury Mitigation across 9 field offices. 12-month retention of frontline staff is up 17%, with rotational redeployment requests halved.",
    person: "Hannah Lindqvist · Director of Operations",
  },
  {
    org: "Aldwych & Co",
    sector: "Professional services",
    headline: "Replaced 6 hours of mandatory training with 20 min/week.",
    body: "Aldwych's people team retired a static eLearning programme in favour of a weekly ShiftED practice cadence. Manager pulse scores rose two quarters in a row.",
    person: "Marcus Reyes · Chief People Officer",
  },
];

export default function CustomersPage() {
  return (
    <>
      <section className="relative overflow-hidden pt-24 pb-12 sm:pt-32 sm:pb-16">
        <AnimatedGlow />
        <Container>
          <Reveal className="mx-auto max-w-2xl text-center">
            <Badge>Customers</Badge>
            <h1 className="mt-4 font-display text-display-xl">
              Used by people doing{" "}
              <span className="text-gradient-brand">the hardest jobs</span>.
            </h1>
            <p className="mt-6 text-balance text-lg text-muted-foreground">
              From NHS trusts to humanitarian field offices, ShiftED is the
              practice space behind the people we count on.
            </p>
          </Reveal>
        </Container>
      </section>

      <LogoWall />

      <section className="relative py-24 sm:py-32">
        <Container>
          <div className="grid gap-8 lg:grid-cols-3">
            {stories.map((s, i) => (
              <Reveal key={s.org} delay={i * 0.06}>
                <article className="flex h-full flex-col rounded-2xl border border-border/60 bg-card/40 p-8">
                  <div className="flex items-center gap-2">
                    <Badge variant="muted">{s.sector}</Badge>
                  </div>
                  <h2 className="mt-4 font-display text-2xl font-semibold tracking-tight">
                    {s.headline}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
                  <div className="mt-auto pt-6 text-xs text-muted-foreground">
                    {s.person} · {s.org}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-16">
            <div className="glass-card relative overflow-hidden p-10 sm:p-14">
              <Quote aria-hidden className="size-10 text-brand-violet" strokeWidth={1.5} />
              <blockquote className="mt-4 max-w-3xl text-balance font-display text-2xl leading-tight sm:text-3xl">
                "We replaced a wellbeing tickbox with something people actually
                want to use. Twenty minutes a week, and a measurable difference
                in how our managers handle the moments that matter."
              </blockquote>
              <div className="mt-6 text-sm text-muted-foreground">
                Marcus Reyes · Chief People Officer, Aldwych & Co
              </div>
              <div className="mt-8">
                <Button asChild>
                  <Link href="/contact?topic=sales">
                    Book a discovery call <ArrowRight />
                  </Link>
                </Button>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      <CtaBanner />
    </>
  );
}
