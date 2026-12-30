# Story: refuse duplicate training dates, flag suspicious ones

Related: "Maintain training dates in atrium until DIWAN goes live" (FR-034).
Priority: should.

**As** the editorial team **I want** duplicate training dates to be refused
or flagged automatically, **so that** nobody has to search the list for them
and remove them by hand.

**Acceptance criteria.**
- Given a provider already has a date with the same level, module, first and
  last day, training format, language and city, when it enters the date
  again, then atrium refuses it and says why (rule R1).
- Given another provider has published the same date, and one of the two
  names the other as cooperating provider, when the date is entered again,
  then atrium refuses it and names the main provider (rule R2).
- Given a provider already has a date with the same level, module and first
  day, but another last day, training format, language or city, when it
  enters the date, then atrium warns it. The provider can still publish.
- Given another provider has published the same date, and neither names the
  other as cooperating provider, when the date is entered, then atrium warns
  the provider. It can still publish.
- Given a date was published despite a warning, then it appears on a list of
  suspicious dates for the editorial team, with the date it resembles.
- atrium never removes a published date on its own.

More rules will follow. Whether fixed rules or an AI agent do the checking
is left open.

Origin: email from the executive board, 2026-12-30, and the discussion of it.
