# Blog MVP: Build Specification

> Audience: GitHub Copilot (Agent mode) and the author. Build exactly what is written here. Do not add features from the "Out of scope" list. If something is ambiguous, choose the simplest option and leave a `TODO` comment.

## 1. Product summary

A personal blog to document projects, share what the author is learning, and act as a portfolio. Tone is personal, casual, and polished. The author is the only user. Visitors only read. There are no accounts, no database, and no server code.

**Core loop:** visitor lands on Home, sees the featured post and recent posts, opens a post, reads it, and learns who the author is on About.

**Publishing workflow:** write a markdown file, commit, push. The host rebuilds automatically.

## 2. Tech stack (fixed)

| Concern | Choice |
|---|---|
| Framework | Astro (latest stable), static output, TypeScript |
| Content | Astro Content Collections, markdown files, Zod schema |
| Styling | Plain CSS with CSS variables. No UI framework, no Tailwind. |
| Images | Astro's built-in image handling (`astro:assets`) |
| Hosting | GitHub Pages, deployed by a GitHub Actions workflow |
| Package manager | npm |

Constraints: no client-side JavaScript unless a feature strictly needs it (the mobile nav may use a small amount or pure CSS). No external fonts or CDNs. Use the system font stack.

## 3. Project structure

```
/
├─ .github/
│  ├─ copilot-instructions.md        (see section 12)
│  └─ workflows/deploy.yml
├─ public/favicon.svg
├─ src/
│  ├─ assets/
│  │  └─ posts/<slug>/               (images used by that post)
│  ├─ components/
│  │  ├─ Header.astro
│  │  ├─ Footer.astro
│  │  ├─ PostCard.astro
│  │  ├─ FeaturedPost.astro
│  │  └─ CategoryTag.astro
│  ├─ content/
│  │  ├─ config.ts                   (collection schema)
│  │  └─ posts/<slug>.md
│  ├─ layouts/
│  │  ├─ BaseLayout.astro            (html shell, head, header, footer)
│  │  └─ PostLayout.astro
│  ├─ pages/
│  │  ├─ index.astro
│  │  ├─ about.astro
│  │  ├─ 404.astro
│  │  └─ posts/[...slug].astro
│  ├─ styles/
│  │  ├─ tokens.css                  (all colors, spacing, type)
│  │  └─ global.css
│  └─ site.ts                        (site name, author, links, constants)
├─ astro.config.mjs
└─ SPEC.md
```

## 4. Site configuration (`src/site.ts`)

Single source of truth. Components import from here; never hard-code these values elsewhere.

```ts
export const SITE = {
  name: '[Jessie]',            // TODO: replace
  description: '[One sentence about the blog]',
  email: '[jessie.li6326@gmail.com]',     // TODO: replace
  github: 'https://github.com/[username]', // TODO: replace
  recentCount: 3,
};
```

## 5. Content model

Each post is `src/content/posts/<slug>.md` with this frontmatter. The filename (without `.md`) is the URL slug.

| Field | Type | Required | Rules |
|---|---|---|---|
| `title` | string | yes | |
| `date` | date | yes | Controls ordering, newest first |
| `summary` | string | yes | 1-2 sentences, max 200 characters, shown on cards |
| `category` | enum | yes | `Project`, `Research`, or `Learning` |
| `cover` | image | no | Imported via the schema's `image()` helper |
| `coverAlt` | string | required if `cover` is set | Fail the build if `cover` exists without `coverAlt` |
| `featured` | boolean | no | Default `false` |
| `draft` | boolean | no | Default `false` |
| `repo` | URL string | no | GitHub link, shown as a button on the post page |

Behavior rules:
- Posts with `draft: true` are excluded everywhere in production builds (lists, post routes). They may show in `npm run dev`.
- All post lists sort by `date`, newest first.
- The **featured post** is the newest non-draft post with `featured: true`. If none exists, hide the Featured section entirely.
- **Recent posts** = newest `SITE.recentCount` non-draft posts, excluding the featured post.
- Put shared list/sort/filter logic in one helper (`src/lib/posts.ts`) used by all pages.

