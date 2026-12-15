const themeToggle = document.querySelector('[data-theme-toggle]');
themeToggle?.addEventListener('click', () => {
  const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem('portfolio-theme', theme);
  } catch {
    // The theme still changes for this page view when storage is unavailable.
  }
});

const menuButton = document.querySelector('[data-menu-toggle]');
const mobileNav = document.querySelector('[data-mobile-nav]');
const closeMenu = () => {
  menuButton?.setAttribute('aria-expanded', 'false');
  mobileNav?.removeAttribute('data-open');
};
menuButton?.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!open));
  if (open) mobileNav?.removeAttribute('data-open');
  else mobileNav?.setAttribute('data-open', '');
});
mobileNav?.addEventListener('click', (event) => {
  if (event.target.closest('a')) closeMenu();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeMenu();
});

const printButton = document.querySelector('[data-print]');
printButton?.addEventListener('click', () => window.print());

const searchInput = document.querySelector('[data-blog-search]');
const searchableRows = [...document.querySelectorAll('.blog-row[data-search]')];
const searchEmpty = document.querySelector('[data-search-empty]');
searchInput?.addEventListener('input', () => {
  const query = searchInput.value.trim().toLocaleLowerCase();
  let matches = 0;
  for (const row of searchableRows) {
    const visible = row.dataset.search?.includes(query) ?? false;
    row.hidden = !visible;
    if (visible) matches += 1;
  }
  if (searchEmpty) searchEmpty.hidden = searchableRows.length === 0 || matches > 0;
});
