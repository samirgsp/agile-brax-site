// Agile Brax: the page's own small script (the kit's system.js, motion.js and layout.js do the rest).
// 1. Theme: the page follows the system's light or dark setting; the theme button sets the other one and
//    remembers it (localStorage 'abx-theme'). The head sets a saved choice before the first paint.
// 2. The services menu: a click on one of its links shuts the panel, so it does not cover where it lands.
// 3. A link with data-tab (the products in the menu and the footer) opens that product's tab.

const root = document.documentElement;
const media = matchMedia('(prefers-color-scheme: dark)');
const isDark = () => root.dataset.theme ? root.dataset.theme === 'dark' : media.matches;
const sync = () => {
  root.dataset.tone = isDark() ? 'dark' : 'light';
  document.querySelectorAll('.theme-btn').forEach(b => b.setAttribute('aria-pressed', String(isDark())));
  const meta = document.querySelector('meta[name="theme-color"]:not([media])');
  if (meta) meta.content = isDark() ? '#0c261e' : '#fff9ee';
};
document.querySelectorAll('.theme-btn').forEach(b => b.addEventListener('click', () => {
  root.dataset.theme = isDark() ? 'light' : 'dark';
  try { localStorage.setItem('abx-theme', root.dataset.theme); } catch (e) { /* storage off: the choice lasts this visit */ }
  sync();
}));
media.addEventListener('change', sync);
sync();
// system.js sets the tone once on load; set it again after it has run
addEventListener('load', sync);

document.querySelectorAll('.nav__menu a').forEach(a => a.addEventListener('click', () => {
  const item = a.closest('.nav__item');
  if (!item) return;
  item.classList.add('is-shut');
  item.addEventListener('pointerleave', () => item.classList.remove('is-shut'), { once: true });
  setTimeout(() => item.classList.remove('is-shut'), 1500);
}));

const openTab = id => { const t = document.getElementById(id); if (t && t.getAttribute('aria-selected') !== 'true') t.click(); };
document.querySelectorAll('a[data-tab]').forEach(a => a.addEventListener('click', () => openTab(a.dataset.tab)));
if (location.hash === '#trimvia') openTab('tab-trimvia');
if (location.hash === '#sextante') openTab('tab-sextante');
if (location.hash === '#maitre-x') openTab('tab-maitre');
