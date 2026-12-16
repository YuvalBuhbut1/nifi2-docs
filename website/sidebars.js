// Builds the sidebar from the repository README, so the order you see on GitLab is the order on the site.
// - Each "### " heading in the README's table of contents becomes a top-level category.
// - Pages are listed in README order; pages the README does not list are appended alphabetically.
// - A folder's README.md is the category's landing page; sub-folders become nested categories.
import fs from 'node:fs';
import path from 'node:path';

const DOCS = path.resolve(__dirname, '../docs');
const README = fs
  .readFileSync(path.resolve(__dirname, '../README.md'), 'utf8')
  .split(/^## .*Table of contents.*$/m)
  .pop();

const strip = (p) => p.split('/').map((s) => s.replace(/^\d+[-_.]\s*/, '')).join('/');
const idOf = (rel) => strip(rel.replace(/\.md$/, ''));
const h1 = (abs) => (fs.readFileSync(abs, 'utf8').match(/^#\s+(.+)$/m) || [])[1];

// README order of every linked doc
const order = [...README.matchAll(/\]\(docs\/([^)#]+\.md)\)/g)].map((m) => m[1]);
const rank = (rel) => {
  const i = order.indexOf(rel);
  return i < 0 ? 1e6 : i;
};

// Category labels from the README "### " headings, matched to the folder of their first link
const labels = {'12-more': '🎓 Learn more'};
for (const block of README.split(/^### /m).slice(1)) {
  const label = block.split('\n')[0].trim();
  const first = block.match(/\]\(docs\/([^/)]+)\//);
  if (first && !labels[first[1]]) labels[first[1]] = label;
}

function category(dirRel, label) {
  const abs = path.join(DOCS, dirRel);
  const entries = fs.readdirSync(abs, {withFileTypes: true});
  const docs = entries
    .filter((e) => e.isFile() && e.name.endsWith('.md') && e.name !== 'README.md')
    .map((e) => `${dirRel}/${e.name}`)
    .sort((a, b) => rank(a) - rank(b) || a.localeCompare(b));
  const subs = entries
    .filter((e) => e.isDirectory())
    .map((e) => `${dirRel}/${e.name}`)
    .sort((a, b) => a.localeCompare(b));
  const hasIndex = fs.existsSync(path.join(abs, 'README.md'));
  return {
    type: 'category',
    label:
      label ||
      (hasIndex && h1(path.join(abs, 'README.md'))) ||
      strip(path.basename(dirRel)).replace(/-/g, ' ').replace(/^./, (c) => c.toUpperCase()),
    collapsed: true,
    ...(hasIndex ? {link: {type: 'doc', id: idOf(`${dirRel}/README.md`)}} : {}),
    items: [
      ...docs.map((rel) => idOf(rel)),
      ...subs.map((rel) => category(rel)),
    ],
  };
}

const top = fs
  .readdirSync(DOCS, {withFileTypes: true})
  .filter((e) => e.isDirectory() && e.name !== 'assets')
  .map((e) => e.name)
  .sort();

export default {
  docs: top.map((dir) => {
    const c = category(dir, labels[dir]);
    if (dir.startsWith('00')) c.collapsed = false;
    return c;
  }),
};
