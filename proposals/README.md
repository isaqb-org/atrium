# isaqb.org layout proposals

Seven designs for the isaqb.org home page, training finder, provider and academic-partner
pages, built with [Astro](https://astro.build) on the same content: a private snapshot of
today's isaqb.org. A dashboard puts them side by side, so reviewers can compare them on
something that behaves like the live site.

- Proposals: [atrium#12](https://github.com/isaqb-org/atrium/issues/12)
- Dashboard: [atrium#18](https://github.com/isaqb-org/atrium/issues/18)
- Content snapshot: [atrium#13](https://github.com/isaqb-org/atrium/issues/13), private repo
  [isaqb-org-site-content-for-migration](https://github.com/isaqb-org/isaqb-org-site-content-for-migration)
- Designs: the brand guide draft 0.2, directions A to G (`sandbox/brand-guide-v2/dist/`, not in git)

## Run it

You need Docker, `make`, and read access to the private content repo.

```sh
cd proposals
make up        # clones the snapshot if missing, builds the image, serves http://localhost:8080/
make down      # stops it
make help      # all targets
```

`make up PORT=9000` serves on another port. `CONTENT_DIR=/path/to/snapshot make up` uses a
snapshot somewhere else (default: `../sandbox/existing-site-2612`, git-ignored).

Without Docker (Node 22 or later): `make install`, then `make dev` for live reload on
http://localhost:4321/.

**Online:** the proposals are published on Netlify; the preview carries `noindex` and a
`robots.txt` that keeps search engines out. For now, publish by hand: run `make build`, then
drag `proposals/dist` onto the project's Deploys page in the Netlify web app.
`.github/workflows/publish-proposals.yml` takes over once the repository secrets
`CONTENT_DEPLOY_KEY` (read-only deploy key of the content repo) and
`NETLIFY_PROPOSALS_SITE_ID` exist: then every push to `select-layout` that touches
`proposals/` rebuilds and publishes the site. Until then the workflow skips with a notice.

This repository is public and holds only code. The snapshot stays in its private repo:
never commit its files, `dist/` or `public/assets/` here, and don't push the Docker image
to a registry.

## What reviewers get

| URL | What |
|---|---|
| `/` | Dashboard: one tile per proposal with a live preview of its home page (switchable to the training finder or a phone view); links to each page type |
| `/compare/?l=d-timetable&r=e-layers&p=/` | Two proposals side by side on the same page |
| `/<proposal>/` | Home page with the full navbar and footer, and the partner logo marquee |
| `/<proposal>/trainings/find-a-training/` | Training finder: all upcoming dates (580+), filter by level, module, format, language, month |
| `/<proposal>/trainings/accredited-training-providers/` and `/<proposal>/isaqbproviders/<slug>/` | Training providers, e.g. socreatory, arc42, tecnovy, iTech Progress |
| `/<proposal>/partners/academic-partners/` and `…/<slug>/` | Academic partners |
| `/<proposal>/<any live path>/` | Every other page of the snapshot (About, Certifications, FAQ, …), so the navbar never dead-ends |

Every proposal page has a small dark bar in the bottom corner: it switches to the same
page in another proposal (keys `[` and `]`, `p` hides it).

Proposals: `a-warm`, `b-clear`, `c-bridge`, `d-timetable`, `e-layers`, `f-planes`, `g-norm`.
URLs follow the live site, so links inside the content keep working.

## How it is built

```
proposals/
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
route files, a page loads only its own proposal's CSS and fonts. All typefaces come from
`@fontsource` packages (self-hosted, SIL Open Font License); nothing loads from a CDN.

Content is read at build time from `CONTENT_DIR` with Astro content collections
(`src/content.config.ts`); `scripts/sync-assets.mjs` copies the snapshot's `assets/` into
`public/assets/` (git-ignored). After changing the Markdown pipeline, delete
`node_modules/.astro` so the content cache re-renders.

### Adding a proposal

Copy `src/variants/_base/` to `src/variants/<id>/`, edit its `meta.ts`, copy one set of
route files from `src/pages/<existing-id>/` to `src/pages/<id>/` and replace the id in the
imports, and add the meta to `src/variants/registry.ts`.
