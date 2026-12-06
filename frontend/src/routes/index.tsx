import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Eye, Flame, KeyRound, Link2, Lock, PenLine, Send, ShieldCheck, Sparkles } from "lucide-react";
import { SiteHeader } from "@/components/linkr/SiteHeader";
import { SiteFooter } from "@/components/linkr/SiteFooter";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Linkr — Secure one-view message links" },
      { name: "description", content: "Write a secret, get a link. It opens once, then self-destructs forever." },
      { property: "og:title", content: "Linkr — Secure one-view message links" },
      { property: "og:description", content: "Write a secret, get a link. It opens once, then self-destructs forever." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Landing,
});

function Landing() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <Hero />
      <HowItWorks />
      <SiteFooter />
    </div>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
      <div className="pointer-events-none absolute -left-32 top-10 h-[28rem] w-[28rem] animate-blob bg-primary/30 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 top-32 h-[26rem] w-[26rem] animate-blob bg-primary-glow/40 blur-3xl [animation-delay:-5s]" />
      <div className="pointer-events-none absolute bottom-0 left-1/3 h-72 w-72 animate-blob bg-primary/20 blur-3xl [animation-delay:-9s]" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 pb-32 pt-20 lg:grid-cols-[1.1fr_1fr] lg:pt-28">
        <div className="animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background/80 px-3 py-1 text-xs font-medium text-accent-foreground">
            <Sparkles className="h-3.5 w-3.5" /> End-to-end encrypted · burn after reading
          </span>
          <h1 className="mt-6 text-5xl font-extrabold leading-[1.05] text-foreground sm:text-6xl">
            Share secrets that <span className="text-gradient">vanish</span> after one look.
          </h1>
          <p className="mt-6 max-w-lg text-lg text-muted-foreground">
            Linkr turns passwords, keys and private notes into a single-use link. Once it's opened, the
            message self-destructs — no copies, no history, no trace.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              to="/app"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-primary px-7 py-3.5 font-semibold text-primary-foreground shadow-elegant transition-transform hover:-translate-y-0.5"
            >
              Create a secure link <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link to="/" hash="how-it-works" className="rounded-full px-5 py-3.5 font-medium text-foreground hover:bg-secondary">
              See how it works
            </Link>
          </div>
          <div className="mt-10 flex gap-8 text-sm text-muted-foreground">
            <span><strong className="block font-display text-2xl text-foreground">1×</strong>view only</span>
            <span><strong className="block font-display text-2xl text-foreground">256-bit</strong>AES</span>
            <span><strong className="block font-display text-2xl text-foreground">0</strong>logs kept</span>
          </div>
        </div>

        <HeroVisual />
      </div>

      <FluidWave />
    </section>
  );
}

function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-md animate-fade-up [animation-delay:200ms]">
      <div className="animate-float rounded-3xl border border-border bg-card/90 p-6 shadow-elegant backdrop-blur">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <span className="h-2.5 w-2.5 rounded-full bg-primary/40" />
          <span className="h-2.5 w-2.5 rounded-full bg-primary-glow/60" />
          <span className="h-2.5 w-2.5 rounded-full bg-accent" />
          <span className="ml-auto font-mono">linkr.app/new</span>
        </div>
        <div className="mt-5 rounded-2xl bg-muted p-4 font-mono text-sm text-foreground">
          wifi: <span className="rounded bg-foreground/80 px-1 text-transparent">hunter2-secret</span>
        </div>
        <div className="mt-4 flex items-center gap-3 rounded-2xl bg-gradient-primary p-[1.5px]">
          <div className="flex w-full items-center gap-3 rounded-[0.9rem] bg-card px-4 py-3">
            <Link2 className="h-4 w-4 shrink-0 text-primary" />
            <span className="truncate font-mono text-sm">linkr.app/s/k9Qx2mPz…</span>
          </div>
        </div>
      </div>
      <div className="absolute -bottom-8 -left-6 flex animate-float items-center gap-3 rounded-2xl border border-border bg-card px-4 py-3 shadow-glow [animation-delay:-3s]">
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-primary text-primary-foreground"><Flame className="h-4 w-4" /></span>
        <div className="text-sm"><p className="font-semibold">Message destroyed</p><p className="text-xs text-muted-foreground">after 1 view</p></div>
      </div>
      <div className="absolute -right-4 -top-6 flex animate-float items-center gap-2 rounded-full border border-border bg-card px-3 py-2 text-xs font-medium shadow-glow [animation-delay:-1.5s]">
        <Lock className="h-3.5 w-3.5 text-primary" /> Encrypted
      </div>
    </div>
  );
}

