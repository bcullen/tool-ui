// The icons the tools share. In a page, write `<svg data-icon="close"></svg>` and buildPage fills it in;
// in a script, use icon('close'). They are 24 × 24 line drawings unless listed in VIEW_BOX.
export const ICONS = {
  check: '<path d="M5 12.5 10 17.5 19 7"/>',
  chevron: '<path d="m6 9 6 6 6-6"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
  dice: '<rect x="4" y="4" width="16" height="16" rx="3"/><path class="dots" d="M9 9h.01M15 15h.01M15 9h.01M9 15h.01"/>',
  'dice-5': '<rect x="4" y="4" width="16" height="16" rx="3"/><path class="dots" d="M9 9h.01M15 15h.01M15 9h.01M9 15h.01M12 12h.01"/>',
  duplicate: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
  export: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
  eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  'eye-off': '<path d="M3 3l18 18"/><path d="M10.6 5.1A10 10 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-3 3.9M6.6 6.6A17 17 0 0 0 2 12s3.5 7 10 7a9.7 9.7 0 0 0 5.4-1.6"/>',
  'flip-h': '<path d="M12 3v18" stroke-dasharray="2 2"/><path d="M9 6 3 18h6z"/><path d="M15 6l6 12h-6z"/>',
  'flip-v': '<path d="M3 12h18" stroke-dasharray="2 2"/><path d="M6 9 18 3v6z"/><path d="M6 15l12 6v-6z"/>',
  github: '<path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.6 7.6 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z"/>',
  hand: '<path d="M18 11V6a2 2 0 0 0-4 0v5"/><path d="M14 10V4a2 2 0 0 0-4 0v6"/><path d="M10 10.5V6a2 2 0 0 0-4 0v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.9-6-2.3l-3.6-3.6a2 2 0 0 1 2.8-2.8L7 15"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.5V14"/><path d="M12 17.5v.01"/>',
  link: '<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7L11.8 5.2"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',
  moon: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
  pencil: '<path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  redo: '<path d="m15 14 5-5-5-5"/><path d="M20 9H9.5a5.5 5.5 0 0 0 0 11H13"/>',
  reverse: '<path d="M7 4v16M3 16l4 4 4-4M17 20V4M13 8l4-4 4 4"/>',
  'rotate-ccw': '<path d="M4 4v6h6"/><path d="M4.5 10A8 8 0 1 1 6 17"/>',
  'rotate-cw': '<path d="M20 4v6h-6"/><path d="M19.5 10A8 8 0 1 0 18 17"/>',
  select: '<path d="M5 3l14 8-6.2 1.6L10 19z"/>',
  shuffle: '<path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
  undo: '<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>',
};

const VIEW_BOX = { github: '0 0 16 16' };
const viewBox = (name) => VIEW_BOX[name] || '0 0 24 24';

function shapes(name) {
  if (!Object.hasOwn(ICONS, name)) throw new Error(`No icon called “${name}”`);
  return ICONS[name];
}

/** An icon's markup, with an optional class. */
export const icon = (name, cls = '') => `<svg${cls && ` class="${cls}"`} viewBox="${viewBox(name)}" aria-hidden="true">${shapes(name)}</svg>`;

/** Fill in every `<svg data-icon="…">` under `root`, keeping its other attributes. */
export function fillIcons(root) {
  for (const svg of root.querySelectorAll('svg[data-icon]')) {
    const name = svg.dataset.icon;
    svg.innerHTML = shapes(name);
    svg.setAttribute('viewBox', viewBox(name));
    svg.setAttribute('aria-hidden', 'true');
  }
}
