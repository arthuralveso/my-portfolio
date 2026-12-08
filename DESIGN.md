# Design

A typographic portfolio on a neutral ground: near-black, dark only (there is no light theme and no theme toggle), heavy slab display type, and one colour, yellow, kept to a few highlights.

## Surfaces

Two surfaces, set by a class on the block. Components read `--surface`, `--fg`, `--fg-soft`, `--rule` and `--accent` and never check which one they sit on.

| Surface | Class | Used for |
|---|---|---|
| Jacket | `.jacket` | Header bar, home hero, page mastheads, contact panel, mobile menu |
| Paper | `.paper` | Case list, experience, about, toolbox |

## Color

| Token | Value | Role |
|---|---|---|
| `--jacket` | `#141412` | Base ground |
| `--jacket-ink` | `#f1eee6` | Type and rules |
| `--jacket-soft` | `#a19d92` | Labels |
| `--paper` | `#1b1a17` | Content sections, one step off the base |
| `--paper-ink` | `#f1eee6` | Text |
| `--paper-soft` | `#a19d92` | Labels, roles |
| `--paper-rule` | `#36342e` | Hairlines, dotted leaders |

Yellow (`--hl`, `#ffd400`) is the only colour and appears in four places: case figures, client names in the experience list, the primary button, and text selection. Figures and client names use `.mark`, which sets the type in yellow. Never use yellow as a background for a section, and never tint the photograph.

## Type

- **Display: Bevan 400** (`.display`). The name, page titles, section headings, case figures, the email address. One weight, so hierarchy is size alone. Mixed case, never all caps.
- **Text: Archivo Variable.** Body at 400 and 500; titles and companies at 700 with `font-stretch: 88–90%`; labels at 600, 88% width (`.label`).
- No monospace. Numerals that line up use `.num` (tabular figures).
- Nothing below `--fs-sm` (15px).

Scale: `--fs-name`, `--fs-title`, `--fs-h2`, `--fs-figure`, `--fs-lg`, `--fs-md`, `--fs-body`, `--fs-sm`, all in `src/styles.scss`.

## Layout

- 12 columns, `--pad` gap, content capped at `--max` (1360px) with equal side margins from `--gutter`.
- The home hero fills the first screen: name and role top left, portrait the full height on the right, pitch and actions bottom left, the imprint line of facts across the foot.
- Sections are separated by a 2px ink rule above their content and by `--section` of vertical space.
- Every page ends on the contact panel (the back cover).

## Components

- **Case list** (`app-case-list`): a contents page. Title, dotted leader, figure on the right in the accent colour. `[showTags]` adds the stack line.
- **Job list** (`app-job-list`): period, company and client, role, on the 12-column grid.
- **Contact panel** (`app-contact-panel`): heading, lede, four rows, footer line. `[primary]` makes its heading the page `h1` on `/contact`.
- **Buttons** (`.btn`, `.btn.ghost`): 52px tall, 2px ink border, 4px radius. Solid inverts to outline on hover and the other way round; both step down 2px on press.
- **Links** (`.link`): always underlined at 2px; the underline thickens on hover.
- **Portrait**: natural colour, no filter, no caption.

## Motion

One authored entrance per page: display lines rise out of their baseline (`.reveal`), and on the home cover the portrait wipes up. Nothing animates on scroll. Hover feedback is short (0.2–0.35s) on `--ease`. `prefers-reduced-motion` turns all of it off.
