# Blog Design Kit (High Fidelity, Blue and Yellow)

This kit turns the greyscale wireframe into a finished visual design. **Where this file and SPEC.md disagree on visuals (SPEC section 8), this file wins.** Structure, content model, routes, and behavior still come from SPEC.md.

## The look
Light blue page, dark blue navigation bar and cards, light yellow titles, Times New Roman everywhere.

**Why titles sit on dark blue:** light yellow text on a light blue background is almost unreadable (contrast about 1.1:1, and 4.5:1 is the minimum for text). So every title is light yellow on a dark blue chip, banner, bar, or card. Never place yellow text directly on the light blue page.

## Tokens
All values live in `tokens.css` as CSS variables. Never hard-code them in components.

| Token | Value | Use |
|---|---|---|
| `--bg` | `#DCEEFB` | Page background (light blue) |
| `--navy` | `#1E4E8C` | Nav bar, cards, title banners, primary buttons |
| `--navy-deep` | `#12355F` | Body text, text on yellow/sky fills |
| `--yellow` | `#FFF3B0` | All titles, active nav pill |
| `--sky` | `#BFD9F2` | Dates and Learning tag on cards |
| `--muted` | `#2F4B6E` | Secondary text on the page |
| `--border` | `#A9CBEA` | Reserved for dividers |
| `--radius` / `--radius-sm` / `--radius-pill` | 16px / 12px / 999px | Cards and banners / images / tags and buttons |
| `--font-body` / `--font-head` | Times New Roman, Times, serif | All text |

Contrast pairs were chosen to meet 4.5:1 for text (yellow on navy is about 7:1, white on navy about 8.7:1). Re-check with a contrast tool if you change any color.

## Typography (Times New Roman looks small, so sizes are larger)
| Role | Size |
|---|---|
| Page title (h1 banner) | 46px (48px on post and About) |
| Post section heading (h2 chip) | 28px |
| Card title | 24px (34px on featured card) |
| Body | 19px base, 21px in posts, line-height 1.7 in posts |
| Intro paragraph | 21px |
| Nav links, buttons | 19px / 18px |
| Section label (Featured, Recent posts) | 16px bold uppercase |
| Date, caption | 16px |
| Tag | 13px bold uppercase |

Under 600px wide, reduce h1 to 34px and the featured title to 26px.

## Components
- **Header:** full-width navy bar, 72px tall. Site name 26px bold yellow. Links white; the current page is a yellow pill with dark text and `aria-current="page"`.
- **Titles:** h1 is a navy banner with yellow text (20px 28px padding, 16px radius). Section labels and post h2s are navy chips with yellow text.
- **PostCard:** navy card, 16px radius, 16px padding, soft shadow that grows on hover. Title yellow, date sky blue, summary white. The whole card is one link. With no cover, omit the image entirely.
- **FeaturedPost:** same card with 24px padding and two columns that stack under about 640px.
- **CategoryTag:** pill. On cards: Project = yellow fill, Research = yellow outline, Learning = sky fill. On the page (post header): Project = navy fill with yellow text, Research = navy outline, Learning = yellow fill. They differ by fill, outline and lightness, not hue alone.
- **Buttons:** pill, bold. Primary = navy fill, yellow text. Secondary = transparent with navy border and text.
- **Footer:** 2px navy top border, 96px space above, muted line on the left, Email and GitHub links on the right.
- **Focus:** 3px dark blue outline with 3px offset (yellow inside the nav bar).

## Layout
Home container 1040px, reading column 720px, 32px gutters. Cards grid: `repeat(auto-fit, minmax(260px, 1fr))`, 24px gap.

## Assets
| File | Put it at | Used for |
|---|---|---|
| `assets/favicon.svg` | `public/favicon.svg` | Browser tab icon |
| `assets/profile-placeholder.svg` | `src/assets/profile.svg` | Home and About photo until you add a real one |
| `assets/cover-project.svg` | `src/assets/placeholder/` | Sample Project covers |
| `assets/cover-research.svg` | `src/assets/placeholder/` | Sample Research cover |
| `assets/diagram-placeholder.svg` | `src/assets/placeholder/` | Sample diagram in a post |
| `assets/og-default.svg` | `public/` | Default social image. Export a 1200x630 PNG before launch, since many sites don't show SVG previews. |

All are simple placeholders drawn for this kit. Replace them with your own.

## Previews
`previews/home.html`, `post.html`, and `about.html` are standalone pages with the final CSS. Open them in a browser to see the target design. Use them as a visual reference, not as code to copy into Astro.

## Using this kit with Copilot
1. Put `DESIGN.md` next to `SPEC.md`, copy `tokens.css` to `src/styles/tokens.css`, and copy the assets as listed above.
2. Add this line to `.github/copilot-instructions.md`: `For all visual styling follow DESIGN.md and use only variables from tokens.css.`
3. When you prompt for components or pages, add: "Follow DESIGN.md exactly for visuals and match previews/*.html."
