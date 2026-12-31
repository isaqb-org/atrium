# Structure and rules of the site repository

Status: draft for `forgejo.isaqb.org/atrium/isaqb.org-site`, split from [repo-rules-claude.md](repo-rules-claude.md) on 2026-12-18.
Intended home: `AGENTS.md` (and the layout section of `README.md`) in the [site repository](https://forgejo.isaqb.org/atrium/isaqb.org-site) ([DT-039](../../wiki/domain-terms/DT-039-site-repository.md), [CON-002](../../wiki/constraints/CON-002-the-site-repository-is-hosted-on-isaqb-s-forgejo.md)).

The site is built with Astro ([DR-002](../../wiki/decisions/DR-002-build-the-isaqb-org-site-with-astro.md)) and hosted on iSAQB's infrastructure at Hetzner ([CON-004](../../wiki/constraints/CON-004-atrium-runs-on-isaqb-s-infrastructure-at-hetzner.md)). Requirements and architecture decisions stay in the public [Atrium repository](https://github.com/isaqb-org/atrium) ([GOAL-007](../../wiki/goals/GOAL-007-openness-of-code-and-architecture.md)).

The layout is called **isaqb-site-brand-2027**. Its history is explained elsewhere.

**Not final.** Decisions on deployment and operations follow soon, with the CTO and operations. Everything marked "to be settled" below is a working assumption, not a rule.

## Folder structure

Keep Astro's standard root layout (`src/` and `public/`) so Astro's defaults, IDE tooling and AI agents work out of the box.

Folders marked *(later)* are not needed for the first version. They are created when their feature is built.

```text
isaqb.org-site/
├── README.md                  how to run, build and check the site
├── AGENTS.md                  standing rules for humans and AI agents (this file)
├── Makefile                   entry points: dev, build, check, links
├── package.json               single dependency set (including @astrojs/check, typescript)
├── package-lock.json          committed lockfile
├── tsconfig.json              strict TypeScript config
├── astro.config.mjs           Astro config
├── .nvmrc                     supported Node version (22 in the prototype, to be confirmed)
│
├── content/                   WHAT the site says
│   ├── pages/<lang>/          one Markdown file per page, same file name in every language
│   ├── faq/<lang>/            one Markdown file per FAQ entry (FR-023)
│   ├── blog/<lang>/           blog posts (imported, pages later)
│   ├── news/<lang>/           news items (imported, pages later)
│   ├── literature/            recommended books (imported, not published for now)
│   ├── providers/             training provider profiles (first version here, long-term per DR-007)
│   ├── academic-partners/     academic partner profiles (first version here, long-term per DR-007)
│   ├── cert-bodies/           certification body profiles (FR-017)
│   ├── terminology/           (later) entries of the iSAQB terminology with search synonyms (DT-031, FR-006)
│   ├── curriculum-notes/      (later) editorial notes for curriculum versions (FR-009)
│   ├── languages.yml          active languages and their metadata (GOAL-005, DR-004)
│   ├── navigation.yml         menu structure using keys (labels live in ui/<lang>.yml)
│   ├── ui/<lang>.yml          interface labels, button texts and error messages
│   ├── redirects.yml          single source of all permanent redirects (ISS-017, FR-022)
│   ├── downloads.yml          (later) catalog of non-curriculum downloads (FR-021)
│   ├── files/                 (later) locally hosted PDFs (<topic>-<version>-<lang>.pdf, FR-021)
│   └── media/                 content images and logos
│
├── src/                       HOW it looks and behaves (standard Astro root)
│   ├── content.config.ts      points the collections at content/ and defines their strict schemas
│   ├── pages/                 Astro routes
│   ├── layouts/               page layouts of isaqb27
│   ├── components/            reusable UI components of isaqb27
│   ├── styles/                style sheets of isaqb27
│   ├── lib/                   data loaders, routing, search helpers
│   └── review/                helpers of the layout comparison (see rule 10)
├── public/                    brand assets, favicon, static files copied as-is
│
├── tools/                     scripts operating on content/ or dist/ (never on UI components)
│   ├── check-links.mjs        verifies internal links, fragments and assets in dist/
│   └── migration/             one-way importer from the snapshot of today's site (deleted after go-live)
├── deploy/                    what the deployment needs (Traefik routes the traffic, details to be settled)
├── tests/                     automated checks beyond links and types, e.g. keyboard use and no-JavaScript fallbacks (empty at first)
├── .forgejo/workflows/        CI build and checks on every PR
│
└── docs/                      how-to guides only (no copied requirements or decisions)
    ├── editing-content.md
    ├── content-model.md
    ├── working-with-astro.md  guide promised by DR-002
    └── brand-guide/           master of the brand guide, shown at isaqb.org/brand
```

## Standing rules

1. **Content has no code, layout has no visitor-facing text.** Editors ([DT-033](../../wiki/domain-terms/DT-033-content-contributor.md)) can change existing visitor-facing text, labels and error messages inside `content/` without editing `src/`. Reject inline scripts, event handlers and unsafe links in Markdown. Developers still add new FAQ topics ([FR-023](../../wiki/functional-requirements/FR-023-answer-frequent-questions-on-pages-of-their-own.md)).
2. **Strict content contract.** `src/content.config.ts` defines all allowed fields with strict schemas (reject unknown fields so typos fail the build with file, field and reason). Check unique routes, cross-record references and media targets. `docs/content-model.md` explains the fields for editors.
3. **Two i18n patterns.**
   - Pages, FAQ, blog and news: one folder per language, and the same file name in each. Example: `pages/en/exam-tips.md` and `pages/de/exam-tips.md` are the same page in English and German. The file name is also the address in every language: `/en/exam-tips/` and `/de/exam-tips/` ([DR-008](../../wiki/decisions/DR-008-keep-addresses-in-english-in-every-language.md)).
   - Entity records (`providers`, `academic-partners`, `cert-bodies`, `terminology`) use one file per entity, with shared fields once. How descriptions in several languages are held follows the answer to [ISS-024](../../wiki/issues/ISS-024-how-does-ldap-hold-descriptions-in-several-languages.md); until then a profile carries the description it has today.
   - `navigation.yml` stores keys only. Translated labels live in `content/ui/<lang>.yml`. Active languages live in `content/languages.yml`.
4. **Media and downloads hygiene.** Content images in `content/media/` flow through Astro's asset pipeline. Locally hosted documents live in `content/files/` using `<topic>-<version>-<lang>.pdf` ([FR-021](../../wiki/functional-requirements/FR-021-offer-a-downloads-page-for-documents.md)); the build publishes them into the output. Nothing is copied into `public/` or any other tracked folder. Curricula and other files on [public.isaqb.org](../../wiki/external-interfaces/EIF-001-public-isaqb-org.md) are linked, never copied ([FR-009](../../wiki/functional-requirements/FR-009-offer-a-page-per-curriculum-version.md)).
5. **Tools stay independent of the design.** Scripts in `tools/` operate on `content/` or on built HTML in `dist/`, never by importing components or parsing rendered prose for structured data.
6. **Commit sources, never build artifacts.** Commit `package-lock.json`, reviewed content and approved source media. Never commit `dist/`, `.astro/`, archives (`.zip`), caches or copied assets. A clean build leaves tracked files unchanged.
7. **One source for redirects.** Maintain all permanent redirects in `content/redirects.yml`. The build generates the redirects configuration from it. Its format and how it reaches the web server are to be settled with the CTO and operations ([CON-004](../../wiki/constraints/CON-004-atrium-runs-on-isaqb-s-infrastructure-at-hetzner.md)). Never rely on Astro's static HTML meta-refresh redirects for production URLs.
8. **Reviews follow responsibility.**
   - Binding editorial content in `content/` requires an independent content reviewer ([DT-006](../../wiki/domain-terms/DT-006-reviewer.md)).
   - Changes in `src/`, `public/`, `tools/`, `deploy/`, `.forgejo/`, root config, dependencies, `content/redirects.yml` and `content/languages.yml` require a site maintainer.
   - Mixed pull requests require both approvals.
   - Self-service profiles follow [DR-006](../../wiki/decisions/DR-006-publish-profile-changes-without-review.md) and [DR-007](../../wiki/decisions/DR-007-store-profiles-as-files-in-a-profile-repository-of-their-own.md). Certification body updates follow [FR-019](../../wiki/functional-requirements/FR-019-maintain-the-certification-body-profiles.md).
   - How Forgejo enforces this is to be settled; until then it is a convention.
9. **Clear boundary with Atrium.** Requirements and decisions live in the public Atrium repository, never copied into `docs/`. Links from `docs/` to Atrium use public GitHub URLs, never `atrium-sandbox/` or `sys42/spec/raw/` ([conventions.md](../../../custom/conventions.md)). Feature PRs link to the Atrium requirement URL they implement. Site builds work without fetching Atrium.
10. **The layout comparison is temporary and marked.** While the versions of isaqb27 are compared, the comparison lives in three places: its helpers in `src/review/`, its routes in `src/pages/` (one folder per version, plus the dashboard and the side-by-side page), and the option switches inside the isaqb27 layouts and styles. Each of these is marked in the code so it can be found. Removing the comparison is a task of its own, not one deletion ([checklist](migration-and-launch-checklist.md), Phase 1).
11. **Imported content is not published by default.** A content type is published only when it has a route. `content/literature/` has none for now.
