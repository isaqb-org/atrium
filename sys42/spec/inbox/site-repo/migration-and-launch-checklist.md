# Site repository migration and launch checklist

Status: draft checklist, split from [repo-rules-claude.md](repo-rules-claude.md) on 2026-12-18, corrected after a check against the prototype and the wiki on 2026-12-18.
Companion to [site-repo-rules.md](site-repo-rules.md).

**Not final.** Decisions on deployment and operations follow soon, with the CTO and operations. Items marked "to be settled" are working assumptions.

The layout is called **isaqb27**. It has two versions under comparison, wave and chevron. In the sandbox prototype its folder and routes still carry the working name `a-warm`.

## Guiding decisions

1. **First version (v0):** move the layout comparison site from [atrium-sandbox/layout/proposals/](../../../../atrium-sandbox/layout/proposals/README.md) (both versions of isaqb27 and the options panel) to [forgejo.isaqb.org/atrium/isaqb.org-site](https://forgejo.isaqb.org/atrium/isaqb.org-site) to demo the designs and test the Hetzner pipeline ([CON-004](../../wiki/constraints/CON-004-atrium-runs-on-isaqb-s-infrastructure-at-hetzner.md)).
2. **The migration is one-way.** The capture scripts build a snapshot of today's WordPress site; the importer in `tools/migration/` turns the snapshot into files in `content/`. WordPress is retired after the final import. No conflict-merging importer.
3. **Content in `content/` is edited from the first version on.** Proposal, to be confirmed: the importer remembers what it wrote. On a later run it overwrites only files nobody has changed since, and lists the changed ones instead of overwriting them.
4. **Profiles in v0:** training provider and academic partner profiles start in `content/` for v0, with the fields today's public profile shows. Long-term home is confirmed with CTO/Gerrit ([DR-007](../../wiki/decisions/DR-007-store-profiles-as-files-in-a-profile-repository-of-their-own.md)).
5. **Languages:** English and German at launch ([GOAL-005](../../wiki/goals/GOAL-005-multilingual-platform.md)). The German content is fetched as soon as possible. Spanish and French follow later and are not tested now.
6. **Literature:** the importer may read the recommended books of today's site. They are not published for now.
7. **Redirects:** the build generates the redirects configuration from `content/redirects.yml`. How it is handled on the server is discussed with the CTO and operations.
8. **Web server:** Traefik, not nginx. Details to be settled.
9. **Brand guide:** stays in Atrium for now. A versioned reference copy goes into Forgejo `docs/brand-guide/` when the site goes productive.

---

## Phase 0: Move to Forgejo and test on Hetzner (v0)

Goal: a working, reproducible Astro build on Forgejo serving the layout comparison demo on Hetzner.

### Handover and repository setup
- [ ] Commit all untracked prototype files in [atrium-sandbox/layout/proposals/](../../../../atrium-sandbox/layout/proposals/README.md) so the source baseline is reproducible. Keep `dist/` and `isaqb-prototype.zip` out of public Atrium.
- [ ] Inspect what currently exists in `forgejo.isaqb.org/atrium/isaqb.org-site`. Land the initial import on a branch and review the diff before replacing anything.
- [ ] Adopt the root Astro layout from [site-repo-rules.md](site-repo-rules.md) (`src/`, `public/`, `content/`, `tools/`, `deploy/`, `docs/`).
- [ ] Rename the design to isaqb27 in folders, routes and texts: `src/variants/a-warm/` becomes `src/layouts/`, `src/components/` and `src/styles/`; the routes become `/isaqb27-wave/` and `/isaqb27-chevron/`.
- [ ] Put the comparison helpers in `src/review/` and mark the comparison routes and the option switches inside the design ([site-repo-rules.md](site-repo-rules.md), rule 10).
- [ ] Add `@astrojs/check` and `typescript` to `devDependencies`, commit `package-lock.json`, and pin Node in `.nvmrc` (the prototype builds with Node 22). Make `make check` and `make links` run non-interactively in CI.
- [ ] Copy [site-repo-rules.md](site-repo-rules.md) into the Forgejo repo as `AGENTS.md` (with public GitHub links to Atrium).

### Clean one-way content import
- [ ] Fetch the German site into the snapshot. Today the snapshot is English only. Content that exists only in German: [ISS-018](../../wiki/issues/ISS-018-what-happens-to-content-that-exists-only-in-german.md).
- [ ] Build the one-way importer in `tools/migration/` (snapshot to `content/`, see guiding decisions 2 and 3).
- [ ] Filter `existing-site-2612/assets/` before the first Forgejo commit: exclude rejected stock photos (patterns in [stock-photos.mjs](../../../../atrium-sandbox/layout/proposals/src/lib/stock-photos.mjs)) and exclude curriculum/glossary PDFs hosted on [public.isaqb.org](../../wiki/external-interfaces/EIF-001-public-isaqb-org.md) ([FR-009](../../wiki/functional-requirements/FR-009-offer-a-page-per-curriculum-version.md), [FR-021](../../wiki/functional-requirements/FR-021-offer-a-downloads-page-for-documents.md)).
- [ ] Import for providers and academic partners the fields today's public profile shows: name, description, logo and its alternative text, address, locations, website, public contact email and phone, accredited trainings, formats ([DR-005](../../wiki/decisions/DR-005-split-profile-data-between-ldap-and-atrium.md)). Leave out WordPress bookkeeping fields and never commit raw exports. Who confirms this field list is an open point.
- [ ] Import the recommended books into `content/literature/` without a route, so they are not published.
- [ ] Move hardcoded prototype texts into `content/`: hub page drafts, split FAQ (one file per question, [FR-023](../../wiki/functional-requirements/FR-023-answer-frequent-questions-on-pages-of-their-own.md)), `navigation.yml` keys, `ui/<lang>.yml`, `languages.yml` (out of [languages.ts](../../../../atrium-sandbox/layout/proposals/src/variants/a-warm/parts/languages.ts)).
- [ ] Stop copying assets into `public/assets/` via [sync-assets.mjs](../../../../atrium-sandbox/layout/proposals/scripts/sync-assets.mjs). Read content from inside the repo.
- [ ] Switch `src/content.config.ts` schemas from `.passthrough()` to strict validation.
- [ ] Find and fix the links to `#downloads`: the built prototype has 44 links to a `#downloads` anchor on the dashboard that does not exist. Where they come from is not located yet. Extend `tools/check-links.mjs` to check fragment IDs; today it ignores them.
- [ ] Move credit point numbers into structured data instead of parsing English Markdown in [site.ts](../../../../atrium-sandbox/layout/proposals/src/lib/site.ts).

### Verify v0 on Hetzner
- [ ] Settle with the CTO and operations ([STK-009](../../wiki/stakeholders/STK-009-is-wg.md)) how Forgejo CI builds and deploys to Hetzner: Forgejo Actions runners, container or static artifact, what serves the files behind Traefik, and how the generated redirects configuration is applied.
- [ ] Replace the prototype's [nginx.conf](../../../../atrium-sandbox/layout/proposals/nginx.conf) and Dockerfile in `deploy/` by what that setup needs.
- [ ] Build from a fresh Forgejo checkout, deploy the demo to Hetzner, and verify both versions of isaqb27 and the options panel.
- [ ] Keep the demo out of search engines: the prototype sends `noindex, nofollow` through its nginx.conf, so the new setup has to send it another way.
- [ ] Freeze `atrium-sandbox/layout/proposals/` once Forgejo is live.

---

## Phase 1: Production launch on `www.isaqb.org` (v1)

Goal: cut over from WordPress to Astro on Hetzner in English and German.

### Final migration and WordPress retirement
- [ ] Run the final one-way import (guiding decision 3), verify the diff and the list of files it did not overwrite, retire WordPress, and delete `tools/migration/`.
- [ ] Complete and review English and German content, navigation and UI labels.

### Strip demo artifacts
- [ ] Remove the comparison in all three places: `src/review/`, the comparison routes (`/isaqb27-wave/`, `/isaqb27-chevron/`, `/compare/`, dashboard) and the option switches inside the isaqb27 layouts and styles. Remove the Netlify `pack` tooling.
- [ ] Remove the unused font packages from `package.json`. Today 8 of the 10 are unused; only Montserrat and Source Sans 3 are imported.
- [ ] Separate `demo` vs. `prod` build targets: remove the blanket `Disallow: /` from [public/robots.txt](../../../../atrium-sandbox/layout/proposals/public/robots.txt) and the `X-Robots-Tag: noindex, nofollow` header (in the prototype in [public/_headers](../../../../atrium-sandbox/layout/proposals/public/_headers) and nginx.conf).
- [ ] Verify production output contains sitemap and search index, and zero comparison routes, option scripts, drafts or sample data.

### Production URLs, redirects and data feeds
- [ ] Apply `/en/` and `/de/` URL prefixes plus `/` to `/en/` redirect ([DR-004](../../wiki/decisions/DR-004-give-every-language-its-own-address-prefix-including-english.md)).
- [ ] Complete `content/redirects.yml` ([ISS-017](../../wiki/issues/ISS-017-which-redirects-does-the-relaunch-need-and-which-requirement.md), [FR-022](../../wiki/functional-requirements/FR-022-keep-today-s-download-links-working.md)), generate the redirects configuration, and test status codes (301) and destinations on the server.
- [ ] Wire live data sources settled for launch:
  - Profiles according to the CTO decision on [DR-007](../../wiki/decisions/DR-007-store-profiles-as-files-in-a-profile-repository-of-their-own.md), with shared schema validation so invalid profile data never breaks the build ([QR-008](../../wiki/quality-requirements/QR-008-profile-data-never-breaks-the-site-build.md), [QR-005](../../wiki/quality-requirements/QR-005-the-public-site-works-without-the-admin-app.md)).
  - Training dates from DIWAN ([ISS-013](../../wiki/issues/ISS-013-how-does-atrium-get-the-training-data-from-diwan.md)).
  - Curriculum release metadata from GitHub ([EIF-009](../../wiki/external-interfaces/EIF-009-curriculum-repositories.md), [FR-009](../../wiki/functional-requirements/FR-009-offer-a-page-per-curriculum-version.md)) with an offline test fixture.
  - Public glossary ([DT-031](../../wiki/domain-terms/DT-031-public-glossary.md), [FR-006](../../wiki/functional-requirements/FR-006-find-a-term-by-synonym.md)) and downloads catalog ([FR-021](../../wiki/functional-requirements/FR-021-offer-a-downloads-page-for-documents.md)). The glossary has no source in the snapshot; the editorial team writes it.

### Launch quality checks and docs
- [ ] Verify core tasks by keyboard alone ([QR-003](../../wiki/quality-requirements/QR-003-every-core-task-by-keyboard-alone.md)) and no-JS fallbacks including site search ([QR-002](../../wiki/quality-requirements/QR-002-every-javascript-feature-has-a-fallback.md)).
- [ ] Run page quality checks ([GOAL-006](../../wiki/goals/GOAL-006-technical-excellence-of-the-running-site.md)) and verify one single release package is tested, deployed and rollback-tested on Hetzner.
- [ ] Add versioned brand guide reference to `docs/brand-guide/` (one master owner) and finish `docs/working-with-astro.md` ([DR-002](../../wiki/decisions/DR-002-build-the-isaqb-org-site-with-astro.md)).

---

## Phase 2: Later (explicitly deferred, do not test now)

- Additional languages: Spanish and French, then Italian and Dutch as candidates, and regional variants ([GOAL-005](../../wiki/goals/GOAL-005-multilingual-platform.md)). Test adding a new language via `content/languages.yml` + translations only when a third language is scheduled.
- Automated translation staleness tracking ([ISS-020](../../wiki/issues/ISS-020-how-do-editors-notice-outdated-translations.md)) once editorial volume justifies it.
- Publishing the recommended books, if at all.

---

## Open points to settle

| Topic | Owner | Reference |
|---|---|---|
| Confirm separate profile repository vs. site repository | CTO / Gerrit | [DR-007](../../wiki/decisions/DR-007-store-profiles-as-files-in-a-profile-repository-of-their-own.md), [QR-006](../../wiki/quality-requirements/QR-006-a-profile-change-is-public-within-one-hour.md) |
| Forgejo Actions runners, deploy mechanism behind Traefik, rollback | CTO and operations ([STK-009](../../wiki/stakeholders/STK-009-is-wg.md)) | [CON-004](../../wiki/constraints/CON-004-atrium-runs-on-isaqb-s-infrastructure-at-hetzner.md), [EIF-007](../../wiki/external-interfaces/EIF-007-forgejo.md) |
| Format of the generated redirects configuration and how the server applies it | CTO and operations | [ISS-017](../../wiki/issues/ISS-017-which-redirects-does-the-relaunch-need-and-which-requirement.md), [CON-004](../../wiki/constraints/CON-004-atrium-runs-on-isaqb-s-infrastructure-at-hetzner.md) |
| Importer on a later run: overwrite only unchanged files (guiding decision 3) | Product owner | [DT-033](../../wiki/domain-terms/DT-033-content-contributor.md) |
| Field list of the profiles imported for v0 | Product owner, CTO / Gerrit | [DR-005](../../wiki/decisions/DR-005-split-profile-data-between-ldap-and-atrium.md) |
| CODEOWNERS enforcement on mixed PRs and editor PR workflow | Site maintainers / operations | [CON-002](../../wiki/constraints/CON-002-the-site-repository-is-hosted-on-isaqb-s-forgejo.md), [DT-033](../../wiki/domain-terms/DT-033-content-contributor.md) |
| Translated slugs and cross-language link target policy | Product owner | [ISS-016](../../wiki/issues/ISS-016-are-the-addresses-of-translated-pages-in-english-or-translat.md), [ISS-023](../../wiki/issues/ISS-023-which-language-version-does-a-link-point-to.md) |
| When the comparison is removed after layout sign-off | Product owner | [site-repo-rules.md](site-repo-rules.md), rule 10 |
