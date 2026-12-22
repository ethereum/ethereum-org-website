# Lane: content

No `/code-review`. Check the changed lines for:

- Links: internal pages and `#anchors` exist, and the destination matches what the link text promises — a "Docs" link should not land on a generic support page. The content checks only warn on dead added external links; report each dead one.
- English strings (`src/intl/en/**`): a renamed ICU argument shows the raw key in every locale until the Intl Pipeline re-translates it (`blocking` unless the same PR updates the locales); a renamed key or an edit to a value the PR didn't mean to change (quotes, whitespace) throws away every translation; a new key that duplicates an existing translated one should reuse it.
- Images referenced from markdown must be co-located and use `./` relative paths; absolute `/images/` paths break the MDX render.
- Factual errors, and sentences that are ambiguous or contradict another page on the site that states the same fact. An edited line owns the errors it keeps.

## Editor pass

Run it when the PR adds a page, adds a section under a new heading, or rewrites at least a full paragraph; skip it for link, typo and listing-only changes and for additions of a sentence or two. Read the changed text as the reader it targets, with `public/content/contributing/style-guide/index.md` at hand, and check:

- Safety: guides and security pages never lead readers into a risky action, put the likely bad case (a leaked key, a scam) before the normal steps, on pages about lost access, stuck funds or recovery warn that "fix it for you" sites are scams, and point to several tools rather than one brand or one explorer's labels.
- Claims: no unqualified absolutes ("always", "any network", "instant", "lose funds") the sources don't support; maturity claims ("production-ready", "audited") need an independent source.
- Sources and time: the claim matches what its source says, credited to the right author; estimates stay estimates; shipped vs scheduled is in the right tense, with an "As of" date for anything that will change.
- Consistency: one term per concept across text, diagrams and UI labels; frontmatter `title`/`description` match the body when the PR changed either; jargon is defined on first use.
- Completeness: a how-to has a step for when it goes wrong (the deposit never arrives); a rewrite doesn't drop or regress recent content on the same page (check `git log -p` on the file).
- House components: FAQs use `ExpandableCard`; no raw emoji characters in prose.
- Typos in changed lines.

Report bar: factual errors, broken or misleading links, broken rendering and string edits that break or discard translations take the severity given above (`blocking` when merging ships broken content, per the core rules; otherwise `should fix`). Editor-pass issues on safety, claims, sources, tense, consistency, completeness and regressions are `should fix`. Voice, terminology (follow ETHGlossary), house components and typos are nits. Never flag text the PR didn't touch or rewrite.
