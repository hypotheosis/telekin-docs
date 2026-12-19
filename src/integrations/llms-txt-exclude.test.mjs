import { test } from 'node:test';
import assert from 'node:assert/strict';
import { removePages } from './llms-txt-exclude.mjs';

const doc = '<SYSTEM>x</SYSTEM>\n\n# A\n\nbody a\n\n## Sub\n\n# Send feedback\n\n> d\n\nform\n\n# B\n\nbody b\n';

test('removes a page in the middle', () => {
  assert.equal(removePages(doc, ['Send feedback']), '<SYSTEM>x</SYSTEM>\n\n# A\n\nbody a\n\n## Sub\n\n# B\n\nbody b\n');
});

test('removes the last page', () => {
  assert.equal(removePages(doc, ['B']), '<SYSTEM>x</SYSTEM>\n\n# A\n\nbody a\n\n## Sub\n\n# Send feedback\n\n> d\n\nform\n');
});

test('does not match a level-2 heading or a title prefix', () => {
  assert.throws(() => removePages(doc, ['Sub']), /no page titled "Sub"/);
  assert.throws(() => removePages(doc, ['Send']), /no page titled "Send"/);
});
