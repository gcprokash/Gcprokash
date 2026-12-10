(() => {
  const $ = (selector, root = document) => root.querySelector(selector);
  const body = document.body;

  function updateClock() {
    const now = new Date();
    const time = $('#time');
    if (time) time.textContent = new Intl.DateTimeFormat('en-US', {
      hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true
    }).format(now);

    const en = $('#date-en');
    if (en) en.textContent = new Intl.DateTimeFormat('en-GB', {
      weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
    }).format(now);

    const bn = $('#date-bn');
    if (bn) {
      try {
        bn.textContent = new Intl.DateTimeFormat('bn-BD-u-ca-beng', {
          weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
        }).format(now);
      } catch {
        bn.textContent = new Intl.DateTimeFormat('bn-BD', {
          weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
        }).format(now);
      }
    }

    const hijri = $('#date-hijri');
    if (hijri) {
      try {
        hijri.textContent = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', {
          day: 'numeric', month: 'long', year: 'numeric'
        }).format(now) + ' AH';
      } catch {
        hijri.textContent = '';
      }
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    updateClock();
    window.setInterval(updateClock, 1000);

    const year = $('#copyright-year');
    if (year) year.textContent = String(new Date().getFullYear());

    const languageButton = $('#language-toggle');
    languageButton?.addEventListener('click', () => {
      const english = !body.classList.contains('lang-en');
      body.classList.toggle('lang-en', english);
      body.classList.toggle('lang-bn', !english);
      document.documentElement.lang = english ? 'en' : 'bn';
      languageButton.textContent = english ? 'বাং' : 'EN';
      languageButton.setAttribute('aria-label', english ? 'বাংলায় পরিবর্তন' : 'Switch to English');
    });

    const themeButton = $('#theme-toggle');
    themeButton?.addEventListener('click', () => {
      const light = body.dataset.theme !== 'light';
      body.dataset.theme = light ? 'light' : 'dark';
      themeButton.innerHTML = light
        ? '<i class="fa-regular fa-moon" aria-hidden="true"></i>'
        : '<i class="fa-regular fa-sun" aria-hidden="true"></i>';
      themeButton.setAttribute('aria-label', light ? 'Switch to dark theme' : 'Switch to light theme');
      $('meta[name="theme-color"]')?.setAttribute('content', light ? '#f3f0ed' : '#151313');
    });

    const menuButton = $('#menu-toggle');
    const header = $('.site-header');
    menuButton?.addEventListener('click', () => {
      const open = header.classList.toggle('nav-open');
      menuButton.setAttribute('aria-expanded', String(open));
      menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
      menuButton.innerHTML = open
        ? '<i class="fa-solid fa-xmark" aria-hidden="true"></i>'
        : '<i class="fa-solid fa-bars" aria-hidden="true"></i>';
    });
    document.querySelectorAll('.desktop-nav a').forEach(link => {
      link.addEventListener('click', () => {
        header.classList.remove('nav-open');
        menuButton?.setAttribute('aria-expanded', 'false');
        if (menuButton) {
          menuButton.setAttribute('aria-label', 'Open navigation');
          menuButton.innerHTML = '<i class="fa-solid fa-bars" aria-hidden="true"></i>';
        }
      });
    });
  });
})();