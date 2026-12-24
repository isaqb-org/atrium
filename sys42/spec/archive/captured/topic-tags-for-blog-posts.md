# Topic tags for blog posts

Written by Claude on 2026-12-24 from a conversation with Gernot Starke.
The requests are quoted unchanged, the facts below them were looked up by Claude.

## Requests

> the blog template... make a note in atrium-inbox for it: blogs shall get tags
> (as chips) in the template - and we need to re-tag the existing posts. At least
> one tag is required.

> let's change the term "category" for the blogposts for the future: cpsa-level can
> be a tag, as other tags too. therefore, in the new site, this field can go. add a
> task to cleanup the tags (we can offer a predefined list after that cleanup).

## What this asks for

- The template of a blog post shows the post's topic tags as chips.
- Every blog post has at least one topic tag.
- Blog posts no longer have categories. The CPSA level becomes a topic tag like any
  other, and the field `categories` goes away in the new site.

## Task: clean up the tags

- Clean up the existing tags and categories, and give the existing blog posts new
  topic tags.
- After the cleanup, a predefined list of topic tags can be offered.

## What exists today (site repository, 2026-12-24)

- There are 52 blog posts in English, 28 of them also in German.
- Each post can have two fields: `categories` and `tags`. Both are optional.
- `categories` holds the CPSA level and the modules, such as ADVANCED LEVEL or
  SWARC4AI. Every post has at least one. There are 20 different values.
- A post shows its categories as plain links in the line with date and author.
  The blog list shows them as chips that filter the posts, each with an address
  of its own.
- `tags` is kept from today's site and not shown. 30 of the 52 English posts have
  none. The other 22 use 53 different tags, 41 of them only once. Some mean the
  same (AI, Artificial Intelligence), some are names of people.
- The German posts have tags of their own, partly in German, partly in English.

## Related

- https://github.com/isaqb-org/atrium/issues/17 asks whether to keep blog tags at
  all or only categories, and whether all content shares one list of levels and
  modules.
- The wiki term "content tag" (DT-034) means the kind of a page. It mentions topic
  tags of blog articles only to tell them apart.
