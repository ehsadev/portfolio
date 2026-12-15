# Portfolio Optimization Audit

Baseline captured 2026-12-05 from Git `bd32199` (`change favicon`). The worktree was clean on `main`, tracking `origin/main`, at initial inspection. No commit, build, or test was run for this read-only baseline. Keep this snapshot as the comparison point if implementation changes arrive while work continues.

## Repository and deployment

- The site is a static GitHub Pages portfolio with root files `index.html`, `404.html`, `CNAME`, `robots.txt`, and `sitemap.xml`; implementation lives under `assets/`.
- The CNAME is `ehsansaberi.is-a.dev`. HTML canonical and structured data use that host. `README.md` also mentions the older GitHub Pages URL.
- No package manifest, bundler, framework, automated test setup, CI workflow, or repository-local `AGENTS.md`/`.agents`/`.codex` instructions were present at baseline. Changes must remain deployable as static files; do not assume server routes, build steps, or headers can be configured.
- The only sitemap URL is `/`. Assets and scripts are referenced directly. Main page script URLs carry `?v=17`; 404 scripts use `?v=2`.

## Stack and content behavior

- Plain HTML, CSS, and browser JavaScript; no React/Next.js. Main files: `assets/css/main.css` (36,211 B), `assets/js/app.js` (27,577 B), `assets/js/data.js` (40,792 B), `assets/css/404.css` (17,615 B), `assets/js/404.js` (13,872 B), and `assets/js/404-logos.js` (54,730 B).
- English and Persian strings are stored in `data.js`. `app.js` renders much of the page dynamically. Language and theme are persisted in localStorage; an inline head script sets initial document language/direction/theme to avoid an initial mismatch. Persian mode sets `lang=fa`, `dir=rtl`, Persian number/date formatting, and uses the bundled Vazirmatn font. The 404 page has separate language/theme logic.
- Existing interactions include project/category filters, project and article dialogs, article search/tag filtering/pagination, contact email composition via `mailto:`, theme/language switching, mobile navigation, scroll progress/back-to-top, and reveal/role animations.
- The page uses local font files with `font-display: swap`, preloads two Latin sans weights and the hero portrait, lazy-loads project images/icons, declares image dimensions on generated project cards, and has reduced-motion handling in CSS and JS.

## Asset baseline

The 46 files under `assets/` total 1,421,251 bytes (about 1.36 MiB, decimal vs binary). Notable individual assets:

| Asset | Bytes |
| --- | ---: |
| `assets/images/favicon.svg` | 127,367 |
| `assets/images/cut_dark_desktop.png` | 223,274 |
| `assets/images/cut_dark_mobile.png` | 143,483 |
| `assets/images/og-image.webp` | 208,394 |
| `assets/images/photo-cutout.webp` | 79,056 |
| `assets/images/photo.webp` | 27,638 |
| `assets/pdfs/Ehsan_Saberi_Resume.pdf` | 161,892 |

All six font files total 160,332 bytes. The local icon/project/article SVGs and the 404 logo animation script are additional review candidates. Preserve visual fidelity and correct image rendering when considering asset changes.

## Priorities and baseline observations

