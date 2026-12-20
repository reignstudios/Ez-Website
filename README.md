Ez Language Website
===

**Foreign files: do not edit `src/Docs` here.** This directory is a snapshot of `Ez.Design/Documentation` from [the Ez compiler repository](https://github.com/reignstudios/Ez). Make corrections there alongside compiler changes. Until builds consume that directory directly, refresh by replacing the entire snapshot with the upstream directory. Jekyll supplies layout, navigation and HTML links at build time. The homepage and design notes belong to this repository.

**Foreign syntax file:** `src/assets/syntaxes/ez.tmLanguage.json` is the Ez VS Code extension's TextMate grammar. Edit it in the extension and replace this snapshot wholesale until GitHub builds fetch it directly. Shiki loads it in the browser using the Dark+ theme; preview with Jekyll and an internet connection for the esm.sh module.

## GitHub Pages

Select **Settings → Pages → Build and deployment → Source → GitHub Actions**. The **Deploy Ez website** workflow runs on pushes to `main` or manually from Actions. It uses the locked Jekyll version, reads `source: src` from `_config.yml`, and publishes `_site` at the configured Pages base path. The built-in branch publisher overrides the source directory.

To build/run locally:
---
1. Install Ruby and Gem.
2. Install `bundler` and `jekyll`: `gem install bundler jekyll`
3. Within the website directory, run `bundle install` for initial setup.
4. After that, run `bundle exec jekyll serve` to host locally at `http://localhost:4000`.
