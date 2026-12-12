// npm run build: projects.json + src/template.html -> index.html
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { render } from './render.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const data = JSON.parse(readFileSync(join(root, 'projects.json'), 'utf8'));
const template = readFileSync(join(root, 'src', 'template.html'), 'utf8');
writeFileSync(join(root, 'index.html'), render(data, template));

const todo = Object.entries(data.person.links).filter(([, v]) => String(v).startsWith('TODO')).map(([k]) => k);
const unconfirmed = data.sections.flatMap((s) => s.items).filter((i) => i.visibility === 'public' && !i.description_confirmed).length;
console.log('wrote index.html');
if (todo.length) console.log(`TODO links not shown: ${todo.join(', ')}`);
if (unconfirmed) console.log(`${unconfirmed} public description(s) still marked description_confirmed=false`);