1. **Get repeatable runtime measurements before choosing optimizations.** Lighthouse/DevTools measurement was not available during this pass: Chrome DevTools MCP reported an already-running Chrome profile and failed both page creation and page listing, including with an isolated context. No Lighthouse, Web Vitals, network transfer, or mobile/desktop runtime scores are claimed here. The lead is setting up local CDP access separately.
2. **Inspect oversized favicon SVG.** At 127 KB it is the largest first-party SVG by far and may be reducible if it contains redundant path precision/metadata. Confirm its appearance at favicon sizes and retain the current icon identity.
3. **Check image variants and loading priority against actual runtime traces.** The two cutout PNGs, OG JPG, and hero WebP have measurable byte cost. Avoid recompressing before confirming which variants are requested and their visual quality. Keep dimensions/aspect ratios and LCP priority correct.
4. **Review secondary JavaScript and stylesheet payloads.** The 404 logo script is 54.7 KB; main content data is 40.8 KB and main CSS 36.2 KB. Measure parse/evaluation and transfer effects before changing the self-contained/static delivery model.
5. **High priority — repair public links and metadata.** At HEAD, the Twitter image lacked the `images/` directory, the Person image did the same, and both résumé references lacked the `pdfs/` directory. The README advertised the older GitHub project URL while CNAME and canonical metadata used the custom domain.
6. **High priority — make public content usable without JavaScript.** The hero links targeted sections created only by JavaScript. The eight article cards had summaries and dates but no article bodies or publication links. The three requested independent projects were absent. Supply useful static project and contact links, and gate publication on actual content.
7. **High priority — keyboard flow.** The mobile nav opened without moving focus into the links or taking covered content out of the tab order. The back-to-top link and reveal cards could receive focus while visually hidden. Keep focus visible and move it to the section reached from the mobile menu.
8. **Medium priority — interactive and defensive upkeep.** Card tracking measured layout on every pointer event. Image fallbacks used inline error handlers and the URL helper blocked only one scheme. Delegate card tracking, limit pointer work to a frame, and validate data-driven URLs. GitHub Pages provides no repository configuration for custom response headers. A full CSP would require reviewing the deliberate theme bootstrap and inline styles.
9. **International SEO constraint.** Language is a stored interface preference at one URL. A standalone Persian page would need real static localized content, reciprocal alternates, direct navigation, and a deployment check. Falsely annotating the single URL as an alternate could confuse indexing.

## Regression risks / acceptance checks

- **Persian/RTL:** language switching must still update all translated dynamic and static content, document `lang`/`dir`, date and number format, font selection, modal text, navigation, and the 404 page. Check mixed-direction Latin names, URLs, email, code, arrows, and controls.
- **Persistence and first paint:** stored language/theme must not flash the wrong direction or theme, and storage-disabled/private contexts must still render (storage accesses are guarded).
- **Accessibility and motion:** preserve keyboard-operable controls, visible focus, labels/ARIA state, modal behavior, skip link, reduced-motion behavior, and mobile safe-area layout. Confirm that optimization does not hide content if JS or an observer fails.
- **Content interactions:** test filtering, empty search state, pagination, dialogs/deep-linked IDs, contact `mailto:`, copy action, mobile menu, and 404 links if these paths are edited.
- **Static hosting:** no dependency on server rewrites, custom response headers, backend form service, or client framework should be introduced without an explicit deployment change.
- **Asset paths:** the 404 page uses `<base href="/">` to support root-hosted GitHub Pages and switches to relative paths for `file:`. Any path changes must retain working root deployment and local preview behavior.

## Applicable skills discovered

- `web-design-guidelines` at `C:/Users/Ehsan/.codex/skills/web-design-guidelines/SKILL.md`; its bundled `references/command.md` was read for this review. It checks accessibility, focus, forms, motion, typography, images, performance, navigation, touch, theme, and locale conventions.
- `frontend-design` at `C:/Users/Ehsan/.codex/skills/frontend-design/SKILL.md`; relevant if the task changes the visual design, with an emphasis on a distinctive direction grounded in the existing portfolio.
- `ui-ux-pro-max` at `C:/Users/Ehsan/.agents/skills/ui-ux-pro-max/SKILL.md`; supports targeted UX/accessibility and RTL review. No database search was run because this task is a baseline audit, not a visual redesign.
- `vercel-react-best-practices` at `C:/Users/Ehsan/.codex/skills/vercel-react-best-practices/SKILL.md` exists but is not applicable to this framework-free site.

## Validation status

The DevTools integration could not attach to its browser profile. An isolated headless Chrome run independently exercised HEAD and the working tree over local HTTP. The implementation report records those lab results, with Lighthouse and deployed-site verification tracked separately.

## Multilingual migration update

The original single-URL language model described above has been migrated: `/` and `/fa/` are independently addressable static documents generated from the existing bilingual data, with self-canonicals and reciprocal hreflang. The saved preference no longer overrides either URL. See the implementation report for checks and remaining production verification.
