# Spacing & Typography

The most common source of "one-off styling" in this codebase is ad-hoc spacing and heading sizing decisions. This reference centralizes the canonical patterns so you don't reinvent them per-page.

## Heading Sizes

Headings (`<h1>`-`<h6>`) are styled by `src/styles/base.css` element defaults. **Just write the semantic tag.** Don't reinvent with `<div className="text-Xxl font-bold">`.

Sizing for each level lives in one place: the `text-h1`-`text-h6` utilities in `src/styles/utilities.css`. Each bundles the **font-size and line-height** for that level (responsive). `base.css` `@apply`s `text-h1` to `<h1>`, `text-h2` to `<h2>`, and so on -- so these utilities are the single source of truth for heading sizing.

All headings default to `font-black` (weight 900) via `base.css`. The `text-h*` utilities carry size/line-height **only** -- not the weight. **Do not re-apply a weight** on a real heading -- a hardcoded `font-bold`/`font-semibold` sits in the utilities layer and silently overrides the base `font-black`, which is exactly the drift the heading-weight standardization removed. If you need a lighter weight for an eyebrow/kicker/label, that's a deliberate `font-normal`/`font-medium` choice, not a default.

| Tag | Sizing utility | Expands to | When to use |
|---|---|---|---|
| `<h1>` | `text-h1` | `text-4xl lg:text-5xl` | Page title -- ONE per page |
| `<h2>` | `text-h2` | `text-3xl lg:text-4xl` | Top-level section title |
| `<h3>` | `text-h3` | `text-2xl lg:text-3xl` | Subsection title |
| `<h4>` | `text-h4` | `text-xl lg:text-2xl` | Sub-subsection title |
| `<h5>` | `text-h5` | `text-md lg:text-xl` | Small heading |
| `<h6>` | `text-h6` | `text-sm lg:text-md` | Smallest heading; also used in `Alert`/`Callout` titles |

### Matching a heading size on any element

To make a non-heading element read at a given heading level's size, apply the utility -- never reconstruct the responsive pair by hand:

```tsx
// Wrong -- hand-reconstructs h2 sizing; drifts when the scale changes
<p className="text-3xl lg:text-4xl">Looks like an h2</p>

// Right -- one token, stays in sync with base.css
<p className="text-h2">Looks like an h2</p>
```

This is size and line-height only -- it does not apply `font-black`. Set weight separately on a non-heading element if the design wants it.

### Overrides

If you need a real heading at a different level's size (because the design calls for it), reuse the matching utility on the element:

```tsx
<h2 className="text-h1">A larger h2</h2>
```

Don't override structurally (e.g., using `<h1>` for an `<h3>`-sized element just to get the size). Heading hierarchy matters for screen readers.

### Skip-level prevention

Don't go from `<h2>` to `<h4>`. Screen reader users navigate by heading level, and gaps confuse the structure. If you need a smaller-looking heading, use the right level and override the size class.

### Hero "title" vs "header"

**`PageHero` and `HubHero` do NOT share a prop shape.** `PageHero`: `title` is the large heading and **always** the page `<h1>`; there is no `header` prop. `HubHero` has no `title`: `header` is the large heading and the `<h1>`, with optional `breadcrumbs` above it. Full prop shapes: `references/page-hero-walkthrough.md`.

### Markdown page titles

In-article (markdown) page titles render as a plain `<h1>` from the layout (`Docs`/`Static`/`Tutorial`) -- the `text-4xl lg:text-5xl` default, no special token. `PageHero` owns hero titles separately (`text-3xl ... lg:text-6xl`) -- don't copy hero sizes into article titles or vice versa.

## Content Spacing: the `.flow` rhythm

For prose-like content -- a sequence of mixed headings, paragraphs, and lists -- vertical spacing is owned by the opt-in **`.flow`** system, not by per-element `mt-*`/`mb-*`. Add `flow` to the content region and write semantic tags; the rhythm is automatic.

```tsx
<div className="flow">
  <h2>Section title</h2>
  <p>Body copy. No margin classes needed.</p>
  <h3>Subsection</h3>
  <p>More copy.</p>
</div>
```

It's already applied in markdown content -- the `MainArticle` in the `ContentLayout`, `Docs`, `Static`, and `Tutorial` layouts -- so MDX prose just works. On React pages, add `flow` to a prose region yourself (it is **not** a default on `MainArticle`, since many pages use it as a grid/layout container).

**The rhythm.** One responsive base unit `--space` (`--spacing(4)` = 16px mobile, `--spacing(6)` = 24px from `lg`); every gap is a `margin-top` multiple of it:

