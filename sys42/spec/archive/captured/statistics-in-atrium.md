# Statistics in atrium

Status: note, 2026-12-30, draft by Claude at the product owner's request.
Describes what the site repository (`isaqb.org-site`) builds on its branch
`gstarke/usage-statistics`, and a decision of the product owner of the same
day. The branch is not committed or merged yet.

Adds to [[FR-036-show-the-usage-statistics-after-the-login]],
[[EIF-006-visitor-statistics-service]] and
[[ISS-038-how-does-atrium-get-the-visit-numbers-from-plausible]]. It replaces
the resolution of ISS-038: see "Decision".

## Decision (product owner, 2026-12-30)

The statistics from Plausible sit behind the login through Keycloak and LDAP
([[CON-003-every-atrium-login-goes-through-isaqb-s-keycloak-with-ldap]],
[[EIF-008-keycloak]]). Only people who are logged in see them.

The page shows Plausible's own dashboards, embedded through shared links. It
does not use Plausible's Stats API.

This replaces the resolution of ISS-038 of 2026-12-23. ISS-038 ruled out
shared links and the embedded dashboard because they cannot have a password.
The login in front of the page now takes the place of that password.

## The approach

The page "Usage statistics" shows Plausible's own dashboards inside the site,
one per website. atrium does not fetch or store any numbers. The reader's
browser loads each dashboard straight from plausible.io, in a frame.

- The tile "Usage statistics" on "Your services"
  ([[FR-033-show-the-services-an-account-may-use]]) leads to the page.
- Its address is `/en/login/services/usage-statistics/`, and the same under
  `/de/`. The breadcrumb is Home, Log in, Your services, Usage statistics.
  The address lies below `/login/services/`, so the login can protect it
  together with the other services.
- The page starts with one tile per website. A tile leads to the dashboard
  of its website further down on the same page.
- A website without a dashboard keeps its tile, which says "Not available
  yet".
- The page asks search engines not to list it (noindex). It is not in the
  menu and not in the site search.
- The interface texts exist in English and German. Plausible's dashboard
  itself is English only.

## The websites today

| Tile | What Plausible counts | State on 2026-12-30 |
|---|---|---|
| isaqb.org | `atrium.pages.isaqb.dev`, the test version of the new site | shows numbers |
| public.isaqb.org | `public.isaqb.org` | all zero: Plausible's script is not active on that website yet |

Where Plausible counts under another name than the tile shows, the page says
so above the dashboard: "Plausible counts the visits to
atrium.pages.isaqb.dev." At launch the shared link of isaqb.org has to point
to the Plausible site of the launched website.

More websites can follow, for example DIWAN ([[EIF-003-diwan]]).

## How a dashboard gets into the page

1. In Plausible, the owner of a website creates a shared link: Site settings,
   Visibility, Shared links. It must have no password, because Plausible
   cannot show a dashboard with a password inside another page.
2. The shared link goes into `content/usage-statistics.yml` in the site
   repository, one entry per website:
   - `site`: the name on the tile and above the dashboard
   - `about`: one short line on the tile
   - `shared-link`: the shared link. Empty means "Not available yet".
3. The build turns the shared link into the address of the frame. It always
   sets the light theme, no background of its own, and the full width of the
   page instead of Plausible's 1024 pixels.
4. Plausible's script `embed.host.js` sets the height of each frame to the
   height of its dashboard. Without JavaScript the frame is 1600 pixels high
   and scrolls.

The build stops when an entry has an unknown field or a link that is not a
shared link of Plausible.

A new website needs one new entry in that file and nothing else.

## What the decision needs to hold

The login protects the page. The shared link itself has no password: it works
for everybody who has it. So the decision holds only as long as the link
stays behind the login too.

- **Today the page is open.** The login is a test version, so everybody who
  knows the address of the page sees the dashboards. The product owner
  accepts this for now (2026-12-30). The decision takes effect when the
  login is enforced.
- **The web server has to refuse the page without a login.** The site is
  static files. How the server asks Keycloak before it delivers
  `/login/services/…` is not settled.
- **The shared links must not be readable without a login.** Today they are
  in `content/usage-statistics.yml` in the site repository. Everybody who
  can read that repository can open the dashboards.
- **A logged-in reader can pass the link on.** It stands in the source of
  the page. FR-036 demands that the numbers cannot be reached "not even with
  a link that someone passed on". A new shared link in Plausible ends the
  old one.

## What changes in the wiki

1. **ISS-038:** the resolution changes from the Stats API to the embedded
   dashboard behind the login. A decision record may be the better place.
2. **FR-036:** the last acceptance criterion says that atrium fetches the
   numbers from Plausible. It becomes: the page shows Plausible's dashboard.
   The criterion about a link that someone passed on needs a new wording or
   an accepted exception, see above.
3. **EIF-006:** the inbound flow "Visit numbers" through the Stats API goes
   away. atrium fetches nothing: the reader's browser loads the dashboard
   from plausible.io.
4. **FR-036 speaks of "the public site".** The page now covers several
   websites of iSAQB.

## What stays open against FR-036

1. **Clicks to single providers are visible.** FR-036 allows the clicks
   through to training providers only as one total
   ([[GOAL-009-fairness-towards-providers-and-trainers]]). Plausible's
   dashboard has the goal "Outbound Link: Click" and can break it down by
   address, so a reader can see the clicks per provider.
2. **The list of numbers is not checked.** The page shows what Plausible's
   dashboard shows. Nobody compared it with the six items of FR-036, for
   example numbers per language, downloads by document, or old addresses
   that end in "page not found".
3. **The page loads from another domain.** The frame and `embed.host.js`
   come from plausible.io. The note "Usage statistics without cookies" asks
   that script and requests run through isaqb.org, and EIF-006 lists this as
   an open point.

## What speaks for the approach

- Little code: no call to an API, no charts of our own, nothing to store.
- The Stats API is not needed. ISS-038 says the Stats API needs Plausible's
  Business plan ([[GOAL-008-low-cost-of-ownership]]). The two shared links
  work with the plan iSAQB has today.
- Readers get Plausible's full dashboard: periods, comparisons, filters.
- A new website is one entry in a file.

## Open questions

1. Does every logged-in account see the statistics, or only accounts with
   the permission "may see usage statistics" of FR-036?
2. Where do the shared links live, so that nobody reads them without a
   login? Who may read the site repository?
3. Is it acceptable that readers of the page can see the clicks per training
   provider (GOAL-009)? If not, can Plausible hide them from a shared link?
4. Which other websites get a tile, and who creates their shared links?
5. Does the privacy policy need a sentence for readers of this page, whose
   browsers load the dashboard from plausible.io?

## Sources (checked 2026-12-30)

- Plausible: https://plausible.io/docs/embed-dashboard,
  https://plausible.io/docs/shared-links
- Site repository, branch `gstarke/usage-statistics`:
  `content/usage-statistics.yml`, `src/lib/usage-statistics.mjs`,
  `src/layouts/UsageStatistics.astro`, `docs/content-model.md`
