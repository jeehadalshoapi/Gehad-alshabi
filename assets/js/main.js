/* ==========================================================
   jeemdev — main.js (v2)
   Renders the page from data/content.js in English or Arabic,
   and drives the motion: the robot arm that assembles on scroll
   (three.js), the circuit timeline and the particle background.
   ========================================================== */
(function () {
'use strict';

const C = window.CONTENT || {};
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const RM = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const root = document.documentElement;

/* ======================================================
   LANGUAGE
   ====================================================== */
let lang = root.getAttribute('lang') === 'ar' ? 'ar' : 'en';   // set in <head> before first paint
const t = v => (v && typeof v === 'object' && !Array.isArray(v)) ? (v[lang] != null ? v[lang] : (v.en != null ? v.en : '')) : (v == null ? '' : v);
const rich = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');   // **bold** in the About paragraphs

/* interface strings that are not content */
const UI = {
  navAbout:     { en: 'About',      ar: 'نبذة عني' },
  navSkills:    { en: 'Skills',     ar: 'المهارات' },
  navExperience:{ en: 'Experience', ar: 'الخبرات' },
  navProjects:  { en: 'Projects',   ar: 'المشاريع' },
  navDocuments: { en: 'Documents',  ar: 'المستندات' },
  navContact:   { en: 'Contact',    ar: 'تواصل معي' },
  sAbout:       { en: 'About me',         ar: 'نبذة عني' },
  sSkills:      { en: 'Skills & stack',   ar: 'المهارات والأدوات' },
  sExperience:  { en: 'Experience',       ar: 'الخبرات العملية' },
  sProjects:    { en: 'Projects',         ar: 'المشاريع' },
  sDocuments:   { en: 'CV & documents',   ar: 'السيرة الذاتية والمستندات' },
  sContact:     { en: 'Get in touch',     ar: 'تواصل معي' },
  cv:           { en: 'CV',               ar: 'السيرة' },
  hi:           { en: 'Hi, my name is',   ar: 'مرحباً، أنا' },
  available:    { en: 'Available for hire', ar: 'متاح للعمل' },
  seeWork:      { en: 'See my work',      ar: 'شاهد أعمالي' },
  downloadCv:   { en: 'Download CV',      ar: 'حمّل السيرة الذاتية' },
  scroll:       { en: 'scroll',           ar: 'مرّر' },
  expLead:      { en: 'My career as a circuit: each node lights up as you reach it.',
                  ar: 'مسيرتي المهنية على هيئة دائرة كهربائية: تضيء كل عقدة عند الوصول إليها.' },
  education:    { en: 'Education & certifications', ar: 'التعليم والشهادات' },
  docsLead:     { en: 'Everything an employer might ask for, in one place. Open it in the browser or download it.',
                  ar: 'كل ما قد يطلبه صاحب العمل في مكان واحد. افتحه في المتصفح أو حمّله.' },
  openCv:       { en: 'Open CV',          ar: 'افتح السيرة الذاتية' },
  download:     { en: 'Download',         ar: 'تحميل' },
  newTab:       { en: 'New tab',          ar: 'تبويب جديد' },
  close:        { en: 'Close',            ar: 'إغلاق' },
  contactLead:  { en: 'Have a role, a project, or a question? My inbox is open.',
                  ar: 'لديك وظيفة أو مشروع أو سؤال؟ بريدي مفتوح دائماً.' },
  fName:        { en: 'Your name',        ar: 'الاسم' },
  fEmail:       { en: 'Your email',       ar: 'البريد الإلكتروني' },
  fSubject:     { en: 'Subject',          ar: 'الموضوع' },
  fMessage:     { en: 'Message',          ar: 'الرسالة' },
  send:         { en: 'Send message',     ar: 'إرسال الرسالة' },
  sending:      { en: 'Sending…',         ar: 'جارٍ الإرسال…' },
  sent:         { en: 'Message sent. I will get back to you soon.', ar: 'تم إرسال الرسالة. سأعود إليك قريباً.' },
  invalid:      { en: 'Please add your name, a valid email and a message.', ar: 'يرجى إدخال الاسم وبريد إلكتروني صحيح والرسالة.' },
  failed:       { en: 'Could not send. Email me directly at ', ar: 'تعذّر الإرسال. راسلني مباشرة على ' },
  mailing:      { en: 'Your email app should open with the message ready.', ar: 'سيُفتح تطبيق البريد والرسالة جاهزة.' },
  fbTitle:      { en: "Mail app didn't open? Use one of these instead:", ar: 'لم يُفتح تطبيق البريد؟ استخدم أحد هذه الخيارات:' },
  fbGmail:      { en: 'Open in Gmail',    ar: 'افتح في Gmail' },
  fbWhats:      { en: 'Send on WhatsApp', ar: 'أرسل عبر واتساب' },
  fbCopy:       { en: 'Copy message',     ar: 'نسخ الرسالة' },
  fbCopied:     { en: 'Copied ✓',         ar: 'تم النسخ ✓' },
  fbAddr:       { en: 'Or email me directly at', ar: 'أو راسلني مباشرة على' },
  lEmail:       { en: 'Email',            ar: 'البريد الإلكتروني' },
  lWhats:       { en: 'WhatsApp',         ar: 'واتساب' },
  lLinkedin:    { en: 'LinkedIn',         ar: 'لينكد إن' },
  lPlay:        { en: 'Google Play',      ar: 'Google Play' },
  builtBy:      { en: 'Built from scratch by', ar: 'صُمّم وبُني بالكامل بواسطة' },
  tech:         { en: 'Plain HTML, CSS & JavaScript, with three.js for the 3D part.',
                  ar: 'HTML وCSS وJavaScript فقط، مع three.js للجزء ثلاثي الأبعاد.' },
  credit:       { en: '3D arm: UR5e and 2F-85 gripper meshes from MuJoCo Menagerie, BSD licensed',
                  ar: 'الذراع ثلاثية الأبعاد: نماذج UR5e والقابض 2F-85 من MuJoCo Menagerie، بترخيص BSD' },
  licenses:     { en: 'licenses',         ar: 'التراخيص' },
  theme:        { en: 'Switch theme',     ar: 'تبديل المظهر' },
  menu:         { en: 'Menu',             ar: 'القائمة' },
  toTop:        { en: 'Back to top',      ar: 'العودة للأعلى' },
  filterAria:   { en: 'Filter projects',  ar: 'تصفية المشاريع' },
  switchTo:     { en: 'العربية',          ar: 'English' },
  switchAria:   { en: 'التبديل إلى العربية', ar: 'Switch to English' },
  // 3D stage
  armAria:      { en: '3D six-axis industrial robot arm that snaps together as you scroll',
                  ar: 'ذراع روبوت صناعية سداسية المحاور ثلاثية الأبعاد تتجمّع أثناء التمرير' },
  figTitle:     { en: 'FIG. 01 · 6-AXIS ROBOT ARM ASSEMBLY', ar: 'الشكل 01 · تجميع ذراع روبوت سداسية المحاور' },
  toAssemble:   { en: 'Scroll to assemble', ar: 'مرّر لتجميع الذراع' },
  assembled:    { en: 'Assembled · design → build → automate', ar: 'اكتمل التجميع · تصميم ← تصنيع ← أتمتة' },
  pct:          { en: '{n}% assembled',   ar: 'اكتمل {n}%' },
  loading3d:    { en: 'Loading 3D model…', ar: 'جارٍ تحميل النموذج ثلاثي الأبعاد…' },
  no3d:         { en: '3D view needs WebGL. The rest of the page works without it.',
                  ar: 'العرض ثلاثي الأبعاد يحتاج إلى WebGL. باقي الصفحة يعمل بدونه.' },
  no3dErr:      { en: 'The 3D model could not load. The rest of the page works without it.',
                  ar: 'تعذّر تحميل النموذج ثلاثي الأبعاد. باقي الصفحة يعمل بدونه.' },
  bom:          { en: ['Base', 'Shoulder · J1', 'Upper arm · J2', 'Elbow · J3', 'Wrist 1 · J4', 'Wrist 2 · J5', 'Wrist 3 · J6', 'Gripper'],
                  ar: ['القاعدة', 'الكتف · J1', 'الذراع العلوية · J2', 'المرفق · J3', 'المعصم 1 · J4', 'المعصم 2 · J5', 'المعصم 3 · J6', 'القابض'] },
};
const u = k => t(UI[k]);

/* ---------- icons ---------- */
const ICON = {
  chip: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="6" y="6" width="12" height="12" rx="2"/><rect x="9.5" y="9.5" width="5" height="5"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/></svg>',
  ball: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="9"/><path d="m12 7 4 3-1.5 4.5h-5L8 10z"/><path d="M12 3v4M16 10l4.5-1.5M14.5 14.5l2.5 4M9.5 14.5 7 18.5M8 10 3.5 8.5"/></svg>',
  chart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 3v18h18"/><path d="m6 15 4-5 3 3 6-7"/><circle cx="19" cy="6" r="1.5" fill="currentColor"/></svg>',
  film: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 5v14M17 5v14M3 9h4M3 15h4M17 9h4M17 15h4"/><path d="m10.5 9.5 3.5 2.5-3.5 2.5z" fill="currentColor"/></svg>',
  server: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="4" width="18" height="7" rx="1.5"/><rect x="3" y="13" width="18" height="7" rx="1.5"/><circle cx="7" cy="7.5" r="1" fill="currentColor"/><circle cx="7" cy="16.5" r="1" fill="currentColor"/><path d="M11 7.5h6M11 16.5h6"/></svg>',
  linkedin: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.06c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.77 2.65 4.77 6.1V21h-4v-5.1c0-1.22-.02-2.78-1.7-2.78-1.7 0-1.96 1.33-1.96 2.7V21h-4z"/></svg>',
  play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 2.6v18.8c0 .5.5.8.9.6l10.6-10-10.6-10c-.4-.2-.9.1-.9.6zm12.8 7.7-2.3-2.2L6.8 2.7l10 5.7zm0 3.4-10 5.6 7.7-5.4zm1.3-.8 2.5-1.4c.6-.4.6-1.2 0-1.6l-2.5-1.4-2.5 2.2z"/></svg>',
  mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
  whatsapp: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3.5 20.5 5 16a8.5 8.5 0 1 1 3.2 3.2z"/><path d="M9 9.5c.3 2 2.4 4.3 4.6 4.8l1.2-1.2 1.9.9c-.2 1.1-1 1.8-2.2 1.7C11.5 15.3 8.7 12.6 8.3 9.7c-.1-1.1.6-2 1.7-2.2l.9 1.9z" fill="currentColor" stroke="none"/></svg>',
  award: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="8" r="6"/><path d="m8.2 13.3-1.4 8L12 19l5.2 2.3-1.4-8"/></svg>',
};

const chips = a => (a && a.length) ? '<div class="chips">' + a.map(x => '<span class="chip">' + esc(t(x)) + '</span>').join('') + '</div>' : '';

/* certificate / report buttons; a file marked with a language is only offered in that language */
function files(list, context) {
  const fs = (list || []).filter(f => !f.lang || f.lang === lang);
  if (!fs.length) return '';
  return '<div class="files">' + fs.map(f => {
    const label = t(f.label), img = (f.type || '') === 'image';
    return '<button class="file" type="button" data-view="' + esc(f.file) + '" data-kind="' + (img ? 'image' : 'pdf') + '" data-title="' +
      esc((context ? context + ' — ' : '') + label) + '">' + ICON.award + '<span>' + esc(label) + '</span></button>';
  }).join('') + '</div>';
}

/* ======================================================
   RENDER
   ====================================================== */
function renderChrome() {
  $$('[data-ui]').forEach(el => { const v = u(el.getAttribute('data-ui')); if (typeof v === 'string' && v) el.textContent = v; });
  $$('[data-ui-aria]').forEach(el => { const v = u(el.getAttribute('data-ui-aria')); if (v) el.setAttribute('aria-label', v); });
  const lb = $('#langBtn');
  lb.textContent = u('switchTo'); lb.setAttribute('aria-label', u('switchAria')); lb.setAttribute('lang', lang === 'en' ? 'ar' : 'en');
  const seo = C.seo || {};
  if (seo.title) document.title = t(seo.title);
  const md = $('meta[name="description"]'); if (md && seo.description) md.setAttribute('content', t(seo.description));
  $('#year').textContent = new Date().getFullYear();
}

function renderHero() {
  const id = C.identity || {}, ct = C.contact || {};
  $('#heroName').textContent = t(id.name);
  $('#heroTag').textContent = t(id.tagline);
  $('#heroLoc').textContent = t(id.location);
  $('#heroAvail').hidden = !id.available;
  $('#heroStats').innerHTML = (C.stats || []).map(s => '<li><b>' + esc(s.value) + '</b>' + esc(t(s.label)) + '</li>').join('');
  const soc = [];
  if (ct.linkedin) soc.push([ct.linkedin, 'lLinkedin', ICON.linkedin, 1]);
  if (ct.googlePlay) soc.push([ct.googlePlay, 'lPlay', ICON.play, 1]);
  if (ct.email) soc.push(['mailto:' + ct.email, 'lEmail', ICON.mail, 0]);
  if (ct.whatsapp) soc.push([ct.whatsapp, 'lWhats', ICON.whatsapp, 1]);
  $('#heroSocial').innerHTML = soc.map(([h, k, ic, ext]) => '<li><a href="' + esc(h) + '"' + (ext ? ' target="_blank" rel="noopener"' : '') +
    ' aria-label="' + esc(u(k)) + '" title="' + esc(u(k)) + '">' + ic + '</a></li>').join('');
}

function renderAbout() {
  const a = C.about || {}, id = C.identity || {};
  $('#aboutBody').innerHTML = (a.body || []).map(p => '<p>' + rich(t(p)) + '</p>').join('');
  $('#aboutFacts').innerHTML = (a.facts || []).map(f => '<li><span>' + esc(t(f.k)) + '</span>' + esc(t(f.v)) + '</li>').join('');
  const av = $('#avatar');
  if (!av.dataset.filled) {
    av.dataset.filled = '1';
    const fallback = () => { av.textContent = id.initials || ''; };
    if (id.avatar) {
      const img = new Image();
      img.onerror = fallback;
      img.src = id.avatar; img.width = 440; img.height = 440; img.decoding = 'async';
      av.appendChild(img);
    } else fallback();
  }
  const img = $('#avatar img'); if (img) img.alt = t(id.name);
}

function renderSkills() {
  $('#skillGrid').innerHTML = (C.skills || []).map(g => '<div class="card skill reveal"><h3>' + esc(t(g.group)) + '</h3>' + chips(g.items) +
    (g.note ? '<small>' + esc(t(g.note)) + '</small>' : '') + '</div>').join('');
}

function renderExperience() {
  let nu = 0, nd = 0;
  $('#jobs').innerHTML = (C.experience || []).map(j => {
    const ref = j.edu ? 'D' + (++nd) : 'U' + (++nu);
    const when = [t(j.period), t(j.location)].filter(Boolean).map(esc).join(' · ');
    return '<article class="card job' + (j.edu ? ' edu' : '') + '"><span class="ref" dir="ltr">' + ref + '</span><div class="when">' + when + '</div><h3>' +
      esc(t(j.role)) + '</h3><div class="org"><b>' + esc(t(j.company)) + '</b></div>' +
      ((j.points || []).length ? '<ul>' + j.points.map(p => '<li>' + esc(t(p)) + '</li>').join('') + '</ul>' : '') +
      chips(j.tags) + files(j.files, t(j.company)) + '</article>';
  }).join('');

  const d = C.degree;
  $('#eduGrid').innerHTML =
    (d ? '<div class="card cert big reveal"><span>' + esc(t(d.meta)) + '</span><h4>' + esc(t(d.title)) + '</h4>' + chips(d.highlights) + files(d.files, t(d.title)) + '</div>' : '') +
    (C.certificates || []).map(c => {
      const m = t(c.meta);
      return '<div class="card cert reveal"><h4>' + esc(t(c.title)) + '</h4>' + (m ? '<span>' + esc(m) + '</span>' : '') + files(c.files, t(c.title)) + '</div>';
    }).join('');
}

let filterKey = 'all';
function renderProjects() {
  $('#projGrid').innerHTML = (C.projects || []).map(p => {
    const title = t(p.title);
    // a card photo already carries its own "Live on Google Play" label, so it gets no badge;
    // phones load the 640px file, wider screens the 1200px one, WebP first with a JPEG/PNG fallback
    const base = p.img ? 'assets/projects/' + p.img : '';
    const thumb = p.img
      ? '<picture><source type="image/webp" srcset="' + esc(base) + '-640.webp 640w, ' + esc(base) + '.webp 1200w" sizes="(max-width:700px) 100vw, 420px">' +
        '<img src="' + esc(base) + '-640.jpg" srcset="' + esc(base) + '-640.jpg 640w, ' + esc(base) + '.png 1200w" sizes="(max-width:700px) 100vw, 420px" alt="' +
        esc(t(p.alt) || title) + '" width="640" height="360" loading="lazy" decoding="async"></picture>'
      : (ICON[p.icon] || ICON.chip) +
      (p.badge ? '<span class="badge">' + esc(t(p.badge)) + '</span>' : '');
    return '<article class="card proj reveal' + (filterKey !== 'all' && p.cat !== filterKey ? ' hide' : '') + '" data-cat="' + esc(p.cat) + '">' +
      '<div class="thumb' + (p.img ? ' shot' : '') + '">' + thumb + '</div><div class="body"><span class="kind">' + esc(t(p.kind)) + '</span><h3>' + esc(title) + '</h3>' +
      ((p.points || []).length ? '<ul>' + p.points.map(x => '<li>' + esc(t(x)) + '</li>').join('') + '</ul>' : '') + chips(p.tags) +
      (p.play ? '<a class="play" href="' + esc(p.play) + '" target="_blank" rel="noopener">Google Play ↗</a>' : '') +
      files(p.files, title) + '</div></article>';
  }).join('');
  $('#filters').innerHTML = (C.filters || []).map(f => '<button type="button" data-f="' + esc(f.key) + '"' + (f.key === filterKey ? ' class="on"' : '') + '>' + esc(t(f.label)) + '</button>').join('');
}

/* the CV for the current language: the header and hero CV buttons use it, and its card comes first */
function cvFile() { const docs = C.documents || [], d = docs.find(x => x.primaryFor === lang) || docs[0]; return d ? d.file : ''; }

function renderDocs() {
  $('#docs').innerHTML = (C.documents || []).filter(d => !d.lang || d.lang === lang)
    .sort((a, b) => (b.primaryFor === lang) - (a.primaryFor === lang)).map(d =>
    '<article class="card doc reveal"><div class="ic">PDF</div><div><h3>' + esc(t(d.title)) + '</h3><p>' + esc(t(d.desc)) + '</p></div>' +
    '<div class="ctas"><a class="btn p" href="' + esc(d.file) + '" target="_blank" rel="noopener">' + esc(u('openCv')) + '</a>' +
    '<a class="btn s" href="' + esc(d.file) + '" download>' + esc(u('download')) + '</a></div></article>').join('');
  const cv = cvFile();
  if (cv) { $('#navCv').href = cv; $('#heroCv').href = cv; }
}

function renderContact() {
  const ct = C.contact || {}, L = [];
  if (ct.email) L.push(['mailto:' + ct.email, ICON.mail, 'lEmail', ct.email, 0]);
  if (ct.whatsapp) L.push([ct.whatsapp, ICON.whatsapp, 'lWhats', ct.phone || 'WhatsApp', 1]);
  if (ct.linkedin) L.push([ct.linkedin, ICON.linkedin, 'lLinkedin', ct.linkedin.replace(/^https?:\/\/(www\.)?/, ''), 1]);
  if (ct.apps) L.push(['#projects', ICON.play, 'lPlay', ct.apps, 0]);
  $('#contactLinks').innerHTML = L.map(([h, ic, k, v, ext]) => '<a class="card" href="' + esc(h) + '"' + (ext ? ' target="_blank" rel="noopener"' : '') + '>' + ic +
    '<span><small>' + esc(u(k)) + '</small><bdi>' + esc(v) + '</bdi></span></a>').join('');
}

function renderStage() {
  $('#bom').innerHTML = u('bom').map((b, i) => '<li data-i="' + i + '"><bdi>' + String(i + 1).padStart(2, '0') + '</bdi> ' + esc(b) + '</li>').join('');
  bomLis = $$('#bom li');
  if (!P3.ok) $('#nowPart').textContent = u('toAssemble');
  P3.shown = -1;
  if (P3.redraw) P3.redraw();
}

function renderAll() {
  [renderChrome, renderHero, renderAbout, renderSkills, renderExperience, renderProjects, renderDocs, renderContact, renderStage]
    .forEach(fn => { try { fn(); } catch (err) { console.error('[jeemdev] ' + fn.name + ' failed — check data/content.js', err); } });
}

function setLang(next, live) {
  lang = next === 'ar' ? 'ar' : 'en';
  try { localStorage.setItem('jeemdev-lang', lang); } catch (e) {}
  root.setAttribute('lang', lang);
  root.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
  renderAll();
  restartTyping();
  if (live) $$('.reveal').forEach(el => el.classList.add('in'));   // already read: show at once
  observeReveal();
  fitHero();   // Arabic and English set the hero at different heights
  requestAnimationFrame(buildCircuit);
}

/* ======================================================
   THEME — dark / light; follows the device until chosen
   ====================================================== */
let themeChosen = false;
try { const s = localStorage.getItem('jeemdev-theme'); themeChosen = s === 'light' || s === 'dark'; } catch (e) {}
function applyTheme(next) {
  root.setAttribute('data-theme', next);
  const m = $('meta[name=theme-color]'); if (m) m.content = next === 'dark' ? '#05070c' : '#f0f4f8';
  window.dispatchEvent(new Event('jd-theme'));
}
applyTheme(root.getAttribute('data-theme') === 'light' ? 'light' : 'dark');
$('#themeBtn').addEventListener('click', () => {
  const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  themeChosen = true;
  try { localStorage.setItem('jeemdev-theme', next); } catch (e) {}
  applyTheme(next);
});
if (window.matchMedia) {
  const mq = matchMedia('(prefers-color-scheme: light)');
  const onSys = () => { if (!themeChosen) applyTheme(mq.matches ? 'light' : 'dark'); };
  mq.addEventListener ? mq.addEventListener('change', onSys) : mq.addListener && mq.addListener(onSys);
}

/* ======================================================
   SMALL UI
   ====================================================== */
const nav = $('#nav'), mb = $('#menuBtn');
mb.addEventListener('click', () => { const o = nav.classList.toggle('open'); mb.setAttribute('aria-expanded', o); });
nav.addEventListener('click', e => { if (e.target.tagName === 'A') { nav.classList.remove('open'); mb.setAttribute('aria-expanded', false); } });
$('#langBtn').addEventListener('click', () => setLang(lang === 'en' ? 'ar' : 'en', true));

$('#filters').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  filterKey = b.dataset.f;
  $$('#filters button').forEach(x => x.classList.toggle('on', x === b));
  $$('.proj').forEach(p => p.classList.toggle('hide', filterKey !== 'all' && p.dataset.cat !== filterKey));
});

