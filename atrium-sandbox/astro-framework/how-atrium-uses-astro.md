# How Atrium uses Astro

From an architecture discussion in Codex chat on 2026-12-15. Prepared for team discussion on 2026-12-17.

**For discussion.** Which entries need their own pages? Can news and blog posts share a schema? How quickly must a cancellation in DIWAN reach every place that shows a training date?

## Decisions from the discussion

Atrium maintains training provider profiles. Providers edit their own profiles in Atrium and reviewers approve changes before publication. DIWAN supplies training dates. The draft [profile decision](../../sys42/spec/wiki/decisions/DR-003-keep-provider-and-academic-partner-profiles-in-atrium.md) also places academic partner profiles in Atrium.

Each module, such as IMPROVE, has exactly one curriculum. The responsible working group publishes it. Training providers design their trainings around it. Each scheduled run of a training is a training date.

Curricula are published automatically on [public.isaqb.org](https://public.isaqb.org/). The module page links directly to the corresponding anchor there. The exact link convention remains open.

**Point to reconcile with the wiki.** This proposal uses one module page and no separate Atrium curriculum collection or curriculum pages. The current draft of [FR-009](../../sys42/spec/wiki/functional-requirements/FR-009-offer-a-page-per-curriculum-version.md) still specifies pages for individual curriculum versions. Decide how visitors will find previous and upcoming versions, language downloads and release notes, and how search should handle those links.

## Proposed content model

Use [Astro content collections](https://docs.astro.build/en/guides/content-collections/) for entries that share a structure and publication process. A loader reads the source, a schema validates the fields, and a route determines which entries get URLs. Layouts and components control how visitors see them.

| Collection | Source | Proposed public presentation |
|---|---|---|
| `trainingProviders` | Approved profiles from Atrium | Provider directory, profile pages and logo marquee |
| `academicPartners` | Academic partner profiles in Atrium | Separate directory and profile pages |
| `modules` | Markdown with a curriculum link | One page per module with upcoming dates |
| `trainingDates` | Released dates from DIWAN | Training finder, search results and listings on other pages |
| `articles` | Markdown with `kind: blog` or `kind: news` | Separate blog and news sections, optional combined feed |
| `glossary` | Markdown | Glossary index and term pages |
| `conferences` | Markdown with event metadata | Event listings and detail pages |

Use stable identifiers to connect entries. A translated title or changed URL should leave those relationships intact.

## How a module page comes together

Consider a visitor looking for IMPROVE. An editor writes a single Markdown entry. The following example leaves the curriculum URL as a placeholder until the anchor convention is agreed.

```markdown
---
moduleId: improve
title: IMPROVE
level: advanced
curriculumUrl: "<link to the published curriculum>"
---

Describe what participants learn and who the module is for.
```

The module template renders the editorial text and curriculum link. It selects upcoming training dates by module ID and shows each date with its provider and booking link. A provider page selects dates by provider ID and uses the same component to display them.

A single training date can therefore appear on the module page, the provider page, the home page and in the training finder. Start without a detail page for each date if the listing gives visitors enough information to book with the provider.

## Profiles and editorial content

A provider profile schema should validate the provider ID, name, website, logo, address, contact email and description. Only approved public data should reach the site build. One provider template generates all public profiles. Academic partners can reuse profile components while remaining outside the training finder and provider logo marquee.

For news and blog posts, start with a shared article schema. An editor could write the following frontmatter.

```yaml
---
title: "Example article"
kind: blog
published: 2026-12-10
author: example-author
topics: [architecture, education]
draft: false
---
```

The value of `kind` selects the section and can also select a layout. Split the collection if required fields or review processes diverge enough to make a common schema hard to understand.

## Suggested Astro project structure

```text
src/
├── content.config.ts
├── content/
│   ├── articles/
│   ├── modules/
│   ├── glossary/
│   └── conferences/
├── loaders/
│   ├── trainingProviders.ts
│   ├── academicPartners.ts
│   └── trainingDates.ts
├── pages/
│   └── [lang]/
│       ├── providers/
│       │   ├── index.astro
│       │   └── [slug].astro
│       ├── academic-partners/
│       ├── modules/
│       ├── blog/
│       ├── news/
│       └── training-finder.astro
├── layouts/
│   ├── BaseLayout.astro
│   ├── ArticleLayout.astro
│   └── ProfileLayout.astro
└── components/
    ├── ProviderCard.astro
    ├── TrainingDateCard.astro
    ├── ArticleTeaser.astro
    └── PartnerLogo.astro
```

Declare the collections and their schemas in `src/content.config.ts`. The loader files illustrate where integrations could live. A JSON export may be enough to use Astro's built-in file loader instead.

For static pages, [Astro routing](https://docs.astro.build/en/guides/routing/#static-ssg-mode) lets a single template use `getStaticPaths()` to generate one URL per published entry and language. The illustrative `[lang]` directory follows the draft [language prefix decision](../../sys42/spec/wiki/decisions/DR-004-give-every-language-its-own-address-prefix-including-english.md). See also the [sandbox discussion of multilingual URLs](astro-i18n-summary.md).

## Keeping training dates current

The [DIWAN briefing](../2026-11-10_diwan-briefing-atrium-training-calendar-en.md) discusses a cached JSON feed. The [DIWAN interface question](../../sys42/spec/wiki/issues/ISS-013-how-does-atrium-get-the-training-data-from-diwan.md) remains open.

| Approach | Benefit | Cost |
|---|---|---|
| Import dates at build time | Static HTML includes the dates | Changes and expiry require timely rebuilds |
| Refresh a shared JSON feed independently | Dates can change without rebuilding editorial pages | Browser code must update each listing and handle feed failures |
| Use live collections on demand | Server can retrieve fresh dates when rendering | Requires a server runtime and a caching policy |

Start by testing a periodically refreshed public JSON feed. Agree on the maximum delay for cancellations first. Then test a cancellation across the finder, provider page, module page and search. A visitor should see consistent availability wherever they enter the site.

## Search and content tags

Derive the main [content tag](../../sys42/spec/wiki/domain-terms/DT-034-content-tag.md) from the collection where possible. Both article kinds belong to “News and articles”. Topic tags such as architecture or education describe the subject of an article.

A search for a curriculum should take visitors to the relevant module and its curriculum link. Review the separate Curriculum search group alongside the version question above. For training dates, show the next three matches and link to the filtered finder, as described in [FR-004](../../sys42/spec/wiki/functional-requirements/FR-004-rank-and-group-results.md).
