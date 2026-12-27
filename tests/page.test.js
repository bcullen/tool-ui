import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ICONS, icon } from '../js/icons.js';
import { topbarHTML, appLinksHTML, dialogsHTML } from '../js/page.js';
import { TOOLS } from '../js/tools.js';

const config = { tool: 'furl', noun: 'ribbon', exportNote: 'A note.', shortcuts: [['⇧ ⌘ Z', 'Redo']] };
const page = (c = config) => topbarHTML(c).join('') + appLinksHTML(c) + dialogsHTML(c);

test('an icon has its shapes, its class and the right view box', () => {
  assert.equal(icon('plus'), `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS.plus}</svg>`);
  assert.match(icon('chevron', 'chev'), /^<svg class="chev" /);
  assert.match(icon('grip'), /viewBox="6 4 12 16"/);
  assert.throws(() => icon('nope'), /nope/);
  assert.throws(() => icon('toString'));
});

test('a tool’s page has its own name in the top bar, and links to every other tool in the sidebar', () => {
  for (const { id, name } of TOOLS) {
    const html = page({ ...config, tool: id });
    assert.ok(html.includes(`<h1>${name}</h1>`));
    assert.doesNotMatch(topbarHTML({ ...config, tool: id }).join(''), /app-link/);
    assert.deepEqual([...html.matchAll(/class="app-link" href="([^"]+)"/g)].map((m) => m[1]), TOOLS.filter((t) => t.id !== id).map((t) => t.href));
  }
  assert.throws(() => page({ ...config, tool: 'unlisted' }), /unlisted/);
});

test('ids are unique, and labels and menus point to elements that exist', () => {
  const html = page();
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]);
  assert.equal(new Set(ids).size, ids.length);
  for (const [, id] of html.matchAll(/aria-(?:labelledby|controls)="([^"]+)"/g)) assert.ok(ids.includes(id), id);
});

test('the shortcuts list has the tool’s own keys, then the shared ones', () => {
  const rows = [...page().matchAll(/<dt>(.*?)<\/dt><dd>(.*?)<\/dd>/g)].map((m) => [m[1], m[2]]);
  assert.deepEqual(rows[0], ['<kbd>⇧</kbd><kbd>⌘</kbd><kbd>Z</kbd>', 'Redo']);
  assert.deepEqual(rows.slice(1).map((r) => r[1]), [
    'In Layers: move the ribbon up or down', 'In Layers: rename the ribbon (or double-click its name)', 'Show this list',
  ]);
});
