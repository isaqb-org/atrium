# Search aliases: where they are and how they work

An alias is another word for a page: "Schulungsfirma" finds the training providers.

- **Where:** next to the thing they name, in the site repository: `content/vocabulary.yml` (parts of the site), `content/modules.yml` (modules), or the field `aliases` in the file of a page or FAQ answer.
- **How:** the build collects them for the search. Each works on the English and the German site and leads to exactly one page. The result names the alias: "auch: Schulungsfirma".
- **Change:** edit the word in its file, by pull request. The build stops if an alias leads to two pages or repeats the page's own name.
- **Review:** https://github.com/isaqb-org/atrium/issues/120
- **Rules:** DT-054, FR-006, FR-067. SRC-065 is the captured source.
- **What else one needs to know:** the section "Search aliases" in the README of atrium has an example, what makes a good alias, how aliases rank, what the build checks, and what is not built yet (typos).
