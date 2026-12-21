# Guides of the isaqb.org site

Copies of how-to guides whose master is in the isaqb.org site repository, next to the code they
describe. Never edit them here: change the guide in the site repository, then copy it:

```sh
make site-guides                 # from the repository root, site checked out next to atrium
make site-guides SITE=path
```

and commit the result. `SOURCE` names the site commit the copy comes from. Links inside a copy
point into the site repository and may not resolve here.

| File | What |
|---|---|
| [`working-with-astro.md`](working-with-astro.md) | Working with Astro in the site, the guide [DR-002](../sys42/spec/wiki/decisions/DR-002-build-the-isaqb-org-site-with-astro.md) promises |