## 6. Pages

The wireframe has three screens: Home, Post, About. Layouts below are the source of truth for structure.

### 6.1 Home (`/`)

Top to bottom, inside a centered container (max width 1040px, 32px side padding):
1. **Intro row:** optional circular profile photo (140px) on the left, text on the right. Text is an `h1` with a casual first-person intro (1-2 sentences) and a muted supporting paragraph. If no photo exists, show text only. On narrow screens the photo stacks above the text.
2. **Featured** (small uppercase eyebrow heading): one large card, two columns (cover image left, text right). Text: category tag, title, date, summary. Hidden if no featured post.
3. **Recent posts** (eyebrow heading): a responsive grid of `PostCard`s, `repeat(auto-fit, minmax(260px, 1fr))`, 24px gap.
4. Footer.

### 6.2 Post (`/posts/<slug>/`)

Single reading column, max width 720px:
1. "← Back to home" link
2. Category tag
3. `h1` title
4. Meta row: date, and if `repo` is set, a button "View repo on GitHub"
5. Cover image (16:9, optional)
6. Markdown body
7. "← Back to home" link at the end

Body styling: 18px text, line-height 1.7, generous heading spacing. Images and figures scale to the column (`max-width: 100%; height: auto`). Support `<figure>` and `<figcaption>` written as raw HTML in markdown for captions. Code blocks scroll horizontally inside their own container, never the page.

### 6.3 About (`/about/`)

Reading column (max 720px): optional profile photo (160px), `h1`, a short story-style paragraph, "What this blog is for" section, and a closing section "Say hi or see what I'm building" with two button links: Email (`mailto:`) and GitHub. All copy is placeholder in `[brackets]` for the author to replace.

### 6.4 404

Friendly one-line message in the site's voice and a link home.

## 7. Components

| Component | Props | Notes |
|---|---|---|
| `Header` | none | Site name (links home) on the left, links Home and About on the right. Highlights the current page with `aria-current="page"`. Links wrap or stack gracefully at 360px width; no hamburger needed for two links. |
| `Footer` | none | Left: casual line "Built by me, written by me." Right: Email and GitHub text links from `SITE`. |
| `CategoryTag` | `category` | Small uppercase label with a border. Three variants that differ in **lightness, not just hue**: Project = dark fill with light text, Research = outlined on white, Learning = light grey fill with dark text. |
| `PostCard` | post entry | Whole card is one link. Order: tag, optional cover (16:9), title, date, summary. Without a cover, the card simply omits the image (no empty gap). |
| `FeaturedPost` | post entry | Larger version of the card with the two-column layout. |

## 8. Visual design

The wireframe is greyscale on purpose. Implement it faithfully, but put every color, size, and spacing value in `tokens.css` as CSS variables so an accent color can be added later without touching components.

| Token | Value |
|---|---|
| Text | `#222` |
| Muted text | `#595959` (must keep 4.5:1 on white) |
| Background | `#fff` |
| Borders | 2px solid `#222` |
| Placeholder / light fill | `#e6e6e6`, `#d6d6d6` |
| Font | `system-ui, -apple-system, "Segoe UI", sans-serif` |
| Container | max 1040px (home), 720px (reading) |

Style notes: generous whitespace, bordered flat cards, no shadows or gradients, no emoji. Voice in UI text is conversational.

## 9. Accessibility and quality

- Semantic landmarks: `header`, `nav`, `main`, `footer`. One `h1` per page.
- Every informative image has alt text. The `cover` schema enforces `coverAlt`.
- Visible keyboard focus on all links and buttons. Interactive targets at least 44px tall.
- Real `<a>` and `<button>` elements only.
- Text contrast at least 4.5:1.
- Responsive from 360px to 1440px with no horizontal page scroll.
- Each page sets a unique `<title>` and `<meta name="description">` (posts use `summary`), plus basic Open Graph tags (`og:title`, `og:description`, `og:image` when a cover exists).

## 10. Sample content (required)

