# GlowForm Shopify Theme

GlowForm is a one-product DTC brand selling **Skin-Safe Protein**, a plant-based, dairy-free protein
powder (Cocoa Bean flavour, 21g protein). This repo is its Shopify storefront theme, built on
Shopify's Dawn 16.2.0 and optimized for one goal: **add to cart**. The homepage doubles as the
product page. It is a TCSS 490 extra-credit artifact built with Claude Code. **Scope:** the
theme only, not a launched store; store setup is documented as future work in `PLAN.md`.

- Roadmap and weekly deliverables: [`PLAN.md`](PLAN.md)
- Human learning / time log: [`LOG.md`](LOG.md)
- Session-by-session technical log: **Development log** at the bottom of this file
- Store setup, design tokens and copy rules: [`README.md`](README.md)
- Live preview (static snapshot with sample prices; cart and checkout need Shopify):
  https://claude.ai/artifact/36jn9VAwLArcEw8fQ6iEg6 (private: the owner shares it from its Share menu)

## Start of every session
1. Read the latest rows of the **Development log** (bottom of this file) and find the current week
   in `PLAN.md`. Work on that week's unchecked deliverables unless asked otherwise.
2. Start from the latest `main`, then run Theme Check to confirm a green baseline.
3. At the end of the session, add a row to the **Development log** (local timestamp, tool / AI
   model, focus, summary of what changed) and tick off items in `PLAN.md`. Don't edit past rows.

## Workflow
- Solo project. Never push to `main` directly: work on a branch, open a pull request, merge it only
  when the owner says so.
- The Theme Check GitHub Action (`.github/workflows/ci.yml`) runs on every push and PR and must pass.
- Shopify's GitHub integration commits theme-editor changes straight to `main`, so don't add branch
  rules that require pull requests or status checks on `main`.
- Dependabot checks GitHub Actions versions monthly. Its PRs are safe to merge when Theme Check is green.

## Commands
```bash
npx @shopify/cli theme check                               # must pass before every commit
npx @shopify/cli theme dev --store <store>.myshopify.com   # live preview (needs a store + login)
```
There is no build step or test suite: Shopify serves the Liquid, CSS and JS as they are.

## Stack
- Shopify Online Store 2.0 theme: Liquid, JSON templates, section groups. Base: Dawn 16.2.0.
- Plain CSS (`assets/gf-base.css`) and vanilla JS custom elements (`assets/gf.js`). No bundler.
- Fonts: DM Serif Display (headlines) and Plus Jakarta Sans (everything else), self-hosted woff2.
- Subscriptions: Shopify selling plans (Shopify Subscriptions app). Reviews: standard `reviews.*` metafields.

## Architecture
```text
assets/gf-base.css        All GlowForm styling; design tokens live in its :root block
assets/gf.js              Buy box sync, sticky add-to-cart bar, header CTA, gallery, sparkle burst
sections/gf-buy-box       Shared buy box (homepage hero + product page) and the sticky bar
sections/gf-*.liquid      Header, marquee, Science, comparison, Instant Add cards, Learn, FAQ, CTA,
                          article (Learn guide), footer
snippets/gf-offers        Purchase options rendered from live product data (cards or radios)
snippets/gf-money         Display price: small raised currency symbol, no trailing .00
templates/index.json      Homepage: buy box first (hero mode), then content sections
templates/product.json    Product page using the same buy box
templates/page.learn.json Learn guide ("Does whey protein cause acne?")
config/settings_schema    "GlowForm" theme settings: product, offer titles, subscription options
```
Dawn's own files are left close to upstream; every GlowForm file starts with `gf-`.

## Conventions
- **Colors:** use the `--gf-*` tokens in `assets/gf-base.css` only. Never hard-code hex elsewhere;
  derive tints with `color-mix()`. Brand blue `#6B9FD4`, gold `#F0C040` (gold is for the halo only).
- **Type:** headlines in DM Serif Display, all other text (prices included) in Plus Jakarta Sans.
- **Prices** always come from the Shopify product (never typed into copy). Display prices use the
  `gf-money` snippet; small text uses `money_without_trailing_zeros`.
- **Copy:** no em dashes in customer-facing text. Flavour name is "Cocoa Bean". Don't use salesy
  labels such as "Quick shop". Don't change formula facts, pricing or guarantee wording without the
  owner's approval. The comparison table has no "Fillers" row.
- **Trust:** no fake ratings, reviews or customer photos. Ratings show only from a real reviews app.
  The FDA disclaimer is printed on the product label, not shown on the site (manufacturer-confirmed).
- **Brand marks:** use the four-point brand sparkle and the sparkles-over-halo mark. No compass-style
  stars, no ring-style halos on bullets or radios.
- **Layout:** mobile first. No horizontal overflow from 320px up. The sticky bar must never cover
  purchase controls, the FAQ or the footer. Add to Cart is reachable on page load on every device.
- **Motion:** every animation stops under `prefers-reduced-motion`.
- **Docs:** when a session adds a feature or rule, update this file and `README.md` in the same commit.