/* document viewer: certificates and reports open in-page */
const modal = $('#docModal');
function openDoc(file, title, kind) {
  const img = kind === 'image' || /\.(png|jpe?g|webp|gif)$/i.test(file);
  $('#docModalTitle').textContent = title || file;
  const fr = $('#docModalFrame'), pic = $('#docModalImg');
  pic.hidden = !img; pic.src = img ? file : ''; pic.alt = title || '';
  fr.hidden = img; fr.src = img ? 'about:blank' : file;
  $('#docModalDl').href = file; $('#docModalTab').href = file;
  modal.classList.add('open'); modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  modal.querySelector('.modal__x').focus();
}
function closeDoc() {
  if (!modal.classList.contains('open')) return;
  modal.classList.remove('open'); modal.setAttribute('aria-hidden', 'true');
  $('#docModalFrame').src = 'about:blank'; const pic = $('#docModalImg'); pic.removeAttribute('src'); pic.hidden = true;
  document.body.style.overflow = '';
  if (openDoc.from) openDoc.from.focus();
}
document.addEventListener('click', e => {
  const v = e.target.closest('[data-view]');
  if (v) { openDoc.from = v; openDoc(v.dataset.view, v.dataset.title, v.dataset.kind); return; }
  if (e.target.closest('[data-close]')) closeDoc();
});
addEventListener('keydown', e => { if (e.key === 'Escape') closeDoc(); });

