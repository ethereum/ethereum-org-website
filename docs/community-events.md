# Community events data

The events pages (`/community/events/`, `/conferences/`, `/meetups/`, and the hackathons on `/developers/`) list two sources merged by `getEvents()` in `src/lib/events.ts`, outside the feed's day-long cache:

- **The ETHStars feed** from Geode Labs, fetched daily into a Netlify Blob (`src/data-layer/fetchers/fetchEvents.ts`).
- **Curated data** in `src/data/events/`, edited by pull request. It ships in the bundle, so a change is live as soon as the release that contains it deploys.

Meetup groups (no dates) live separately in `src/data/community-meetups.json`.

## Files

- `series.json`: recurring events (`EventSeries` in `src/lib/types.ts`), one entry per event that recurs in one place (`ethglobal-new-york`, not `ethglobal`) with a stable kebab-case `id`, official `link`, `type`, and ISO 3166-1 alpha-2 `country` (omit for series that move between countries). `aliases` lists the titles the feed uses for the series.
- `editions.json`: dated events (`CuratedEvent`). `startDate` and `endDate` (both required; equal for a one-day event) are `YYYY-MM-DD`, or `YYYY-MM` when only the month is announced (rendered as "March 2027" and left out of schema.org output). Every edition needs at least one `evidence` entry: the page that states its facts, a verbatim quote, and the date it was checked. Past editions stay in the file; ended events are filtered out at render time.

`logoImage` is a square icon from the event's own site (apple-touch-icon, manifest icon or SVG favicon; ETHGlobal editions use `https://cdn.ethglobal.com/events/<slug>/square-logo/default.png`). An edition without one shows its series logo. Skip hosting-platform icons (Luma, Devfolio, GitHub), `.ico` files, and white-on-transparent marks, which vanish on the light tile. Images are `https` URLs. The `fetch-meetup-images` task mirrors them to S3, so a new image appears only after the release deploys and the task's next daily run; until then the card shows the feed image or a placeholder. The task bundles the curated JSON, which is why changes to `src/data/events/` redeploy the data layer.

## Merging with the feed

A feed event and a curated edition are the same event when their dates overlap and they share a site (same host, and the same page unless one links the site root), a normalized title, or a series name or alias the feed title starts with as whole words (same type only, so side events stay separate). A feed event the feed types as "other" pairs on the series name alone when its dates overlap and it links to the site root of the edition or series (a root, so side events on shared hosts such as Luma stay separate). A feed event with stale dates is paired by series name or identical URL within the same year and type, but only when neither side has another candidate. Curated values win field by field; the feed fills fields the edition leaves empty (usually images and social links), and keeps its "City, Country" when the edition gives only a country. `status: "cancelled"` or `"hidden"` removes the edition and its feed match.

## Validation

`pnpm events:validate` (schemas in `src/data/events/schema.ts`) checks the schema, ISO codes, dates, evidence and duplicates; a unit test runs the same checks in CI. `pnpm events:validate --check-links` also requests every link and evidence URL of upcoming editions and warns about the ones that fail.
