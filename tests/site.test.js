import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { render, visibleSections, usable } from '../scripts/render.mjs';

const data = JSON.parse(readFileSync(new URL('../projects.json', import.meta.url), 'utf8'));
const template = readFileSync(new URL('../src/template.html', import.meta.url), 'utf8');
const items = data.sections.flatMap((s) => s.items);

test('every entry has the fields the page needs', () => {
  for (const i of items) {
    assert.ok(i.name && i.description, `name and description: ${i.name}`);
    assert.ok(['public', 'private', 'hidden'].includes(i.visibility), `visibility: ${i.name}`);
    assert.ok(Array.isArray(i.tags), `tags: ${i.name}`);
    for (const k of ['repo', 'live']) assert.ok(i[k] === null || usable(i[k]), `${k} is null or https: ${i.name}`);
    if (i.repo) assert.match(i.repo, /^https:\/\/github\.com\/RYangData\/[\w.-]+$/, `repo under RYangData: ${i.name}`);
  }
});

const escName = (n) => n.replace(/'/g, '&#39;');

test('hidden entries are not rendered at all', () => {
  const html = render(data, template);
  for (const i of items.filter((x) => x.visibility === 'hidden')) {
    assert.ok(!html.includes(`>${escName(i.name)}<`), `${i.name} hidden`);
    if (i.live) assert.ok(!html.includes(i.live), `${i.name} live link hidden`);
    if (i.repo) assert.ok(!html.includes(i.repo), `${i.name} repo link hidden`);
  }
});

test('private entries show the live link but never the repo link', () => {
  const html = render(data, template);
  for (const i of items.filter((x) => x.visibility === 'private')) {
    if (i.repo) assert.ok(!html.includes(i.repo), `${i.name} repo withheld`);
    if (i.live) assert.ok(html.includes(i.live), `${i.name} live shown`);
    else assert.ok(!html.includes(`>${escName(i.name)}<`), `${i.name} dropped: nothing to link`);
  }
});

test('a section with no public entries disappears, nav included', () => {
  const copy = structuredClone(data);
  copy.sections.find((s) => s.id === 'trips').items.forEach((i) => (i.visibility = 'hidden'));
  const html = render(copy, template);
  assert.ok(!html.includes('id="trips"'));
  assert.ok(!html.includes('href="#trips"'));
  assert.equal(visibleSections(copy).length, data.sections.length - 1);
});

test('TODO links are never rendered', () => {
  const html = render(data, template);
  assert.ok(!/TODO/.test(html));
});

test('the CTA hover label counts the public projects', () => {
  const n = visibleSections(data).find((s) => s.id === 'projects').items.length;
  assert.ok(render(data, template).includes(`${n} projects to open`));
});

test('text is escaped', () => {
  const copy = structuredClone(data);
  copy.sections[0].items[0].description = '<script>alert(1)</script>';
  const html = render(copy, template);
  assert.ok(!html.includes('<script>alert(1)'));
  assert.ok(html.includes('&lt;script&gt;'));
});

test('built index.html matches projects.json (run npm run build)', () => {
  const built = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  assert.equal(built, render(data, template));
});

test('no third-party requests: no external stylesheets, scripts or fonts', () => {
  const html = render(data, template);
  assert.ok(!/<script/i.test(html));
  assert.ok(!/<link[^>]+href="https?:/i.test(html));
  const css = readFileSync(new URL('../styles.css', import.meta.url), 'utf8');
  assert.ok(!/url\(["']?https?:/i.test(css));
});