/* contact form: Formspree when configured, otherwise the visitor's mail app with fallbacks */
function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text).catch(legacy);
  return legacy();
  function legacy() {
    return new Promise(res => {
      const ta = document.createElement('textarea'); ta.value = text; ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:fixed;top:-1000px;opacity:0'; document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); } catch (e) {}
      ta.remove(); res();
    });
  }
}
function showFallback(subject, body) {
  const ct = C.contact || {}, box = $('#formFallback'), addr = ct.email || '';
  const su = encodeURIComponent(subject), bd = encodeURIComponent(body);
  const phone = (ct.phone || '').replace(/[^0-9]/g, '');
  const gmail = 'https://mail.google.com/mail/?view=cm&fs=1&to=' + encodeURIComponent(addr) + '&su=' + su + '&body=' + bd;
  box.innerHTML = '<p>' + esc(u('fbTitle')) + '</p><div class="row">' +
    '<a class="pill" href="' + esc(gmail) + '" target="_blank" rel="noopener">' + esc(u('fbGmail')) + '</a>' +
    (phone ? '<a class="pill" href="https://wa.me/' + phone + '?text=' + bd + '" target="_blank" rel="noopener">' + esc(u('fbWhats')) + '</a>' : '') +
    '<button class="pill" type="button" id="fbCopy">' + esc(u('fbCopy')) + '</button></div>' +
    '<p class="addr">' + esc(u('fbAddr')) + ' <a href="mailto:' + esc(addr) + '" dir="ltr">' + esc(addr) + '</a></p>';
  box.hidden = false;
  $('#fbCopy').addEventListener('click', function () {
    const b = this; copyText(subject + '\n\n' + body).then(() => { b.textContent = u('fbCopied'); setTimeout(() => { b.textContent = u('fbCopy'); }, 2200); });
  });
}
$('#cform').addEventListener('submit', e => {
  e.preventDefault();
  const ct = C.contact || {}, note = $('#formNote'), form = e.target;
  note.className = ''; note.textContent = ''; $('#formFallback').hidden = true;
  const n = $('#cName').value.trim(), m = $('#cMail').value.trim(), s = $('#cSubj').value.trim(), b = $('#cMsg').value.trim();
  const bad = { cName: !n, cMail: !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(m), cMsg: !b };
  Object.keys(bad).forEach(k => $('#' + k).parentNode.classList.toggle('bad', bad[k]));
  if (bad.cName || bad.cMail || bad.cMsg) { note.className = 'err'; note.textContent = u('invalid'); return; }

  if (!ct.formEndpoint) {
    const subject = s || ('Portfolio — ' + n), body = b + '\n\n— ' + n + ' <' + m + '>';
    const a = document.createElement('a'); a.href = 'mailto:' + ct.email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    a.style.display = 'none'; document.body.appendChild(a); a.click(); setTimeout(() => a.remove(), 0);
    note.className = 'ok'; note.textContent = u('mailing');
    showFallback(subject, body);
    return;
  }
  const data = new FormData(form);
  data.append('_subject', 'jeemdev.net — ' + (s || 'message from ' + n));
  data.append('_replyto', m);
  const btn = $('#sendBtn'); btn.disabled = true; btn.textContent = u('sending');
  fetch(ct.formEndpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } })
    .then(r => { if (!r.ok) throw new Error('status ' + r.status); })
    .then(() => { form.reset(); note.className = 'ok'; note.textContent = u('sent'); })
    .catch(() => { note.className = 'err'; note.textContent = u('failed') + ct.email; showFallback(s || ('Portfolio — ' + n), b + '\n\n— ' + n + ' <' + m + '>'); })
    .then(() => { btn.disabled = false; btn.textContent = u('send'); });
});

