#!/usr/bin/env node
// Renders the public telemetry panel for the Kaiser879 profile README.
// Uses public GitHub API data only: the user's own public, non-fork repos.
// Private repositories are never requested and never named.
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';

const API = 'https://api.github.com';
const USER = process.env.TELEMETRY_USER || 'Kaiser879';
const token = process.env.GH_TOKEN || process.env.GITHUB_TOKEN || '';

const argValue = (name, fallback) => {
  const at = process.argv.indexOf(name);
  return at === -1 ? fallback : process.argv[at + 1];
};
const OUT = argValue('--out', 'assets/telemetry.svg');

async function api(path) {
  const res = await fetch(API + path, {
    headers: {
      accept: 'application/vnd.github+json',
      'x-github-api-version': '2022-11-28',
      'user-agent': `${USER}-profile-telemetry`,
      ...(token ? { authorization: `Bearer ${token}` } : {}),
    },
  });
  if (!res.ok) throw new Error(`${path} failed: ${res.status} ${res.statusText}`);
  return res.json();
}

// Integer shares that add up to 100 (largest remainder), so the bar column is honest.
function shares(rows) {
  const total = rows.reduce((sum, item) => sum + item.weight, 0) || 1;
  const exact = rows.map((item) => (item.weight / total) * 100);
  const whole = exact.map(Math.floor);
  let left = 100 - whole.reduce((sum, n) => sum + n, 0);
  const order = exact
    .map((value, index) => ({ index, rest: value - Math.floor(value) }))
    .sort((a, b) => b.rest - a.rest);
  for (const item of order) {
    if (left <= 0) break;
    whole[item.index] += 1;
    left -= 1;
  }
  return whole;
}

const escape = (text) => String(text).replace(/[&<>"']/g, (c) => (
  { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
));

const profile = await api(`/users/${USER}`);
const repos = (await api(`/users/${USER}/repos?per_page=100&type=owner&sort=pushed`))
  .filter((repo) => !repo.fork && !repo.private);

// One vote per repository, by the language GitHub reports as its primary one.
// Byte totals would let a documentation repo outweigh actual code, so the panel
// counts repositories and leaves markup, stylesheets and prose out.
const MARKUP = new Set(['CSS', 'SCSS', 'Less', 'HTML', 'TeX', 'Markdown', 'Dockerfile', 'Makefile', 'Shell']);
const byLanguage = new Map();
for (const repo of repos) {
  if (!repo.language || MARKUP.has(repo.language)) continue;
  byLanguage.set(repo.language, (byLanguage.get(repo.language) || 0) + 1);
}

const ranked = [...byLanguage.entries()]
  .map(([name, weight]) => ({ name, weight }))
  .sort((a, b) => b.weight - a.weight || a.name.localeCompare(b.name));

const TOP = 4;
const head = ranked.slice(0, TOP);
const restWeight = ranked.slice(TOP).reduce((sum, item) => sum + item.weight, 0);
if (restWeight > 0) head.push({ name: 'other', weight: restWeight });
const percents = shares(head);

const stars = repos.reduce((sum, repo) => sum + repo.stargazers_count, 0);
const starred = [...repos].sort((a, b) => b.stargazers_count - a.stargazers_count)[0];
const joined = new Date(profile.created_at).getUTCFullYear();

const facts = [
  ['repos', String(repos.length)],
  ['stars', String(stars)],
  ['followers', String(profile.followers)],
  ['joined', String(joined)],
  ['top repo', starred ? starred.name : '-'],
];

const ROW = 32;
const TOP_ROW = 142;

const factRows = facts.map(([key, value], index) => {
  const y = TOP_ROW + index * ROW;
  return `    <text x="32" y="${y}" font-size="18" fill="#8b949e">${escape(key)}</text>
    <text x="160" y="${y}" font-size="18" font-weight="bold" fill="#e6edf3">${escape(value)}</text>`;
}).join('\n');

const languageRows = head.map((item, index) => {
  const y = TOP_ROW + index * ROW;
  const percent = percents[index];
  const width = Math.max(2, Math.round((258 * percent) / 100));
  return `    <text x="470" y="${y}" font-size="18" fill="#c9d1d9">${escape(item.name)}</text>
    <text x="648" y="${y}" font-size="18" text-anchor="end" fill="#7ee787">${percent}%</text>
    <rect x="664" y="${y - 14}" width="258" height="8" rx="4" fill="#21262d"/>
    <rect x="664" y="${y - 14}" width="${width}" height="8" rx="4" fill="#7ee787"/>`;
}).join('\n');

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="960" height="300" viewBox="0 0 960 300" role="img" aria-labelledby="tel-title tel-desc">
  <title id="tel-title">kaiser@arch, public telemetry</title>
  <desc id="tel-desc">A terminal panel with public GitHub data: ${escape(facts.map(([k, v]) => `${k} ${v}`).join(', '))}. Languages: ${escape(head.map((item, i) => `${item.name} ${percents[i]}%`).join(', '))}.</desc>
  <style>
    text { font-family: ui-monospace, "Cascadia Mono", Consolas, "DejaVu Sans Mono", "Liberation Mono", monospace; }
  </style>

  <g shape-rendering="crispEdges">
    <rect width="960" height="300" fill="#0d1117"/>
    <rect width="960" height="44" fill="#161b22"/>
    <rect y="43" width="960" height="1" fill="#30363d"/>
    <rect x="430" y="72" width="1" height="196" fill="#21262d"/>
    <path d="M0 0H960V300H0Z" fill="none" stroke="#30363d" stroke-width="1"/>
  </g>
  <circle cx="22" cy="22" r="5" fill="#ff5f56" opacity="0.85"/>
  <circle cx="42" cy="22" r="5" fill="#ffbd2e" opacity="0.85"/>
  <circle cx="62" cy="22" r="5" fill="#27c93f" opacity="0.85"/>

  <text x="90" y="28" font-size="15" letter-spacing="0.3">
    <tspan fill="#c9d1d9">kaiser@arch</tspan><tspan fill="#6e7681">: ~/stats</tspan>
  </text>
  <text x="936" y="28" font-size="14" text-anchor="end" fill="#484f58">public only Â· ${escape(USER)}</text>

  <text x="32" y="96" font-size="14" letter-spacing="0.6" fill="#6e7681">public / all time</text>
  <text x="470" y="96" font-size="14" letter-spacing="0.6" fill="#6e7681">languages / code only</text>

${factRows}
${languageRows}
</svg>
`;

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, svg);
console.log(`wrote ${OUT}: ${repos.length} public repos, ${head.length} language rows`);


