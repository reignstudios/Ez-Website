Ez Language Website
===

**`src/Docs` contains local layout mockups only.** Open `/Docs/` to preview them. Links from other pages to individual compiler topics use the live site during mockup previews. Each Pages build replaces the entire directory with [the compiler documentation](https://github.com/reignstudios/Ez/tree/master/Ez.Design/Documentation) from `master`. Make real content changes there.

### Documentation folders

- Keep `index.md` at the root with the lowest numeric `nav_order`. Reserve `mockup: true` for the local index.
- Give each Markdown page a `title` and numeric `nav_order` in YAML front matter. The sidebar groups pages by directory, with no heading for root pages. Folder names become headings (`Language/Control-Flow` → `Language / Control Flow`). No folder index is required.
- The lowest `nav_order` in each folder determines its position. Pages within a folder follow `nav_order`, and **Next** follows the sidebar across folders. Use distinct numbers and leave gaps for additions.
- Use relative Markdown links like `[Tables](../Language/Mockup2.md)` between folders. Moving files changes their public URLs; update inbound links in the compiler and website together.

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