/* typed role — restarts on a language switch */
let typeRun = 0;
function restartTyping() {
  const el = $('#typed'), roles = ((C.identity || {}).roles || []).map(t).filter(Boolean);
  if (!el || !roles.length) return;
  const mine = ++typeRun;
  el.textContent = roles[0];
  if (RM) return;
  let i = 0, c = roles[0].length, del = false;
  const tick = () => {
    if (mine !== typeRun) return;
    const w = roles[i];
    if (!del) { c++; if (c > w.length) { del = true; return setTimeout(tick, 1600); } }
    else { c--; if (c === 0) { del = false; i = (i + 1) % roles.length; } }
    el.textContent = roles[i].slice(0, c);
    setTimeout(tick, del ? 40 : 75);
  };
  setTimeout(() => { if (mine === typeRun) { del = true; tick(); } }, 2200);
}

/* loader */
{
  const L = $('#loader'); let p = 0;
  const step = () => { p = Math.min(100, p + 7 + Math.random() * 14); L.style.setProperty('--p', p + '%'); $('#ldPct').textContent = Math.round(p) + '%';
    if (p < 100) setTimeout(step, 55); else setTimeout(() => L.classList.add('done'), 180); };
  if (RM) L.classList.add('done'); else step();
}

/* reveal on scroll */
const revIO = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); revIO.unobserve(e.target); }
}), { rootMargin: '0px 0px -8% 0px' }) : null;
function observeReveal() { $$('.reveal:not(.in)').forEach(el => revIO ? revIO.observe(el) : el.classList.add('in')); }

