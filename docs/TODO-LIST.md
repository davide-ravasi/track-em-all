# Track'em All - Todo List

This document tracks all pending tasks and improvements for the Track'em All application.

**Last Updated:** 2026-12-08

**How to organize:** See **[TODO-ORGANIZATION.md](./TODO-ORGANIZATION.md)** for suggested phases, quick wins, batching by theme, and “what’s next” ideas.

---

## 🔄 In Progress

**Toastify out of sync shell** — PR aperta **[#136](https://github.com/davide-ravasi/track-em-all/pull/136)** (`feat/lazy-load-toast`, 07/12). Non mergiare subito: ripasso diff + poi `npm run analyze`.

- [x] `ToastHost` + `React.lazy` / `Suspense` in `App` (niente `ToastContainer` statico)
- [x] `useToast` / `useFavorite`: `import('react-toastify')` dinamico
- [x] CSS toastify via `ToastHost` (+ dynamic in `useToast`)
- [ ] **Prox sessione:** rileggere diff #136 (imparare) → merge
- [ ] **Poi:** `npm run analyze` e confrontare entry vs baseline ~390 kB (chunk toast atteso)
- [ ] Nota già nota: `ToastHost` montato subito in `App` → chunk toast arriva presto; “solo al primo toast” = altro pezzo

*(Altri prox: FA on-demand · Devtools solo `import.meta.env.DEV` · sitemap path episode · SSR later · UI = later.)*

---

## 📌 Follow-up auth / RQ (non in corso)

- [x] Cleanup minore: onError duplicato add/remove in `UseFavorite` → `onFavoriteError` (`dae8397`, 2026-09-28)
- [x] `Login.jsx` → **`Login.tsx`** mergiato **#131** (2026-09-22) — `fulfilled(payload, requestId, arg)` · `response.data`
- [x] `Register.jsx` → **`Register.tsx`** mergiato **#132** (2026-09-28) — stesso pattern Login
- [ ] (Optional) `setFavorites` / `setSession` sync al posto di `.fulfilled` manuale; poi meno Redux su user/favorites
- [ ] **Ripasso:** RTK + TypeScript (`createAsyncThunk` A/B/C, `.fulfilled`, payload vs arg) — voce in cerebro backlog ripasso

---

## 🎯 Suggested priority (what to do next)

Use this order if you want a single sequence. Details are in [TODO-ORGANIZATION.md](./TODO-ORGANIZATION.md).

| Priority | Area                         | What to do                                                             | Why                                                                                                                |
| -------- | ---------------------------- | ---------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| **1**    | **Security**                 | ~~HTTP hardening, server env, JWT expiry~~ ✓ ([archive](./TODO-LIST-ARCHIVE.md)). **Next:** favorites hardening → response minimization → logging / `npm audit`. | |
| **2**    | **Firebase**                 | Done (removed). Follow-ups: see **Security → Cleanup** and [archive](./TODO-LIST-ARCHIVE.md). | —                                                                                                                  |
| **3**    | **DevEx / CI**               | Core tooling + CI unified (see [archive](./TODO-LIST-ARCHIVE.md)). Optional: `prettier --check` in CI, lint-staged. | Build on Netlify.                                                                                                  |
| **4**    | **Testing**                  | Smoke ok (Episode cold-link ✓ #135). | Playwright **1.65** (#134) per Ubuntu 26.04. |
| **5**    | **Performance**              | ~~Visualizer~~ ✓ · ~~route lazy~~ ✓ · **toastify lazy** PR **#136** (aperta). **Prox:** ripasso diff → merge → `npm run analyze`. Poi FA shell / Devtools DEV. | Entry ~390 kB post-route-lazy; misurare di nuovo dopo #136. |
| **6**    | **PWA polish**               | Maskable icons, optional update/offline/install prompts                | Improves install experience; not blocking.                                                                         |
| **7**    | **SEO**                      | ~~Helmet + JSON-LD~~ ✓ · ~~robots/sitemap~~ ✓ · ~~Episode deep-link~~ ✓ **#135**. **Prox opz.:** sitemap path episode. **Later:** SSR/prerender. | |
| **8**    | **Routing / deps**           | React Router v6 evaluation, then dependency upgrades                   | Plan as a dedicated change; do after security and testing.                                                         |
| **9**    | **Polish / later**           | Reusable loader/error, headless kit, form CSS, README · **+ UI design review** (sezione sotto) | When foundation is solid; improves maintainability.                                                                |
| **—**    | **Cursor Skills**            | Add project **Skills** (`SKILL.md`) for repeatable agent workflows   | Same steps every time (tests, CI, deploy); complements `.cursor/rules`. See **Developer Experience → Cursor Skills**. |
| **—**    | **Data fetching (parallel)** | ~~Core RQ~~ ✓ · ~~auth `useMutation`~~ ✓ (#128–#130) · ~~Login/Register TS~~ ✓ (#131–#132). Optional: `setSession`. | Remaining items in **Data fetching / API** below.                                                                  |

**Quick wins when you have little time:** title ~50–60 char, one more smoke test, or `prettier --check` in CI.

---

## 📱 PWA (Progressive Web App)

### Icons & Manifest

- [ ] **Verify and add maskable icons for Android adaptive icons**
  - [ ] Research maskable icon requirements (safe zone, padding)
  - [ ] Create maskable versions of icons (192x192, 512x512)
  - [ ] Add maskable icons to manifest with `purpose: "maskable"` or `purpose: "any maskable"`
  - [ ] Test adaptive icon behavior on Android devices
  - [ ] Verify icons display correctly in different Android launcher shapes
- [ ] **Icon improvements (low priority)**
  - [ ] Fix Safari icon background: Create new `apple-touch-icon.png` with black background baked into image (iOS uses white by default, need to design icon with black background)
  - [ ] Improve icon resolution for mobile home screens (currently low resolution)

### Optional Enhancements

- [ ] Add custom update notification (change from `autoUpdate` to `prompt`)
- [ ] Add offline indicator component
- [ ] Add "Install App" prompt for first-time users
- [ ] Configure caching strategies for API calls

---

## 🔍 SEO (Search Engine Optimization)

### Meta Tags & Structured Data

- [x] Review and optimize existing meta tags in `index.html` (28/09–05/10 · opengraph.to **53→64→87→89**)
  - [x] Verify title tag is descriptive and unique
  - [x] Ensure meta description is compelling and under 160 characters
  - [x] Add Open Graph tags for social media sharing
    - [x] `og:title`
    - [x] `og:description`
    - [x] `og:image`
    - [x] `og:url`
    - [x] `og:type`
  - [x] Add Twitter Card tags
    - [x] `twitter:card`
    - [x] `twitter:title`
    - [x] `twitter:description`
    - [x] `twitter:image`
  - [x] `og:site_name`, `og:locale`, `link rel="canonical"` (2026-09-30)
  - [x] Asset OG **1200×630** → `og-image.png` + width/height/alt · Twitter image/alt · deploy · opengraph.to **87** (2026-10-05)
  - [x] Title ~50–60 char (2026-10-05) — allineato anche `og:title`; opz. allineare `twitter:title`
  - [ ] Review `twitter:site` se account X reale
  - [ ] **Ignora** “Missing H1” di opengraph.to su shell SPA — H1 è in React
  - [ ] (Later) JSON-LD Website (home) · SVG favicon — tips tool
- [x] JSON-LD per-page via Helmet (26/10) — Show `TVSeries` · Episode `TVEpisode` · Person `Person` (campi schema.org + spread opzionali)
  - [ ] Organization/Website schema (home)
  - [ ] BreadcrumbList schema (if applicable)
  - [ ] **Nota Rich Results / crawler (26/10):** test Google su URL prod → “niente” / shell home. Atteso: HTML iniziale = SPA senza LD; Helmet dopo JS. Validare in **Elements** post-load finché non c’è SSR.
  - [ ] (Later) **SSR/prerender** — serve per OG share + Rich Results affidabili su show/person/episode
  - [x] Episode: fetch by URL params (30/11, `feat/fetch-episode-data-by-url-route`) — deep link senza `location.state`. Route: `/show/:showId/season/:season_number/episode/:episode_number`. Polish ✓: LD series url-only · `episodeError` in alert · smoke cold-link. **Prox:** PR + merge

### Content & URLs

- [ ] Review URL structure for SEO friendliness
  - [ ] Ensure URLs are descriptive and readable
  - [ ] Verify proper use of slugs
- [x] Add canonical URL on homepage (`index.html`, 2026-09-30) — per-route canonical con Helmet più avanti
- [x] **ShowPage Helmet** (2026-10-05) — `react-helmet-async` + `HelmetProvider` in `App`; title/description/og dinamici; overview truncata ~160; fallback title/image
  - [x] **Dedupe meta** — `data-rh="true"` su description / og:title|type|image|url|description (12/10). Audit show: 1× ciascuno, valori show.
  - [x] ShowPage: Twitter Card mirror + `link rel="canonical"` per-show (12/10) — `data-rh` su canonical + twitter rewrite; `twitter:site` resta fisso; URL da `VITE_WEBSITE_BASE_URL`
  - [x] Helmet su Episode (12/10) — Twitter/canonical + fallback meta SxxExx · name
  - [x] **Fix Episode canonical/og:url** (storico) → poi **30/11** canonical = `/show/{showId}/season/{n}/episode/{n}` (params reali TMDB)
  - [x] Helmet su Person — stesso set Show/Episode; bio truncata; og da `profile_path`
- [x] Dynamic meta tags Show / Episode / Person (Helmet) — chiuso lato client (26/10)
  - [x] Use React Helmet — *document head*, non Express `helmet` HTTP
  - [x] Unique titles/descriptions/OG per Show, Episode, Person
  - [ ] Add page-specific Open Graph images dove manca (oltre backdrop/still/profile)

### Technical SEO

- [x] Verify `robots.txt` is properly configured (`public/robots.txt`, `2a08210`)
- [x] Create `sitemap.xml` (`public/sitemap.xml`, `2a08210`) — submit to Search Console when ready
  - [x] Include important static pages (home / about / login / register / favorites listing entry points as listed in file)
  - [ ] (Optional) Expand with dynamic show/person URLs if/when crawl strategy needs it
- [ ] Ensure proper heading hierarchy (H1, H2, H3) on all pages
- [ ] Add alt text to all images
- [ ] Optimize page load speed (covered in Performance section)
- [ ] Ensure mobile-friendliness (verify responsive design)

### Analytics & Monitoring

- [ ] Set up Google Search Console
- [ ] Set up Google Analytics (if not already done)
- [ ] Monitor search performance and indexing status

---

## 🔒 Security Hardening

### Frontend auth forms (`Login` / `Register`)

Completed items: **[TODO-LIST-ARCHIVE.md — Security / Auth forms & API validation](./TODO-LIST-ARCHIVE.md#security--auth-forms--api-validation-2026-04-08)**.

**Still open (optional / later):**

- [ ] **Optional:** password strength meter (e.g. [zxcvbn](https://github.com/dropbox/zxcvbn))
- [ ] **Optional:** design-system refactor for inputs, buttons, and a11y

### Backend Security (learning path — your order)

**Done (archived):** auth validation + API errors — [2026-04-08](./TODO-LIST-ARCHIVE.md#security--auth-forms--api-validation-2026-04-08); rate limit, body limits, CORS, Helmet + Netlify CSP — [2026-06-03 HTTP](./TODO-LIST-ARCHIVE.md#backend-http-hardening-2026-06-03); **`MONGODB_URI` / `JWT_SECRET`** + env cleanup — [2026-06-03 env](./TODO-LIST-ARCHIVE.md#server-only-env-2026-06-03); **`JWT_EXPIRATION_TIME`** + fallback `1h` — [2026-06-03 JWT](./TODO-LIST-ARCHIVE.md#jwt-expiration-env-2026-06-03); **favorites response minimization** — [2026-06-03](./TODO-LIST-ARCHIVE.md#favorites-response-minimization-2026-06-03); **favorites routes hardening** — [2026-07-20](./TODO-LIST-ARCHIVE.md#favorites-routes-hardening-2026-07-20); **health check** — [2026-07-20](./TODO-LIST-ARCHIVE.md#health-check-2026-07-20); **logging & errors** — [2026-07-22](./TODO-LIST-ARCHIVE.md#logging--errors-2026-07-22); **dependency / driver hygiene** — [2026-07-22](./TODO-LIST-ARCHIVE.md#dependency--driver-hygiene-2026-07-22).

**Context:** [`functions/express.js`](../functions/express.js), [`netlify.toml`](../netlify.toml), [`functions/controllers/userController.js`](../functions/controllers/userController.js), [`.env.sample`](../.env.sample). **Wiki:** [`RATE-LIMITING-AND-CLIENT-IP.md`](./RATE-LIMITING-AND-CLIENT-IP.md); cerebro `nodejs/raw/`.

1. [x] **Deploy env** — `MONGODB_URI`, `JWT_SECRET`, `JWT_EXPIRATION_TIME` on Netlify (2026-06). Add `CORS_ALLOWED_ORIGINS` only if you need explicit cross-origin allowlist.

_Optional later: JWT refresh tokens; Bearer vs httpOnly cookies (+ CSRF)._

### Cleanup (post-Firebase)

Firebase removal is **done** — details in [TODO-LIST-ARCHIVE.md](./TODO-LIST-ARCHIVE.md).

- [x] Remove Firebase- and GraphQL-related env vars from `.env` / `.env.sample` (2026-06-03)
- [ ] (Later) When backend has watched-episodes API: restore "watched" feature in EpisodeCard and connect to backend

---

## 🧪 Testing

### Test Framework Decision

- [ ] Choose testing framework:
  - [ ] Keep Jest (current setup)
  - [ ] Migrate to Vitest (better Vite integration)
  - [ ] Decision criteria: performance, Vite integration, migration effort

### Playwright Smoke Tests

- [ ] Add smoke tests for other pages:
  - [x] Show page (`/show/:id`)
  - [x] Person page (`/person/:id`)
  - [x] Favorites page (`/favorites`) — guest→login + empty + seeded list (#124, 2026-09)
  - [x] Listing page (`/list/...`) — popular + Load more 20→40 (#126, 2026-09-07)
  - [x] Episode page — nav show→Pilot + shell + S01E01/air/overview + cast/photos (#127, 2026-09-07)
- [x] **Episode smoke cold-link (30/11):** `tests/episode.smoke.spec.ts` → `/show/1396/season/1/episode/1` (shell + Pilot + cast/photos)
- [x] Bump `@playwright/test` **1.65** (#134, 23/11) — fix CI Ubuntu 26.04 (`ubuntu-latest`)
- [ ] Verify Playwright HTML report upload in CI
- [ ] Improve test reliability and error messages
- [ ] **Try Playwright CLI (e.g. with goose)** for generating tests from natural language and compare with current workflow. Link: [Agentic Testing with Playwright CLI Skill (goose)](https://block.github.io/goose/docs/tutorials/playwright-skill/)

### Unit/Integration Tests

- [ ] Review existing Jest tests
- [ ] Add tests for critical user flows
- [ ] Add tests for auth slice
- [ ] Add tests for API utilities

---

## 📡 Data fetching / API

Core **React Query** migration is **done** — see [TODO-LIST-ARCHIVE.md](./TODO-LIST-ARCHIVE.md).

- [x] (Optional) HomePage search: replace manual `fetch` with `useQuery({ queryKey: ['search', searchTerm], enabled: !!searchTerm })` (2026-07-27); Context search removed — props only
- [x] (Follow-up) Same search term submit: no refetch while data is fresh (`staleTime` 5 min in `App.tsx`) — solved with `refetch()` when term unchanged (2026-07-28); note: cerebro `sources/react/raw/react-query-stale-time-and-refetch.md`
- [x] (Optional) ShowList "Load more": migrate to `useInfiniteQuery` — `getNextPageParam` da TMDB `total_pages`; niente `maxPages` (evita drop cache) (2026-08-07)
- [x] Auth **login** → `useMutation` (#128, 2026-09-11) — `mutationFn` + `onSuccess` → `dispatch(login.fulfilled)`; session/favorites restano in Redux
- [x] Auth **register** → `useMutation` (#129, 2026-09-14) — `registerUser` → `authService.register` (come login); `onSuccess` → `register.fulfilled` + redirect `/login`
- [x] Auth **favorites** add-remove → `useMutation` (#130, 2026-09-21) — `mutationFn` + `*.fulfilled(payload, requestId, arg)`; payload = `response.data` (serializable)
- [x] `Login.jsx` → `Login.tsx` mergiato **#131** (2026-09-22) — type-check `login.fulfilled` · `authService` → `response.data`
- [x] `Register.jsx` → `Register.tsx` mergiato **#132** (2026-09-28) — stesso pattern Login
- [ ] (Optional) Azione sync tipo `setSession` al posto di `login.fulfilled` manuale; review import inutili in `AuthContext` se `register` thunk non serve più

---

## ⚡ Performance

### Bundle Analysis

- [x] Install and run `vite-bundle-visualizer` (17/11) — `devDependency` + script `npm run analyze`
- [x] Analyze bundle size — production output: **one** JS chunk `build/assets/index-*.js` ≈ **402 kB** (+ CSS ≈ 22 kB)
- [x] Identify heavy modules (treemap, a occhio dopo `react-dom`)
- [x] Document findings (17/11)

**Findings (`npm run analyze`, 2026-11-17):**

- Un solo entry chunk: niente code splitting di route oggi; tutto (pagine + lib) nel first load.
- `#1` peso: `react-dom` — obbligatorio; **non** si risolve con `React.lazy` sulle pagine.
- Subito dopo (ordine a occhio, toastify ≈ helmet): `@fortawesome` · `react-toastify` · `react-helmet-async` — importati da shell/`App`, quindi nel bundle iniziale anche su Home “vuota”.
- Altri blocchi rilevanti: `@tanstack` (query-core) · `axios` · RTK / redux-persist · `react-router`.
- `src/` (pages + components) è **più piccolo** di `react-dom`: lazy route toglie pezzi di *app*, non il motore React.
- Nota: rettangolo `sass` nel treemap trattato come **rumore** del visualizer (Sass non risulta import runtime nell’app); non è un target di ottimizzazione.
- Dev note (fuori treemap, stesso filo): `ReactQueryDevtools` è importato sempre in `App.tsx` — da tenere solo in `import.meta.env.DEV` in un pass successivo (opz.).

### Code Splitting & Lazy Loading

- [x] Implement route-based code splitting (23/11) — `React.lazy` + `Suspense`/`Loader` su Show · Episode · Person · Listing · Favorites; Home/About/Login/Register eager
- [x] Re-run `npm run analyze` dopo lazy routes — entry ~390 kB (prima ~402); chunk es. ShowPage ~7 · Person ~3.6 · Episode ~3.4
- [x] Toastify: lazy `ToastHost` + dynamic `import()` in hooks — codice in **#136** (07/12, PR aperta; merge + analyze pending)
- [ ] **Re-run `npm run analyze` dopo merge #136** — documentare entry + chunk toast vs baseline ~390 kB
- [ ] Further cut initial bundle (FA ancora in shell / Header — altro giorno)
- [ ] (Opz.) Toast davvero on-demand: montare `ToastHost` solo al primo `toast.*` (oggi chunk parte subito perché host è in `App`)
- [ ] Lazy-load heavy components (solo se restano nel first chunk dopo le route)
- [ ] Lazy-load images (if applicable)
- [ ] (Opz.) `ReactQueryDevtools` solo se `import.meta.env.DEV`

### Performance Monitoring

- [ ] Set performance budgets/thresholds
- [ ] Monitor Lighthouse scores over time
- [ ] Address performance opportunities identified by Lighthouse

---

## 🛣️ Routing & Dependencies Modernization

### React Router Upgrade

- [ ] Evaluate React Router v6 migration
  - [ ] Review breaking changes from v5 to v6
  - [ ] Plan migration strategy
  - [ ] Update route definitions
  - [ ] Update navigation code
  - [ ] Test all routes after migration

### Dependency Audit

- **npm audit pass** (2025-02) — archived in [TODO-LIST-ARCHIVE.md](./TODO-LIST-ARCHIVE.md). Re-run `npm audit` periodically.
- [ ] Review and upgrade older dependencies
- [ ] Check for deprecated packages
- [ ] Update to latest stable versions where possible
- [ ] Document breaking changes

---

## 🎨 Developer Experience

### Code Quality Tools

Done items (ESLint, Prettier, Husky, integration) — see [TODO-LIST-ARCHIVE.md](./TODO-LIST-ARCHIVE.md).

- [ ] Document code style guidelines

### Cursor Skills (Agent)

- [ ] **Add Skills to the project** — Cursor Agent **Skills** (`SKILL.md`): document repeatable workflows (e.g. run Playwright locally/CI, Lighthouse, Netlify env, release checklist) so the assistant follows the same procedure. Options: repo folder (e.g. `.cursor/skills/` or `docs/skills/`) and/or user-level skills; link from project README or team onboarding if shared.

### CI/CD Improvements

Lint in CI, unified `main-workflow.yml`, BASE_URL job, caching, README badge, and “no duplicate Netlify build” decision — see [TODO-LIST-ARCHIVE.md](./TODO-LIST-ARCHIVE.md).

- [ ] Add test suite to CI pipeline
- [ ] Configure CI to run on all PRs

### Component Reusability

- [ ] **Create reusable component loader**
  - [ ] Design a flexible loader component that can be used across different contexts
  - [ ] Support different sizes (small, medium, large)
  - [ ] Support different variants (spinner, skeleton, overlay)
  - [ ] Replace manual loading state implementations in pages (PersonPage, EpisodePage, ShowPage, etc.)
  - [ ] Replace LoadingStateHOC with the new component loader pattern
  - [ ] Standardize loading states across the application
  - [ ] Improve code reusability and maintainability

- [ ] **Create reusable error component**
  - [ ] Design a flexible error component with proper ARIA attributes (`role="alert"`)
  - [ ] Support different error types (API errors, validation errors, network errors)
  - [ ] Include optional retry functionality
  - [ ] Replace repeated error state implementations across pages (PersonPage, EpisodePage, ShowPage, ShowList, ShowEpisodes, etc.)
  - [ ] Standardize error messaging and styling across the application
  - [ ] Ensure all error states are accessible to screen readers

- [ ] **Create reusable loading/error wrapper component**
  - [ ] Combine loading and error states into a single reusable component
  - [ ] Support conditional rendering based on loading/error/data states
  - [ ] Include proper ARIA attributes for accessibility
  - [ ] Replace repeated loading/error pattern across components
  - [ ] Standardize the loading/error/data flow pattern

### External component kit (headless)

- [ ] **Audit and add an external headless component kit**
  - [ ] Research headless/unstyled React component libraries (e.g. **Ariakit** ([ariakit.org](https://ariakit.org)) — smaller set; **Radix UI** — broader set; Headless UI, React Aria, etc.)
  - [ ] Compare breadth of components (Ariakit has fewer primitives; Radix and others offer more out of the box) and choose according to needs
  - [ ] Choose one without bundled CSS so the app can fully control look and feel (custom SCSS/CSS)
  - [ ] Evaluate: accessibility, bundle size, API design, maintenance, and fit with existing stack
  - [ ] Document choice and usage guidelines (which components to use from kit vs. custom)
  - [ ] Introduce gradually (e.g. replace one existing component as pilot) before wider adoption

### Pages / content

- [ ] **About page polish** (dopo Person smoke)
  - [x] Rename “Show Tracker” → Track'em All (2026-08-06) — `AboutPage.tsx` + PWA manifest in `vite.config.js` (`name` / `short_name` / `description`)
  - [x] Rewrite short copy (what it is, credits, TMDB attribution, repo link) (2026-08-07)
  - [x] Improve layout/typography to match other pages (2026-08-07)
  - [ ] Optional: smoke test About after copy is stable

### Styles / CSS

- [ ] **Reorganize form-related CSS**
  - [ ] Audit all form-related styles (Login.scss, Register.scss, SearchBar.scss, Search.scss, etc.)
  - [ ] Identify duplicated form patterns (inputs, labels, buttons, containers)
  - [ ] Decide approach: shared SCSS partial (e.g. `_forms.scss`), shared form component styles, or design tokens/variables for form elements
  - [ ] Consolidate and refactor form CSS to reduce duplication and improve maintainability
  - [ ] Document form style conventions for future forms

---

## 🎨 UI design review (consulente, non implementazione)

Una schermata per volta. Figma (o screenshot) prima, codice solo quando il frame è fermo. Token già decisi: sfondo `#2E2D3F`, accento `#67AEFC`, wordmark **Grand Hotel**.

- [ ] Passare le schermate principali a un consulente UI (screenshot allegato + prompt sotto)
- [ ] Applicare in Figma solo le modifiche accettate
- [ ] Implementare in codice solo a design fermo
- [ ] **Layers** (lavoro + track, da leggere): [layers.jamiemill.com](https://layers.jamiemill.com) — 7 strati di product design come skill AI (`npx skills add jamiemill/layers-skills`). Decisioni in markdown, non mockup. Ne riparliamo dopo la lettura; non installare come filo parallelo finché non c’è uno schermo concreto.
- [ ] **Lettura collegata (coda cerebro):** [Evil Martians — design system guardrails + AI](https://evilmartians.com/chronicles/ai-makes-design-system-guardrails-mandatory-this-framework-delivers-them) — utile prima/dopo consulente UI su token (`#2E2D3F`, `#67AEFC`, Grand Hotel).

Prompt da riusare (versione corta, senza Layers):

```text
Sei un consulente UI, non implementi codice.
App: Track'em All (catalogo serie TV). Token già decisi: sfondo #2E2D3F, accento #67AEFC, wordmark Grand Hotel.
Guarda questo screenshot. Dimmi solo:
1. i 3 problemi più gravi (gerarchia, contrasto, spacing, stati)
2. una modifica concreta per ciascuno
3. cosa NON cambiare
Niente mockup nuovi, niente stack tecnologico.
```

---

## ♿ Accessibility & Semantic HTML

**Milestone (2025-01):** broad accessibility pass completed — summary in [TODO-LIST-ARCHIVE.md](./TODO-LIST-ARCHIVE.md). Continue with manual keyboard and screen reader testing when possible.

### General Accessibility

- [ ] Test with screen readers
- [ ] Add keyboard navigation support
- [ ] Ensure proper focus management
- [ ] Test color contrast ratios

---

## 📚 Documentation

- [ ] Update main README with:
  - [ ] Current tech stack
  - [ ] Setup instructions
  - [ ] Development workflow
  - [ ] Testing instructions
  - [ ] Deployment process
- [x] **Netlify production URL** — README corrected to `https://trackem-all.netlify.app/` (2026-08-05). Old names without hyphen were a different/legacy project.
- [ ] **Netlify orphan sites (verify & clean up)**
  - [ ] Confirm ownership of `https://trackemall.netlify.app/` and `https://trackemalldev.netlify.app/` (still serving old CRA; not this repo’s current deploy)
  - [ ] If they belong to you / Chingu voyage: unpublish or delete the Netlify sites (or lock them) so bookmarks/mobile don’t open the wrong app
  - [ ] If access is lost: search Netlify teams / email for `trackemall`, or accept they stay as stale public demos
  - [ ] Double-check bookmarks, home-screen PWA, and external links point to `trackem-all`
- [ ] **Optional: rename Netlify site URL when available**
  - [ ] If `trackemall.netlify.app` (no hyphen) becomes free after orphan cleanup: Site settings → Domain management → Edit site name
  - [ ] Or attach a custom domain (e.g. own domain) instead of relying on `*.netlify.app`
  - [ ] After rename/custom domain: update README, CI `base_url` (`.github/workflows/main-workflow.yml`), `CORS_ALLOWED_ORIGINS` on Netlify, bookmarks / home-screen PWA
- [ ] Document environment variables
- [ ] Create contributing guidelines

---

## 📋 Completed work

See **[TODO-LIST-ARCHIVE.md](./TODO-LIST-ARCHIVE.md)** for the full log of finished tasks (Firebase, React Query, CI, tooling, accessibility milestone, etc.).

---

## 📝 Notes

- **Priority Order**: See **Suggested priority** section above; full phases in [TODO-ORGANIZATION.md](./TODO-ORGANIZATION.md).
- **DevEx sequence:** Core items completed — see [TODO-LIST-ARCHIVE.md](./TODO-LIST-ARCHIVE.md). Optional: `prettier --check` in CI, lint-staged, **Cursor Skills** (see DevEx → Cursor Skills). Build in CI remains N/A (Netlify).
- **Breaking Changes**: React Router v6 migration should be planned carefully.
- **Firebase**: Removed. EpisodeCard "watched" feature to be restored when backend has watched-episodes API.
- **Testing Strategy**: Consider Vitest for better Vite integration, but Jest is already working.
- **Netlify URLs (2026-08-05):** Canonical prod = `https://trackem-all.netlify.app/`. `trackemall` / `trackemalldev` (no hyphen) are orphan CRA sites from the old project — verify ownership and delete when possible (see Documentation).

---

## 🔗 Related Documents

- **[TODO-ORGANIZATION.md](./TODO-ORGANIZATION.md)** - How to prioritize and organize work (phases, quick wins, themes)
- **[TODO-LIST-ARCHIVE.md](./TODO-LIST-ARCHIVE.md)** - Log of completed todo items (archive)
- **[NPM-AUDIT-GUIDE.md](./NPM-AUDIT-GUIDE.md)** - Step-by-step guide to check and fix npm vulnerabilities (generic, any project)
- **[Features Roadmap](./FEATURES-ROADMAP.md)** - Future features and enhancements planned for the application
- **[PWA Setup Summary](./PWA-SETUP-SUMMARY.md)** - PWA configuration and setup details
- **[CRA to Vite Migration Plan](./REACT-TO-VITE-MIGRATION-PLAN.md)** - Migration documentation

## 🔗 Resources

- [Vite Documentation](https://vitejs.dev/)
- [vite-plugin-pwa Documentation](https://vite-pwa-org.netlify.app/)
- [Playwright Documentation](https://playwright.dev/)
- [Lighthouse CI Documentation](https://github.com/GoogleChrome/lighthouse-ci)
- [React Router v6 Migration Guide](https://reactrouter.com/en/main/upgrading/v5)
- [Web.dev PWA Checklist](https://web.dev/pwa-checklist/)
