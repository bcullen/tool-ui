// The markup every tool's page has in common: the top bar, the links to the other tools, the
// dialogs and the toast area. A page only needs an empty <header class="topbar"> and a .madeby credit.
// topbar.js and designs.js make it all work.
import { icon, fillIcons } from './icons.js';
import { TOOLS } from './tools.js';

/** Shortcuts every tool has, to put where they fit in its list. */
export const DESIGN_KEYS = [
  ['⌘ Z', 'Undo'],
  ['⇧ ⌘ Z', 'Redo'],
  ['⌘ S', 'Save the design'],
];

/** The top bar's contents, in two halves: a tool's own buttons go between them, after Randomize all. */
export function topbarHTML({ tool, exportNote }) {
  const me = TOOLS.find((t) => t.id === tool);
  if (!me) throw new Error(`“${tool}” isn’t listed in tools.js`);
  return [`
    <div class="brand">
      <img src="favicon.svg" width="22" height="22" alt="">
      <h1>${me.name}</h1>
    </div>
    <div class="menu-wrap">
      <button id="designs-btn" class="btn ghost" aria-haspopup="menu" aria-expanded="false" aria-controls="designs-menu" title="Save and open designs">
        <span id="design-name"></span>
        ${icon('chevron', 'chev')}
      </button>
      <div id="designs-menu" class="menu" role="menu" aria-label="Design" hidden>
        <button role="menuitem" id="design-save">Save<kbd>⌘S</kbd></button>
        <button role="menuitem" id="design-save-as">Save as…</button>
        <button role="menuitem" id="design-open">Open saved designs…</button>
        <p class="menu-note">Your current design is also autosaved in this browser.</p>
      </div>
    </div>
    <span class="sep" aria-hidden="true"></span>
    <button id="undo" class="btn ghost icon" title="Undo (⌘Z)" aria-label="Undo">${icon('undo')}</button>
    <button id="redo" class="btn ghost icon" title="Redo (⇧⌘Z)" aria-label="Redo">${icon('redo')}</button>
    <span class="spacer"></span>
    <button id="canvas-chip" class="btn ghost" title="Canvas size and background">
      <span id="canvas-chip-swatch" class="chip-swatch" aria-hidden="true"></span>
      <span id="canvas-chip-size"></span>
    </button>
    <button id="randomize-all" class="btn" title="Replace everything with a new random design" aria-label="Randomize all">
      ${icon('dice-5')}
      <span class="label">Randomize all</span>
    </button>
  `, `
    <button id="share-btn" class="btn icon" title="Copy share link" aria-label="Copy share link">${icon('link')}</button>
    <div class="menu-wrap">
      <button id="export-btn" class="btn primary" aria-haspopup="menu" aria-expanded="false" aria-controls="export-menu">
        ${icon('export')}
        Export
        ${icon('chevron', 'chev')}
      </button>
      <div id="export-menu" class="menu right" role="menu" aria-label="Export" hidden>
        <button role="menuitem" id="download">Download SVG</button>
        <button role="menuitem" id="copy">Copy SVG code</button>
        <button role="menuitem" id="copy-link">Copy share link</button>
        <p class="menu-note">${exportNote}</p>
      </div>
    </div>
  `];
}

/** Links to every other tool, for the end of the sidebar. */
export function appLinksHTML({ tool }) {
  const links = TOOLS.filter((t) => t.id !== tool).map((t) => `
    <a class="app-link" href="${t.href}">
      <img src="${t.href}favicon.svg" width="36" height="36" alt="">
      <span><strong>${t.name}</strong><span class="app-about">${t.title}</span></span>
    </a>`);
  return `<nav class="app-links" aria-labelledby="app-links-title">
    <h2 id="app-links-title" class="mono">Other tools</h2>${links.join('')}
  </nav>`;
}

const dialogHead = (id, title) => `
    <div class="row between center">
      <h2 id="${id}">${title}</h2>
      <button type="button" class="mini" data-close aria-label="Close">${icon('close')}</button>
    </div>`;

const keyRow = ([keys, does]) => `<dt>${keys.split(' ').map((k) => `<kbd>${k}</kbd>`).join('')}</dt><dd>${does}</dd>`;

/** The dialogs and the toast area. */
export function dialogsHTML({ noun, shortcuts }) {
  const keys = [
    ...shortcuts,
    ['Alt ↑↓', `In Layers: move the ${noun} up or down`],
    ['F2', `In Layers: rename the ${noun} (or double-click its name)`],
    ['?', 'Show this list'],
  ];
  return `
  <dialog id="save-first-dialog" class="dialog" aria-labelledby="save-first-dialog-title">
    <h2 id="save-first-dialog-title">Save your current design first?</h2>
    <p id="save-first-text" class="muted small"></p>
    <label class="field">Name
      <input id="save-first-name" type="text" placeholder="Name" maxlength="60">
    </label>
    <div class="row dialog-actions">
      <button type="button" id="save-first-cancel" class="btn">Cancel</button>
      <button type="button" id="save-first-discard" class="btn">Don’t save</button>
      <button type="button" id="save-first-save" class="btn primary">Save</button>
    </div>
  </dialog>

  <dialog id="name-dialog" class="dialog" aria-labelledby="name-dialog-title">
    <form method="dialog" id="name-form">
      <h2 id="name-dialog-title">Save design as</h2>
      <label class="field">Name
        <input id="name-input" type="text" placeholder="Name" maxlength="60" autocomplete="off" required>
      </label>
      <div class="row dialog-actions">
        <button type="button" id="name-cancel" class="btn">Cancel</button>
        <button type="submit" id="name-ok" class="btn primary" value="ok">Save</button>
      </div>
    </form>
  </dialog>

  <dialog id="designs-dialog" class="dialog wide" aria-labelledby="designs-dialog-title">${dialogHead('designs-dialog-title', 'Saved designs')}
    <ul id="designs-list" class="designs-list"></ul>
    <p class="muted small">Your current design is also autosaved in this browser.</p>
  </dialog>

  <dialog id="keys-dialog" class="dialog wide" aria-labelledby="keys-dialog-title">${dialogHead('keys-dialog-title', 'Keyboard shortcuts')}
    <dl class="keys">
      ${keys.map(keyRow).join('\n      ')}
    </dl>
  </dialog>

  <div id="toasts" class="toasts" aria-live="polite"></div>
`;
}

/**
 * Build the shared parts of the page. Call it before anything looks up their elements. All of this is
 * put in the page as HTML, so it must be the tool's own text:
 * - `tool`: its id in tools.js
 * - `noun`: what it calls the things in Layers, such as 'bundle'
 * - `exportNote`: the note in the Export menu
 * - `shortcuts`: its keyboard shortcuts, as [keys separated by spaces, what they do]
 * Anything already in the page's top bar is kept, after Randomize all. The links to the other tools go
 * after the credit (.madeby).
 */
export function buildPage(config) {
  const bar = document.querySelector('.topbar');
  const [start, end] = topbarHTML(config);
  bar.insertAdjacentHTML('afterbegin', start);
  bar.insertAdjacentHTML('beforeend', end);
  document.querySelector('.madeby').insertAdjacentHTML('afterend', appLinksHTML(config));
  document.body.insertAdjacentHTML('beforeend', dialogsHTML(config));
  fillIcons(document);
}
