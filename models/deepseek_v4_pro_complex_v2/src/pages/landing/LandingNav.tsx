// file: src/pages/landing/LandingNav.tsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Button } from "../../components/ui/Button";

export function LandingNav() {
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const links = ["Platform", "Frameworks", "Customers", "Pricing", "Docs"];

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 bg-bg-surface/80 backdrop-blur-sm border-b border-border-subtle">
      <div className="max-w-6xl mx-auto flex items-center justify-between h-14 px-4">
        <a href="/" className="text-[18px] font-semibold text-text-primary tracking-tight">
          Helix<span className="text-accent">GRC</span>
        </a>

        <div className="hidden md:flex items-center gap-6">
          {links.map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`} className="text-[13px] text-text-secondary hover:text-text-primary transition-colors">
              {l}
            </a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-3">
          <Button size="sm" variant="ghost" onClick={() => navigate("/app")}>Sign in</Button>
          <Button size="sm">Book a demo</Button>
        </div>

        <button className="md:hidden p-1 text-text-secondary" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu">
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-border-subtle bg-bg-surface px-4 py-3 space-y-2">
          {links.map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`} className="block py-2 text-[13px] text-text-secondary hover:text-text-primary" onClick={() => setMobileOpen(false)}>
              {l}
            </a>
          ))}
          <div className="flex items-center gap-3 pt-2 border-t border-border-subtle">
            <Button size="sm" variant="ghost" onClick={() => navigate("/app")}>Sign in</Button>
            <Button size="sm">Book a demo</Button>
          </div>
        </div>
      )}
    </nav>
  );
}
