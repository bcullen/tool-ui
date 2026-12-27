# tool-ui

The interface code shared by a set of browser-based SVG tools: [Mandrel](https://github.com/bcullen/mandrel) and [Furl](https://github.com/bcullen/furl).

Plain ES modules and CSS, with no dependencies and no build step. Each tool includes this repo as a git submodule at `tool-ui/`, pinned to a commit, so a change here reaches a tool only when that tool updates its pin.

## What's here

- [css/base.css](css/base.css): theme colors, page layout, controls, menus and dialogs.
- [js/](js/):
  - `page.js`, `topbar.js`: the top bar, links to the other tools, dialogs and keyboard shortcuts list, and what makes them work
  - `tools.js`: every tool in the suite, for the links between them
  - `icons.js`: the icons, mostly from [Obra Icons](https://icons.obra.studio) ([license](LICENSE-obra-icons.md))
  - `dom.js`: control helpers (sliders, color fields, inspector groups)
  - `menus.js`, `theme.js`, `output.js`: menus, light and dark theme, export, clipboard and toasts
  - `designs.js`, `designs-storage.js`, `names.js`: saved designs, autosave, saved palettes and placeholder names
  - `history.js`: the design store, with undo and redo
  - `layers.js`, `canvas-controls.js`, `palette-grid.js`, `palettes.js`: sidebar parts and the built-in palettes
  - `link.js`, `sanitize.js`: share links and checking untrusted input
  - `points.js`: flipping and rotating lists of points

The modules find their elements by id. `page.js` builds the top bar, the links to the other tools and the dialogs, but the tool rail, canvas and sidebar are in each tool's own `index.html`, so copy those from Mandrel or Furl.

Nothing here may import from outside this repo.

## Add it to a new tool

```sh
git submodule add -b main https://github.com/bcullen/tool-ui.git tool-ui
```

Then:

1. Add the tool to `js/tools.js` here. The other tools link to it once they update their pin.
2. In its page, link `tool-ui/css/base.css` and put an empty `<header class="topbar"></header>` where the top bar goes. Buttons of the tool's own can go inside; they end up after **Randomize all**. The links to the other tools go after the sidebar's credit, `<p class="madeby">`.
3. Load its main script from the `<head>` with `blocking="render"`, so the page doesn't appear before the top bar is built. Browsers without support for that show it a moment later.
4. In that script, call `buildPage` (`js/page.js`) before anything else, then `initTopbar` (`js/topbar.js`). Furl's `js/page.js` and `js/topbar.js` are short examples.

For a shared icon, write `<svg data-icon="close"></svg>` in the page, or call `icon('close')` in a script.

The submodule URL must be `https://` and this repo must stay public, or GitHub Pages can't build the tools.

## Change it

You can edit it inside any tool, where you can see the result:

```sh
cd tool-ui
git switch main && git pull    # a submodule starts out on no branch
# edit, then:
npm test
git commit -am "…" && git push
cd ..
git add tool-ui && git commit -m "Update tool-ui"
```

Push here before pushing the tool. A tool that points to an unpushed commit can't be built.

To bring another tool up to date, run this in it, test, and commit:

```sh
git submodule update --remote tool-ui
```

## Saved data

`mandrel:palettes` and `mandrel:theme` in localStorage are shared by all the tools, despite their names. Renaming them would lose people's saved palettes. They are shared only between tools on the same origin, such as `bcullen.github.io`.

## Test

```sh
npm test
```