| Gap | Multiple | mobile / desktop |
|---|---|---|
| default -- any block to any block (heading->content, p->p, p->list, image->p) | `1x` | 16 / 24 |
| between list items (`li`->`li`) | `0.5x` | 8 / 12 |
| above a subsection heading (`h3`/`h4`) | `2x` | 32 / 48 |
| above a section boundary (a top-level `h1`/`h2`, or a `<section>`) | `3x` | 48 / 72 |
| above a CTA/button group (`[data-flow="cta"]`) | `2x` | 32 / 48 |

The designers' "heading hugs the content it introduces" effect is the `1x` default *below* a heading combined with the larger gap *above* it (3:1 for a section, 2:1 for a subsection) -- not a special tight value.

**Scope.** `flow` styles the direct children of the region *and* the direct children of any `<section>` one level inside it -- so wrap a group of `<h2>` + content in `<Section>`/`<section>` and it gets the rhythm without its own `flow` class. A component that renders its own `<section>` but manages its own spacing opts out with `data-flow="skip"`. The rules are zero-specificity (`:where()`), so a plain utility class still overrides any gap when you genuinely need an exception.

**To nest a group, reach for `<section>` (or `<Section>`), not `<div>`.** Flow reaches one level into a `<section>`, but a `<div>` is opaque to it -- its children get no rhythm at all:

```tsx
// children space correctly -- flow reaches one level into <section>
<div className="flow">
  <h2>Title</h2>
  <section>
    <h3>Subsection</h3>
    <p>Spaced.</p>
    <p>Spaced.</p>
  </section>
</div>

// the <div> blocks flow -- its children get NO rhythm
<div className="flow">
  <h2>Title</h2>
  <div>
    <h3>Subsection</h3>
    <p>No space above me.</p>
    <p>No space above me.</p>
  </div>
</div>
```

**`.flow` vs `Stack`/`gap`.** Use `.flow` for *prose* (mixed heading/paragraph/list streams). Use `Stack`/`gap-*` (below) for *composition* -- repeated like-shaped blocks (cards, grid items, control rows). Don't put both on the same container.

**Three subtleties in the shipped rules** (`base.css`):

- **`h2` is matched twice.** It appears in both the `2x` heading rule and the `3x` boundary rule; source order makes `3x` win for a top-level `h2`. An `h2` *inside* a `<section>` is usually the section's first child, so it gets no own gap and the `<section>` boundary owns the `3x`. Net: top-level `h2` = `3x`, nested section heading = the section's `3x`, an `h2` mid-section (rare) = `2x`.
- **The explicit list top-gap rule** (`:is(ul, ol)`) exists because the legacy global `ul`/`ol` rule sets `margin-top: 0` at higher specificity than the zero-specificity 1x default -- without it a list would sit flush against the block above it.
- **First children are skipped with `:where(:not(:first-child))`, not `* + X`.** Both match the same elements at the same specificity, but a `* +` selector makes Chrome restyle the whole page whenever a popover or dialog inserts a node at the top of `<body>`.

**Line-height** comes from the size-token pairing in `theme.css`; don't override it per component. For an intentional one-off, use the slash form (`text-base/base`), not a separate `leading-*` class.

## Spacing Scale

Tailwind v4 generates the full spacing scale automatically, including fractional values. You can use `mt-3.5` (14px), `mt-7.5` (30px), `inset-s-3.75` (15px), etc. without anything extra in `theme.css`. **Avoid nit-picky granularity** -- `mt-8` is good, `mt-9` is rarely worth it. Stick to common increments unless the design genuinely calls for a fractional value.

Common increments: `0`, `0.5` (2px), `1` (4px), `2` (8px), `3` (12px), `4` (16px), `6` (24px), `8` (32px), `12` (48px), `16` (64px), `20`, `24`, `32`, `48`, `64` ...

If you do need a fractional value, prefer scale syntax over arbitrary syntax. See "Arbitrary Values" in `references/tokens.md` for the priority order.

### Common patterns

| Use case | Class |
|---|---|
| Tight inline spacing (icon-text gap) | `gap-2` (8px) |
| Default item spacing in a list | `gap-4` (16px) |
| Between major content elements | `gap-6` or `gap-8` |
| Between content blocks within a section | `gap-12` (48px) or `gap-16` (64px) |
| Between sections on a page | `gap-16` to `gap-24` (64-96px) |
| Section padding (vertical) | `py-16` to `py-24` |
| Container horizontal padding | The `page` padding token (`px-page`), via `Section`/page layout -- not per-component |

These are heuristics, not rules. Match what surrounding components use rather than picking arbitrarily.

### Stack over `space-y-*`

