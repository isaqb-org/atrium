# No consent banner, usage measurement without cookies

Status: collection, 2026-11-27. Taken over and shortened from the previous
atrium requirements (worktree `wt-atrium-dr038`, CON-005 and QR-023). Must.

atrium needs no consent banner. It stores on a visitor's device only what an
explicitly requested function strictly requires (§ 25(2) TDDDG), for
cookies, localStorage and similar alike. Today isaqb.org shows a cookie
consent popup, and the association wants it gone.

- The public site sets no cookies, neither atrium nor third parties.
- The admin app sets one session cookie, only after login.
- The language lives in the address (`/de/…`, `/en/…`), not in browser
  storage.
- If atrium measures usage, then without cookies or other storage that needs
  consent. Measurement with consent is ruled out. Which measurement is
  needed is still open.
- No third-party embeds on page load (videos, maps, social media): link out,
  or load on click.
- atrium serves its own fonts and scripts, not from external CDNs.

Check: opening each page type of the public site in an empty browser sets no
cookie, writes nothing to browser storage and loads nothing from other
domains.

Not legal advice: the data protection officer confirms the reading of § 25
TDDDG before acceptance.
