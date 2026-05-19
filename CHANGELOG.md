# Changelog

Notable changes to this site. For routine content updates (new posts, new
publications, CV edits), check `git log` — only structural or workflow
changes are recorded here.

## 2026-05-19 — Phase 2: Slim Gemfile + project docs

- Removed `jekyll-paginate` and `jekyll-gist` from `_config.yml`
  plugin/whitelist (neither was being used).
- Replaced the upstream `academic-pages` README with project-specific
  documentation: local dev, content scaffolding, CV editing, deploy.
- Removed `CONTRIBUTING.md` (was upstream-fork instructions, not
  applicable to a personal site).
- Replaced the inherited Minimal Mistakes changelog with this file.

## 2026-05-19 — Phase 1: Dead-code cleanup

- Removed 9 dead pages, 3 orphaned includes, the `talkmap` subsystem,
  the `markdown_generator/` TSV pipeline, dead `_data` files, and
  9 orphan demo images.
- Untracked `.DS_Store`; expanded `.gitignore`.
- Trimmed Makefile (`generate-pubs` / `generate-talks` targets removed).
- Build remains clean on Jekyll 3.9.3.

## 2026-05-18 — Faculty-application reframing

- New `/research/` page (themed: manifold learning, low-SNR detection,
  scalable ML systems, earlier work).
- New `/software/` page (cisTEM, ManifoldEM Python, infrastructure).
- Rewrote `about.md` and CV summary to lead with ML methods rather
  than research-software-engineering framing.
- Reordered CV skills (ML / Data Science first).
- Regrouped `/publications/` into Methods / Applications / Earlier-work
  sections via a `category:` frontmatter field.
- Switched GitHub Pages source from legacy build to GitHub Actions
  workflow (`.github/workflows/deploy.yml`); bumped action versions
  to clear Node 20 deprecation warnings.