Prefer the project's `Stack` primitive over `space-y-X` classes:

```tsx
// Less consistent:
<div className="flex flex-col space-y-4">{children}</div>

// More consistent:
import { Stack } from "@/components/ui/flex"
<Stack className="gap-4">{children}</Stack>
```

`Stack` defaults to `flex flex-col gap-2`. It also has a `separator` prop:

```tsx
<Stack separator={<HR />}>{items}</Stack>
```

`HStack` (`flex-row items-center`) and `VStack` (`flex-col items-center`) are also available.

### `Section` for page-level padding

`@/components/ui/section` handles the `<section>` wrapper with appropriate scroll-margin (so sticky-nav doesn't clip the heading when navigating to anchors). Use it for top-level page sections instead of writing your own `<section className="...">` chain.

### Page padding (`--page-pad`), rhythm (`--space`), hero (`--hero-pad`) tokens

Three responsive design tokens back the standard page metrics; all are registered in `theme.css` so they generate Tailwind spacing utilities (full table in `references/tokens.md`):

- **`--page-pad`** -- standard page/section horizontal padding: `--spacing(4)` (1rem) on mobile, `--spacing(8)` (2rem) from `md`. Use the `page` utilities (`px-page`, `p-page`, `pb-page`, `gap-page`, and the `*-page-2x` step) instead of hard-coding `px-4 md:px-8` or an arbitrary `px-(--page-pad)`. Keeps horizontal page padding consistent across pages. If you must hand-roll a full-bleed breakout, pair `px-page` with `-mx-page` (never a fixed `-mx-8`) so the negative margin tracks the responsive token and stays aligned across the `md` boundary -- but prefer a primitive's built-in full-bleed treatment (`Alert variant="banner"`, `HubHero`, `Card variant="ghost"`/`size="xs"`) over hand-rolling.
- **`--space`** -- the `.flow` rhythm base (`--spacing(4)` mobile, `--spacing(6)` from `lg`). `.flow` applies it automatically; when you need the same unit *manually* (an explicit gap or margin outside a flow region), reach for the `space` utilities (`mt-space`, `gap-space`, `space-y-space-2x`, `mt-space-half`, `mt-space-3x`, ...) rather than re-deriving `mt-4 lg:mt-6`.
- **`--hero-pad`** -- `PageHero`'s internal padding (`--spacing(8)`, 2rem). Use the `hero` utilities (`p-hero`, `px-hero`, `py-hero-2x`, `pe-hero`, `*-hero-half/-1.5x/-2x/-3x`) rather than arbitrary `p-(--pad)`/`calc(var(--pad)*1.5)`. Mostly internal to `PageHero`, but available for hero-adjacent chrome.

Prefer these tokens over the raw scale for page padding, flow rhythm, and hero padding so the metrics stay coherent and scale from a single variable.

**Canonical app-page skeleton.** Non-markdown pages (`app/[locale]/<route>/page.tsx`) compose these:

```tsx
import PageJsonLD from "./page-jsonld"  // import the page's JSON-LD component as `PageJsonLD` -- same name on every page

<>
  <PageJsonLD locale={locale} contributors={contributors} ... />
  <PageHero breadcrumbs={{ slug: "<route>" }} title={...} description={...} />  {/* or HubHero */}

  <main className="px-page pt-page-2x pb-page">       {/* horizontal page padding ONCE here */}
    <MainArticle className="flow *:[section]:py-space">  {/* flow rhythm; vertical section padding via the selector */}
      <Section id="overview">                          {/* chunk with header IDs for anchor nav */}
        <h2>Overview</h2>                              {/* semantic tags; size from base.css, rhythm from flow */}
        <p>...</p>
      </Section>

      <Section id="how-it-works" data-flow="skip" className="flex gap-space-2x *:flex-1 max-lg:flex-col">
        {/* every Section gets an id -- even flex/grid rows (see rule below) */}
        <div className="flow">...</div>
        <div className="relative max-lg:min-h-64">      {/* image fills the text-driven row height */}
          <Image className="absolute inset-0 size-full object-contain" ... />
        </div>
      </Section>

      <FileContributors className="border-t" ... />     {/* credits the article -> stays INSIDE */}
    </MainArticle>

    {/* End-of-page actions live OUTSIDE the article -- page-level UI, not a <section>; <main> already pads them */}
    <ContentFeedback />
  </main>
</>
```

**`<Section>` lives *inside* `MainArticle`.** The component is the unit of article content -- it inherits the `flow` rhythm and the `*:[section]:px-page` / `*:[section]:py-space` selectors that `MainArticle` sets, and none of that applies outside it. Don't put a `<Section>` above or below `<main>` (or outside `MainArticle`). For hero-adjacent bands, sticky sub-navs, or other page-level chrome that sits outside the article, use a plain `<section>`/`<div>` with explicit classes instead. (Every page in the app follows this -- `Section` only ever appears inside `MainArticle`.)

**Every `<Section>` gets a stable, unique `id`.** This is not optional and not just for sections wired to a `TabNav` today: the `id` is the anchor target for in-page nav, sidebars, and external deep links, and it pairs with the Section's built-in `scroll-mt` so those jumps land cleanly under any sticky header. Use a short kebab-case slug that names the section's *content* (`id="overview"`, `id="how-it-works"`), never a positional name (`id="section-2"`). The rule covers **every** section, including flex/grid `data-flow="skip"` rows -- an id-less section is an un-targetable hole in the page outline. (The merged `community` page predates this rule and is inconsistent; match the rule, not that page.)

**Where horizontal padding goes.** Prefer `px-page` on `<main>` once (as above) -- it pads the whole page, including end-of-page actions, with no per-section repetition. Only move it to `*:[section]:px-page` on `MainArticle` when sections have **edge-to-edge backgrounds** that must reach the viewport edges (full-bleed colored/highlight bands): with `px-page` on `<main>` those bands get squeezed and leave side whitespace, so the padding has to live on each section's content instead. Pick one model per page; don't combine them.

**Exempting one full-bleed section under `*:[section]:px-page`.** A self-padding, full-width widget (a data table with its own internal `px-*`, an edge-to-edge banner) shouldn't get the selector's page padding on top. If it's the **first** section, `*:[section]:not-first:px-page` pads every section *except* it -- no override needed. Otherwise reach for a plain `<div>` (not matched by `[section]`) rather than trying to zero it out: a bare `px-0` on the `<Section>` **loses** to the selector on specificity. `*:[section]:px-page` compiles to `:is(.parent > *):is(section)` (0,1,1), which beats `.px-0` (0,1,0), so the padding wins silently; `px-0!` works but is a smell. (Verified against Tailwind v4's `*`-variant output.)

