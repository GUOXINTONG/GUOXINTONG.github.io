// Optional content renderer: node build.mjs. No dependencies; outputs static HTML.
import fs from 'node:fs';
import vm from 'node:vm';
const context = {window:{}};
vm.runInNewContext(fs.readFileSync(new URL('content.js', import.meta.url),'utf8'),context);
const esc = s => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const {publications:papers, earlier=[]}=context.window.siteContent;
const link = (href, label) => href ? `<a href="${esc(href)}" target="_blank" rel="noopener noreferrer">${label} ↗</a>` : '';
const renderAuthors = p => p.authors.split(', ').map(name => {
  const label = name === 'Xintong Guo' ? `<strong>${esc(name)}</strong>` : esc(name);
  return label + (p.equalContribution?.includes(name) ? '<sup class="equal-marker" aria-label="co-first author">*</sup>' : '');
}).join(', ');
const cards=papers.map(p=>`<article class="paper" data-category="${esc(p.category)}" id="${esc(p.id)}">
<figure class="paper-figure"><a href="${esc(p.image)}" target="_blank" rel="noopener noreferrer" data-lightbox data-caption="${esc(p.title)}" aria-label="View ${esc(p.name)} figure at full size"><span class="figure-frame"><img src="${esc(p.image)}" alt="${esc(p.imageAlt)}" loading="lazy"></span><figcaption><span>${esc(p.name)}</span><span>Enlarge ↗</span></figcaption></a></figure>
<div class="paper-content"><div class="paper-top"><span class="venue ${esc(p.status)}">${esc(p.venue)}</span><span class="paper-category">${p.category==='systems'?'MODEL & SYSTEM':'BENCHMARK'}</span></div><h3><a href="${esc(p.paper)}" target="_blank" rel="noopener noreferrer">${esc(p.title)}</a></h3><p class="authors">${renderAuthors(p)}</p>${p.equalContribution?.length?'<p class="contribution-note">* Equal contribution · Co-first authors</p>':''}<p class="paper-description">${esc(p.description)}</p><div class="paper-links">${link(p.paper,'Paper')}${link(p.code,'Code')}${link(p.project,'Project')}${link(p.model,'Model')}<span class="paper-tags">${p.tags.map(esc).join(' / ')}</span></div><details><summary>Research summary</summary><p>${esc(p.detail)}</p></details></div></article>`).join('\n');
const earlierList = earlier.length ? `
<div class="earlier-work"><h3 class="earlier-title">Earlier work</h3><ol class="earlier-list">${earlier.map(e=>`<li><span class="earlier-year">${esc(e.year)}</span><div><a href="${esc(e.paper)}" target="_blank" rel="noopener noreferrer">${esc(e.title)}</a><p class="authors">${renderAuthors(e)}</p><p class="earlier-venue">${esc(e.venue)}</p></div></li>`).join('')}</ol></div>` : '';
const count = c => papers.filter(p => c === 'all' || p.category === c).length;
const pad = n => String(n).padStart(2,'0');
const file=new URL('index.html',import.meta.url);
let html=fs.readFileSync(file,'utf8');
html=html.replace(/<!-- PUBLICATIONS_START -->[\s\S]*?<!-- PUBLICATIONS_END -->/,'<!-- PUBLICATIONS_START -->\n'+cards+'\n<!-- PUBLICATIONS_END -->');
html=html.replace(/<!-- EARLIER_START -->[\s\S]*?<!-- EARLIER_END -->/,'<!-- EARLIER_START -->'+earlierList+'\n<!-- EARLIER_END -->');
for (const c of ['all','systems','benchmarks'])
  html=html.replace(new RegExp(`(data-filter="${c}" aria-pressed="(?:true|false)">)([^<]*)(?:<span>\\d+</span>)?`),(_,open,label)=>`${open}${label.trimEnd()} <span>${pad(count(c))}</span>`);
html=html.replace(/(<span id="result-count"[^>]*>)\d+ publications?/,`$1${count('all')} publications`);
fs.writeFileSync(file,html);
console.log(`Rendered ${papers.length} publications and ${earlier.length} earlier works into static HTML.`);
