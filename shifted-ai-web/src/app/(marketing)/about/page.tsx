import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BrainCircuit, Building2, Heart, ShieldCheck, Sparkles } from "lucide-react";

import { Container } from "@/components/ui/container";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AnimatedGlow } from "@/components/marketing/animated-glow";
import { Reveal } from "@/components/marketing/reveal";
import { CtaBanner } from "@/components/marketing/cta-banner";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "About — protecting the human in the workforce",
  description:
    "Why we're building ShiftED AI: empathy is a finite resource, the modern workforce is running it down, and the right kind of practice can restore it.",
  path: "/about",
});

const values = [
  {
    icon: Heart,
    title: "Care comes first",
    body: "We design for the people doing the hardest jobs. If our product creates more pressure than relief, we've failed.",
  },
  {
    icon: BrainCircuit,
    title: "Clinical, not corporate",
    body: "Every scenario is built with psychologists and validated frameworks. We won't ship soft prompts dressed up as therapy.",
  },
  {
    icon: ShieldCheck,
    title: "Private by default",
    body: "Personal practice stays personal. Teams see anonymised patterns, never identifiable content.",
  },
  {
    icon: Sparkles,
    title: "Practice over performance",
    body: "We measure consistency and confidence, not vanity engagement. The point isn't to win a streak — it's to be different at work.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden pt-24 pb-12 sm:pt-32 sm:pb-16">
        <AnimatedGlow />
        <Container>
          <Reveal className="mx-auto max-w-3xl text-center">
            <Badge>About</Badge>
            <h1 className="mt-4 font-display text-display-xl">
              Empathy is a{" "}
              <span className="text-gradient-brand">finite resource</span>.
              <br className="hidden sm:block" /> We treat it like one.
            </h1>
            <p className="mt-6 text-balance text-lg text-muted-foreground">
              ShiftED AI exists because the modern workforce is quietly burning
              through its capacity for care — and the standard answers (one-off
              training, generic wellbeing apps, gym-class coaching) aren't
              built to refill the well.
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="relative py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
            <Reveal>
              <h2 className="font-display text-display-lg">Why now.</h2>
              <p className="mt-4 text-muted-foreground">
                Over 60% of new managers feel unprepared within their first 90
                days. Compassion fatigue and moral injury are climbing across
                healthcare and humanitarian work. The annual training spend is
                vast — somewhere between $160 billion and $356 billion globally
                — yet behavioural change is the exception, not the rule. The
                ingredient that's missing isn't more content. It's repeated,
                low-stakes practice under structured pressure.
              </p>
            </Reveal>
            <Reveal>
              <h2 className="font-display text-display-lg">What we build.</h2>
              <p className="mt-4 text-muted-foreground">
                A digital de-compressor — somewhere to land between conversations
                — and a practice sandbox where you can rehearse the moments
                that matter before they arrive. The scenarios are clinical, the
                feedback is specific, and the cadence is short enough to fit a
                coffee break. The work compounds. Quietly. Reliably.
              </p>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="relative py-24" id="trust">
        <Container>
          <Reveal className="mx-auto max-w-2xl text-center">
            <Badge>Trust & safety</Badge>
            <h2 className="mt-4 font-display text-display-lg">
              Built with{" "}
              <span className="text-gradient-brand">clinical partners</span>.
            </h2>
            <p className="mt-4 text-balance text-muted-foreground">
              ShiftED is developed and certified in partnership with
              psychologists and wellbeing experts via{" "}
              <a href="https://my-pwb.co.uk" target="_blank" rel="noreferrer" className="underline underline-offset-4 hover:text-foreground">
                my-pwb.co.uk
              </a>
              . Our Moral Injury Mitigation module is designed by{" "}
              <strong className="text-foreground">Simon Agnew</strong>, a leading
              practitioner in the field.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-6 sm:grid-cols-2">
            {values.map((v, i) => {
              const Icon = v.icon;
              return (
                <Reveal key={v.title} delay={i * 0.05}>
                  <div className="rounded-2xl border border-border/60 bg-card/40 p-7">
                    <div className="inline-flex size-11 items-center justify-center rounded-xl bg-brand-gradient/10 text-foreground ring-1 ring-border/60">
                      <Icon className="size-5" />
                    </div>
                    <h3 className="mt-5 font-display text-lg font-semibold">{v.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {v.body}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="relative py-24">
        <Container>
          <Reveal>
            <div className="glass-card relative overflow-hidden p-10 sm:p-14">
              <Building2 className="size-7 text-primary" />
              <h2 className="mt-4 font-display text-display-lg max-w-3xl">
                For organisations rolling out at scale.
              </h2>
              <p className="mt-4 max-w-2xl text-muted-foreground">
                If you're a CPO, NGO operations lead, or L&D lead protecting a
                workforce, we'd love to scope a pilot with you. Custom scenarios
                authored with your clinicians, aggregate insight reports for
                leadership, full DPA support — and a dedicated psychologist
                partner walking alongside the rollout.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild>
                  <Link href="/contact?topic=sales">
                    Book a discovery call <ArrowRight />
                  </Link>
                </Button>
                <Button asChild variant="outline">
                  <Link href="/features">See the practices</Link>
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
