import { Link } from "@tanstack/react-router";
import { Logo } from "./Logo";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/70 backdrop-blur-lg">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Link to="/" aria-label="Linkr home">
          <Logo />
        </Link>
        <nav className="flex items-center gap-6 text-sm font-medium">
          <Link to="/" hash="how-it-works" className="hidden text-muted-foreground transition-colors hover:text-foreground sm:inline">
            How it works
          </Link>
          <Link
            to="/app"
            className="rounded-full bg-gradient-primary px-5 py-2 text-primary-foreground shadow-elegant transition-transform hover:-translate-y-0.5"
          >
            Create a link
          </Link>
        </nav>
      </div>
    </header>
  );
}
