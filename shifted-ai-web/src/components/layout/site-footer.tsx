import Link from "next/link";
import { Logo } from "./logo";
import { footerNav } from "@/data/nav";

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative border-t border-border/60 bg-background">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-6 lg:grid-cols-5 lg:px-8">
        <div className="lg:col-span-2">
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
            Protecting the human in the workforce. A digital de-compressor and
            practice sandbox for the emotional skills modern work demands.
          </p>
          <p className="mt-6 text-xs text-muted-foreground">
            Certified by psychologists and wellbeing experts via{" "}
            <a
              href="https://my-pwb.co.uk"
              className="underline underline-offset-4 hover:text-foreground"
              target="_blank"
              rel="noreferrer"
            >
              my-pwb.co.uk
            </a>
            .
          </p>
        </div>

        <FooterColumn title="Product" links={footerNav.product} />
        <FooterColumn title="Company" links={footerNav.company} />
        <FooterColumn title="Resources & legal">
          {[...footerNav.resources, ...footerNav.legal].map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="text-sm text-muted-foreground hover:text-foreground"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </FooterColumn>
      </div>

      <div className="border-t border-border/60">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-2 px-5 py-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <p>© {year} ShiftED AI Ltd. All rights reserved.</p>
          <p>Built with care for the people doing the hardest jobs.</p>
        </div>
      </div>
    </footer>
  );
}

interface ColProps {
  title: string;
  links?: { label: string; href: string }[];
  children?: React.ReactNode;
}
function FooterColumn({ title, links, children }: ColProps) {
  return (
    <div>
      <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-foreground/80">
        {title}
      </h3>
      <ul className="mt-4 space-y-3">
        {links?.map((l) => (
          <li key={l.href}>
            <Link
              href={l.href}
              className="text-sm text-muted-foreground hover:text-foreground"
            >
              {l.label}
            </Link>
          </li>
        ))}
        {children}
      </ul>
    </div>
  );
}
