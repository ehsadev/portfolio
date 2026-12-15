# Portfolio Optimization Implementation

The comparison uses the original clean `main` checkout at `bd32199` and the final working tree. The portfolio remains a static GitHub Pages site with the existing data-driven renderer.

## Changes and phase verification

| Area | Files | Changes and checks |
| --- | --- | --- |
| Baseline | `docs/optimization-audit.md` | Inventoried the stack, assets, language model, hosting constraints, priorities, and regression risks. |
| Performance | `index.html`, `assets/css/main.css`, `assets/js/app.js`, `assets/js/404.js` | Applied the portrait layout at first paint, shortened the hero stagger, batched fine-pointer card updates per frame, and curtailed background and reduced-motion decoration work. Chrome observed the existing prioritized WebP as the LCP element at both sizes. |
| SEO and content | `index.html`, `sitemap.xml`, `assets/js/data.js`, `assets/js/app.js`, `README.md` | Repaired the résumé and metadata image paths. Aligned the homepage title, description, canonical, Open Graph, and Twitter cards. Connected Person, ProfilePage, and WebSite in one JSON-LD graph. Listed the three independent projects, made their repositories directly linkable, and preserved the article summaries as unpublished drafts. |
| Accessibility | `index.html`, `404.html`, `assets/css/main.css`, `assets/js/app.js`, `assets/js/404.js` | Added focus handling for mobile navigation and visible focus for revealed controls, repaired fallback anchors, localized navigation labels, and improved 404 semantics and suggestions. Checked headless interaction states, viewport widths, document language and direction, and reduced motion. |
| Defensive frontend changes | `index.html`, `assets/js/app.js`, `assets/js/404.js` | Removed inline image event attributes, restricted data-driven URL schemes and icon names, and added a length limit to the 404 suggestion input. External new-tab links use `noopener noreferrer`. The app has no package manifest or package-managed browser dependencies. |
| Handoff | `docs/optimization-implementation.md`, `README.md` | Recorded local serving, editorial requirements, browser measurements, and verification limits. |

English is served at `/` and Persian at `/fa/`, each as a static HTML document with its own canonical URL, localized metadata, and reciprocal `en`, `fa`, and `x-default` hreflang links. The sitemap lists both canonical URLs and their alternates. The URL determines the language; the existing renderer saves that selection without overriding direct visits. `node scripts/generate-localized.js` reads the existing `assets/js/data.js` content model and regenerates static sections in both pages; run it after changing content or the English HTML shell. GitHub Pages serves `fa/index.html` directly, and page-relative asset paths work on the configured custom domain and when opening either HTML file directly.

The article model accepts a translated title, summary, author, category, tags, cover and alt text, verified date, published content or publication URL, project IDs, and reference links. Draft records stay in the data file. No Article schema or standalone article URLs are published. Static localized about, experience, project, skills, and contact sections are available before the bilingual renderer replaces them; unpublished draft articles remain excluded.

## Local Chrome comparison

HEAD and the working tree were served on separate local HTTP ports from the same process, with baseline files loaded in memory before timing. Isolated headless Chrome alternated the versions at mobile 390 × 844 and desktop 1440 × 900. JavaScript PerformanceObserver samples used a 1.4-second window across three unthrottled navigations per version and viewport. The median below is a local lab measurement. Layout shift values sum non-input shifts within the observation window; they are not independently calculated official session-window CLS. Browser caching and lazy-loading behavior varied across individual samples.

| Measurement | 390 px before → after | 1440 px before → after |
| --- | ---: | ---: |
| LCP median | 224 → 176 ms | 296 → 232 ms |
| Summed layout shift median | 0 → 0 | 0.456 → 0.012 |
| DOM elements | 655 → 598 | 655 → 598 |
| Resource request median | 14 → 14 | 22 → 17 |
| Encoded resource body median | 345,464 → 353,119 bytes | 386,111 → 385,052 bytes |

The mobile sample transferred 7,655 more encoded resource bytes. The sample includes the updated renderer and expanded content. Desktop loaded fewer resources within the observation window. The measurements do not establish which individual changes caused the timing differences.

## Verification

- **Static checks passed.** All four scripts passed `node --check`. Both HTML files passed local structure and landmark checks. Local links, active stylesheet asset paths, canonical metadata, sitemap XML, and JSON-LD asset paths and entity references passed checks. `git diff --check` passed. No build, lint, or automated test command is configured.
- **Chrome checks passed.** The 390 px and 1440 px layouts fit the tested viewports. The language switch set Persian RTL and English LTR. The theme button changed its pressed state. The mobile menu moved focus into its navigation and returned focus to the toggle on Escape. Project dialogs opened and closed. All three repository links were rendered, and the résumé used its corrected path. No page console errors or unexpected HTTP failures appeared during the sampled navigation and checks.
- **Fallback checks passed.** A nested missing route returned HTTP 404 on the local server with the custom page and working section targets. The reduced-motion setting disabled the hero animation. With scripts disabled, the three static repository links and email contact remained visible.
- **Verification limits.** The checks did not cover real-device behavior, screen-reader use, a complete WCAG contrast audit, a standards HTML checker, a dedicated Schema.org validator, Lighthouse scores, INP, or production analytics. DNS and network access did not allow verification of the deployed Pages redirects, response headers, cache policy, compression, external destinations, or GitHub repository contents. Project descriptions use the supplied scope. The existing WhatsApp URL was kept because a replacement could not be verified.

