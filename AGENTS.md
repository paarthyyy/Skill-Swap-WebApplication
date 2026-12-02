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

## Project rules
- Sample student discovery data lives in src/data/students.ts; real account profiles and trials use Lovable Cloud. Why: demo catalog content remains separate from private user data.
- Email/password, Google, and Lovable auth are enabled; student pages live under _authenticated and the root owns the single auth-state listener. Why: sign-in is mandatory and navigation must reflect the current session.
- Shared UI pieces in src/components (ui-kit.tsx, StudentCard, AppNav); nav lives in __root.tsx.
- Theme is light-only (cream background, lavender buttons, deep green accent) via :root tokens in styles.css; do not add the .dark class to <html>. Why: user picked a Wispr Flow–style look.
- AI assistant "Swappy": streaming route src/routes/api/chat.ts -> src/lib/ai/*.server.ts via Lovable AI Gateway Responses; one chat, not saved. Why: no backend storage yet.
- Motion lives in src/components/Motion.tsx + styles.css; Card has data-reveal so cards fade in on scroll. Why: one global scroll-reveal observer instead of per-page code.