/* nav highlight */
if ('IntersectionObserver' in window) {
  const navIO = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) $$('nav a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  ['about', 'skills', 'experience', 'projects', 'documents', 'contact'].forEach(id => { const s = document.getElementById(id); if (s) navIO.observe(s); });
}

/* ======================================================
   PARTICLE NETWORK BACKGROUND
   ====================================================== */
{
  const cv = $('#net'), ctx = cv.getContext && cv.getContext('2d');
  if (ctx) {
    let W, H, P = []; const dpr = Math.min(devicePixelRatio || 1, 2);
    const size = () => { W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round(Math.min(70, W * H / 22000));
      P = Array.from({ length: n }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .25, vy: (Math.random() - .5) * .25 })); };
    const draw = () => {
      ctx.clearRect(0, 0, W, H); const dark = root.getAttribute('data-theme') !== 'light'; const dot = dark ? 'rgba(99,130,190,.55)' : 'rgba(70,90,150,.45)';
      for (const p of P) { if (!RM) { p.x += p.vx; p.y += p.vy; if (p.x < 0 || p.x > W) p.vx *= -1; if (p.y < 0 || p.y > H) p.vy *= -1; } }
      for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) {
        const a = P[i], b = P[j], d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < 120) { ctx.strokeStyle = (dark ? 'rgba(99,130,190,' : 'rgba(70,90,150,') + (0.18 * (1 - d / 120)) + ')'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
      }
      ctx.fillStyle = dot; for (const p of P) { ctx.beginPath(); ctx.arc(p.x, p.y, 1.6, 0, 6.283); ctx.fill(); }
    };
    size(); addEventListener('resize', size); addEventListener('jd-theme', draw);
    const loop = () => { if (!document.hidden) draw(); if (!RM) requestAnimationFrame(loop); }; loop();
  }
}

