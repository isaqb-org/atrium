# Glossary and glossary graph on isaqb.org

Note written by Claude on 2026-12-28, from a conversation with GernotS about a
prototype in a working copy of the glossary repository
(https://github.com/isaqb-org/glossary). The prototype is not published.

## What is wanted

The iSAQB Glossary of Software Architecture Terminology appears on isaqb.org in
the site's layout, as pages of the site and not as a link to a file. A visitor
looks up a term on a page of its own, browses the terms from A to Z, and
explores terms and references in a graph, as on
https://quality.arc42.org/full-quality-graph.

In the wiki this is wanted as an architecture page, a solution or a concept,
that refers to the glossary requirement.

## The pages

| Page | Address | What it shows |
|---|---|---|
| Entry page | `/<lang>/glossary/` | A small graph and the list from A to Z |
| Term | `/<lang>/glossary/<term>/` | Definition, the name in the other language, topic, links to and from other terms, sources |
| Reference | `/<lang>/glossary/references/<reference>/` | The reference and the terms that cite it |
| Full graph | `/<lang>/glossary/graph/` | All terms and references |

- `/glossary/` is the short address and leads to `/en/glossary/`.
- Today's page `/service/cpsa-glossary/` and its German twin redirect to the
  entry page.
- `graph` and `references` are names no term may have.
- The HTML file and the PDF stay on public.isaqb.org. The entry page links the
  PDF.
- `glossary.isaqb.org` may lead to `/glossary/` later.

**Entry page.** The small graph has the term Software Architecture in the
centre and the topics around it. A line between two topics is thicker the more
links run between their terms. Selecting a topic lists its most linked terms.
A button opens the full graph. Below the graph stands every term and reference
from A to Z, with a filter by topic, as plain links.

**Full graph.** The graph fills the window. A slim header holds the way back,
the search and the language. Above the graph are two options: the topic, and
references on or off. Below it is a legend. Selecting an entry opens it beside
the graph.

## The graph

- Nodes are terms and references. A line is a link from one definition to
  another term, or a citation of a reference.
- The graph draws only what the definitions contain. The prototype also draws
  167 proposed links, found by a script and by Claude. They are a work list
  for the glossary working group and stay out of the public graph.
- The graph arranges itself for about two seconds after loading and after a
  change of its options, then stands still. A visitor can drag a node. With
  "reduce motion" set, the graph appears already arranged.
- Without JavaScript the list and the pages of the terms hold everything.
- Topics group the terms. The prototype has eight, proposed by Claude and not
  reviewed: Fundamentals & process, Quality & requirements, Evaluation &
  decisions, Structure & principles, Patterns & styles, Domain & data,
  Documentation & views, Security. The working group may add the Advanced
  Level modules or the sections of the Foundation Level curriculum as other
  groupings.

## How the content gets to the site

1. The glossary repository builds an export file, `glossary.json`, with every
   release, next to the HTML file and the PDF. It holds the terms, the
   references and the links between them.
2. The site repository holds a copy of that file. A scheduled job fetches the
   released file and opens a pull request when it differs.
3. The site builds the entry page and a page per term and reference from the
   copy.
4. The site adds the small graph to the entry page, and the full graph as a
   page of its own.
5. The working group decides on the topics and on the proposed links. Topics
   become an attribute in the term files.

Steps 1 and 3 are useful without the graphs. GernotS wants all five.

## Two glossaries, two names

On the site, "glossary" means the glossary of software architecture terms. The
planned "public glossary" with iSAQB's own words, such as training provider or
accreditation, becomes the "iSAQB terminology": one page with a table at
`/<lang>/terminology/`, kept in `content/terminology/`. Each row has the word,
one or two sentences, its synonyms for the search, and a link to the page
where the matter is at home.

The terminology has no entries yet. The wiki's domain terms hold 25 candidates
in the iSAQB context. Only one of them, iSAQB, is also a term of the glossary.

The terminology does not become part of the FAQ. The search by synonym and the
editorial team's check of new texts need one list of all words, and an FAQ
entry answers a question somebody asks.

## What changes in the wiki

- DT-031 gets the name "iSAQB terminology". Done before the capture, on
  request, together with the folder name in the site repository rules.
- The pages that name the public glossary follow: FR-001, FR-006, DT-034,
  DT-036, DT-043, GOAL-002, GOAL-005, STK-007, RDM-003, CON-001.
- The glossary gets a domain term of its own.
- DR-010, a draft, records how the content gets to the site.
- EIF-001 says that atrium holds no copy of what public.isaqb.org offers. The
  copy of the export file contradicts that.
- No functional requirement asks for the glossary pages or the graph yet.
- The glossary working group is not a stakeholder in the wiki yet.

## Brand guide

The brand guide gets a version 1.2. Section 09 says "Nothing moves on its own,
except the provider marquee." The graph becomes the second exception, with the
limits named above. Section 08 gets one more page pattern for the full graph:
header bar only, without title band and footer.

## Numbers on 2026-12-28

288 terms, 42 references, 334 links between terms, 99 citations, 40 of them of
ISO 25010. 102 terms link to no other term, and 89 have no line at all. The
count is from a branch with nine terms that are not yet released.

## Open

- The glossary working group has not yet agreed to build the export file.
- Who maintains the scheduled job in the site repository.
- Languages beyond English and German.
