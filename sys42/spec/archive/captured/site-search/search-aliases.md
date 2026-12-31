# Site search: the alias vocabulary and how to maintain it

Status: main questions decided on 2026-12-31, see "Decisions" at the end. Written by Claude on request of Gernot Starke.
Details still marked "proposal" are undecided.

Visitors do not know what iSAQB calls things. Someone who looks for a
"Schulungsfirma" should find the training providers.

## What exists already, and is not repeated here

- FR-001 to FR-008, QR-001 and DT-036 specify the search: popup, results page, ranking, typos, keyboard.
- FR-006 says that a synonym finds its term. It does not say who collects synonyms, in which form, or what happens with two languages.
- ISS-032 and https://github.com/isaqb-org/atrium/issues/51 hold the open questions on incomplete words and weights.
- https://github.com/isaqb-org/atrium/issues/115 asks for a first-class search. Its point 5 (aliases) is what this note details.

## Today

The search of the new site compares the query with page titles only. No typos, no aliases.
Hits on 2026-12-31:

| Query | German site | English site |
|---|---|---|
| Trainingsanbieter | 2 | 0 |
| Anbieter | 3 | 0 |
| Provider | 2, both FAQ answers, not the provider list | 4 |
| Schulungsfirma, Workshop-Anbieter, Workshop, Kurs | 0 | 0 |
| Anbeiter (typo) | 0 | 0 |

The site's own German texts are mixed, too: "Trainingsprovider", "Trainingsanbieter",
"Trainingspartner" and "Schulungsanbieter" all appear.

## Story

As a visitor I want to search with my own words, in English or German, so that
I find the right page without knowing iSAQB's names for things.

## What is an alias, and what is not

| Kind | Example | Handled by |
|---|---|---|
| Other word for the same thing | Schulungsfirma → Trainingsanbieter | **alias** |
| Word of the other language | "Prüfung" on the English site | **alias**: the other language's name and aliases count too |
| Former name, abbreviation | former name of a module | **alias** |
| Related, but not the same | Trainer → training providers | **related**: shown below all alias hits |
| Typo | Anbeiter, Provder | fuzzy search (FR-005), never an alias |
| Upper case, hyphen, space, umlaut | Workshop Anbieter, Pruefung | folding (FR-005), never an alias |
| Singular, plural, word beginning | Anbietern, Schulungsanb | search rules (ISS-032), never an alias |

Without this line the list fills up with misspellings and nobody can maintain it.

"Trainer" is only related to training providers: a trainer is the person who
conducts the training, usually employed or contracted by a training provider
(DT-016, DT-017). One person can have both roles, for example a self-employed
trainer with a training provider organisation of their own. That person is
then a trainer and has a provider, but the two words still mean two different
things, so "Trainer" does not become an alias.

## Example: training providers (proposal)

Ten word parts cover 25 German compounds. Nobody has to type them all.

```yaml
training-providers:
  en: Training providers
  de: Trainingsanbieter
  one: { en: Training provider, de: Trainingsanbieter }
  aliases:
    en: [provider, training company, training organization, training vendor, course provider, workshop provider]
    de: [Anbieter, Provider, Trainingspartner, Akademie]
  combine:          # every first part with every second part
    de:
      - [Trainings, Schulungs, Kurs, Seminar, Workshop]
      - [anbieter, provider, firma, unternehmen, veranstalter]
  related:
    en: [trainer]
    de: [Trainer]
```

## Where the aliases live

**An alias stands next to the thing it names, in one place only.**

- Parts of the site (training providers, exams, training finder): in `content/vocabulary.yml`, as in issue 115.
- A single page, module or FAQ answer: a field `aliases` in its file. Example: "Kosten", "Preis" and "price" on the page or answer that covers exam fees.
- Glossary terms: would have to come with the export of the glossary (FR-049). It holds no synonyms today, so this is a wish to the glossary working group.
- The iSAQB terminology (DT-031) shows the aliases of its terms, but holds no second copy.

The build collects all of them into one list, for the search index and for an
overview page for the editorial team: alias, language, target. quality.arc42.org
has such a page at `/aliases/`.

This replaces an earlier decision: SRC-045 and FR-047 say that synonyms stay in
the public glossary, now the iSAQB terminology. That page has no entries yet,
and the search does not wait for it.

Considered and not recommended:

