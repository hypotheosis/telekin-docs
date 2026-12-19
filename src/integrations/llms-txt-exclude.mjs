// starlight-llms-txt's `exclude` option only applies to llms-small.txt, so
// this removes the same pages from llms-full.txt after the build. A page is
// the text from its "# Title" heading (the only level-1 headings in the file)
// up to the next one. The build fails if a page isn't found, so a change in
// the plugin's output can't quietly let it back in.
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

/** Removes the pages titled `titles` from `text`. Throws if one is missing. */
export function removePages(text, titles) {
  let out = text;
  for (const title of titles) {
    const start = out.indexOf(`\n# ${title}\n`);
    if (start === -1) throw new Error(`llms-full.txt: no page titled "${title}" to remove`);
    const next = out.indexOf('\n# ', start + 1);
    out = next === -1 ? out.slice(0, start).replace(/\n+$/, '') + '\n' : out.slice(0, start) + out.slice(next);
  }
  return out;
}

/** @param {{ titles: string[] }} opts the page titles to leave out of llms-full.txt */
export default function llmsTxtExclude({ titles }) {
  return {
    name: 'llms-txt-exclude',
    hooks: {
      'astro:build:done': ({ dir }) => {
        const path = fileURLToPath(new URL('llms-full.txt', dir));
        writeFileSync(path, removePages(readFileSync(path, 'utf8'), titles));
      },
    },
  };
}
