<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

- Backend calls go through src/lib/linkr-api.ts to same-origin `/api` handlers in the TanStack server entry. Those handlers use the Vercel-injected `LINKR_BACKEND_URL` to reach FastAPI. Standalone frontend development can supply `VITE_LINKR_API_URL` as the backend origin. Open flow at /s/$slug: reveal → if password, validate → show → expire. Last generation stays in localStorage `linkr:last-generation`. Why: user's own API, browser-scoped history.
- Logo is the inline SVG in src/components/linkr/Logo.tsx, mirrored in public/favicon.svg. Why: crisp flat brand mark that uses theme tokens.
- Keep expiration payloads and display durations together in EXPIRY_OPTIONS, with the API's expiration union enforced by createLink. Why: selected settings and transmitted values must not diverge.
- Use the create-link response's slug in the shared URL and all reveal, password-validation, and expiration requests. Why: the backend returns the canonical link identifier.
