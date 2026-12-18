This is a static Astro blog. Read SPEC.md before making changes.
- TypeScript, plain CSS with variables from src/styles/tokens.css. No CSS frameworks.
- Content lives in src/content/posts as markdown validated by src/content/config.ts.
- Site-wide values come from src/site.ts. Do not hard-code them.
- Shared post filtering and sorting lives in src/lib/posts.ts.
- Keep components small. No client-side JS unless required.
- Do not add features listed under "Out of scope" in SPEC.md.
- Casual, friendly microcopy. Accessible, semantic HTML.
- For all visual styling follow DESIGN.md and use only variables from src/styles/tokens.css.