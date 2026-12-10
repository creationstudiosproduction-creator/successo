<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Keep Empresa B institutional content in its own public route and include it in shared navigation and the sitemap so it remains directly discoverable.
- Assign editorial crop imagery per blog entry rather than per crop category to avoid repeating images across articles.
- Campaign landing routes use a dedicated shared shell selected in the root while keeping Outlet unconditional; prerender only explicitly enumerated public static campaign paths to avoid capturing visitor-specific pages.
- Web fonts are self-hosted via @fontsource-variable imports in src/styles.css, never a third-party stylesheet link: a cross-origin font CSS blocks first paint.
- Reveal with `immediate` is animated by CSS alone ([data-ramp="on"]), never by a JS state flip, and the hero's largest image/heading never start at opacity 0: above-the-fold content must paint before hydration.
