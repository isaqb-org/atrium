# isaqb.org layout proposals

Round 2 of the layout proposals for isaqb.org. Round 1 (branch `select-layout`) compared seven
designs; reviewers clearly preferred A, Warm. This round keeps A in its two versions, wave and
chevron, after brand guide draft 0.4: a header without About, with Blog and Resources behind a
"More" hamburger, and four options for the language switch. Built with
[Astro](https://astro.build) on a snapshot of today's isaqb.org. A dashboard puts the
versions and the options side by side.

- Proposals: [atrium#12](https://github.com/isaqb-org/atrium/issues/12)
- Dashboard: [atrium#18](https://github.com/isaqb-org/atrium/issues/18)
- Content snapshot: [atrium#13](https://github.com/isaqb-org/atrium/issues/13), in the repository
  `atrium/isaqb-org-site-content-for-migration` on forgejo.isaqb.org (readable with an account there)
- Designs: brand guide draft 0.4, next to this folder in
  [`../brand-guide-v4/dist/`](../brand-guide-v4/dist/)

## Run it

You need Docker, `make`, and an account on forgejo.isaqb.org for the snapshot.

```sh
cd atrium-sandbox/layout/proposals
make up        # clones the snapshot if missing, builds the image, serves http://localhost:8080/
make down      # stops it
make help      # all targets
```

`make up PORT=9000` serves on another port. `CONTENT_DIR=/path/to/snapshot make up` uses a
snapshot somewhere else (default: `sandbox/existing-site-2612` at the root of the atrium
repository, git-ignored).

Without Docker (Node 22 or later): `make install`, then `make dev` for live reload on
http://localhost:4321/.

**Online:** run `make zip`, then drag `isaqb-prototype.zip` onto <https://app.netlify.com/drop>,
or onto the project's Deploys page to update a site that exists. The zip holds the finished site
without the snapshot files that no page uses (about 16 MB). The preview carries `noindex` and a `robots.txt` that keeps
search engines out.

The atrium repository is public and this folder holds only code. The snapshot stays in its
own repository: never commit its files, `dist/`, the zip or `public/assets/` here (`.gitignore` keeps
them out), and don't push the Docker image to a registry.

## What reviewers get

| URL | What |
|---|---|
| `/` | Dashboard: one tile per version with a live preview (home page, training finder, More open, phone), the language-switch options and the review choices with previews |
| `/compare/?l=a-warm-wave&r=a-warm-chevron&p=/` | Two proposals side by side on the same page |
| `/<proposal>/` | Home page with the full navbar and footer, and the partner logo marquee |
| `/<proposal>/trainings/find-a-training/` | Training finder: all upcoming dates (580+), filter by level, module, format, language, month |
| `/<proposal>/trainings/accredited-training-providers/` and `/<proposal>/isaqbproviders/<slug>/` | Training providers, e.g. socreatory, arc42, tecnovy, iTech Progress |
| `/<proposal>/partners/academic-partners/` and `…/<slug>/` | Academic partners |
| `/<proposal>/partners/` | Training providers and academic partners side by side, each with its list and "Become a …", and a table that compares the two |
| `/<proposal>/faq/` and `…/<question>/` | The FAQ after FR-023: 34 entries under six topics, each also on a page of its own. `src/lib/faq.mjs` assigns topics and addresses |
| `/<proposal>/certifications/your-way/` | New: the way to the certificates in five steps, with a credit point planner |
| `/<proposal>/blog/`, `/<proposal>/news/` and `…/<slug>/` | Blog and news: list with topics and pages, and the articles. All pages are static |
| `/<proposal>/partner/<slug>/` | Certification bodies, after FR-018 |
| any address that does not exist, e.g. `/a-warm-chevron/nope/` | The 404 page, in German or English: `src/variants/a-warm/NotFound.astro` |
| `/<proposal>/<any live path>/` | Every other page of the snapshot (About, Certifications, FAQ, …), so the navbar never dead-ends |

Every proposal page has a small dark bar in the bottom corner: it switches to the same
page in the other version (keys `[` and `]`, `p` hides it), and its "Options" panel switches
the choices under review, listed in `src/variants/a-warm/options.ts`: the language switch
(guide 0.4 chapter 11; European languages only since 17 December 2026), and from a reviewer's feedback of 9 December the menu entries (drop-downs or
plain links), the overview pages (existing or draft text, `hub-drafts.ts`), the modules on the
home page and the surfaces. `rec` and `why` in that file hold the recommendation for each choice. Each choice sits on `<html data-…>` and switches by CSS. It is kept
in `localStorage`; `?<key>=<value>` in a URL sets it, and with `?demo=…` (`lang`, `menu`,
`sub`, `mods`) the dashboard previews show it without changing the stored choice.

Proposals: `a-warm-wave`, `a-warm-chevron`. Both have a site search: a field in the header and
`/<proposal>/search/?q=…`.
URLs follow the live site, so links inside the content keep working.

## How it is built

```
atrium-sandbox/layout/proposals/
  src/lib/site.ts           shared data: navigation, trainings, facets, providers, partners, marquee logos
  src/lib/routes.mjs        the routes every proposal serves; maps live isaqb.org URLs to them
  src/lib/rehype-site-links.mjs  rewrites links in the Markdown to relative links inside the proposal
  src/lib/finder-client.ts  client-side filtering for any finder markup (data-finder contract)
  src/components/           ProposalSwitcher (the dark bar), LogoMarquee
  src/variants/<id>/        ONE PROPOSAL: meta.ts, Layout, Home, Finder, ProviderList, Provider,
                            PartnerList, Partner, Page, styles.css, and anything else it needs
  src/variants/_base/       neutral baseline the proposals started from
  src/variants/registry.ts  the list of proposals (metadata only)
  src/pages/<id>/           thin route files, one set per proposal; they only import that proposal
  src/pages/index.astro     the dashboard; compare.astro the side-by-side view
```

A proposal is self-contained in `src/variants/<id>/`. Because each proposal has its own
route files, a page loads only its own proposal's CSS and fonts.

The exception is A: its two versions, `a-warm-wave` and `a-warm-chevron`, share the folder
`src/variants/a-warm/`, so a change to A reaches both and they differ in their signature
only. Its `meta.ts` holds both entries, and every component asks `use(Astro)` in `lib.ts`
which version it renders: the answer comes from the first segment of the page's URL.
`parts/BandEnd.astro` draws the wave or the cut, and the rules for the chevron stand at the
end of `styles.css` under `html[data-sig="chevron"]`. All typefaces come from
`@fontsource` packages (self-hosted, SIL Open Font License); nothing loads from a CDN.

Content is read at build time from `CONTENT_DIR` with Astro content collections
(`src/content.config.ts`); `scripts/sync-assets.mjs` copies the snapshot's `assets/` into
`public/assets/` (git-ignored). After changing the Markdown pipeline, delete
`node_modules/.astro` so the content cache re-renders.

### Templates

One component per content type, in `src/variants/a-warm/`. A collection in `src/content.config.ts` checks the fields.

| Content | Collection | Template | Shared parts |
|---|---|---|---|
| Blog post, news item | `articles` (strict) | `Article.astro`, `ArticleList.astro` | `parts/ArticleTeaser.astro`; topics, reading time and related articles in `src/lib/articles.ts` |
| Training provider | `providers` | `Provider.astro` | `parts/ProfileCard.astro` |
| Academic partner | `academicPartners` | `Partner.astro` | `parts/ProfileCard.astro` |
| Certification body | `certBodies` | `CertBody.astro` | `parts/ProfileCard.astro` |
| Any other page | `pages` | `Page.astro` | |

The profile card shows address, contact, website and at most five social media links (SRC-036), and leaves out what a
profile does not have.

### Adding a proposal

Copy `src/variants/_base/` to `src/variants/<id>/`, edit its `meta.ts`, copy one set of
route files from `src/pages/<existing-id>/` to `src/pages/<id>/` and replace the id in the
imports, and add the meta to `src/variants/registry.ts`.
