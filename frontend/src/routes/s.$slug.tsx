import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { AlertTriangle, Eye, Flame, KeyRound, Loader2, Lock } from "lucide-react";
import { SiteHeader } from "@/components/linkr/SiteHeader";
import { expireMessage, revealMessage, validatePassword } from "@/lib/linkr-api";

export const Route = createFileRoute("/s/$slug")({
  head: () => ({ meta: [
    { title: "Open secret message — Linkr" },
    { name: "description", content: "Open your one-time Linkr message securely." },
    { property: "og:title", content: "Open secret message — Linkr" },
    { property: "og:description", content: "Open your one-time Linkr message securely." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
    { name: "robots", content: "noindex" },
  ] }),
  component: OpenPage,
});

type Stage = "loading" | "password" | "revealed" | "gone";

function OpenPage() {
  const { slug } = Route.useParams();
  const [stage, setStage] = useState<Stage>("loading");
  const [message, setMessage] = useState("");
  const [pass, setPass] = useState("");
  const [checking, setChecking] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const started = useRef(false);

  function reveal(text: string) {
    setMessage(text);
    setStage("revealed");
    void expireMessage(slug).catch(() => undefined);
  }

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    revealMessage(slug)
      .then((r) => {
        if (r.password) {
          setMessage(r.message);
          setStage("password");
        } else reveal(r.message);
      })
      .catch(() => setStage("gone"));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!pass) return;
    setChecking(true);
    setError(null);
    try {
      const r = await validatePassword(slug, pass);
      if (r.success) reveal(message);
      else setError("That passphrase is not correct.");
    } catch {
      setError("That passphrase is not correct.");
    } finally {
      setChecking(false);
    }
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-background">
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 animate-blob bg-primary/20 blur-3xl" />
      <SiteHeader />
      <main className="relative mx-auto max-w-2xl px-5 py-14">
        <section className="rounded-3xl bg-gradient-primary p-[1.5px] shadow-elegant">
          <div className="rounded-[calc(1.5rem-1.5px)] bg-card p-6">
            {stage === "loading" && (
              <div className="flex flex-col items-center gap-3 py-10 text-muted-foreground">
                <Loader2 className="h-6 w-6 animate-spin text-primary" /> Unsealing message…
              </div>
            )}
            {stage === "password" && (
              <form onSubmit={submit} className="animate-pop-in">
                <div className="flex items-center gap-2 font-semibold"><KeyRound className="h-5 w-5 text-primary" /> This message is protected</div>
                <p className="mt-1 text-sm text-muted-foreground">Enter the passphrase the sender gave you.</p>
                <label htmlFor="pass" className="sr-only">Passphrase</label>
                <input id="pass" type="password" autoFocus value={pass} onChange={(e) => setPass(e.target.value)} placeholder="Passphrase"
                  className="mt-4 w-full rounded-2xl border border-input bg-muted/60 p-3.5 font-mono text-sm outline-hidden focus:border-primary focus:bg-background focus:ring-3 focus:ring-ring/25" />
                {error && <p role="alert" className="mt-2 text-sm text-destructive">{error}</p>}
                <button disabled={!pass || checking} className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-primary py-3.5 font-semibold text-primary-foreground shadow-elegant disabled:opacity-50">
                  {checking ? <Loader2 className="h-4 w-4 animate-spin" /> : <Lock className="h-4 w-4" />} Unlock message
                </button>
              </form>
            )}
            {stage === "revealed" && (
              <div className="animate-pop-in">
                <div className="flex items-center gap-2 font-semibold"><Eye className="h-5 w-5 text-primary" /> Your secret message</div>
                <pre className="mt-4 whitespace-pre-wrap break-words rounded-2xl bg-muted p-4 font-mono text-sm">{message}</pre>
                <p className="mt-3 flex items-center gap-1.5 text-xs text-muted-foreground"><Flame className="h-3.5 w-3.5" /> This link has now been destroyed. Copy anything you need before leaving.</p>
              </div>
            )}
            {stage === "gone" && (
              <div className="py-6 text-center">
                <AlertTriangle className="mx-auto h-8 w-8 text-destructive" />
                <h1 className="mt-3 text-xl font-bold">This link no longer works</h1>
                <p className="mt-1 text-sm text-muted-foreground">It was already opened, has expired, or never existed.</p>
                <Link to="/app" className="mt-5 inline-block rounded-full bg-gradient-primary px-5 py-2 text-sm font-medium text-primary-foreground">Create your own link</Link>
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