## Secrets and spending
- No API keys or secrets are used by the theme; Shopify handles the cart, checkout and accounts.
- Never commit store passwords, Admin API tokens or personal email addresses.
- Ask the owner before anything that costs money (paid Shopify plan, paid apps, GitHub Pro).

## Testing status
- Theme Check passes locally and in GitHub Actions (0 errors; 9 warnings, all in unmodified Dawn files).
- Verified in a local Liquid render with sample data (not a Shopify emulator): no horizontal overflow
  at 320–1920px, no script errors, buy box / sticky bar / header CTA stay in sync, Add to Cart reachable
  on load at 1280x720 and up and on iPhone SE / 13 / Pro Max, Pixel 7 and iPad Mini.
- **Not yet tested on a real Shopify store:** cart drawer, checkout, selling plans, customer accounts,
  policy pages. No store exists yet.

## Known limitations
- No Shopify store yet, so `theme dev` and real previews aren't possible. Use the static preview link.
- GitHub Pages can't host a preview while the repo is private on a free plan.
- Cloud agent sessions can push branches and merge PRs but can't create or delete repos or branches.
- After a session restart the git remote may revert to the deleted `AshvirGuptar/glowform` repo.
  Fix it with `git remote set-url origin https://github.com/AshvirGuptar/glowform-theme`.
- The local preview tool (Liquid render plus a static export) lives outside the repo, in the session's
  scratch space.

## Development log

Add a row at the end of every session (newest at the bottom). Timestamps are local time (Pacific).

| Timestamp (LOCAL) | Tool / AI Model | Development Focus / Goal | Technical Intent & Summary |
| :--- | :--- | :--- | :--- |
| **2026-12-01 06:24PM** | Claude Code | Scaffolding + core theme | Forked Dawn 16.2.0 into a one-product theme. Built `gf-` sections (marquee, header, hero, quick-shop cards, Science, comparison, buy box with sticky bar, Learn, FAQ, CTA, disclaimer), `gf-offers` (offers from live product data incl. selling plans), `gf.js` (buy box sync, header "Add · $price"), Product/Organization/FAQPage JSON-LD. Converted the outlined logo PDF to inline SVG. Verified with theme-check and a local Liquid render + Playwright at 320–1920px; fixed mobile overflow (an escaping visually-hidden label, an inline custom element). |
| **2026-12-01 07:21PM** | Claude Code | Photography + responsive pass | Swapped AI lifestyle images for the owner's real photos (cropped a mockup with a "Whey Protein Isolate" label). Restyled the sticky bar to the mockup; audited 9 widths for overflow, tap targets and font sizes. Rewrote README and LICENSE (GlowForm notice plus Shopify's required Dawn licence) and removed Dawn's community files. Merged PR #1. |
| **2026-12-01 07:44PM** | Claude Code | Design spec + handoff doc | Rebuilt `gf-base.css` on design tokens (exact `#6B9FD4` / `#F0C040`, no hard-coded hex), switched fonts to DM Serif Display + Plus Jakarta Sans, applied the type scale, radii, containers and z-index layers. Applied handoff pricing ($44 / $54 / $99 / $125), the route-aware header CTA, 5 buy-box icons, no em dashes, softer price display (`gf-money`). Merged PR #2. |
| **2026-12-01 08:04PM** | Claude Code | Repo move + CI | Moved the full history (1,024 commits) from the public fork to the private `glowform-theme` repo. Fixed Theme Check ("Resource not accessible by integration") with `checks: write`; bumped `actions/checkout` to 7.0.1; set Dependabot to monthly. PRs #2 to #4 in the new repo. |
| **2026-12-01 09:34PM** | Claude Code | Content pages + policies | Removed the FDA box (on the label instead), restored untouched photos. Added the Learn guide (`gf-article`, `page.learn.json`, Article + FAQPage JSON-LD), a clean `gf-footer` resolving store, account and policy URLs, styled Shopify policy pages, opened-returns copy and a "Deliver every" selling-plan picker. Prepared paste-ready policy HTML. PRs #5 and #6. |
| **2026-12-01 09:48PM** | Claude Code | Label + brand details | Full Supplement Facts panel from the label (editable rows, % DV hidden behind a setting), customer-first guarantee copy, halo brand details (sparkle radio and bullets, halo-line backgrounds, GlowForm mark in the sticky bar, sparkle burst on confirmed add). Hero orbit tried and removed on feedback. PR #7. |
| **2026-12-01 10:00PM** | Claude Code | Conversion: buy box as hero | Homepage now opens on the buy box (`hero_mode`: headline H1 over product, price, plans, Add to Cart); measured Add to Cart on load at 1280x720 and up, and via the sticky bar from load on phones. Renamed "Quick shop" to "Instant Add" and the flavour to Cocoa Bean. PR #8. |
| **2026-12-03 06:00PM** | Claude Code | Documentation | Added `CLAUDE.md`, `PLAN.md` and `LOG.md` per the TCSS 490 documentation guide, using commit timestamps for the logs. Set the deadline (Dec 13, 2026, 11:59 PM Pacific) and scoped the project to the theme only; store launch steps moved to an out-of-scope list in `PLAN.md`. |
