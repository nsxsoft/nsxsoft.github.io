# NSXSOFT — Website (`nsxsoft.github.io`)

Bilingual (English / French) software studio website built with **Hugo** (`v0.173.0`) and a custom self-contained minimalist light/dark theme.

## Local Development

Start the local Hugo preview server with live reload:

```bash
hugo server -D
```

Then open [http://localhost:1313/](http://localhost:1313/) (Français, default) or [http://localhost:1313/en/](http://localhost:1313/en/) (English).

## Production Build Validation

```bash
hugo --gc --minify --panicOnWarning
```

## Project Structure

- `hugo.toml` — Site configuration, bilingual menus, and studio metadata (`email`, `github`, `formspreeEndpoint`)
- `i18n/en.toml`, `i18n/fr.toml` — UI labels and translations
- `content/en/` & `content/fr/` — Mirroring bilingual pages (`_index.md`, `projects/`, `blog/`, `about/`, `contact/`)
- `layouts/` — Custom Hugo templates (zero external theme dependencies)
- `assets/css/main.css` & `assets/js/main.js` — Minimalist light/dark styles and small vanilla JS enhancements (minified + fingerprinted via Hugo Pipes)
- `.github/workflows/hugo.yml` — Automated deployment to GitHub Pages on push to `main`

## Adding Content

- **New project**: Add matching files under `content/en/projects/<slug>.md` and `content/fr/projects/<slug>.md`.
- **New blog post**: Add matching files under `content/en/blog/<slug>.md` and `content/fr/blog/<slug>.md`.
- **Contact form**: By default, the form opens the visitor's email client (`mailto:`). To enable direct submission, set `formspreeEndpoint` in `hugo.toml`.

## Deploying to `nsxsoft.github.io`

1. Initialize Git and push to `https://github.com/nsxsoft/nsxsoft.github.io` on the `main` branch.
2. In GitHub repository **Settings → Pages**, set **Source** to **GitHub Actions**.
3. Every push to `main` automatically builds and publishes the site.
