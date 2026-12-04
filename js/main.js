(() => {
  const root = document.documentElement;
  const toggle = document.getElementById('theme-toggle');
  const year = document.getElementById('year');
  const storageKey = 'aris-card-theme';
  const savedTheme = localStorage.getItem(storageKey);
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

  function applyTheme(theme) {
    root.dataset.theme = theme;
    toggle.setAttribute('aria-label', theme === 'dark' ? 'Aktifkan mode terang' : 'Aktifkan mode gelap');
    document.querySelector('meta[name="theme-color"]').setAttribute('content', theme === 'dark' ? '#141218' : '#6750a4');
  }

  applyTheme(savedTheme || (prefersDark ? 'dark' : 'light'));
  toggle.addEventListener('click', () => {
    const nextTheme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem(storageKey, nextTheme);
    applyTheme(nextTheme);
  });
  year.textContent = new Date().getFullYear();
})();