/* ======================================================
   SCROLL-LINKED PIECES
   ====================================================== */
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
/* The hero is pinned while the arm assembles, so it has to fit on the screen: anything below the
   fold would stay out of reach (that is how the contact icons were lost on laptop screens).
   The stylesheet scales it to the screen height; if it still does not fit, unpin it. */
function fitHero() {
  const hero = $('.hero'); if (!hero) return;
  // the pinned area is the screen under the 66px header, but never less than its 600px min-height
  const room = innerHeight - 66;
  root.classList.toggle('heroFree', !RM && innerWidth > 900 && (room < 600 || hero.offsetHeight > room - 24));
}
const isPinned = () => !RM && innerWidth > 900 && !root.classList.contains('heroFree');
function heroProgress() {
  if (RM) return 1;
  if (isPinned()) { const r = $('#home').getBoundingClientRect(); const span = r.height - innerHeight; return clamp(-r.top / (span > 0 ? span : 1)); }
  const r = $('#stage').getBoundingClientRect(); return clamp((innerHeight * .92 - r.top) / (innerHeight * .75));
}

/* circuit timeline: a PCB trace down the side, each job a pad that lights up */
const CI = { pts: [], samples: [], H: 0 };
function buildCircuit() {
  const box = $('#circuit'), svg = $('#trace'), jobs = $$('#jobs .job'); if (!jobs.length) return;
  const bx = box.getBoundingClientRect().top + scrollY; const H = box.offsetHeight; CI.H = H;
  svg.setAttribute('viewBox', '0 0 70 ' + H); svg.setAttribute('height', H);
  // on phones the trace sits in a slimmer 36px gutter (see .circuit in the stylesheet)
  const narrow = innerWidth <= 600, X = narrow ? 12 : 26, J = narrow ? 24 : 40, cardX = narrow ? 36 : 78;
  const ys = jobs.map(j => j.getBoundingClientRect().top + scrollY - bx + 34);
  let d = 'M' + X + ' 0', vias = '', pads = '';
  ys.forEach((y, i) => {
    const prev = i ? ys[i - 1] : 0;
    if (i) { const m = (prev + y) / 2; d += ' V' + (m - 26) + ' L' + J + ' ' + (m - 12) + ' V' + (m + 12) + ' L' + X + ' ' + (m + 26); vias += '<circle class="via" cx="' + J + '" cy="' + m + '" r="4"/>'; }
    d += ' V' + y;
    pads += '<path class="branch" data-i="' + i + '" d="M' + X + ' ' + y + ' H' + (cardX - 2) + '"/><rect class="padR" data-i="' + i + '" x="' + (X - 9) + '" y="' + (y - 9) + '" width="18" height="18" rx="4"/><circle class="padC" data-i="' + i + '" cx="' + X + '" cy="' + y + '" r="3.5"/>';
  });
  d += ' V' + H;
  $('#trackPath').setAttribute('d', d); $('#flowPath').setAttribute('d', d);
  $('#vias').innerHTML = vias; $('#pads').innerHTML = pads;
  CI.pts = ys; CI.samples = [];
  const fp = $('#flowPath');
  if (fp.getTotalLength) { try { const L = fp.getTotalLength(); for (let s = 0; s <= L; s += 4) { const p = fp.getPointAtLength(s); CI.samples.push([p.x, p.y]); } } catch (e) {} }
  updateCircuit();
}
function updateCircuit() {
  if (!CI.H) return;
  const r = $('#circuit').getBoundingClientRect();
  const p = RM ? 1 : clamp((innerHeight * .62 - r.top) / CI.H);
  const y = p * CI.H;
  $('#flowRect').setAttribute('height', y);
  let sx = 24; for (const s of CI.samples) { if (s[1] >= y) { sx = s[0]; break; } }
  const sp = $('#spark'); sp.setAttribute('cy', y); sp.setAttribute('cx', sx); sp.style.opacity = (p > 0 && p < 1) ? 1 : 0;
  const jobs = $$('#jobs .job');
  CI.pts.forEach((py, i) => { const on = y >= py - 2; if (jobs[i]) jobs[i].classList.toggle('on', on); $$('#pads [data-i="' + i + '"]').forEach(el => el.classList.toggle('on', on)); });
}

/* ======================================================
   3D ROBOT ARM — a 6-axis industrial arm (UR5e) with a
   2-finger gripper (2F-85), loaded from assets/arm.glb.
   Each link flies in and snaps into place as you scroll
   the hero; once assembled the arm starts to move.
   ====================================================== */
const P3 = { ok: false, shown: -1, redraw: null };
let bomLis = [];
// kinematic chain in the model's own frame (z up, metres): name, offset, fixed rotation (w,x,y,z), joint axis
const CHAIN = [['base', [0, 0, 0], [0, 0, 0, -1], ''], ['shoulder', [0, 0, .163], [1, 0, 0, 0], 'z'], ['upperarm', [0, .138, 0], [1, 0, 1, 0], 'y'],
  ['forearm', [0, -.131, .425], [1, 0, 0, 0], 'y'], ['wrist1', [0, 0, .392], [1, 0, 1, 0], 'y'], ['wrist2', [0, .127, 0], [1, 0, 0, 0], 'z'],
  ['wrist3', [0, 0, .1], [1, 0, 0, 0], 'y'], ['grip', [0, .1, 0], [-1, 1, 0, 0], '']];