**Vertical section rhythm.** `*:[section]:py-space` (or `py-space-2x`) on `MainArticle` gives every direct-child `<Section>` consistent top/bottom padding. The `.flow` rhythm still owns gaps *between* a section's own children.

The blanket selector is the right default, but vertical breathing room is partly a per-section visual call: full-bleed background bands and big-card sections usually want more (`py-space-3x`), while primarily-text or small-card sections look right on the default. When a page mixes both, a uniform `*:[section]:py-*` tends to over-pad the lighter sections -- in that case drop the selector and set `py-space-*` per `<Section>` instead. (Horizontal `*:[section]:px-page` stays uniform regardless; this judgment is vertical-only.)

**Flex/grid sections opt out of flow.** A `<Section>` that is itself a flex or grid container (a text+image row, a card grid) must carry `data-flow="skip"`, or the `.flow` rule will add a `margin-top` to its 2nd+ children and offset them within the row/grid. This holds at **any nesting depth** -- the flow scope is a descendant selector (`:where(.flow, .flow section:not([data-flow="skip"]))`), so a *nested* flex/grid section needs `skip` too. Prose-stack sections (heading + paragraphs + a single grid) stay non-skip and inherit rhythm from the parent flow.

**Side image filling a text-driven height.** To let the text column dictate a row's height while a decorative image sits beside it, make the image cell `relative` (a flex `*:flex-1` track) and the image `absolute inset-0 size-full object-contain`; add `max-lg:min-h-*` so the cell still has height when the row stacks on mobile. This beats guessing a `max-h-*` cap. Tune the image `sizes` to the real rendered width (a fixed px like `360px` for a height-capped side image; breakpoint `vw` for a full-width card-grid banner).

## Logical Spacing for RTL

Direction-dependent spacing always uses logical properties (`ms-`/`me-`/`ps-`/`pe-`/`border-s`/`text-start`/`inset-s-` ...). Vertical spacing (`mt-`, `pb-`, `top-`) is fine as-is. The full don't/do table lives in `references/i18n-rtl.md`.

## Breakpoints (Non-Default)

The project resets Tailwind defaults. From `src/styles/theme.css`:

