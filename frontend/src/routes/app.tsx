import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Check, Clock, Copy, Flame, History, KeyRound, Link2, Loader2, Lock, RotateCcw, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { SiteHeader } from "@/components/linkr/SiteHeader";
import { EXPIRY_OPTIONS, loadLast, saveLast, simulateGenerate, timeAgo, type Expiry, type GeneratedLink } from "@/lib/linkr";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/app")({
  head: () => ({
    meta: [
      { title: "Create a secure link — Linkr" },
      { name: "description", content: "Write a message and generate a one-time, self-destructing link." },
      { property: "og:title", content: "Create a secure link — Linkr" },
      { property: "og:description", content: "Write a message and generate a one-time, self-destructing link." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AppPage,
});

const MAX = 2000;

function AppPage() {
  const [message, setMessage] = useState("");
  const [expiry, setExpiry] = useState<Expiry>("24h");
  const [password, setPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<GeneratedLink | null>(null);
  const [last, setLast] = useState<GeneratedLink | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => setLast(loadLast()), []);

  async function generate() {
    if (!message.trim()) return;
    setLoading(true);
    setResult(null);
    const link = await simulateGenerate(message, expiry, password);
    setLoading(false);
    setResult(link);
    saveLast(link);
    setLast(link);
    setMessage("");
  }

  async function copy() {
    if (!result) return;
    await navigator.clipboard.writeText(result.url).catch(() => undefined);
    setCopied(true);
    toast.success("Link copied — it works exactly once.");
    setTimeout(() => setCopied(false), 1800);
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-background">
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 animate-blob bg-primary/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 top-72 h-96 w-96 animate-blob bg-primary-glow/30 blur-3xl [animation-delay:-6s]" />
      <SiteHeader />
      <main className="relative mx-auto max-w-2xl px-5 py-14">
        <div className="text-center">
          <h1 className="text-4xl font-extrabold sm:text-5xl">New <span className="text-gradient">secret link</span></h1>
          <p className="mt-3 text-muted-foreground">Your message is shown once, then destroyed for good.</p>
        </div>

        <section className="mt-10 rounded-3xl bg-gradient-primary p-[1.5px] shadow-elegant">
          <div className="rounded-[calc(1.5rem-1.5px)] bg-card p-6">
            <label htmlFor="message" className="text-sm font-semibold">Your message</label>
            <textarea
              id="message"
              value={message}
              maxLength={MAX}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Paste a password, key or private note…"
              rows={6}
              className="mt-2 w-full resize-none rounded-2xl border border-input bg-muted/60 p-4 font-mono text-sm outline-hidden transition focus:border-primary focus:bg-background focus:ring-3 focus:ring-ring/25"
            />
            <div className="mt-1 text-right text-xs text-muted-foreground">{message.length}/{MAX}</div>

            <div className="mt-4 grid gap-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
              <div>
                <span className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground"><Clock className="h-3.5 w-3.5" /> Expires if unopened in</span>
                <div role="radiogroup" aria-label="Expiration" className="mt-2 inline-flex rounded-full bg-secondary p-1">
                  {EXPIRY_OPTIONS.map((o) => (
                    <button
                      key={o.value}
                      role="radio"
                      aria-checked={expiry === o.value}
                      onClick={() => setExpiry(o.value)}
                      className={cn(
                        "rounded-full px-4 py-1.5 text-sm font-medium transition-all",
                        expiry === o.value ? "bg-gradient-primary text-primary-foreground shadow-glow" : "text-secondary-foreground hover:text-primary",
                      )}
                    >
                      {o.label}
                    </button>
                  ))}
                </div>
              </div>
              <label className="flex cursor-pointer items-center gap-2 text-sm font-medium">
                <input type="checkbox" checked={password} onChange={(e) => setPassword(e.target.checked)} className="h-4 w-4 accent-primary" />
                <KeyRound className="h-4 w-4 text-primary" /> Require passphrase
              </label>
            </div>

            <button
              onClick={generate}
              disabled={!message.trim() || loading}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-primary py-3.5 font-semibold text-primary-foreground shadow-elegant transition-all hover:-translate-y-0.5 disabled:translate-y-0 disabled:opacity-50"
            >
              {loading ? <><Loader2 className="h-4 w-4 animate-spin" /> Encrypting…</> : <><Lock className="h-4 w-4" /> Generate secure link</>}
            </button>

            {loading && (
              <div className="mt-5 space-y-2">
                <div className="h-11 rounded-2xl bg-muted animate-shimmer" />
                <p className="text-center font-mono text-xs text-muted-foreground">AES-256 · sealing message · minting token</p>
              </div>
            )}

            {result && !loading && (
              <div className="mt-6 animate-pop-in rounded-2xl border border-border bg-gradient-soft p-5" data-testid="generated-link">
                <div className="flex items-center gap-2 text-sm font-semibold text-success">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-success text-primary-foreground"><Check className="h-3.5 w-3.5" /></span>
                  Link ready — share it once
                </div>
                <div className="mt-4 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 rounded-xl bg-card p-2 pl-4 shadow-glow">
                  <TypedUrl url={result.url} />
                  <button onClick={copy} className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-primary px-3 py-2 text-sm font-medium text-primary-foreground">
                    {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}{copied ? "Copied" : "Copy"}
                  </button>
                </div>
                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1"><Flame className="h-3.5 w-3.5" /> Burns after 1 view</span>
                  <span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> Expires in {EXPIRY_OPTIONS.find((o) => o.value === result.expiry)?.label}</span>
                  {result.hasPassword && <span className="inline-flex items-center gap-1"><KeyRound className="h-3.5 w-3.5" /> Passphrase on</span>}
                </div>
                <button onClick={() => setResult(null)} className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline">
                  <RotateCcw className="h-3.5 w-3.5" /> Create another
                </button>
              </div>
            )}
          </div>
        </section>

        <LastGeneration last={last} />

        <p className="mt-10 flex items-center justify-center gap-2 text-xs text-muted-foreground">
          <ShieldCheck className="h-4 w-4" /> Demo mode — links are simulated and nothing leaves your browser.
        </p>
      </main>
    </div>
  );
}

function TypedUrl({ url }: { url: string }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    setN(0);
    const t = setInterval(() => setN((v) => (v >= url.length ? v : v + 1)), 18);
    return () => clearInterval(t);
  }, [url]);
  return (
    <span className="flex min-w-0 items-center gap-2 font-mono text-sm">
      <Link2 className="h-4 w-4 shrink-0 text-primary" />
      <span className="truncate">{url.slice(0, n)}<span className="ml-0.5 inline-block h-4 w-1.5 translate-y-0.5 animate-pulse bg-primary" /></span>
    </span>
  );
}

