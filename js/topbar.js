// Top bar: the Designs and Export menus, undo and redo, the canvas button, Randomize all, the theme
// and shortcuts buttons, and the keys that work everywhere (⌘S saves, ? lists the shortcuts).
import { $ } from './dom.js';
import { initDesigns, saveDesign } from './designs.js';
import { downloadSVG, copySVG, copyShareLink } from './output.js';
import { initMenu } from './menus.js';
import { initTheme } from './theme.js';

const dialogOpen = () => !!document.querySelector('dialog[open]');

/** True when `el` takes typed text, so letter keys belong to it. */
export const isTyping = (el) => el instanceof HTMLElement
  && (el.isContentEditable || el.matches('select, textarea, input:not([type="range"], [type="checkbox"], [type="color"])'));

function openShortcuts() {
  if (!$('keys-dialog').open) $('keys-dialog').showModal();
}

function onKeyDown(e) {
  const mod = e.metaKey || e.ctrlKey;
  if (mod && !e.altKey && e.key.toLowerCase() === 's') {
    e.preventDefault();
    if (!dialogOpen()) saveDesign();
  } else if (e.key === '?' && !mod && !isTyping(e.target) && !dialogOpen()) {
    e.preventDefault();
    openShortcuts();
  }
}

/**
 * Set up the top bar that page.js built. Takes what initDesigns does, plus `fileName` (what downloads
 * are called), `shareURL(design, base)` and `showCanvas()` (deselect, so the canvas's settings show).
 */
export function initTopbar(config) {
  const { store, renderSVG, fileName, shareURL, showCanvas } = config;
  $('undo').addEventListener('click', () => store.undo());
  $('redo').addEventListener('click', () => store.redo());
  initMenu($('designs-btn'), $('designs-menu'));
  initMenu($('export-btn'), $('export-menu'));
  initDesigns(config);
  initTheme();

  $('download').addEventListener('click', () => downloadSVG(renderSVG(store.getDesign()), fileName));
  $('copy').addEventListener('click', () => copySVG(renderSVG(store.getDesign())));
  for (const id of ['copy-link', 'share-btn']) {
    $(id).addEventListener('click', () => copyShareLink(shareURL(store.getDesign(), location.href)));
  }
  $('canvas-chip').addEventListener('click', showCanvas);
  $('shortcuts-btn').addEventListener('click', openShortcuts);
  for (const btn of document.querySelectorAll('dialog [data-close]')) {
    btn.addEventListener('click', () => btn.closest('dialog').close());
  }
  document.addEventListener('keydown', onKeyDown);

  store.subscribe(() => {
    const { width, height, background } = store.getDesign().canvas;
    $('undo').disabled = !store.canUndo();
    $('redo').disabled = !store.canRedo();
    $('canvas-chip-size').textContent = `${width} × ${height}`;
    const swatch = $('canvas-chip-swatch');
    swatch.classList.toggle('transparent', background === 'transparent');
    swatch.style.background = background === 'transparent' ? '' : background;
  });
}
