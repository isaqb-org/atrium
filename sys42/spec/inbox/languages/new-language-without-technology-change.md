# New language without technology change

Status: collection, 2026-11-27. Taken over and shortened from the previous
atrium requirements (worktree `wt-atrium-dr038`, QR-028). Must.

Adding a language takes only the translations plus one entry in the list of
languages: no change to code, templates or layout, and at most 1 person-day
of technical work (translating itself excluded). The new language appears
in UI texts, content, the language switcher and addresses (`/es/…`). A
missing translation falls back to English, with a note.

Exception to the 1 person-day limit (2026-12-16): Chinese (ZH), right-to-left
(RTL) and other non-Latin scripts.

- Languages after German and English: Spanish and French first, then
  Italian, Dutch and Chinese (no date yet). Chinese must pass the same test
  (characters, font, line breaks) without code change.
- Left-to-right scripts only. Right-to-left scripts (Arabic, Hebrew) are out
  for now, because they mirror the whole layout.