function FluidWave() {
  const d = "M0 60 C 240 120 480 0 720 60 C 960 120 1200 0 1440 60 L1440 140 L0 140 Z";
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 overflow-hidden">
      <svg className="absolute bottom-0 h-full w-[200%] animate-wave opacity-40" viewBox="0 0 2880 140" preserveAspectRatio="none">
        <path d={d} style={{ fill: "var(--primary-glow)" }} />
        <path d={d} transform="translate(1440 0)" style={{ fill: "var(--primary-glow)" }} />
      </svg>
      <svg className="absolute bottom-0 h-3/4 w-[200%] animate-wave [animation-duration:12s] [animation-direction:reverse] opacity-30" viewBox="0 0 2880 140" preserveAspectRatio="none">
        <path d={d} style={{ fill: "var(--primary)" }} />
        <path d={d} transform="translate(1440 0)" style={{ fill: "var(--primary)" }} />
      </svg>
      <svg className="absolute bottom-0 h-1/2 w-[200%] animate-wave [animation-duration:24s]" viewBox="0 0 2880 140" preserveAspectRatio="none">
        <path d={d} style={{ fill: "var(--background)" }} />
        <path d={d} transform="translate(1440 0)" style={{ fill: "var(--background)" }} />
      </svg>
    </div>
  );
}

const STEPS = [
  { icon: PenLine, title: "Write your secret", text: "Type a password, API key or private note. It's encrypted right in your browser.", art: KeyRound },
  { icon: Send, title: "Share the link", text: "Pick an expiry, get a one-time link and send it over any channel you like.", art: Link2 },
  { icon: Eye, title: "Read once, then gone", text: "The recipient opens it once. The message is wiped forever — even from us.", art: Flame },
];

function HowItWorks() {
  return (
    <section id="how-it-works" className="relative mx-auto max-w-6xl scroll-mt-20 px-5 py-28">
      <div className="mx-auto max-w-2xl text-center">
        <span className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">How it works</span>
        <h2 className="mt-3 text-4xl font-bold sm:text-5xl">Three steps. <span className="text-gradient">Zero traces.</span></h2>
        <p className="mt-4 text-muted-foreground">Private by default, simple by design. No account needed.</p>
      </div>

      <div className="relative mt-20 grid gap-8 md:grid-cols-3">
        <svg className="absolute left-[16%] right-[16%] top-14 hidden h-4 w-[68%] md:block" viewBox="0 0 600 16" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 8 H600" strokeWidth="2" strokeDasharray="6 8" style={{ stroke: "var(--primary-glow)" }} fill="none" />
        </svg>
        {STEPS.map((s, i) => (
          <article
            key={s.title}
            className="group relative animate-fade-up rounded-3xl border border-border bg-card p-8 transition-all duration-300 hover:-translate-y-2 hover:shadow-elegant"
            style={{ animationDelay: `${i * 150}ms` }}
          >
            <div className="relative mx-auto grid h-28 w-28 place-items-center">
              <div className="absolute inset-0 animate-blob bg-gradient-soft" style={{ animationDelay: `${-i * 4}s` }} />
              <div className="relative grid h-16 w-16 place-items-center rounded-2xl bg-gradient-primary text-primary-foreground shadow-glow transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110">
                <s.icon className="h-7 w-7" />
              </div>
              <s.art className="absolute -right-1 top-1 h-6 w-6 animate-float text-primary-glow" />
            </div>
            <span className="mt-6 block text-center font-mono text-xs text-muted-foreground">STEP 0{i + 1}</span>
            <h3 className="mt-2 text-center text-xl font-bold">{s.title}</h3>
            <p className="mt-3 text-center text-sm leading-relaxed text-muted-foreground">{s.text}</p>
          </article>
        ))}
      </div>

      <div className="mt-20 flex flex-col items-center justify-between gap-6 rounded-3xl bg-gradient-primary p-10 text-primary-foreground shadow-elegant sm:flex-row">
        <div className="flex items-center gap-4">
          <ShieldCheck className="h-10 w-10 shrink-0" />
          <div>
            <h3 className="text-2xl font-bold">Ready to send your first secret?</h3>
            <p className="text-sm opacity-90">It takes about five seconds.</p>
          </div>
        </div>
        <Link to="/app" className="rounded-full bg-background px-6 py-3 font-semibold text-primary transition-transform hover:-translate-y-0.5">
          Open Linkr
        </Link>
      </div>
    </section>
  );
}
