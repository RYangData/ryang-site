// Turns projects.json into the page. No dependencies; used by build.mjs and the tests.

const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

// visibility: "public" = card with repo and live links; "private" = card with the live link only (repo withheld);
// "hidden" = not rendered. A "private" entry with no live link has nothing to show, so it is dropped too.
// A link value is usable only if it is a real https URL (or mailto for email). TODO placeholders are skipped.
export const usable = (v) => typeof v === 'string' && /^(https:\/\/|mailto:)\S+$/.test(v);

export function visibleSections(data) {
  return data.sections
    .map((s) => ({
      ...s,
      items: s.items
        .filter((i) => i.visibility === 'public' || (i.visibility === 'private' && usable(i.live)))
        .map((i) => (i.visibility === 'public' ? i : { ...i, repo: null })),
    }))
    .filter((s) => s.items.length > 0);
}

function card(item) {
  const links = [];
  if (usable(item.repo)) links.push(`<a class="card-link" href="${esc(item.repo)}">Code<span class="sr-only"> for ${esc(item.name)} on GitHub</span></a>`);
  if (usable(item.live)) links.push(`<a class="card-link" href="${esc(item.live)}">Live<span class="sr-only"> site for ${esc(item.name)}</span></a>`);
  const primary = usable(item.repo) ? item.repo : usable(item.live) ? item.live : null;
  const title = primary ? `<a class="card-title-link" href="${esc(primary)}">${esc(item.name)}</a>` : esc(item.name);
  const tags = (item.tags || []).map((t) => `<li>${esc(t)}</li>`).join('');
  return `<li class="card">
          <h3 class="card-title">${title}</h3>
          <p class="card-desc">${esc(item.description)}</p>
          ${tags ? `<ul class="tags" aria-label="Tags">${tags}</ul>` : ''}
          ${links.length ? `<p class="card-links">${links.join('')}</p>` : ''}
        </li>`;
}

export function render(data, template) {
  const sections = visibleSections(data);
  const projects = sections.find((s) => s.id === 'projects');
  const count = projects ? projects.items.length : 0;
  const { person } = data;
  const contact = [];
  if (usable(person.links.github)) contact.push(`<a href="${esc(person.links.github)}">GitHub</a>`);
  if (usable(person.links.linkedin)) contact.push(`<a href="${esc(person.links.linkedin)}">LinkedIn</a>`);
  const email = person.links.email && /^\S+@\S+\.\S+$/.test(person.links.email) ? person.links.email : null;
  if (email) contact.push(`<a href="mailto:${esc(email)}">${esc(email)}</a>`);

  const about = (person.about || [person.intro]).map((t) => `<p>${esc(t)}</p>`).join('\n        ');
  const sub = [person.role, person.location].filter(Boolean).map(esc).join(' · ');
  const heroLinks = [];
  if (email) heroLinks.push(`<a href="mailto:${esc(email)}">${esc(email)}</a>`);
  if (usable(person.links.linkedin)) heroLinks.push(`<a href="${esc(person.links.linkedin)}">LinkedIn</a>`);
  if (typeof person.links.resume === 'string' && /^[\w.-]+\.pdf$/.test(person.links.resume)) heroLinks.push(`<a href="${esc(person.links.resume)}">Resume</a>`);
  if (usable(person.links.github)) heroLinks.push(`<a href="${esc(person.links.github)}">GitHub</a>`);
  const experience = (person.experience || [])
    .map((e) => `<li><span class="exp-org">${esc(e.org)}${e.now ? ' <span class="exp-now">now</span>' : ''}</span><span class="exp-role">${esc(e.role)}</span></li>`)
    .join('\n          ');

  const nav = sections.map((s) => `<li><a href="#${esc(s.id)}">${esc(s.title)}</a></li>`).join('');
  const body = sections
    .map(
      (s) => `<section class="section" id="${esc(s.id)}" aria-labelledby="${esc(s.id)}-title">
      <header class="section-head">
        <h2 class="section-title" id="${esc(s.id)}-title">${esc(s.title)}</h2>
        ${s.lede ? `<p class="section-lede">${esc(s.lede)}</p>` : ''}
      </header>
      <ul class="cards">
        ${s.items.map(card).join('\n        ')}
      </ul>
    </section>`
    )
    .join('\n    ');

  const cta = projects
    ? `<a class="cta" href="#projects"><span class="cta-face cta-default">See the projects</span><span class="cta-face cta-win" aria-hidden="true">${count} project${count === 1 ? '' : 's'} to open</span><span class="cta-arrow" aria-hidden="true">→</span></a>`
    : '';

  return template
    .replaceAll('{{name}}', esc(person.name))
    .replaceAll('{{intro}}', esc(person.intro))
    .replace('{{photo}}', typeof person.photo === 'string' && /^[\w.-]+\.(jpg|png|webp)$/.test(person.photo) ? `<img class="hero-photo" src="${esc(person.photo)}" width="112" height="112" alt="${esc(person.name)}">` : '')
    .replace('{{about}}', about)
    .replace('{{sub}}', sub)
    .replace('{{hero_links}}', heroLinks.join(''))
    .replace('{{experience}}', experience)
    .replace('{{nav}}', nav)
    .replace('{{cta}}', cta)
    .replace('{{github_button}}', usable(person.links.github) ? `<a class="button-quiet" href="${esc(person.links.github)}">GitHub</a>` : '')
    .replace('{{sections}}', body)
    .replace('{{contact}}', contact.join('<span class="sep" aria-hidden="true"> · </span>'))
    .replace('{{year}}', '2026');
}