// finish of each mesh in the model file
const MESH = { base_0: 'black', base_1: 'joint', shoulder_0: 'cap', shoulder_1: 'black', shoulder_2: 'joint', upperarm_0: 'alu', upperarm_1: 'black', upperarm_2: 'joint', upperarm_3: 'cap',
  forearm_0: 'cap', forearm_1: 'alu', forearm_2: 'black', forearm_3: 'joint', wrist1_0: 'black', wrist1_1: 'cap', wrist1_2: 'joint', wrist2_0: 'black', wrist2_1: 'cap', wrist2_2: 'joint',
  wrist3: 'alu', grip_dark: 'gdark', grip_gray: 'gsteel' };
const REST = [.9, -1.75, 1.45, -1.3, -1.5708, 0];   // joint angles J1..J6 of the finished pose
// where each part waits before it snaps in (model frame, metres) and how it is turned
const OFF = [[0, 0, -.25], [-.5, .25, .05], [.62, .2, 0], [-.58, .35, .22], [.5, -.12, .34], [-.44, .42, .44], [.5, .32, .46], [.14, -.24, .5]];
const ROT = [[0, 0, 0], [0, 0, -.7], [.5, 0, .4], [0, .6, -.5], [.6, 0, .5], [0, -.7, .4], [.5, .4, 0], [.8, 0, -.5]];
const SC = 4;
const MODEL_URL = 'assets/arm.glb';
const linkOf = n => n.startsWith('grip') ? 'grip' : n === 'wrist3' ? 'wrist3' : n.split('_')[0];

function show3dError(key) { const n = $('#no3d'); n.setAttribute('data-ui', key); n.textContent = u(key); n.style.display = 'grid'; $('#pct').textContent = ''; }

