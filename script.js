// Dark-mode toggle (persisted) + mobile nav toggle

(function(){
  const themeToggle = document.getElementById('theme-toggle');
  const menuToggle = document.getElementById('menu-toggle');
  const nav = document.getElementById('main-nav');
n  // Apply stored theme (if any) on load
  const stored = localStorage.getItem('site-theme');
  if (stored === 'dark') {
    document.documentElement.classList.add('dark');
    themeToggle.textContent = '☀️';
  } else {
    // If no stored value, respect prefers-color-scheme
    if (!stored && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      document.documentElement.classList.add('dark');
      themeToggle.textContent = '☀️';
    }
  }

  themeToggle.addEventListener('click', () => {
    const isDark = document.documentElement.classList.toggle('dark');
    localStorage.setItem('site-theme', isDark ? 'dark' : 'light');
    themeToggle.textContent = isDark ? '☀️' : '🌙';
  });

  // Mobile nav toggle
  menuToggle.addEventListener('click', () => {
    nav.classList.toggle('show');
  });
n  // Footer year
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();