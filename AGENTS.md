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

## Project rules

- Language lives in the URL: Arabic is the default and `?lang=en` selects English (validated in `src/routes/__root.tsx`). Read it with `useLang()` and pass `search={langSearch(lang)}` on every in-app `<Link>`. Why: both languages are server-rendered with the right `lang`/`dir`, with no flash or stored state.
- All visitor-facing text is bilingual (`{ ar, en }`); shared labels in `src/lib/i18n.ts`, business content (branches, links, menu, photos) in `src/lib/site.ts`. Why: one place to update prices, hours and contact details.
- Layout uses logical utilities (`ms-`, `ps-`, `text-start`) and `dir="ltr"` on Latin-only fragments (phone numbers, handles, the wordmark). Why: every page must work in RTL and LTR.
- Photos are CDN assets referenced through `src/assets/*.asset.json` pointers. Why: keeps media out of the repo.
- Every menu item has its own photo: pointers in `src/assets/menu/`, mapped in `src/lib/menu-photos.ts` and passed as the 4th argument of `item()` in `src/lib/site.ts`. Why: the menu, gatherings and home pages all render item photos from one list.
- Main navigation is the `navItems` list in `src/components/site-chrome.tsx` (header and footer both render it). Why: a new page appears everywhere from one edit.
- The home page spotlight card renders the single `spotlight` object in `src/lib/site.ts`; the home menu preview picks its items from `menu` by category and name. Why: featured items change without touching page markup.
