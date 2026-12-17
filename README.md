# org-landing-page

The marketing landing page for **[LoricaOS](https://github.com/LoricaOS)** — served
at **[loricaos.org](https://loricaos.org)** via GitHub Pages.

Static HTML/CSS with a small browser demo. Dark, monochrome design matching the LoricaOS brand.

## Layout

```
index.html      the page (single file; all sections, screenshot placeholders inline)
style.css       the styling (dark, frosted-glass, responsive)
assets/         logo.png, wallpaper.png, favicon.png, icon-square.png
CNAME           the custom domain (loricaos.org)
.nojekyll       tells Pages to serve files verbatim (no Jekyll processing)
.github/workflows/deploy.yml   stages and publishes static files on pushes to main
```

## Screenshots

The page ships with **placeholder tiles** where real screenshots go. Each tile —
and an HTML comment right above it in `index.html` — describes exactly what to
capture and at what resolution. Search `index.html` for `SCREENSHOT:` to find them:

| id | what to show |
|----|--------------|
| `shot-desktop`  | hero: the live desktop — Lumen over the wallpaper, dock, top bar, overlapping frosted windows |
| `shot-apps`     | Files + Editor + Calculator together; frosted glass + accent theming |
| `shot-terminal` | the "money shot": `uid=0` yet a privileged syscall is DENIED (ENOCAP) |
| `shot-greeter`  | the Bastion greeter / boot |
| `shot-settings` | Settings → System (Edition: Community, Kernel version) |
| `shot-games`    | 2048 / Snake / Minesweeper |
| `shot-net`      | Feeds RSS reader or Lantern browser |

To swap one in: save the capture into `assets/` (e.g. `assets/shot-desktop.png`)
and replace that `<figure class="shot">…</figure>` with `<img class="shot" src="assets/shot-desktop.png" alt="…">`.

## Deploying

Pushing to `main` runs `.github/workflows/deploy.yml`, which publishes the staged site
to GitHub Pages. **One-time setup in repo Settings → Pages: set _Source_ to
_GitHub Actions_.** DNS for `loricaos.org` is configured separately (an `A`/`ALIAS`
to GitHub Pages plus a `CNAME` for `www`); the `CNAME` file here claims the domain.

## Local preview

```sh
bash tools/build-pages.sh
python3 -m http.server 8000 --directory _site   # then open http://localhost:8000
```

## Browser demo

The home-page **Try in browser** link opens `/try/` with **2.0.0 Alpha 1**
selected. Use `/try/?version=1.6.2` to open **1.6.2 “Stable”** directly.
Only clicking **Boot LoricaOS** downloads the emulator and the selected ISO.
The guest runs offline. Stop discards its state and allows switching versions.

Pages deploys only `_site/`. The build embeds the small first-party styles
and scripts in each HTML document so an empty stylesheet response can't
leave the page unstyled. Edit the original CSS and JS, not `_site/`.
For an offline build, set `RUNTIME_DIR` to a directory containing the original
`v86_all.js`, `v86.wasm`, `seabios.bin`, `vgabios.bin`, `desktop-2.0.0-alpha.1.iso`
and `desktop.iso` (1.6.2).

The build fetches its runtime, firmware and ISOs with checked SHA-256 digests
and serves them on the same origin. When updating the emulator, verify the
options and boot signals in `try/vm.js` against the new bundle; the minified API
names are not stable. Keep the matching BIOS source and license notice links
in `try/index.html` if the firmware changes. Test both versions: verify the
poster and release links, cold boot, run `pwd` in Quick Terminal, then use
Shift+Esc and Stop before booting the other version.