function LastGeneration({ last }: { last: GeneratedLink | null }) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 30_000);
    return () => clearInterval(t);
  }, []);

  return (
    <section aria-label="Last generation" className="mt-8 rounded-2xl border border-border bg-card/80 p-5 backdrop-blur" data-testid="last-generation">
      <div className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-4">
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent text-accent-foreground"><History className="h-5 w-5" /></span>
        <div className="min-w-0">
          <h2 className="text-sm font-semibold">Your last generation</h2>
          {last ? (
            <>
              <p className="mt-1 text-sm text-muted-foreground">
                Created <strong className="text-foreground">{timeAgo(last.createdAt, now)}</strong> · {new Date(last.createdAt).toLocaleString()}
              </p>
              <p className="mt-2 truncate rounded-lg bg-muted px-3 py-1.5 font-mono text-xs">{last.url.replace(/#.*/, "#••••••")}</p>
              <p className="mt-2 text-xs text-muted-foreground">
                {last.length} characters · {last.expiresAt > now ? `expires ${new Date(last.expiresAt).toLocaleString()}` : "expired"}
              </p>
            </>
          ) : (
            <p className="mt-1 text-sm text-muted-foreground">No links generated from this browser yet.</p>
          )}
        </div>
      </div>
    </section>
  );
}
