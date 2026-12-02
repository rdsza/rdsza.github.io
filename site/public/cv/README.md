# Drop your PDFs here

Two files are wired up but not yet present. Add them and they appear
automatically on the next build — no code change needed.

| File to add | Where it shows up |
|---|---|
| `raison-dsouza-cv.pdf` | "Download CV" button on the homepage and `/cv/` |
| `raison-dsouza-research-statement.pdf` | "Full research statement" button on `/research/` |

For the research statement, also set `researchStatementPdf` in
[`src/data/site.ts`](../../src/data/site.ts) to `/cv/raison-dsouza-research-statement.pdf`.

Until a file exists, its button is hidden rather than linking to a 404 — see
`publicFileExists()` in [`src/lib/publicFile.ts`](../../src/lib/publicFile.ts).

Talk slides work the same way: put them anywhere under `public/` (e.g.
`public/slides/mm2025.pdf`) and set `slidesUrl` in the talk's frontmatter.
