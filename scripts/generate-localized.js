/* Generate crawlable localized content from the existing portfolio data. */
const fs = require('fs');
const vm = require('vm');
const data = { window: {} };
vm.runInNewContext(fs.readFileSync('assets/js/data.js', 'utf8'), data);
const S = data.window.SITE;
const root = fs.readFileSync('index.html', 'utf8').replace(/\r\n/g, '\n');
const e = x => String(x ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function make(lang) {
 const L = x => typeof x === 'string' ? x : (x?.[lang] || x?.en || '');
 const U = k => e(L(S.ui[k]));
 const li = xs => '<ul>' + xs.map(x => '<li>' + e(L(x)) + '</li>').join('') + '</ul>';
 const projects = S.projects.map(p => `<article><h3>${e(L(p.title))}</h3><p>${e(L(p.summary))}</p><p>${e(L(p.desc))}</p>${p.points ? li(p.points) : ''}${p.github ? `<a href="${e(p.github)}">${U('code')}</a>` : ''}${p.demo ? ` <a href="${e(p.demo)}">${U('demo')}</a>` : ''}</article>`).join('');
 const jobs = S.experience.map(j => `<article><h3>${e(L(j.role))} — ${e(L(j.org))}</h3>${li(j.points)}</article>`).join('');
 const skills = S.skills.map(g => `<section><h3>${e(L(g.title))}</h3>${li(g.items.map(x => x.name || x))}</section>`).join('');
 const articles = (S.articles || []).filter(a => a.published === true && (a.link || (a.body && Object.values(a.body).some(p => p.length)))).map(a => `<article><h3>${e(L(a.title))}</h3><p>${e(L(a.desc))}</p>${a.body ? li(Array.isArray(L(a.body)) ? L(a.body) : [L(a.body)]) : ''}${a.link ? `<a href="${e(a.link)}">${U('readMore')}</a>` : ''}</article>`).join('');
 const sections = `<section class="sec" id="about"><h2>${U('n_about')}</h2><p>${U('about_p1')}</p><p>${U('about_p2')}</p></section><section class="sec" id="experience"><h2>${U('n_exp')}</h2>${jobs}</section><section class="sec" id="projects"><h2>${U('n_proj')}</h2>${projects}</section><section class="sec" id="skills"><h2>${U('n_skills')}</h2>${skills}</section>${articles ? `<section class="sec" id="articles"><h2>${U('n_art')}</h2>${articles}</section>` : ''}<section class="sec" id="contact"><h2>${U('n_contact')}</h2><p>${U('contact_p')}</p><p><a href="mailto:${e(S.email)}">${e(S.email)}</a> · ${S.links.map(x => `<a href="${e(x.url)}">${e(x.label)}</a>`).join(' · ')}</p></section>`;
 let html = root.replace(/(<div class="wrap" id="sections">)[\s\S]*?(\n      <\/div>\n    <\/main>)/, '$1\n        ' + sections + '$2');
 if (lang === 'fa') {
  html = html.replace('<html lang="en" dir="ltr">','<html lang="fa" dir="rtl">');
  html = html.replace(/<title>[^<]*<\/title>/, `<title>${U('title')}</title>`).replace(/(<meta\s+name="description"\s+content=")[^"]*/, '$1' + U('desc'));
  html = html.replace('rel="canonical" href="https://ehsansaberi.is-a.dev/"','rel="canonical" href="https://ehsansaberi.is-a.dev/fa/"').replace('property="og:url" content="https://ehsansaberi.is-a.dev/"','property="og:url" content="https://ehsansaberi.is-a.dev/fa/"').replace('property="og:locale" content="en_US"','property="og:locale" content="fa_IR"');
  for (const prop of ['og:title','twitter:title']) html = html.replace(new RegExp(`(${prop}"\\s+content=")[^"]*`), '$1' + U('title'));
  for (const prop of ['og:description','twitter:description']) html = html.replace(new RegExp(`(${prop}"\\s+content=")[^"]*`), '$1' + U('desc'));
  html = html.replace('href="/fa/"\n          hreflang="fa"','href="/"\n          hreflang="en"').replace('<span id="lang-lbl" lang="fa">فا</span>','<span id="lang-lbl" lang="en">EN</span>').replace('aria-label="Switch language"',`aria-label="${U('langSwitch')}"`);
  html = html.replace(/(<a class="skip" id="skip" href="#main">)[^<]*/, '$1' + U('skip')).replace(/(<span id="role">)[^<]*/, '$1' + e(L(S.roles[0])));
  html = html.replace(/(<(?:span|h1|p|a)\b[^>]*data-i18n="([^"]+)"[^>]*>)[\s\S]*?(<\/\w+\s*>)/g, (m,start,key,end) => start + U(key) + end);
  html = html.replace(/(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/, (m,a,j,z) => {const graph=JSON.parse(j); const page=graph['@graph'].find(n=>n['@type']==='ProfilePage'); page['@id']='https://ehsansaberi.is-a.dev/fa/#profile';page.url='https://ehsansaberi.is-a.dev/fa/';page.inLanguage='fa';return a+'\n'+JSON.stringify(graph,null,2)+'\n    '+z});
 }
 if (lang === 'fa') html = html.replace(/(["'])assets\//g, '$1../assets/');
 return html;
}
fs.writeFileSync('fa/index.html', make('fa'));
fs.writeFileSync('index.html', make('en'));
