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
- Shared header/footer live in src/components/site and wrap <Outlet /> in __root.tsx — one layout for all pages.
- The mobile side menu is rendered outside <header>: the header's backdrop-blur would otherwise trap the fixed drawer inside it.
- Site-wide content (nav, contact details, grades) lives in src/lib/site.ts so pages stay in sync; contact values are placeholders until the owner supplies them.
- Buttons use the btn/btn-* utilities in src/styles.css for one consistent style (softly rounded rectangle, flat, no glow or lift) — restyle there, not per page.
- The home hero uses one image file for every breakpoint (no <picture>/mobile variant), full-bleed behind the text everywhere; no overlay, fade or text-shadow — the photo keeps open sky where the text sits, so pick object-position per breakpoint and keep the text top-aligned and narrow enough to stay over sky. The image is portrait (extra sky on top) so phones see nearly the whole scene while wide screens crop the sky.
- Headings use the --font-display token and body --font-sans (src/styles.css, loaded in __root.tsx) — change typefaces there only.
