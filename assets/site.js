// Agile Brax v2: the whole page script (no framework, no kit).
// 1. Theme. The page follows the system's light or dark setting until the visitor presses the theme button; then
//    it stays on the chosen theme (localStorage 'abx-theme'). The head sets a saved choice before the first paint.
//    html[data-theme] drives every token in assets/site.css, so the whole page switches together.
// 2. Mobile menu: the header button opens the links below it.
// 3. Products: an accessible tablist (arrow keys move between tools); #trimvia, #sextante, #maitre-x open a tool.
// 4. Reveal: sections fade up once when they enter the viewport. Without JS or with reduced motion everything is visible.

const root = document.documentElement;
const media = matchMedia('(prefers-color-scheme: dark)');
const isDark = () => (root.dataset.theme ? root.dataset.theme === 'dark' : media.matches);

const syncTheme = () => {
  const dark = isDark();
  document.querySelectorAll('.theme-btn').forEach(b => b.setAttribute('aria-pressed', String(dark)));
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.content = dark ? '#0e1116' : '#eef0ed';
};

document.querySelectorAll('.theme-btn').forEach(b => b.addEventListener('click', () => {
  root.dataset.theme = isDark() ? 'light' : 'dark';
  try { localStorage.setItem('abx-theme', root.dataset.theme); } catch (e) { /* storage off: the choice lasts this visit */ }
  syncTheme();
}));
media.addEventListener('change', () => { if (!root.dataset.theme) syncTheme(); });
syncTheme();

const header = document.querySelector('.nav');
const toggle = document.querySelector('.nav__toggle');
if (header && toggle) {
  toggle.addEventListener('click', () => {
    const open = header.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  header.querySelectorAll('.nav__links a').forEach(a => a.addEventListener('click', () => {
    header.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
  }));
}

// products: tablist with roving focus
const tabs = [...document.querySelectorAll('[role="tab"]')];
const selectTab = (tab, focus = false) => {
  tabs.forEach(t => {
    const on = t === tab;
    t.setAttribute('aria-selected', String(on));
    t.tabIndex = on ? 0 : -1;
    const panel = document.getElementById(t.getAttribute('aria-controls').split(' ')[0]);
    if (panel) panel.hidden = !on;
    const screen = document.getElementById(t.getAttribute('aria-controls').split(' ')[1]);
    if (screen) screen.hidden = !on;
  });
  if (focus) tab.focus();
};
tabs.forEach((t, i) => {
  t.addEventListener('click', () => selectTab(t));
  t.addEventListener('keydown', e => {
    const keys = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
    if (!(e.key in keys)) return;
    e.preventDefault();
    selectTab(tabs[(i + keys[e.key] + tabs.length) % tabs.length], true);
  });
});
const openTab = id => { const t = document.getElementById(id); if (t) selectTab(t); };
document.querySelectorAll('a[data-tab]').forEach(a => a.addEventListener('click', () => openTab(a.dataset.tab)));
const hashTabs = { '#trimvia': 'tab-trimvia', '#sextante': 'tab-sextante', '#maitre-x': 'tab-maitre' };
if (hashTabs[location.hash]) openTab(hashTabs[location.hash]);

// reveal on enter (once)
root.classList.add('js');
const reveals = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && reveals.length) {
  const io = new IntersectionObserver(entries => entries.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
  }), { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  reveals.forEach(el => io.observe(el));
} else {
  reveals.forEach(el => el.classList.add('is-in'));
}