Create four posts so the design is tested against realistic material. Write them in a casual first-person voice, mark them clearly as sample with a `[SAMPLE]` prefix in the title, and keep the author able to delete them easily. Use simple SVG placeholder images in `src/assets/placeholder/` where an image is needed.

| Slug | Category | Flags | Tests |
|---|---|---|---|
| `sample-featured-project` | Project | `featured: true`, `repo` set | Featured layout, cover image, repo button, 2-3 body images with captions |
| `sample-research-summary` | Research | | Longer text, a diagram image, wide image scaling |
| `sample-learning-note` | Learning | no cover | Card without an image |
| `sample-project-update` | Project | | Mixed card types in the grid |

Include one deliberately long title and one tall image to check wrapping and scaling. Add one post with `draft: true` to confirm drafts are hidden in production.

## 11. Deployment (GitHub Pages)

- `astro.config.mjs` sets `site` to `https://<username>.github.io` and, if the repo is not named `<username>.github.io`, `base` to `/<repo-name>`. Keep both in one clearly commented place.
- Use internal links that respect `base` (build them with `import.meta.env.BASE_URL`).
- `.github/workflows/deploy.yml` builds on push to `main` using the official Astro GitHub Pages action pattern and publishes to Pages.
- Repo setting required (manual): Settings, Pages, Source = **GitHub Actions**.

## 12. Copilot instructions file

Create `.github/copilot-instructions.md` with:

```
This is a static Astro blog. Read SPEC.md before making changes.
- TypeScript, plain CSS with variables from src/styles/tokens.css. No CSS frameworks.
- Content lives in src/content/posts as markdown validated by src/content/config.ts.
- Site-wide values come from src/site.ts. Do not hard-code them.
- Shared post filtering and sorting lives in src/lib/posts.ts.
- Keep components small. No client-side JS unless required.
- Do not add features listed under "Out of scope" in SPEC.md.
- Casual, friendly microcopy. Accessible, semantic HTML.
```

## 13. Build order (prompt Copilot one step at a time)

After each step, run `npm run dev` and check the result before moving on. Commit after each working step.

1. **Scaffold.** "Read SPEC.md. Create the Astro project with the structure in section 3, TypeScript, the tokens.css and global.css files from section 8, and BaseLayout with the Header and Footer from section 7."
2. **Content model.** "Implement src/content/config.ts per section 5, including the rule that coverAlt is required when cover is set, and src/lib/posts.ts with the filtering, sorting, featured, and recent helpers."
3. **Sample content.** "Create the four sample posts and placeholder images from section 10."
4. **Components.** "Build CategoryTag, PostCard, and FeaturedPost per section 7."
5. **Pages.** "Build the Home, Post, About, and 404 pages per section 6, using the helpers from step 2."
6. **Polish.** "Check responsiveness at 360px and 1440px, keyboard focus, alt text, and per-page titles and descriptions against section 9. Fix any gaps."
7. **Deploy.** "Add the GitHub Pages workflow and config from section 11."

## 14. Acceptance criteria

- [ ] `npm run build` succeeds with no errors or warnings about content.
- [ ] Home shows intro, the featured post, and 3 recent posts (not duplicating the featured one).
- [ ] Removing `featured: true` from every post hides the Featured section.
- [ ] Draft posts do not appear in the production build.
- [ ] Each post page shows tag, title, date, optional cover, body, and back links; the repo button appears only when `repo` is set.
- [ ] A post with no cover renders cleanly as a card and as a page.
- [ ] Setting `cover` without `coverAlt` fails the build.
- [ ] Images never overflow the reading column at 360px.
- [ ] Header, footer, and About links all work, including under the GitHub Pages `base` path.
- [ ] Every page has a unique title and description.
- [ ] Adding a new `.md` file and pushing publishes a new post with no code changes.

## 15. Out of scope for the MVP

Do not build: all-posts archive page, tags or category filtering, search, comments, newsletter, analytics, dark mode, RSS, reading time, related posts, CMS or admin UI, draft scheduling, color palette switcher, Mermaid diagrams, a dedicated portfolio page.

Planned next (v1.1): archive page (needed around 8-10 posts), dark mode, RSS, reading time.
