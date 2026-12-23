# The brand guide at isaqb.org/brand

> Source: a note written by Claude on 23 December 2026 from a conversation
> with the product owner.

## The request

The product owner wants a requirement: isaqb.org/brand is a special URL that
serves the iSAQB brand guide. The question with it: HTML with an option to
download the PDF?

The brand guide is in English only.

isaqb.org/brand must always have the most current version, even after the brand
guide was updated. The product owner asks how to make sure of that.

## Facts

- The brand guide 1.0 exists as one HTML file with its fonts included, as a
  PDF, and as a CSS file with the brand's values (tokens). It is in English.
- Its master is in the atrium repository, in `isaqb-brand-guide/`. The site
  repository holds a copy of each release.
- www.isaqb.org/brand leads to "page not found" today (checked on
  23 December 2026).
- Every address of the new site starts with its language (DR-004).

## Proposals by Claude, not decided

- The guide is shown as HTML. A visible link downloads the same version as PDF.
- isaqb.org/brand is a short address: it redirects to /en/brand/.
- The address stays the same for every version and always shows the latest one.
- The page names the version and its date.
- The logo and the tokens file can be downloaded there too.
- Priority: Should.
