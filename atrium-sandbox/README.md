# atrium sandbox

Material the atrium team still has to discuss before it becomes a source:
emails, chat messages, call notes, links, half-formed ideas.

Nothing here is captured into the wiki. When the team agrees that something
should shape atrium, a human moves it, or a cleaned-up note on it, to
`sys42/spec/inbox/` for Capture. Delete what turned out not to matter.

Wiki pages must not link to files here, because they move. Before you move,
rename or delete a file here or in `sys42/spec/inbox/`, search the wiki for
its name and fix what you find:

```sh
grep -rn '<file name without .md>' sys42/spec/wiki
```

## This folder is public

The atrium repository is public, and everything committed here is published,
including in the git history after you delete it. So:

- **No email addresses, phone numbers or private contact details.**
- **Names as FirstnameL** (for example GernotS), or by role ("a trainer",
  "the DIWAN team").
- **Paraphrase, do not paste.** Summarise what an email or chat message says;
  do not copy private messages verbatim, nor their headers and signatures.
- **No confidential iSAQB matters**: contracts, prices under negotiation,
  personal data of members, providers or trainees. Keep those out of the
  repository.
- If in doubt, leave it out and raise it with the product owners.

## File names

One file per topic, in Markdown: `YYYY-MM-DD-short-topic.md`, for example
`2026-12-17-diwan-export-format.md`. Start the file with where it came from
(channel and date, not the sender's address) and what the team should
discuss.
