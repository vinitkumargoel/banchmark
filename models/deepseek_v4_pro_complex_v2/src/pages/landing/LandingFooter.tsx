// file: src/pages/landing/LandingFooter.tsx
export function LandingFooter() {
  return (
    <footer className="py-12 px-4 border-t border-border-subtle bg-bg-surface-2">
      <div className="max-w-6xl mx-auto">
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h4 className="text-[12px] font-semibold uppercase tracking-[0.06em] text-text-tertiary mb-3">Product</h4>
            <ul className="space-y-1.5">
              {["Platform", "Frameworks", "Integrations", "Pricing", "Changelog"].map((l) => (
                <li key={l}><a href="#" className="text-[13px] text-text-secondary hover:text-text-primary transition-colors">{l}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-[12px] font-semibold uppercase tracking-[0.06em] text-text-tertiary mb-3">Resources</h4>
            <ul className="space-y-1.5">
              {["Documentation", "API Reference", "Guides", "Blog", "Status"].map((l) => (
                <li key={l}><a href="#" className="text-[13px] text-text-secondary hover:text-text-primary transition-colors">{l}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-[12px] font-semibold uppercase tracking-[0.06em] text-text-tertiary mb-3">Company</h4>
            <ul className="space-y-1.5">
              {["About", "Customers", "Careers", "Contact", "Partners"].map((l) => (
                <li key={l}><a href="#" className="text-[13px] text-text-secondary hover:text-text-primary transition-colors">{l}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-[12px] font-semibold uppercase tracking-[0.06em] text-text-tertiary mb-3">Legal</h4>
            <ul className="space-y-1.5">
              {["Privacy Policy", "Terms of Service", "DPA", "Sub-processors", "Security"].map((l) => (
                <li key={l}><a href="#" className="text-[13px] text-text-secondary hover:text-text-primary transition-colors">{l}</a></li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between pt-6 border-t border-border-subtle gap-4">
          <a href="/" className="text-[15px] font-semibold text-text-primary tracking-tight">
            Helix<span className="text-accent">GRC</span>
          </a>
          <div className="flex items-center gap-4">
            <span className="text-[11px] px-2 py-0.5 rounded border border-border-subtle text-text-tertiary">SOC 2 Type II</span>
            <span className="text-[11px] px-2 py-0.5 rounded border border-border-subtle text-text-tertiary">ISO 27001</span>
          </div>
          <span className="text-[12px] text-text-tertiary">&copy; {new Date().getFullYear()} HelixGRC, Inc.</span>
        </div>
      </div>
    </footer>
  );
}