- One separate file with all aliases: easy to survey, but it breaks unnoticed when a page is renamed. The overview page gives the same survey.
- Synonyms only in the terminology: covers explained terms only, not pages, modules or FAQ answers.
- Meaning-based search with a language model: needs a service or a large download, and nobody can say why a result appears.

## English and German

- Every alias belongs to one language. The build knows both lists on both sites.
- Results always open in the visitor's language (FR-001). "Schulungsfirma" on the English site finds "Training providers", in English.
- Aliases of the visitor's language rank above those of the other language.
- Words used in both languages (Provider, Workshop) may stand in both lists.
- A further language brings its own list. Until then English and German aliases work there.

## Who maintains it, and how

- **Owner:** the editorial team (STK-007), as for the site vocabulary (DT-047).
- **Start list, part of the first release:** the 20 to 30 most important concepts, about 5 aliases each. Sources: the different words in today's site texts, questions to the office, the names providers use for themselves. A language model may suggest words. A person approves each one.
- **No recording of searches.** The site must not store what visitors type, not even queries without a hit.
- **Then:** a person reviews the vocabulary regularly (proposal: once a quarter). Sources: new and renamed pages, questions to the office and the working groups, the overview page of all aliases, and the fixed list of typical queries. Two issues hold this task: https://github.com/isaqb-org/atrium/issues/120 for the rules and the start list, https://forgejo.isaqb.org/atrium/isaqb.org-site/issues/70 for the entries in the site repository.
- **Change:** one line in a file, by pull request, with the usual content review.
- **Tidy up:** when a page is deleted, its aliases go with it, because they stand in the same file.

Rules for editors:

- Would a visitor who types this word be happy with this page? If not, it is no alias.
- An alias is never shown as iSAQB's own name for something. The texts keep using the one name from the vocabulary.
- An alias must not favour a provider (GOAL-009). A provider's profile may carry only its own former names and abbreviations, never general words such as "best training" or the name of a competitor.

## Acceptance criteria

- **Given** the German site **when** I search for "Trainingsanbieter", "Trainingsprovider", "Anbieter", "Provider", "Schulungsfirma" or "Workshop-Anbieter" **then** the page with the list of training providers is among the first 3 results each time.
- **Given** the English site **when** I search for one of these words **then** I find the same page, in English.
- **Given** an alias with a typo ("Schulungsfrima") **then** the page is among the first 5 results (FR-005 applies to aliases, too).
- **Given** I type the beginning of an alias ("Schulungsf") **then** the page already appears in the popup.
- **Given** a result was found by an alias **then** it says so, for example "Trainingsanbieter (Schulungsfirma)", so that I understand why it is there.
- **Given** an exact title hit and an alias hit **then** the title hit comes first. An alias hit comes before a hit in the text.
- **Given** an alias of up to 3 characters **then** only the exact word finds it.
- **Given** an alias belongs to two targets **then** the build stops and names both, unless both are marked as intended. The search then shows both.
- **Given** an alias repeats the name of its target, or differs from it only by upper case, hyphen or umlaut **then** the build reports it as superfluous.
- **Given** the fixed list of typical queries (FR-001) **then** it holds at least one alias query per concept of the start list and language, and runs with every build.

## What to take from quality.arc42.org

Read in its code on 2026-12-31:

- **Take over:** aliases stay whole phrases, so a match at the start of an alias ranks above one somewhere inside. The search on its map page also reports by which alias it found something. The search page counts titles 10, aliases 5, tags 3 and text 1. Results are grouped, and the popup shows its keys at the bottom.
- **Do differently:** its aliases stand in two places, a central file and a field `aka` in the pages. It is in one language only, and it has no typo tolerance: it finds words by their beginning or a part of them. FR-005 asks for more, so copying its code is not enough.

## Decisions

By Gernot Starke on 2026-12-31:

1. Aliases live in the site vocabulary and in the pages, not in the terminology. This replaces the decision in SRC-045.
2. "Trainer" is related to training providers, not an alias. One person can have both roles.
3. A start list is part of the first release. RDM-003 planned synonyms for later.
4. Searches must not be recorded. The vocabulary is reviewed by people, as a task in two issues.

Still open: who in the editorial team does the review, and how often.

To follow at Capture: change FR-006, FR-047, DT-031, DT-036, DT-047 and RDM-003.