A source review identified three minor follow-ups: the portrait file is 832 × 892 pixels while its HTML dimensions specify 480 × 600, so its reserved aspect ratio differs from the image; a saved Persian preference is applied by the deferred renderer and may briefly show English on first paint; and the non-native dialog fallback removes the open attribute without firing the close handler that clears the scroll lock. These are source observations, not measured user-impact findings.

## Follow-up priorities

1. Recheck the live host and supplied external links when reachable. Measure mobile Lighthouse and field data where available.
2. Verify keyboard and screen-reader behavior and contrast across both languages and themes on real devices.
3. Add article URLs and structured data when full articles are published.
4. Evaluate the favicon and responsive portrait variants against real request traces and visual comparisons. Review the current hosting capabilities before changing caching or CSP.

## Follow-up fixes

The following work supersedes the three source observations listed above:

- **Portrait:** `index.html` now specifies the image's intrinsic dimensions, 832 × 892 pixels.
- **Language:** `index.html` reads the saved language before the stylesheet, applies the matching language and direction, and temporarily hides translatable hero text while Persian initialization is pending. `assets/js/app.js` marks successful translation; the early script clears the pending state and restores English direction and language if translation did not succeed.
- **Dialog:** `assets/js/app.js` centralizes dialog cleanup and restores the previous scroll-lock state. The fallback handles Escape and returns focus to the connected trigger; attribute observation also handles programmatic removal.

In isolated headless Chrome, native dialogs and a simulated fallback without `showModal()` or `close()` passed close-button, Escape, backdrop-click, programmatic-close, focus-return, and pre-existing scroll-lock checks. A partial API simulation with `close()` but no `showModal()` passed programmatic close and attribute-removal checks. No uncaught exceptions appeared in those checks; a native open/close console check showed no errors. `node --check assets/js/app.js` and `git diff --check -- assets/js/app.js` passed. These simulations do not replace testing in older browsers or with assistive technology.

With `app.js` delayed 1.4 seconds at 390 × 844, saved Persian set `fa`/RTL and hid the hero heading, intro, and role until translated text rendered; the page did not overflow. When `app.js` was deliberately failed, the pending state cleared and the English static hero became visible with `en`/LTR. Saved English and an invalid language preference resolved to `en`/LTR. At 1440 × 900 the portrait's declared and natural dimensions matched; the document width was 1425 pixels within the 1440-pixel viewport. The portrait was the observed LCP element at 240 ms in the delayed mobile run and 144 ms in the desktop run. These unthrottled local timings are not field measurements, and INP was not measured.

## Multilingual migration verification

Local checks parse both JSON-LD graphs and the sitemap, confirm self-canonicals and page languages, and resolve referenced local assets. The generator is idempotent and preserves unpublished drafts. A temporary loopback static server returned HTTP 200 for both routes, CSS, scripts, portrait, and résumé, and 404 for a nested missing path; its default 404 response does not reproduce the GitHub Pages custom 404 body. Live GitHub Pages routing, HTTPS redirects, crawler indexing, social previews, and external destinations require checks after deployment; no deployment was performed.

The language-specific first-paint and stored-preference observations in the earlier follow-up section describe the pre-migration implementation. They are superseded by the two static documents: each declares its own language and direction, and the URL takes precedence over saved language. Current local static checks also found valid contact anchors, local assets, fragment targets, CNAME, canonical and reciprocal alternate links, JSON-LD page URLs, and sitemap alternates; the generator produced identical files on a second run. Current browser verification remains outstanding: the available browser connection was locked, and an isolated browser could not be launched in this environment. Previous Chrome measurements above predate this migration and do not establish its current runtime behavior or LCP.

An independent source review also checked URL-authoritative language initialization, CTA nesting, draft exclusion, and structured-data relationships. Interactive language navigation, actual asset requests, desktop and mobile layouts, no-JavaScript rendering, console output, custom 404 behavior, and LCP on the migrated routes still need browser verification.

The localized pages use paths relative to their own directories for CSS, scripts, images, fonts, and résumé assets. The language switch retains canonical routes on HTTP and uses explicit HTML files for direct file previews. Browser verification of this path adjustment remains outstanding in this environment.
