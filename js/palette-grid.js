// A grid of palettes, built-in and saved, that apply with one click, and Save as palette, which adds
// one. Saved palettes are shared by the apps. A page that has a #palette-import-form also gets Import
// colors, which takes a list of hex values.
import { listPalettes, savePalette, deletePalette } from './designs-storage.js';
import { toast } from './output.js';
import { $, requestSync } from './dom.js';
import { icon } from './icons.js';
import { parseColors } from './palettes.js';

// Saved palettes, read from storage once and again after each save or delete (not on every sync).
let savedCache = null;
const savedPalettes = () => (savedCache ??= listPalettes());
const savedChanged = () => { savedCache = null; requestSync(); };

/** Every palette: the app's `builtin` ones, then the saved ones. */
export const withSaved = (builtin) => [
  ...builtin.map((p) => ({ ...p, saved: false })),
  ...savedPalettes().map((p) => ({ ...p, saved: true })),
];

/**
 * Runs the grid. `noun` is the thing whose colors are saved, `getColors()` its colors (null when
 * nothing is selected) and `apply(palette)` puts a palette on it, using at most `maxColors` of its
 * colors. Returns `sync(colors)`.
 */
export function createPaletteGrid({ store, builtin, noun, getColors, apply, maxColors = Infinity }) {
  const grid = $('palette-grid');
  const importForm = $('palette-import-form');
  let lastGridSig = '';
  const all = () => withSaved(builtin);

  /** The palette `colors` come from: the first one holding every one of them. */
  function matching(colors) {
    const lower = colors.map((c) => c.toLowerCase());
    return all().find((p) => lower.every((c) => p.colors.includes(c))) || null;
  }

  function sync(colors) {
    const pals = all();
    const current = matching(colors);
    const sig = JSON.stringify(pals.map((p) => [p.name, p.saved, p.colors]));
    if (sig !== lastGridSig) {
      lastGridSig = sig;
      const active = document.activeElement;
      const focusName = grid.contains(active) ? active.closest('.pal')?.dataset.name : null;
      const tiles = pals.map((p) => {
        const wrap = document.createElement('div');
        wrap.className = 'pal';
        wrap.dataset.name = p.name;
        wrap.dataset.saved = String(p.saved);
        const applyBtn = document.createElement('button');
        applyBtn.type = 'button';
        applyBtn.className = 'pal-apply';
        applyBtn.innerHTML = `<span class="swatches">${p.colors.map((c) => `<i style="background:${c}"></i>`).join('')}</span><span class="pal-name"></span>`;
        applyBtn.querySelector('.pal-name').textContent = p.saved ? `${p.name} (saved)` : p.name;
        applyBtn.title = `Apply ${p.name}`;
        wrap.append(applyBtn);
        if (p.saved) {
          const del = document.createElement('button');
          del.type = 'button';
          del.className = 'mini pal-del';
          del.title = `Delete saved palette “${p.name}”`;
          del.setAttribute('aria-label', del.title);
          del.innerHTML = icon('close');
          wrap.append(del);
        }
        return wrap;
      });
      const add = document.createElement('div');
      add.className = 'pal';
      add.innerHTML = `<button type="button" class="pal-apply pal-new" id="palette-save" title="Save this ${noun}’s colors (and the background) as a palette in this browser">${icon('plus')}Save as palette</button>`;
      const extras = [add];
      if (importForm) {
        const imp = document.createElement('div');
        imp.className = 'pal';
        imp.innerHTML = `<button type="button" class="pal-apply pal-new" id="palette-import" title="Paste hex values to use on this ${noun} or save as a palette">${icon('plus')}Import colors</button>`;
        extras.push(imp);
      }
      grid.replaceChildren(...tiles, ...extras);
      if (focusName) grid.querySelector(`.pal[data-name="${CSS.escape(focusName)}"] .pal-apply`)?.focus();
    }
    for (const tile of grid.querySelectorAll('.pal[data-name]')) {
      const on = !!current && tile.dataset.name === current.name && tile.dataset.saved === String(current.saved);
      tile.querySelector('.pal-apply').setAttribute('aria-pressed', String(on));
    }
    $('colors-meta').textContent = current ? current.name : 'Custom';
  }

  const form = $('palette-save-form');
  const showForm = (open) => {
    form.hidden = !open;
    if (open) {
      if (importForm) importForm.hidden = true;
      const current = matching(getColors() || []);
      $('palette-name').value = current?.saved ? current.name : '';
      $('palette-name').focus();
      $('palette-name').select();
    }
  };
  grid.addEventListener('click', (e) => {
    const tile = e.target.closest('.pal');
    if (!tile) return;
    if (e.target.closest('#palette-save')) { showForm(true); return; }
    if (e.target.closest('#palette-import')) { showImport(true); return; }
    const pal = all().find((p) => p.name === tile.dataset.name && String(p.saved) === tile.dataset.saved);
    if (!pal) return;
    if (e.target.closest('.pal-del')) {
      if (!confirm(`Delete saved palette “${pal.name}”?`)) return;
      if (deletePalette(pal.name)) { savedChanged(); toast(`Deleted palette “${pal.name}”`); }
      return;
    }
    if (e.target.closest('.pal-apply')) apply(pal);
  });

  const cancel = () => { showForm(false); $('palette-save')?.focus(); };
  $('palette-save-cancel').addEventListener('click', cancel);
  $('palette-name').addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); cancel(); }
  });

  const retry = (input, msg) => { toast(msg, 'error'); input.focus(); };
  /** Save `colors` under the name in `input`. Returns false, with the reason shown, when it can't. */
  function saveAs(input, bg, colors) {
    const name = input.value.trim();
    if (!name) { retry(input, 'Enter a palette name'); return false; }
    if (builtin.some((p) => p.name === name)) { retry(input, `“${name}” is a built-in palette; pick another name`); return false; }
    if (listPalettes().some((p) => p.name === name) && !confirm(`Overwrite saved palette “${name}”?`)) { input.focus(); return false; }
    if (!savePalette(name, { bg, colors })) return false;
    savedChanged();
    toast(`Saved palette “${name}”`);
    return true;
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const colors = getColors();
    if (!colors) return;
    const { background } = store.getDesign().canvas;
    if (saveAs($('palette-name'), background === 'transparent' ? null : background, colors.slice())) showForm(false);
  });

  const hexes = $('palette-import-hexes');
  const showPreview = () => {
    const { colors } = parseColors(hexes.value);
    const preview = $('palette-import-preview');
    preview.hidden = !colors.length;
    preview.innerHTML = colors.map((c) => `<i style="background:${c}"></i>`).join('');
  };
  function showImport(open) {
    importForm.hidden = !open;
    if (!open) return;
    showForm(false);
    hexes.value = '';
    $('palette-import-name').value = '';
    showPreview();
    hexes.focus();
  }
  /** The typed colors, or null, with the reason shown, when there are none or some can't be read. */
  function importedColors() {
    const { colors, invalid } = parseColors(hexes.value);
    if (invalid.length) {
      const more = invalid.length > 3 ? ` and ${invalid.length - 3} more` : '';
      retry(hexes, `Not hex colors: ${invalid.slice(0, 3).map((w) => w.slice(0, 20)).join(', ')}${more}`);
      return null;
    }
    if (!colors.length) { retry(hexes, 'Enter some hex colors, such as #f6c445 #e4572e'); return null; }
    return colors;
  }
  function applyImport() {
    const colors = importedColors();
    if (!colors) return;
    apply({ name: '', bg: null, colors });
    showImport(false);
    $('palette-import')?.focus();
    if (colors.length > maxColors) toast(`Used the first ${maxColors} of ${colors.length} colors, the most a ${noun} can have`);
  }
  function saveImport() {
    const colors = importedColors();
    if (!colors || !saveAs($('palette-import-name'), null, colors)) return;
    showImport(false);
    $('palette-import')?.focus();
  }
  if (importForm) {
    hexes.addEventListener('input', showPreview);
    importForm.addEventListener('submit', (e) => e.preventDefault());
    $('palette-import-apply').addEventListener('click', applyImport);
    $('palette-import-save').addEventListener('click', saveImport);
    $('palette-import-cancel').addEventListener('click', () => { showImport(false); $('palette-import')?.focus(); });
    importForm.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        $('palette-import-cancel').click();
      } else if (e.key === 'Enter' && !e.isComposing && !e.shiftKey && !e.target.closest('button')) {
        e.preventDefault();
        if (e.target === hexes) applyImport(); else saveImport();
      }
    });
  }

  return sync;
}
