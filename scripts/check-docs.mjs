import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { posix as path } from 'node:path';
import GithubSlugger from 'github-slugger';
import { marked } from 'marked';

function error(file, message) {
  console.error(`${file}: ${message}`);
  process.exitCode = 1;
}

// Include work before staging, but exclude ignored builds and deleted files.
const files = execFileSync('git', ['ls-files', '-z', '--cached', '--others', '--exclude-standard'], {
  encoding: 'utf8',
})
  .split('\0')
  .filter((file) => file && existsSync(file));
const paths = new Set(['.', ...files]);
const workspaces = new Map();
const manifests = new Map();
const skills = [];

for (const file of files) {
  for (let dir = path.dirname(file); dir !== '.'; dir = path.dirname(dir)) paths.add(dir);
  if (/^skills\/[^/]+\/SKILL\.md$/.test(file)) skills.push(file);
  if (file === 'package.json' || /^(configs|packages|projects)\/[^/]+\/package\.json$/.test(file)) {
    const manifest = JSON.parse(readFileSync(file, 'utf8'));
    manifests.set(file, manifest);
    if (file !== 'package.json') workspaces.set(manifest.name, file);
  }
}

function checkCommands(file, text) {
  const local = file.split('/').slice(0, 2).join('/') + '/package.json';
  const examples = /^[ \t]*pnpm[ \t]+(?:--filter[ \t]+(@[\w.-]+\/[\w.-]+)[ \t]+)?(run[ \t]+)?([\w][\w:.-]*)(?=\s|$)/gm;
  for (const [, filter, run, command] of text.matchAll(examples)) {
    if (!run && ['install', 'add', 'exec', 'dlx', 'remove', 'update', 'run'].includes(command)) continue;
    const target = filter ? workspaces.get(filter) : manifests.has(local) ? local : 'package.json';
    if (!target) error(file, `unknown workspace "${filter}" in pnpm example`);
    else if (!Object.hasOwn(manifests.get(target).scripts ?? {}, command)) {
      error(file, `unknown script "${command}" in pnpm example (see ${target})`);
    }
  }
}

const docs = new Map();
const parser = new marked.Parser();
for (const file of files) {
  if (!file.endsWith('.md')) continue;
  const headings = new Set();
  const links = [];
  const slugger = new GithubSlugger();
  const tokens = marked.lexer(readFileSync(file, 'utf8'));
  marked.walkTokens(tokens, (token) => {
    if (token.type === 'heading') headings.add(slugger.slug(parser.parseInline(token.tokens, parser.textRenderer)));
    if (token.type === 'link' || token.type === 'image') links.push(token);
    if (token.type === 'codespan' || token.type === 'code') checkCommands(file, token.text);
  });
  docs.set(file, { headings, links });
}

const index = new Set();
for (const [file, { links }] of docs) {
  for (const { type, href } of links) {
    if (/^(?:[a-z][\w+.-]*:|\/\/)/i.test(href)) continue;
    let target, fragment;
    try {
      const [url, hash] = href.split('#');
      const relative = decodeURIComponent(url.split('?')[0]);
      const base = relative.startsWith('/') ? '.' : path.dirname(file);
      target = relative ? path.join(base, relative).replace(/\/$/, '') : file;
      fragment = decodeURIComponent(hash ?? '');
    } catch {
      error(file, `invalid URL encoding in ${href}`);
      continue;
    }
    if (!paths.has(target)) error(file, `missing link target ${href}`);
    else {
      const doc = docs.get(target) ?? docs.get(path.join(target, 'README.md'));
      if (fragment && doc && !doc.headings.has(fragment)) error(file, `missing heading in ${href}`);
      if (file === 'README.md' && type === 'link') index.add(target);
    }
  }
}

for (const file of workspaces.values()) {
  const dir = path.dirname(file);
  const readme = `${dir}/README.md`;
  if (!docs.has(readme)) error(file, `missing ${readme}`);
  if (!index.has(dir) && !index.has(readme)) error('README.md', `add a link to ${dir}`);
}
for (const file of skills) {
  if (!index.has(file)) error('README.md', `add a link to ${file}`);
}

if (!process.exitCode) {
  console.log(`Checked ${docs.size} Markdown files, ${workspaces.size} workspaces and ${skills.length} skills.`);
}
