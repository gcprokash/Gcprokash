// Date and time utilities
const banglaDigits = ['০','১','২','৩','৪','৫','৬','৭','৮','৯'];
function toBanglaNumber(value) {
  return String(value).replace(/\d/g, digit => banglaDigits[Number(digit)]);
}

function getBanglaDate(date) {
  // Bangladesh's revised Bangla calendar: first five months have 31 days.
  const year = date.getFullYear();
  const newYear = new Date(year, 3, 14);
  const previousNewYear = new Date(year - 1, 3, 14);
  const start = date >= newYear ? newYear : previousNewYear;
  let dayOfYear = Math.floor((date - start) / 86400000);
  const banglaYear = date >= newYear ? year - 593 : year - 594;
  const leap = new Date(year, 1, 29).getMonth() === 1;
  const monthDays = [31,31,31,31,31,30,30,30,30,30,30,leap ? 30 : 29];
  let month = 0;
  while (month < monthDays.length - 1 && dayOfYear >= monthDays[month]) {
    dayOfYear -= monthDays[month];
    month++;
  }
  return { day: dayOfYear + 1, month, year: banglaYear };
}

function getHijriDate(date) {
  try {
    return new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', {
      day: 'numeric', month: 'long', year: 'numeric'
    }).format(date);
  } catch (error) {
    return 'Hijri date unavailable in this browser';
  }
}

const quotes = [
  { bn: '❝ যা হয়েছে তা ভালই হয়েছে, যা হচ্ছে তা ভালই হচ্ছে, যা হবে তাও ভালই হবে ❞', en: '❝ Whatever happened was good, whatever is happening is good, whatever will happen will also be good. ❞' },
  { bn: '❝ নিজের ওপর বিশ্বাস রাখো, তুমি পারবে ❞', en: '❝ Believe in yourself; you can do it. ❞' },
  { bn: '❝ বড় স্বপ্ন দেখো, কারণ স্বপ্নই বাস্তবের জন্ম দেয় ❞', en: '❝ Dream big, because dreams shape reality. ❞' },
  { bn: '❝ সফলতা রাতারাতি আসে না, তা আসে অধ্যবসায়ে ❞', en: '❝ Success does not come overnight; it comes through perseverance. ❞' },
  { bn: '❝ ভুল করতে ভয় পেও না, ভুল শেখার একটি উপায় ❞', en: '❝ Do not fear mistakes; they are a way to learn. ❞' },
  { bn: '❝ তুমি যেদিকে মনোযোগ দাও, সাফল্য সেদিকেই এগিয়ে আসে ❞', en: '❝ Where your focus goes, your success follows. ❞' }
];

let quoteIndex = Math.floor(Math.random() * quotes.length);
function updateQuotes() {
  const bn = document.getElementById('quote-text');
  const en = document.getElementById('quote-translation');
  if (!bn || !en) return;
  bn.textContent = quotes[quoteIndex].bn;
  en.textContent = quotes[quoteIndex].en;
  quoteIndex = (quoteIndex + 1) % quotes.length;
}

function updateClock() {
  const now = new Date();
  const time = document.getElementById('time');
  const dateEn = document.getElementById('date-en');
  const dateBn = document.getElementById('date-bn');
  const dateHijri = document.getElementById('date-hijri');

  if (time) time.textContent = now.toLocaleTimeString('en-US', {
    hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true
  });
  if (dateEn) dateEn.textContent = new Intl.DateTimeFormat('en-GB', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
  }).format(now);

  if (dateBn) {
    const banglaMonths = ['বৈশাখ','জ্যৈষ্ঠ','আষাঢ়','শ্রাবণ','ভাদ্র','আশ্বিন','কার্তিক','অগ্রহায়ণ','পৌষ','মাঘ','ফাল্গুন','চৈত্র'];
    const banglaDays = ['রবিবার','সোমবার','মঙ্গলবার','বুধবার','বৃহস্পতিবার','শুক্রবার','শনিবার'];
    const result = getBanglaDate(now);
    const day = result.day;
    const suffix = day === 1 ? 'লা' : day === 2 ? 'রা' : day === 3 ? 'রা' : day === 4 ? 'ঠা' : 'ই';
    dateBn.textContent = banglaDays[now.getDay()] + ', ' + toBanglaNumber(day) + suffix + ' ' +
      banglaMonths[result.month] + ' ' + toBanglaNumber(result.year) + ' বঙ্গাব্দ';
  }
  if (dateHijri) dateHijri.textContent = getHijriDate(now) + ' هـ';
}

document.addEventListener('DOMContentLoaded', () => {
  updateClock();
  window.setInterval(updateClock, 1000);
  updateQuotes();
  window.setInterval(updateQuotes, 12000);

  const languageButton = document.getElementById('language-toggle');
  const themeButton = document.getElementById('theme-toggle');
  const body = document.body;

  languageButton?.addEventListener('click', () => {
    const isEnglish = !body.classList.contains('lang-en');
    body.classList.toggle('lang-en', isEnglish);
    body.classList.toggle('lang-bn', !isEnglish);
    document.documentElement.lang = isEnglish ? 'en' : 'bn';
    languageButton.textContent = isEnglish ? 'বাংলা' : 'English';
    languageButton.setAttribute('aria-label', isEnglish ? 'বাংলায় পরিবর্তন' : 'Switch to English');
  });

  themeButton?.addEventListener('click', () => {
    const isLight = body.dataset.theme !== 'light';
    body.dataset.theme = isLight ? 'light' : 'dark';
    themeButton.textContent = isLight ? 'Dark mode' : 'Light mode';
    themeButton.setAttribute('aria-label', isLight ? 'Switch to dark theme' : 'Switch to light theme');
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', isLight ? '#f1eeeb' : '#171515');
  });

  const copyrightYear = document.getElementById('copyright-year');
  if (copyrightYear) copyrightYear.textContent = String(new Date().getFullYear());

  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    reveals.forEach(element => observer.observe(element));
  } else {
    reveals.forEach(element => element.classList.add('visible'));
  }

  // Content toggles used by any expandable study/story lists on the page.
  document.querySelectorAll('.toggle-btn').forEach(button => {
    button.addEventListener('click', () => {
      const targetId = button.getAttribute('data-target');
      const target = targetId ? document.getElementById(targetId) : null;
      document.querySelectorAll('.content-list').forEach(list => {
        if (list !== target) list.style.display = 'none';
      });
      if (target) target.style.display = target.style.display === 'block' ? 'none' : 'block';
    });
  });

  document.querySelectorAll('.content-list li').forEach(item => {
    item.addEventListener('click', () => {
      const contentId = item.getAttribute('data-content');
      document.querySelectorAll('.story-content').forEach(content => { content.style.display = 'none'; });
      const selected = contentId ? document.getElementById(contentId) : null;
      if (selected) selected.style.display = 'block';
    });
  });
});
