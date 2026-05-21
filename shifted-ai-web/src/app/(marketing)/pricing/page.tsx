import type { Metadata } from "next";

import { PricingTable } from "@/components/marketing/pricing-table";
import { FaqSection } from "@/components/marketing/faq-section";
import { CtaBanner } from "@/components/marketing/cta-banner";
import { Container } from "@/components/ui/container";
import { Badge } from "@/components/ui/badge";
import { AnimatedGlow } from "@/components/marketing/animated-glow";
import { Reveal } from "@/components/marketing/reveal";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Pricing — reserve your seat",
  description:
    "Pre-launch pricing for ShiftED AI. Reserve your seat now and we'll bill you only when we open your cohort.",
  path: "/pricing",
});

export default function PricingPage() {
  return (
    <>
      <section className="relative overflow-hidden pt-24 pb-12 sm:pt-32 sm:pb-16">
        <AnimatedGlow />
        <Container>
          <Reveal className="mx-auto max-w-2xl text-center">
            <Badge>Pricing</Badge>
            <h1 className="mt-4 font-display text-display-xl">
              Honest pricing.{" "}
              <span className="text-gradient-brand">No surprises.</span>
            </h1>
            <p className="mt-6 text-balance text-lg text-muted-foreground">
              Every plan is currently waitlist-gated. Pick the seat that fits
              and we'll only bill you when your cohort opens.
            </p>
          </Reveal>
        </Container>
      </section>

      <PricingTable />

      <FaqSection />
      <CtaBanner />
    </>
  );
}