| Token | Value | Common use |
|---|---|---|
| `sm` | 480px | Mobile landscape / large phone |
| `md` | 768px | Tablet |
| `lg` | 992px (NOT Tailwind's 1024px) | Desktop |
| `xl` | 1280px | Wide desktop |
| `2xl` | 1536px | Ultra-wide |

Mobile-first: write base styles for mobile, layer responsive prefixes (`sm:`, `md:`, `lg:`) for larger screens.

Most components need at most 2-3 breakpoint tiers. If you find yourself writing 4+ responsive variants, the component is doing too much -- decompose.

## Typography Scale

Tailwind text size utilities. Pair with leading utilities (`leading-base`, `leading-tight`, etc.).

| Class | Size | Common use |
|---|---|---|
| `text-2xs` | 10px | Fine print, tags |
| `text-xs` | 12px | Tags, captions, helper text |
| `text-sm` | 14px | Secondary body, button labels (sm) |
| `text-base` | 16px | Body text default |
| `text-md` | 16px | Same font-size as `text-base` (`--text-md` is `1rem`; only line-height differs) -- prefer `text-base` |
| `text-lg` | 18px | Lead paragraphs |
| `text-xl` | 20px | h4 (mobile) |
| `text-2xl` | 24px | h3 (mobile), h4 (desktop) |
| `text-3xl` | 30px | h2 (mobile), h3 (desktop) |
| `text-4xl` | 36px | h1 (mobile), h2 (desktop) |
| `text-5xl` | 48px | h1 (desktop) |
| `text-6xl` / `text-7xl` | 60-64px | Special: `HomeHero` only |

Sizes are the `--text-*` tokens in `theme.css` (the authoritative source). Note `text-md` resolves to `1rem` -- the same font-size as `text-base` (only line-height differs) -- so **prefer `text-base`** for body copy; `text-md` reads like a distinct step but isn't one.

The "Common use" column maps these raw sizes to heading levels for reference. When your intent is "match a heading level's size," reach for the `text-h1`-`text-h6` utilities (see "Heading Sizes" above) instead of the raw class -- they bundle the responsive size + line-height and track `base.css`.

Use semantic tokens (`text-body`, `text-body-medium`, `text-body-light`, `text-primary`, etc.) for color. See `references/tokens.md`.

### Don't mix arbitrary text sizes

`text-[2.5rem]`, `text-[1.125rem]`, etc. should be a last resort. They bypass the responsive scale and get inconsistent across the site. If a design calls for a size that isn't in the scale, raise it as a design question rather than baking the arbitrary value into a component.

## Arbitrary Values

Quick rule: prefer scale syntax over arbitrary syntax even for fractional values. See `references/tokens.md` for the full discussion. For responsive card/item grids, use the `Grid` component (`@/components/ui/grid`) or its `grid-cols-auto-*` utility rather than arbitrary track sizes; `grid-cols-bento` covers the bento layout -- documented in `tokens.md` under "Grid templates."

## Citations and Footnote Markers

A numbered citation or footnote marker is a `<sup>` wrapping a link whose text keeps its square brackets -- `[1]`, never a bare `1`.

```tsx
<sup>
  <Link href="#further-reading">{`[${n}]`}</Link>
</sup>
```

The brackets are load-bearing, not decoration. Superscript alone is easy to miss at small sizes and reads as a typo next to a number in the prose ("costs 21000 gas 2"), and a run of adjacent markers needs separating -- brackets do that without a comma, which would otherwise have to live in the link text or be faked with a CSS adjacency rule that cannot tell which markers belong to the same run.

Keep the number out of the translated string. Render the marker around or beside the string so translators never carry the numbering -- see `/open-source`, where a `footnote(n, section)` helper builds it.

A marker that is not a number -- a single `*` for one aside -- is still a bare `<sup>`, with no brackets. See `/bug-bounty`.

In generated or markdown-sourced text where the marker arrives as literal `[1]` in the prose, keep the brackets when you turn it into a link: `[[1]](url)` parses as a link whose text is `[1]`. The search modal's AI answers do this in `withCitationLinks` (`src/lib/utils/ask.ts`).

## Common One-Off Styling Anti-Patterns

These are the recurring patterns that cause "every page looks slightly different":

1. **Inline `<div className="flex flex-col gap-4">` chains** -- use `Stack`
2. **Custom card shells with hand-picked padding/border/radius** -- use `Card`
3. **`<p className="text-Xxl font-bold">` for prominent numbers** -- use `BigNumber`
4. **`<div className="text-5xl font-bold">` for headings** -- use `<h1>`-`<h6>`
5. **Page-level `<section className="my-32 py-16 px-4">`** -- use `Section`
6. **Page-level horizontal padding hand-rolled** -- check the page layout, not the section
7. **Per-element `mt-*`/`mb-*` chains on prose** -- add `.flow` to the content region and let the rhythm own the spacing

The pattern: when you reach for arbitrary values or inline class chains, pause and check whether a primitive already does this. The answer is almost always yes.
