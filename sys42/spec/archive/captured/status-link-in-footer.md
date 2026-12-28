# Status link in footer

> Note written by Claude on 2026-12-28, from a request by
> [@gernotstarke](https://github.com/gernotstarke) and from the pages linked below.

## Request

"we want a link the site footer "Status" that opens the
https://status.isaqb.org/services as an iframe embed (keeping isaqb.orgs footer
and layout as much as possible). the openstatus docu has some info on it."

## What the documentation says

status.isaqb.org runs OpenStatusPage (https://openstatuspage.dev), not
openstatus (openstatus.dev). From its guide, chapter "Reverse proxy", section
"Embedding the public page":
https://github.com/Raphael-Penning/openstatuspage/blob/main/docs/guide/en/03-reverse-proxy.md#embedding-the-public-page

- Other websites may embed the public pages with a plain iframe:

      <iframe src="https://status.example.com/" title="Service status"
              style="width: 100%; height: 600px; border: 0"></iframe>

- For this to work, the proxy must not add a global X-Frame-Options header.
- Admin pages, private pages, subscription pages and the API can never be framed.
- ?lang=de and ?lang=en set the language of the page.

I found no option that hides the header and footer of the status page.

## What we found on 2026-12-28

- https://status.isaqb.org/services answers with X-Frame-Options: DENY.
  Browsers therefore refuse to show it in an iframe. The software does not send
  this header for public pages, so it probably comes from iSAQB's proxy.
- To allow only isaqb.org, the proxy can drop that header for the public pages
  and send: Content-Security-Policy: frame-ancestors 'self'
  https://isaqb.org https://www.isaqb.org
- ?lang=de works on our page.
- The page lists 20 services, most of them internal, such as Forgejo,
  Nextcloud, MariaDB and PostgreSQL.
- The frame would show a second header and footer inside isaqb.org's layout.
