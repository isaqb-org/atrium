# Usage statistics without cookies

Status: note, 2026-12-16, draft by Claude at the product owner's request.
Adds to [[no-consent-banner]], which allows measurement without cookies and
leaves open which measurement is needed.

www.isaqb.org counts visitors and page views from launch on, without cookies
and without a consent banner.

## What we want to learn

- Which pages are read, in which language, and which are not.
- Where visitors come from: search engines, partner sites, newsletter.
- What they do: downloads, use of the training finder, clicks through to
  training providers.
- Which old addresses end in a 404 after the relaunch.

## Search engines

- Statistics do not improve the ranking. They show which pages people reach
  from search engines and whether they read on.
- Search terms, impressions and positions come from Google Search Console.
  It needs no script on the page. Plausible can show its data.

## Rules

- No cookies, nothing written to browser storage, no recognition of visitors
  across days or websites.
- Script and requests run through isaqb.org, because pages load nothing from
  other domains.
- Open-source tool ([[open-source-only]]), costs within the limit of
  [[GOAL-008-low-cost-of-ownership]].
- Clicks on providers never influence their order
  ([[GOAL-009-fairness-towards-providers-and-trainers]]).
- The privacy policy names the tool and what it records.

## Options

1. **Plausible, hosted by the vendor** (proposal). Open source, data stays in
   the EU, little work. Costs a monthly fee that grows with page views. Needs
   a proxy on our host.
2. **Plausible, self-hosted.** No fee and no external provider, but one more
   server application to run and update.
3. **Umami.** Also open source and without cookies, hosted or self-hosted.
4. **Server log analysis.** No script at all. Needs access to the host's logs,
   and shows less about what visitors do.

## Limits of the numbers

- Plausible recognises a visitor for one day only. Someone who comes back the
  next day counts as a new visitor.
- Ad blockers hide some visits: 5 to 25 percent according to Plausible, fewer
  with a proxy.
- Script-based tools do not count visitors without JavaScript.

## Open questions

1. **Is it allowed without consent?** Plausible says yes. The German data
   protection authorities give no general answer: it depends on the exact
   configuration and purpose, and even simple visitor counts are not exempt
   as such. The data protection officer decides. Two points to show them:
   Plausible builds a daily identifier from IP address and browser data, and
   its script reads (but never writes) an opt-out flag in browser storage.
2. **Hosted or self-hosted?** Depends on who hosts the site
   ([[ISS-022-who-hosts-the-isaqb-org-site]]).
3. **Who sees the numbers?** Internal only, or a public dashboard.

## Sources (checked 2026-12-16)

- Plausible: https://plausible.io/data-policy,
  https://plausible.io/docs/proxy/introduction,
  https://plausible.io/docs/google-search-console-integration
- Umami: https://umami.is/docs
- German data protection authorities, guidance on digital services, version
  1.2, November 2024, paragraphs 87 to 94:
  https://datenschutzkonferenz-online.de/media/oh/OH_Digitale_Dienste.pdf
