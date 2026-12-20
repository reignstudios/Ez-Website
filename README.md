Ez Language Website
===

**Foreign files: do not edit `src/Docs` here.** Make corrections in [the compiler documentation](https://github.com/reignstudios/Ez/tree/master/Ez.Design/Documentation). The tracked snapshot is for local previews only. Each Pages build replaces it on the runner with the complete directory from `master`, including additions and deletions. No sync commits or extra credentials are needed.

Pages also rebuilds daily at 06:17 UTC to pick up compiler-only changes. For an immediate refresh, choose **Actions → Deploy Ez website → Run workflow** on `main`.

**Foreign syntax file:** `src/assets/syntaxes/ez.tmLanguage.json` is the Ez VS Code extension's TextMate grammar. Edit it in the extension and replace this snapshot wholesale until GitHub builds fetch it directly. Shiki loads it in the browser using the Dark+ theme; preview with Jekyll and an internet connection for the esm.sh module.

## GitHub Pages

Select **Settings → Pages → Build and deployment → Source → GitHub Actions**. The **Deploy Ez website** workflow runs on pushes to `main` or manually from Actions. It uses the locked Jekyll version, reads `source: src` from `_config.yml`, and publishes `_site` at the configured Pages base path. The built-in branch publisher overrides the source directory.

To build/run locally:
---
1. Install Ruby and Gem.
2. Install `bundler` and `jekyll`: `gem install bundler jekyll`
3. Within the website directory, run `bundle install` for initial setup.
4. After that, run `bundle exec jekyll serve` to host locally at `http://localhost:4000`.
