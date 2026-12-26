Ez Language Website
===

**`src/Docs` contains local layout mockups only.** Open `/Docs/` to preview them. Links from other pages to individual compiler topics use the live site during mockup previews. Each Pages build replaces the entire directory with [the compiler documentation](https://github.com/reignstudios/Ez/tree/master/Ez.Design/Documentation) from `master`. Make real content changes there.

### Documentation folders

- Keep `index.md` at the root with the lowest numeric `nav_order`. Reserve `mockup: true` for the local index.
- Give each Markdown page a `title` and numeric `nav_order` in YAML front matter. The sidebar groups pages by directory, with no heading for root pages. Folder names become headings (`Language/Control-Flow` → `Language / Control Flow`). No folder index is required.
- The lowest `nav_order` in each folder determines its position. Pages within a folder follow `nav_order`, and **Next** follows the sidebar across folders. Use distinct numbers and leave gaps for additions.
- Use relative Markdown links like `[Tables](../Language/Mockup2.md)` between folders. Moving files changes their public URLs; update inbound links in the compiler and website together.

### Design pages

- `src/Design` holds the design pages: short, hand-written pages on what each idea of the language is for, with one example and links into the documentation. They live in this repository, unlike `Docs` and `Specification`.
- They use the same reader as the documentation: give each page a `title` and a numeric `nav_order`, and the sidebar lists them in that order. `index.md` is the overview.
- Link into the documentation with `{{ '/Docs/Ownership/Weak.html' | relative_url }}`, and between design pages with a relative Markdown link (`[Pooling](Pooling.md)`).
- Compile an example before it goes on a page. The compiler's documentation pages are the place to copy from.

### Specification

- `src/Specification` holds one local mockup. Each Pages build replaces it with [the compiler specification](https://github.com/reignstudios/Ez/tree/master/Ez.Design/Specification) from `master`, published at `/Specification/`.
- The specification files carry no front matter in the compiler repository. `tools/spec_front_matter.rb` adds it to the copy: the title is the file's first heading and the order is the order of the table in `Ez.Design/Overview.md`. It also writes the folder's index page from that table.
- Because `/Docs/` and `/Specification/` sit side by side like `Documentation` and `Specification` do in the compiler, a documentation page links to a rule with a relative link such as `../../Specification/Types.md#struct`, and it works on GitHub and here. Inside specification pages the layout turns links to `../Overview.md` and `../Documentation/` into `/Specification/` and `/Docs/`.
- To preview the real pages locally, copy the compiler's `Ez.Design/Specification` over `src/Specification` and run `ruby tools/spec_front_matter.rb src/Specification <path to Ez.Design/Overview.md>`. Do not commit that copy.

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
