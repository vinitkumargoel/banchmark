// file: src/pages/Landing.tsx
import { Link } from "react-router-dom";
import { Hexagon, Sun, Moon, Monitor } from "lucide-react";
import { buttonStyles } from "@/components/ui";
import { useUiStore } from "@/stores/uiStore";
import { Hero } from "@/components/landing/Hero";
import { Features } from "@/components/landing/Features";
import { Showcase } from "@/components/landing/Showcase";
import { Pricing } from "@/components/landing/Pricing";
import { Faq } from "@/components/landing/Faq";

const NAV: Array<[string, string]> = [["Platform", "#platform"], ["Frameworks", "#platform"], ["Customers", "#customers"], ["Pricing", "#pricing"], ["Docs", "/app/help"]];
const THEME_ICON = { light: Sun, dark: Moon, system: Monitor } as const;
const FOOTER = [
  { title: "Product", links: ["Platform", "Frameworks", "Pricing", "Changelog"] },
  { title: "Company", links: ["About", "Customers", "Careers", "Security"] },
  { title: "Resources", links: ["Docs", "Guides", "Trust center", "Status"] },
  { title: "Legal", links: ["Privacy", "Terms", "DPA", "Subprocessors"] },
];

function Wordmark() {
  return (
    <span className="inline-flex items-center gap-1.5 text-[15px] font-semibold tracking-tight text-primary">
      <Hexagon className="size-5 text-accent" aria-hidden /> HelixGRC
    </span>
  );
}

export default function Landing() {
  const theme = useUiStore((s) => s.theme);
  const cycleTheme = useUiStore((s) => s.cycleTheme);
  const ThemeIcon = THEME_ICON[theme];

  return (
    <div className="min-h-dvh bg-app">
      <header className="sticky top-0 z-30 border-b border-subtle bg-app/85 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center gap-6 px-6 py-3">
          <Wordmark />
          <nav className="hidden items-center gap-5 md:flex">
            {NAV.map(([label, href]) =>
              href.startsWith("/")
                ? <Link key={label} to={href} className="text-[13px] text-secondary hover:text-primary">{label}</Link>
                : <a key={label} href={href} className="text-[13px] text-secondary hover:text-primary">{label}</a>,
            )}
          </nav>
          <div className="ml-auto flex items-center gap-2">
            <button type="button" aria-label="Toggle theme" onClick={cycleTheme} className="grid size-8 place-items-center rounded-control text-secondary hover:bg-surface-2 hover:text-primary"><ThemeIcon className="size-4" /></button>
            <Link to="/app" className="text-[13px] font-medium text-secondary hover:text-primary">Sign in</Link>
            <a href="#book" className={buttonStyles("primary", "md")}>Book a demo</a>
          </div>
        </div>
      </header>

      <main>
        <Hero />
        <Features />
        <Showcase />
        <Pricing />
        <Faq />

        <section id="book" className="border-t border-subtle bg-surface-2/40">
          <div className="mx-auto max-w-3xl px-6 py-16 text-center">
            <h2 className="text-3xl font-semibold tracking-tight text-primary">Ready to retire the audit fire drill?</h2>
            <p className="mx-auto mt-3 max-w-xl text-[15px] text-secondary">See how HelixGRC maps one control set across every framework and keeps your evidence current — book a walkthrough or jump straight into the live demo.</p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <a href="#book" className={buttonStyles("primary", "lg")}>Book a demo</a>
              <Link to="/app" className={buttonStyles("secondary", "lg")}>Open live demo</Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-subtle">
        <div className="mx-auto max-w-6xl px-6 py-12">
          <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-5">
            <div className="md:col-span-1"><Wordmark /><p className="mt-2 max-w-[14rem] text-[12px] text-tertiary">The control plane for your compliance program.</p></div>
            {FOOTER.map((col) => (
              <div key={col.title}>
                <p className="overline text-tertiary">{col.title}</p>
                <ul className="mt-2 space-y-1.5">{col.links.map((l) => <li key={l}><a href="#" className="text-[13px] text-secondary hover:text-primary">{l}</a></li>)}</ul>
              </div>
            ))}
          </div>
          <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-subtle pt-6 sm:flex-row">
            <p className="text-[12px] text-tertiary">© 2026 HelixGRC, Inc. All rights reserved.</p>
            <div className="flex gap-2">
              {["SOC 2 Type II", "ISO 27001"].map((b) => <span key={b} className="rounded-control border border-default px-2 py-1 text-[11px] text-tertiary">{b}</span>)}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
