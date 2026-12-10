// বাংলা সংখ্যা কনভার্টার
function toBanglaNumber(number) {
  const banglaDigits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
  return number.toString().split('').map(d => banglaDigits[parseInt(d)] || d).join('');
}

// বাংলা তারিখের সাথে সঠিক suffix
function getBanglaDateWithSuffix(dateNum) {
  const suffixMap = {
    1: '১লা', 2: '২রা', 3: '৩রা', 4: '৪ঠা', 5: '৫ই', 6: '৬ই', 7: '৭ই', 8: '৮ই', 9: '৯ই',
    10: '১০ই', 11: '১১ই', 12: '১২ই', 13: '১৩ই', 14: '১৪ই', 15: '১৫ই', 16: '১৬ই', 17: '১৭ই', 18: '১৮ই',
    19: '১৯-এ', 20: '২০-এ', 21: '২১-এ', 22: '২২-এ', 23: '২৩-এ', 24: '২৪-এ', 25: '২৫-এ', 26: '২৬-এ',
    27: '২৭-এ', 28: '২৮-এ', 29: '২৯-এ', 30: '৩০-এ', 31: '৩১-এ'
  };
  return suffixMap[dateNum] || toBanglaNumber(dateNum);
}

// বাংলা তারিখ
function getBanglaDate(gregorianDate) {
  const banglaNewYear = new Date(gregorianDate.getFullYear(), 3, 14);
  const oneDayMs = 1000 * 60 * 60 * 24;
  let diffInDays = Math.floor((gregorianDate - banglaNewYear) / oneDayMs);

  let year = gregorianDate.getFullYear() - 593;
  if (diffInDays < 0) {
    const prevYearNewYear = new Date(gregorianDate.getFullYear() - 1, 3, 14);
    diffInDays = Math.floor((gregorianDate - prevYearNewYear) / oneDayMs);
    year = gregorianDate.getFullYear() - 594;
  }

  const banglaMonthDays = [31, 31, 31, 31, 30, 30, 30, 30, 30, 30, 30, 30];
  let month = 0;
  while (diffInDays >= banglaMonthDays[month]) {
    diffInDays -= banglaMonthDays[month];
    month++;
  }

  const date = diffInDays + 1;
  return { date, month: month + 1, year };
}

// হিজরি তারিখ
function getHijriDate(gregorianDate) {
  const hijriMonths = [
    "محرم", "صفر", "ربيع الأول", "ربيع الثاني", "جمادى الأولى",
    "جمادى الآخرة", "رجب", "شعبان", "رمضان", "شوال", "ذو القعدة", "ذو الحجة"
  ];

  const hijriEpoch = new Date(622, 6, 16);
  const oneDayMs = 1000 * 60 * 60 * 24;
  const diffDays = Math.floor((gregorianDate - hijriEpoch) / oneDayMs);
  const hijriYear = Math.floor(diffDays / 354.367);
  let dayOfYear = diffDays % 354.367;

  const hijriMonth = Math.floor(dayOfYear / 29.53);
  const hijriDate = Math.floor(dayOfYear % 29.53) + 1;

  return {
    date: hijriDate,
    monthName: hijriMonths[hijriMonth],
    year: hijriYear + 1
  };
}

// গ্লো কালার অ্যানিমেশন
const glowColors = [
  '0 0 10px red, 0 0 20px orange, 0 0 30px yellow',
  '0 0 10px yellow, 0 0 20px green, 0 0 30px cyan',
  '0 0 10px cyan, 0 0 20px blue, 0 0 30px indigo',
  '0 0 10px indigo, 0 0 20px violet, 0 0 30px red'
];
let glowIndex = 0;

// ঘড়ি আপডেট
function updateClock() {
  const now = new Date();

  let hours = now.getHours();
  const minutes = now.getMinutes().toString().padStart(2, '0');
  const seconds = now.getSeconds().toString().padStart(2, '0');
  const ampm = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12 || 12;

  const timeString = `${hours.toString().padStart(2, '0')}:${minutes}:${seconds} ${ampm}`;
  const timeEl = document.getElementById('time');
  if (timeEl) {
    timeEl.textContent = timeString;
    timeEl.style.textShadow = glowColors[glowIndex];
  }
  glowIndex = (glowIndex + 1) % glowColors.length;

  const engDays = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const engMonths = ['January', 'February', 'March', 'April', 'May', 'June', 'July',
    'August', 'September', 'October', 'November', 'December'];
  const engDate = `${engDays[now.getDay()]}, ${now.getDate()} ${engMonths[now.getMonth()]} ${now.getFullYear()}`;
  const dateEnEl = document.getElementById('date-en');
  if (dateEnEl) dateEnEl.textContent = engDate;

  const bnDays = ['রবিবার', 'সোমবার', 'মঙ্গলবার', 'বুধবার', 'বৃহস্পতিবার', 'শুক্রবার', 'শনিবার'];
  const bnMonths = ['বৈশাখ', 'জ্যৈষ্ঠ', 'আষাঢ়', 'শ্রাবণ', 'ভাদ্র', 'আশ্বিন', 'কার্তিক',
    'অগ্রহায়ণ', 'পৌষ', 'মাঘ', 'ফাল্গুন', 'চৈত্র'];
  const bn = getBanglaDate(now);
  const bnDate = `${bnDays[now.getDay()]}, ${getBanglaDateWithSuffix(bn.date)} ${bnMonths[bn.month - 1]} ${toBanglaNumber(bn.year)} বঙ্গাব্দ`;
  const dateBnEl = document.getElementById('date-bn');
  if (dateBnEl) dateBnEl.textContent = bnDate;

  const hijri = getHijriDate(now);
  const dateHijriEl = document.getElementById('date-hijri');
  if (dateHijriEl) {
    dateHijriEl.textContent = `${hijri.date} ${hijri.monthName} ${hijri.year} هـ`;
  }
}

