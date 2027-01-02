# Decisions of the product owner on 2027-01-02: posts in one language, visuals in glossary entries, old addresses

Source: a note that the AI agent (Claude) wrote on 2027-01-02, in a Claude Code session on the implementation of the isaqb.org site. Section 1 quotes the product owner's message of that day, unchanged. Section 2 holds facts that the agent found in the session. No other document exists.

## 1. What the product owner wrote

> DE-only blogposts: IF a post is available only in one language, we need to show it (and vice-versa), authors and editorial-team can have different reasons for that. next: old "addresses" without counterparts in our astro site: we have to collect these in a text/md file. CON-005 needs to be revised urgently to allow visuals in glossary entries. release #109 to #111: assign me

The numbers 109 to 111 are issues of the site repository: the production workflow, the redirect rules on the web server, and the check of the old addresses after a deployment.

## 2. Facts found in the session

### Posts in one language

- FR-077 says that content written by iSAQB is published only if it exists in English, and that no such content exists in German only.
- ISS-018 asked what happens to content that exists only in German. It was resolved on 2027-01-01.
- The old site has ten blog posts in German only. The new site redirects their addresses to the list of German posts.
- The site shows an article only if an English file exists. The import skips a German post without an English counterpart.
- The migration snapshot of 2026-12-22 does not hold the ten posts. The old site ends on 2027-01-07.

### Visuals in glossary entries

- CON-005 says that opening a page loads nothing from other domains, except the script of the visitor statistics service.
- The glossary export names its pictures by their address on `public.isaqb.org`. Six English term pages of the site show twelve such pictures today.
- GitHub Pages serves `public.isaqb.org`. A picture loaded from there sends the IP address of each visitor to GitHub.
- The site can also fetch the pictures with the glossary export and serve them itself.

### Old addresses

- The site repository writes the list as `docs/old-addresses-without-counterpart.md`.
- Of 808 old pages, 391 have a counterpart, 26 lead to another page by a rule written by hand, and 391 are answered by a prefix rule only.
- Of 210 old documents the site holds 21, 14 are not certain, and 175 are not on the site.
- FR-022 asks that today's download links keep working.
