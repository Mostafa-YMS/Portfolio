# Design System

The source of truth for how this site looks and moves. A live version of the tokens and primitives is at `/design-system` (noindex, not in the sitemap).

## Principles

- **One bold thing**: the hero's slide editor, which mirrors between English and Arabic. Everything around it stays quiet.
- **Dark only, one hue**: a single blue accent on near-black surfaces. There is no light mode.
- **Items look like items**: anything in a set (focus areas, skill groups, highlights) sits on a card, and tags are tinted, so neither reads as body text.
- **Alternate sections**: pass `band` to every other `Section` so neighbours are separated by background, not only spacing.
- **Hover means clickable**: only `.card-interactive` lifts. Never add hover effects to static cards, tags, or list rows.
- **Server first**: only `EditorShowcase`, `NavLinks`, and `MobileMenu` are client components.

## Where styles live

| File                      | Contents                                                    |
| ------------------------- | ----------------------------------------------------------- |
| `src/app/globals.css`     | Tokens, base styles, `.card`, `.tag`, `.text-link`          |
| `src/styles/motion.css`   | All page motion, view transitions, reduced-motion overrides |
| `src/styles/showcase.css` | The hero slide editor                                       |

Use Tailwind utilities with token names first. Add a class only when a pattern repeats or cannot be expressed as a utility.

## Color

| Token            | Use                                  |
| ---------------- | ------------------------------------ |
| `canvas`         | Page background                      |
| `canvas-subtle`  | Footer, artwork background           |
| `surface`        | Cards                                |
| `surface-raised` | Menus, hover and current states      |
| `ink`            | Primary text                         |
| `muted`          | Body and secondary text              |
| `subtle`         | Metadata                             |
| `line`           | Default border color for all borders |
| `line-strong`    | Emphasized borders                   |
| `accent`         | Primary actions, markers, progress   |
| `accent-soft`    | Accent text, focus outline           |
| `accent-deep`    | Artwork and gradients only           |
| `accent-ink`     | Text on `accent`                     |

## Type

| Class          | Use                             |
| -------------- | ------------------------------- |
| `text-display` | The page's main name or title   |
| `text-heading` | Section headings, the lead card |
| `text-title`   | Items inside a section          |
| `text-lede`    | Introductions and long copy     |

An item inside a section must never be as large as the section's own heading; the lead project card is the one deliberate exception.

## Primitives

- `Section`: page section with heading, description, and vertical rhythm. Pass `id` to make it a navigation target, and list it in `src/lib/navigation.ts`.
- `Container`: page width and gutters.
- `Button`: `primary`, `secondary` (default), `ghost`; sizes `sm`, `md`. Use `asChild` to style a link.
- `TagList`: labelled list of short terms.
- `ProjectVisual`: project cover image, or category artwork when no image can be published.

## Motion

| Motion                          | Purpose                             |
| ------------------------------- | ----------------------------------- |
| Hero entrance, assistant stream | One load sequence, played once      |
| Language toggle                 | Shows the layout mirroring          |
| `.reveal` on project cards      | Brings in the main content          |
| `.timeline-progress`            | Draws the career timeline on scroll |
| `.scroll-progress`              | Reading progress in the header      |
| `project-art` view transition   | Connects a card to its case study   |

Rules:

- No infinite animations.
- Animate `opacity`, `transform`, `translate`, `scale`, and `rotate` only.
- Scroll effects use CSS `animation-timeline` behind `@supports`. Unsupported browsers show the final state.
- Motion goes inside `prefers-reduced-motion: no-preference`, so content is never hidden without it.

## Accessibility

- Focus styles are global (`:focus-visible`). Do not remove outlines or restyle them per component.
- One `h1` per page and no skipped heading levels.
- Main touch targets are at least 44px tall on small screens.
- Decorative artwork is `aria-hidden`.