// ✅ রেন্ডম উক্তি সহ কোড
const quotes = [
  { bn: "❝ যা হয়েছে তা ভালই হয়েছে, যা হচ্ছে তা ভালই হচ্ছে, যা হবে তাও ভালই হবে ❞", en: "❝ Whatever happened was good, whatever is happening is good, whatever will happen will also be good. ❞" },
  { bn: "❝ নিজের ওপর বিশ্বাস রাখো, তুমি পারবে ❞", en: "❝ Believe in yourself, you can do it. ❞" },
  { bn: "❝ বড় স্বপ্ন দেখো, কারণ স্বপ্নই বাস্তবের জন্ম দেয় ❞", en: "❝ Dream big, because dreams shape reality. ❞" },
  { bn: "❝ সফলতা রাতারাতি আসে না, তা আসে অধ্যবসায়ে ❞", en: "❝ Success doesn’t come overnight, it comes with perseverance. ❞" },
  { bn: "❝ ভুল করতে ভয় পেও না, ভুল শেখার একটি উপায় ❞", en: "❝ Don’t fear mistakes; they are a way to learn. ❞" },
  { bn: "❝ তুমি যেদিকে মনোযোগ দাও, সাফল্য সেদিকেই এগিয়ে আসে ❞", en: "❝ Where your focus goes, your success flows. ❞" }
];

let quoteIndex = Math.floor(Math.random() * quotes.length);

function updateQuotes() {
  const quoteText = document.getElementById("quote-text");
  const quoteTranslation = document.getElementById("quote-translation");
  if (!quoteText || !quoteTranslation) return;

  quoteText.textContent = quotes[quoteIndex].bn;
  quoteTranslation.textContent = quotes[quoteIndex].en;
  quoteIndex = (quoteIndex + 1) % quotes.length;
}

// ডকুমেন্ট লোড হলে
document.addEventListener("DOMContentLoaded", () => {
  updateClock();
  setInterval(updateClock, 1000);

  updateQuotes();
  setInterval(updateQuotes, 10000);

  const reveals = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  });
  reveals.forEach(el => observer.observe(el));
});

document.addEventListener('DOMContentLoaded', function () {
  // সাবজেক্ট লিস্ট টগল (একবারে একটি তালিকা খোলা থাকবে)
  document.querySelectorAll('.toggle-btn').forEach(button => {
    button.addEventListener('click', function () {
      const listId = this.getAttribute('data-target');

      // সব লিস্ট বন্ধ করো
      document.querySelectorAll('.content-list').forEach(list => {
        list.style.display = 'none';
      });

      // টার্গেট লিস্ট টগল করো
      const targetList = document.getElementById(listId);
      if (targetList) {
        const isVisible = targetList.style.display === 'block';
        targetList.style.display = isVisible ? 'none' : 'block';
      }
    });
  });

  // গল্প/কবিতা/ইত্যাদি কনটেন্ট টগল (স্ক্রল বাদ দেওয়া হলো)
  document.querySelectorAll('.content-list li').forEach(item => {
    item.addEventListener('click', function () {
      const contentId = this.getAttribute('data-content');
      const contents = document.querySelectorAll('.story-content');
      contents.forEach(content => content.style.display = 'none');

      const selected = document.getElementById(contentId);
      if (selected) {
        selected.style.display = 'block';
      }
    });
  });
});



// Language and theme controls
document.addEventListener('DOMContentLoaded', () => {
  const languageButton = document.getElementById('language-toggle');
  const themeButton = document.getElementById('theme-toggle');
  const body = document.body;
  languageButton?.addEventListener('click', () => {
    const english = body.classList.toggle('lang-en');
    body.classList.toggle('lang-bn', !english);
    document.documentElement.lang = english ? 'en' : 'bn';
    languageButton.textContent = english ? 'বাংলা' : 'English';
  });
  themeButton?.addEventListener('click', () => {
    const light = body.dataset.theme !== 'light';
    body.dataset.theme = light ? 'light' : 'dark';
    themeButton.textContent = light ? 'Dark mode' : 'Light mode';
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', light ? '#f5f1ff' : '#100b20');
  });
});
