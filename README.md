# rdsza.github.io/webpage

Personal academic website of Raison Dsouza. Built with Jekyll on a slimmed-down fork of [academic-pages](https://github.com/academicpages/academicpages.github.io) (itself a fork of [Minimal Mistakes](https://mmistakes.github.io/minimal-mistakes/)).

**Live site:** <https://rdsza.github.io/webpage/>

**Deploys automatically** to GitHub Pages on every push to `master` via the workflow at [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml).

---

## Local development

```sh
bundle install      # one-time, installs Ruby gems
make serve          # starts dev server with livereload at http://127.0.0.1:4000/webpage/
```

Other Make targets: `make build`, `make clean`.

## Adding content

All scaffolds are Makefile targets — they prompt for a title, pick today's date, and drop a fresh file from `_templates/` into the right collection:

| Command | Where it goes | Use for |
|---|---|---|
| `make new-post` | `_posts/` | Blog post / technical note |
| `make new-pub` | `_publications/` | Journal article, preprint |
| `make new-talk` | `_talks/` | Conference talk, invited seminar |
| `make new-teaching` | `_teaching/` | Course, tutorial, summer school |

Then edit the generated Markdown file. Frontmatter conventions (date, venue, citation, etc.) are documented in each template under [_templates/](_templates/).

### Publications categorisation

Each file in `_publications/` should set `category:` in its frontmatter to one of:

- `methods` — ML / computational method-development papers
- `applications` — collaborative domain-science work
- `earlier` — Ph.D.-era ultrafast / quantum chemistry papers

The [`/publications/`](_pages/publications.md) page renders one section per category.

## Editing the CV

The CV is entirely data-driven from [`_data/cv.yml`](_data/cv.yml) — no HTML to touch. Edit the YAML and the [`/cv/`](_pages/cv.md) page re-renders automatically. Sections include: summary, education, experience, skills, conferences, service, mentorship, grants, awards, certifications, languages.

## Navigation

Top-nav links are configured in [`_data/navigation.yml`](_data/navigation.yml). Commented-out entries (Talks, Teaching, Portfolio) are hidden but their pages still build.

## Project layout

```
_config.yml           # site-wide settings (author, baseurl, plugins)
_data/
  cv.yml              # CV source of truth
  navigation.yml      # top-nav links
  ui-text.yml         # i18n strings
_pages/               # static pages (about, research, software, publications, cv, …)
_posts/               # blog posts
_publications/        # publication entries (category-grouped)
_talks/               # talks & invited seminars
_teaching/            # teaching / outreach
_layouts/             # HTML layouts (default, single, archive, talk, …)
_includes/            # reusable HTML fragments
_sass/                # SCSS partials
_templates/           # scaffolding templates used by `make new-*`
assets/               # site CSS/JS entry points
files/                # downloadable PDFs (CV, papers)
images/               # site images
```

## Deployment

The deploy workflow runs `bundle exec jekyll build` under Ruby 3.3 and publishes to the `github-pages` environment. Pages source is set to **GitHub Actions** (not legacy), so the workflow is authoritative.

To trigger a deploy without a code change:

```sh
gh workflow run deploy.yml
gh run watch       # follow until done
```

## Tech stack

- **Jekyll 3.9.3** via the `github-pages` gem (pinned to `~> 228`)
- **Theme:** custom — slimmed-down `academic-pages` (~9 dead pages, 15+ dead includes, and the `talkmap` subsystem removed in 2026-05-19 cleanup)
- **Ruby 3.3** on CI (3.2 locally)
- **Deploy:** GitHub Actions → GitHub Pages

## License

MIT (inherited from upstream Minimal Mistakes). See [LICENSE](LICENSE).
