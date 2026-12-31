# Usage statistics without cookies

Status: note of 2026-12-16, brought up to date on 2026-12-31. Written by Claude
at the product owner's request.

isaqb.org counts visitors and page views from launch on, without cookies and
without a consent banner. It uses Plausible, hosted by the vendor.

## What we want to learn

- Which pages are read, in which language, and which are not.
- Where visitors come from: search engines, partner sites, newsletter.
- What they do: downloads, visits to the training finder, clicks through to
  training providers as one total.
- Which old addresses end in "page not found" after the relaunch.

## Rules

- No cookies, nothing written to browser storage, no recognition of visitors
  across days or websites.
- The pages load the script from plausible.io and send the counts there. There
  is no proxy on isaqb.org.
- What visitors type or choose is not recorded: no search terms, no filters of
  the training finder. Of the finder, only the visits to its page are counted.
- A click to a training provider is counted without saying which provider.
- Clicks on providers never influence their order.
- The numbers are internal, on a page behind the login.
- The privacy policy names Plausible and what it records.

## Search engines

- Statistics do not improve the ranking. They show which pages people reach
  from search engines and whether they read on.
- Search terms, impressions and positions come from Google Search Console. It
  needs no script on the page if the domain is confirmed through a DNS entry.
- Who sets it up and looks after it is open:
  https://github.com/isaqb-org/atrium/issues/43

## Limits of the numbers

- Plausible recognises a visitor for one day only. Someone who comes back the
  next day counts as a new visitor.
- Ad blockers hide some visits: 5 to 25 percent according to Plausible. This
  is accepted, because trends are enough for decisions about content.
- Visitors without JavaScript are not counted.

## Open question

Is this allowed without consent? The privacy policy relies on legitimate
interest (Art. 6(1)(f) GDPR). Plausible says no consent is needed. The German
data protection authorities give no general answer: it depends on the exact
configuration and purpose. The data protection officer decides. Two points to
show them: Plausible builds a daily identifier from IP address and browser
data, and its script reads (but never writes) an opt-out flag in browser
storage.

## Sources (checked 2026-12-16)

- Plausible: https://plausible.io/data-policy,
  https://plausible.io/docs/google-search-console-integration
- German data protection authorities, guidance on digital services, version
  1.2, November 2024, paragraphs 87 to 94:
  https://datenschutzkonferenz-online.de/media/oh/OH_Digitale_Dienste.pdf
