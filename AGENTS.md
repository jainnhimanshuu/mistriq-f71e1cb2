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
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## MistriQ architecture
- Use TanStack Start routes and shared site navigation; this keeps the supplied website experience consistent across pages.
- Connect guest guidance to the existing MistriQ API through a validated server function; keep saved-project sign-in on the original service until a full account integration is requested.
- Use Lovable asset pointers for supplied media, never embed reference page screenshots.
- Keep the mirrored service, material and tool catalogue in src/lib/catalogue.ts and its JSON data; menus, group pages and detail pages all read from it so names, prices and links stay in step.
- Booking, the materials shop, the calculators, sign-in and support pages link out to the original MistriQ site; they need its accounts and live data.
- Keep the design content for service group pages (hero copy, photo keys, sample panels, inspection checklists) in src/lib/group-pages.ts; the page takes its service list and prices from the catalogue so the two never disagree.