function init3D() {
  const T = window.THREE, cv = $('#part');
  let gl = null; try { gl = cv.getContext('webgl2') || cv.getContext('webgl'); } catch (e) {}
  if (!T || !gl || !T.GLTFLoader) { show3dError('no3d'); return; }
  const R = new T.WebGLRenderer({ canvas: cv, context: gl, antialias: true, alpha: true });
  // phones render at 1.5x at most: sharp enough on a small panel, and far lighter on the GPU
  R.setPixelRatio(Math.min(devicePixelRatio || 1, innerWidth < 700 ? 1.5 : 2)); R.outputEncoding = T.sRGBEncoding;
  const S = new T.Scene(), cam = new T.PerspectiveCamera(32, 1, .1, 200);
  const hemi = new T.HemisphereLight(0xe8f1ff, 0x1a2233, .9); S.add(hemi);
  const key = new T.DirectionalLight(0xffffff, 1.6); key.position.set(6, 10, 8); S.add(key);
  const fill = new T.DirectionalLight(0xbfd4ff, .55); fill.position.set(-8, 4, 3); S.add(fill);
  const rim = new T.PointLight(0x22e5ff, 1.3, 40); rim.position.set(-5, 5, -5); S.add(rim);
  const rim2 = new T.PointLight(0x6b6bff, 1.1, 40); rim2.position.set(6, 1, -6); S.add(rim2);
  const M = {
    black: new T.MeshStandardMaterial({ color: 0x1d2229, metalness: .3, roughness: .5 }),
    joint: new T.MeshStandardMaterial({ color: 0x4b5361, metalness: .45, roughness: .4 }),
    alu: new T.MeshStandardMaterial({ color: 0xc9cfd8, metalness: .55, roughness: .28 }),
    cap: new T.MeshStandardMaterial({ color: 0x22e5ff, emissive: 0x0bb6cf, emissiveIntensity: .2, metalness: .25, roughness: .35 }),
    gdark: new T.MeshStandardMaterial({ color: 0x23272e, metalness: .3, roughness: .55 }),
    gsteel: new T.MeshStandardMaterial({ color: 0x8a94a3, metalness: .6, roughness: .32 }) };
  const model = new T.Group(); S.add(model);
  const zup = new T.Group(); zup.rotation.x = -Math.PI / 2; zup.scale.setScalar(SC); model.add(zup);
  const links = []; let parent = zup;
  CHAIN.forEach(([n, p, q, a], i) => {
    const b = new T.Group(); b.position.set(p[0], p[1], p[2]); b.quaternion.set(q[1], q[2], q[3], q[0]).normalize(); parent.add(b);
    const j = new T.Group(); b.add(j); const part = new T.Group(); j.add(part);
    links.push({ n, a, j, part, off: new T.Vector3(...OFF[i]), rot: ROT[i] }); parent = j;
  });
  const byName = Object.fromEntries(links.map(l => [l.n, l]));
  // build axis (shows while exploded) + floor grid
  const axGeo = new T.BufferGeometry().setFromPoints([new T.Vector3(0, -1, 0), new T.Vector3(0, 5.4, 0)]);
  const axMat = new T.LineDashedMaterial({ color: 0x22e5ff, dashSize: .14, gapSize: .1, transparent: true, opacity: .5 });
  const axis = new T.Line(axGeo, axMat); axis.computeLineDistances(); model.add(axis);
  const grid = new T.GridHelper(10, 20, 0x22e5ff, 0x334155); grid.position.y = -.02; grid.material.transparent = true; grid.material.opacity = .18; S.add(grid);

  function themeColors() {
    const light = root.getAttribute('data-theme') === 'light';
    axMat.color.set(light ? 0x0e8fa8 : 0x22e5ff); M.cap.color.set(light ? 0x0ea5c0 : 0x22e5ff); M.cap.emissive.set(light ? 0x087d92 : 0x0bb6cf);
    hemi.intensity = light ? 1.05 : .9; P3.shown = -1; if (RM) requestAnimationFrame(frame);
  }
  addEventListener('jd-theme', themeColors);

  function size() {
    const w = cv.clientWidth, h = cv.clientHeight; if (!w || !h) return; R.setSize(w, h, false); cam.aspect = w / h;
    P3.dist = (w / h < .85 ? 10.6 : 8.6); cam.updateProjectionMatrix(); P3.shown = -1; if (RM) requestAnimationFrame(frame);
  }
  size(); addEventListener('resize', size);
  if ('ResizeObserver' in window) new ResizeObserver(size).observe(cv);

  const easeBack = x => { const c1 = 1.4, c3 = c1 + 1; return 1 + c3 * (x - 1) ** 3 + c1 * (x - 1) ** 2; };
  const W = i => { const a = .03 + i * .085; return [a, a + .22]; };
  const qz = new T.Quaternion(), qj = new T.Quaternion(), v = new T.Vector3(), DIR = new T.Vector3(1.6, 1.05, 1.4).normalize();
  let cur = RM ? 1 : 0, visible = true, ready = false, lastActive = -1;
  const t0 = performance.now();
  if ('IntersectionObserver' in window) new IntersectionObserver(es => { visible = es[0].isIntersecting; }).observe(cv);
  function setJoints(q) { for (let i = 1; i <= 6; i++) { const l = links[i]; l.j.rotation.set(0, 0, 0); l.j.rotation[l.a] = q[i - 1]; } }
  function frame(now) {
    if (!ready) return;
    const target = heroProgress();
    cur += (target - cur) * (RM ? 1 : .12);
    if (Math.abs(target - cur) < .0005) cur = target;
    const time = RM ? 0 : ((now || performance.now()) - t0) / 1000;
    if (visible && (Math.abs(cur - P3.shown) > .0002 || !RM)) {
      // once assembled, the arm comes alive: it sweeps, nods and turns its wrist
      const live = RM ? 0 : clamp((cur - .9) / .1), lw = live * live * (3 - 2 * live);
      setJoints([REST[0] + lw * .55 * Math.sin(time * .9), REST[1] + lw * .12 * Math.sin(time * 1.1), REST[2] + lw * .22 * Math.sin(time * 1.3 + .6),
        REST[3] + lw * .4 * Math.sin(time * 1.7 + 1), REST[4] + lw * .3 * Math.sin(time * 1.4), REST[5] + lw * 1.2 * Math.sin(time * 1.2)]);
      const e = cur * cur * (3 - 2 * cur);
      model.rotation.y = .5 - .75 * (1 - e) + (RM ? 0 : .08 * lw * Math.sin(time * .5));
      model.updateMatrixWorld(true); zup.getWorldQuaternion(qz); qz.invert();
      let active = -1;
      links.forEach((l, i) => {
        const [a, b] = W(i); const tt = clamp((cur - a) / (b - a)); const k = 1 - (tt <= 0 ? 0 : easeBack(tt));
        l.j.getWorldQuaternion(qj); qj.premultiply(qz).invert();
        v.copy(l.off).multiplyScalar(k).applyQuaternion(qj); l.part.position.copy(v);
        l.part.rotation.set(l.rot[0] * k, l.rot[1] * k, l.rot[2] * k);
        if (tt > 0 && tt < 1) active = i; if (bomLis[i]) bomLis[i].classList.toggle('on', tt >= .98);
      });
      M.cap.emissiveIntensity = .12 + .45 * cur + (RM ? 0 : .3 * lw * (.5 + .5 * Math.sin(time * 3)));
      const zt = clamp((cur - .2) / .72), zs = 1 - zt * zt * (3 - 2 * zt), d = P3.dist * (1 + .85 * zs), ty = 1.25 + 1.1 * zs, tx = -.3 * zs;
      cam.position.copy(DIR).multiplyScalar(d); cam.position.x += tx; cam.position.y += ty - .4; cam.lookAt(tx, ty, .5 * e);
      axMat.opacity = .5 * (1 - cur); grid.material.opacity = .08 + .14 * (1 - cur) + .06 * e;
      R.render(S, cam); P3.shown = cur;
      $('#pct').textContent = u('pct').replace('{n}', Math.round(cur * 100));
      if (active >= 0) lastActive = active;
      const arrow = lang === 'ar' ? '← ' : '→ ', bom = u('bom');
      $('#nowPart').textContent = cur >= .995 ? u('assembled') : active >= 0 ? arrow + String(active + 1).padStart(2, '0') + ' ' + bom[active]
        : cur < .02 ? u('toAssemble') : (lastActive >= 0 ? arrow + String(lastActive + 1).padStart(2, '0') + ' ' + bom[lastActive] : u('toAssemble'));
    }
    if (!RM) requestAnimationFrame(frame);
  }
  P3.redraw = () => { if (ready && RM) requestAnimationFrame(frame); };
  $('#pct').textContent = u('loading3d');
  const onModel = g => {
    const meshes = []; g.scene.traverse(o => { if (o.isMesh) meshes.push(o); });
    meshes.forEach(o => {
      const nm = MESH[o.name] ? o.name : (o.parent && MESH[o.parent.name] ? o.parent.name : o.name);
      o.material = M[MESH[nm] || 'black']; const l = byName[linkOf(nm)]; if (l) l.part.add(o);
    });
    themeColors(); ready = true; P3.ok = true; P3.meshes = meshes.length; requestAnimationFrame(frame);
  };
  const onErr = err => { show3dError('no3dErr'); console.error('[jeemdev] 3D model', err); };
  new T.GLTFLoader().load(MODEL_URL, onModel, undefined, onErr);
}

/* ======================================================
   BOOT
   ====================================================== */
setLang(lang, false);
try { init3D(); } catch (err) { show3dError('no3d'); console.error(err); }

function onScroll() {
  const h = root.scrollHeight - innerHeight; $('#prog').style.width = (h > 0 ? scrollY / h * 100 : 0) + '%';
  $('#toTop').classList.toggle('show', scrollY > innerHeight * 1.2);
  updateCircuit();
}
addEventListener('scroll', onScroll, { passive: true });
let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { fitHero(); buildCircuit(); }, 120); });
addEventListener('load', buildCircuit);
if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { fitHero(); buildCircuit(); });
if ('ResizeObserver' in window) new ResizeObserver(() => { clearTimeout(rt); rt = setTimeout(buildCircuit, 120); }).observe($('#jobs'));
buildCircuit(); onScroll();
})();
