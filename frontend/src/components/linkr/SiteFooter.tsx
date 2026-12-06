import { Link } from "@tanstack/react-router";
import { Github, Twitter, ShieldCheck } from "lucide-react";
import { Logo } from "./Logo";

export function SiteFooter() {
  return (
    <footer className="relative border-t border-border bg-gradient-soft">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[2fr_1fr_1fr]">
        <div className="max-w-sm">
          <Logo />
          <p className="mt-4 text-sm text-muted-foreground">
            One-time links for the things that shouldn't live forever. Read once, then gone.
          </p>
          <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-background/80 px-3 py-1 text-xs font-medium text-accent-foreground">
            <ShieldCheck className="h-3.5 w-3.5" /> Zero-knowledge by design
          </p>
        </div>
        <div>
          <h4 className="text-sm font-semibold">Product</h4>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li><Link to="/app" className="hover:text-foreground">Create a link</Link></li>
            <li><Link to="/" hash="how-it-works" className="hover:text-foreground">How it works</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold">Follow</h4>
          <div className="mt-4 flex gap-3">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-background text-muted-foreground" aria-label="GitHub"><Github className="h-4 w-4" /></span>
            <span className="grid h-9 w-9 place-items-center rounded-full bg-background text-muted-foreground" aria-label="Twitter"><Twitter className="h-4 w-4" /></span>
          </div>
        </div>
      </div>
      <div className="border-t border-border/70 py-5 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Linkr. Messages vanish. Trust doesn't.
      </div>
    </footer>
  );
}
