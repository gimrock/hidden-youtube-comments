// 1. Когда опубликуете расширение в Chrome Web Store — вставьте сюда ссылку вместо ""
const CHROME_STORE_URL = "https://chromewebstore.google.com/detail/hidden-replies-comments-t/dmkoomajngkjfllnnkodikbonpnlhdlh?hl=en";
// 2. Когда пройдёте модерацию на Lava.top — вставьте сюда ссылку вида "https://app.lava.top/en/ВАШ_НИК?currency=USD"
const LAVA_DONATE_URL = "https://app.lava.top/products/55a11aff-39be-4dcb-ae22-1d0eeb586a23/7bb54e90-47ae-4d47-8e89-6d0846036e00?currency=USD";

const SITE_I18N = {
  en: {
    navFeatures: "Features",
    navScreens: "Screenshots",
    navHow: "How it works",
    navHome: "Home",
    navPrivacy: "Privacy Policy",
    navDonate: "Donate",
    heroBadge: "See hidden YouTube replies in 1 click",
    heroTitle: "See All Hidden Replies & Full Comment Threads on YouTube",
    heroSub:
      "Ever noticed that YouTube doesn't show your reply or someone else's? Sometimes YouTube's algorithms hide certain replies even though they are still there — and finding them manually means switching sort modes and scrolling for ages. With this extension, you don't have to waste time anymore: see every reply left in the thread, jump straight to any comment, or filter and copy only what you need.",
    heroCtaStoreReady: "Install from Chrome Web Store",
    heroCtaStore: "Chrome Web Store (Coming Soon)",
    heroCtaDonate: "☕ Support the Developer",
    heroCtaPrivacy: "Privacy Policy",
    heroNote:
      "Works locally in your browser • No YouTube API key required • No ads or tracking",
    featHeading: "Everything You Need to Read Long Threads",
    featSub:
      "Built for people who actually read YouTube discussions and don't want to miss hidden replies.",
    f1Title: "Uncovers Replies Hidden by YouTube",
    f1Desc:
      "Instantly loads the entire thread, including replies that YouTube hides by default. Hidden comments are highlighted so you spot them right away.",
    f2Title: "Clear Reply Tree",
    f2Desc:
      "Displays the conversation as an easy-to-read tree with reply lines, so you can always tell who replied to whom and collapse long branches.",
    f3Title: "“All replies” Button Right on YouTube",
    f3Desc:
      "Click “All replies” next to the Reply button under any YouTube comment, or paste a comment link manually. You can turn this button off anytime.",
    f4Title: "Filter Authors & Hide Specific Comments",
    f4Desc:
      "Uncheck participants you don't want to see, isolate a single author, search by keyword, or hide individual replies with the eye icon (Shift+click to select a range).",
    f5Title: "Copy for AI & Save as HTML",
    f5Desc:
      "Copy the cleaned-up discussion in one click to paste into ChatGPT or any AI for a quick summary, or save the whole thread as an offline HTML page.",
    f6Title: "Light/Dark Theme & Clean Reading",
    f6Desc:
      "Switch between Light and Dark themes and English/Russian UI, jump directly to any comment or video timecode, and hide timestamps or like counts when you want a cleaner view.",
    shotsHeading: "Screenshots",
    shotsSub: "Click any screenshot to enlarge.",
    s1Title: "Full Tree & Hidden Replies",
    s1Desc: "Replies hidden by YouTube are highlighted alongside the author filter panel.",
    s2Title: "Launch Straight from YouTube",
    s2Desc: "The “All replies” button sits right next to Reply under comments.",
    s3Title: "Light Theme & Selective Hiding",
    s3Desc: "Hide individual comments with the eye icon (or Shift+click) before exporting.",
    howHeading: "How It Works",
    howSub: "Three simple steps — no API keys or external servers.",
    st1Title: "Open Any Comment Thread",
    st1Desc:
      "Click “All replies” under a comment on YouTube, or copy a comment's link (by clicking its timestamp) and paste it into the extension.",
    st2Title: "The Extension Loads Every Reply",
    st2Desc:
      "It fetches the complete thread directly inside your browser, including replies hidden from the default view.",
    st3Title: "Read, Filter & Save",
    st3Desc:
      "Jump to any reply on YouTube, hide what you don't need, copy text for AI, or save an HTML copy.",
    trustTitle: "Privacy First & Direct Developer Contact",
    trustDesc:
      "This extension does not collect analytics, track browsing history, or send your YouTube data to any external server. All settings stay locally in your browser.",
    contactPrefix: "Developer e-mail:",
    copyBtn: "Copy",
    copiedToast: "E-mail copied!",
    readPrivacy: "Read Privacy Policy →",
    footerNote:
      "Hidden Replies & Comments Tree for YouTube — Independent browser extension. Not affiliated with YouTube or Google.",
    privTitle: "Privacy Policy",
    privUpdated: "Last updated: November 29, 2026",
    privIntro:
      "Hidden Replies & Comments Tree for YouTube (“the Extension”) respects your privacy. This Privacy Policy explains how the Extension handles data.",
    privH1: "1. No Collection or Transmission of Personal Data",
    privP1:
      "The Extension does not collect, store on external servers, sell, or share any personal information, browsing history, YouTube credentials, or comment content. There is no external backend server operated by the developer, and the Extension contains no third-party analytics or advertising trackers.",
    privH2: "2. How the Extension Communicates with YouTube",
    privP2:
      "All comment retrieval runs strictly locally inside your browser only when you explicitly request a comment thread (by clicking “All replies” on a comment or submitting a comment URL in the Extension tab). Requests are sent directly from your browser to https://www.youtube.com/ using your browser's own session. Neither your session data nor fetched comments are ever transmitted to any third party.",
    privH3: "3. Permissions Used",
    privPerm1:
      "Host access (https://www.youtube.com/*): Required to display the “All replies” button next to YouTube comments and to fetch comment thread trees directly from YouTube on your device.",
    privPerm2:
      "activeTab & scripting: Used only when you open the Extension from a YouTube tab or initiate a comment fetch so the Extension can read the active video/comment URL and communicate with the YouTube tab.",
    privPerm3:
      "storage: Used exclusively to save your local interface preferences (language, dark/light theme, and whether the “All replies” button is shown on YouTube).",
    privH4: "4. User Exports & External Links",
    privP4:
      "When you click “Save HTML” or “Copy text”, files and clipboard text are generated entirely on your device. The Extension interface also includes optional links to contact the developer by e-mail and an optional external donation link; clicking external links is completely voluntary.",
    privH5: "5. Contact",
    privP5:
      "If you have any questions about this Privacy Policy or the Extension, please contact the developer at: gimrock@outlook.com",
    donBadge: "Support Development",
    donTitle: "Support the Developer",
    donDesc:
      "Hidden Replies & Comments Tree for YouTube is completely free and ad-free. If this extension saves you time or helped uncover hidden replies, you can support future updates.",
    donCta: "☕ Donate via Lava.top",
    donPending:
      "The donation link is not connected yet — it will start working right after Lava.top moderation is complete.",
  },
  ru: {
    navFeatures: "Возможности",
    navScreens: "Скриншоты",
    navHow: "Как работает",
    navHome: "Главная",
    navPrivacy: "Privacy Policy",
    navDonate: "Донат",
    heroBadge: "Все скрытые ответы YouTube в 1 клик",
    heroTitle: "Читайте все скрытые ответы и полные ветки комментариев на YouTube",
    heroSub:
      "Возможно, вы сталкивались с тем, что ваши или чужие комментарии YouTube не отображает? Иногда алгоритмы YouTube работают непредсказуемо и скрывают некоторые ответы, хотя фактически они продолжают присутствовать на сайте, и их можно отыскать, изменив сортировку и потратив изрядно времени на поиск. С этим расширением для браузера вам больше не придётся тратить на это время: вы сразу увидите ВСЕ оставленные ответы, сможете перейти к любому из них или быстро скопировать нужные, отфильтровав лишние.",
    heroCtaStoreReady: "Установить из Chrome Web Store",
    heroCtaStore: "Chrome Web Store (скоро)",
    heroCtaDonate: "☕ Поддержать разработчика",
    heroCtaPrivacy: "Политика конфиденциальности",
    heroNote:
      "Работает локально в браузере • Без API-ключа YouTube • Без рекламы и слежки",
    featHeading: "Всё нужное для удобного чтения обсуждений",
    featSub:
      "Сделано для тех, кто читает ветки комментариев на YouTube и не хочет пропускать скрытые ответы.",
    f1Title: "Находит ответы, скрытые Ютубом",
    f1Desc:
      "Мгновенно загружает полную ветку, включая сообщения, которые YouTube не показывает по умолчанию. Скрытые ответы сразу подсвечиваются.",
    f2Title: "Удобное дерево ответов",
    f2Desc:
      "Показывает всю переписку в виде понятного дерева с отступами и линиями — сразу видно, кто и кому именно ответил, а длинные ветки можно сворачивать.",
    f3Title: "Кнопка «Все ответы» прямо на YouTube",
    f3Desc:
      "Нажмите кнопку «Все ответы» рядом с «Ответить» под любым комментарием на YouTube — или просто вставьте ссылку на комментарий вручную. Кнопку можно отключить в настройках.",
    f4Title: "Фильтр по авторам и скрытие лишнего",
    f4Desc:
      "Убирайте галочками ненужных участников или оставьте одного конкретного автора, ищите по словам и скрывайте отдельные сообщения глазиком (с поддержкой Shift для выделения сразу нескольких).",
    f5Title: "Копирование для ИИ и сохранение в HTML",
    f5Desc:
      "Скопируйте очищенную переписку одним нажатием, чтобы сразу вставить её в ChatGPT или другой ИИ для краткого пересказа, или сохраните ветку на компьютер в виде HTML-страницы.",
    f6Title: "Светлая/тёмная тема и комфорт чтения",
    f6Desc:
      "Светлая и тёмная темы, русский и английский языки, переход к нужному моменту видео по таймкодам, ссылки на каждый ответ и скрытие лишних деталей (дат, лайков и значков).",
    shotsHeading: "Скриншоты",
    shotsSub: "Нажмите на скриншот, чтобы увеличить.",
    s1Title: "Полное дерево и скрытые ответы",
    s1Desc: "Подсветка скрытых Ютубом комментариев и боковая панель с авторами.",
    s2Title: "Удобный запуск с YouTube",
    s2Desc: "Кнопка «Все ответы» прямо рядом с кнопкой «Ответить».",
    s3Title: "Светлая тема и точечное скрытие",
    s3Desc: "Отмечайте лишние реплики глазиком (или через Shift) перед копированием.",
    howHeading: "Как это работает",
    howSub: "Три простых шага — без API-ключей и сторонних серверов.",
    st1Title: "Откройте нужную ветку",
    st1Desc:
      "Нажмите «Все ответы» прямо под комментарием на YouTube или скопируйте ссылку на комментарий (нажав на его дату) и вставьте её в расширение.",
    st2Title: "Расширение соберёт все ответы",
    st2Desc:
      "Оно загрузит полную ветку, включая ответы, которые YouTube не показал в обычном списке. Всё работает прямо в вашем браузере.",
    st3Title: "Читайте, фильтруйте, сохраняйте",
    st3Desc:
      "Перейдите к нужному ответу на YouTube, уберите лишние реплики, скопируйте текст для ИИ или сохраните ветку в HTML.",
    trustTitle: "Приватность и связь с разработчиком",
    trustDesc:
      "Расширение не собирает аналитику, не отслеживает историю браузера и не передаёт ваши данные ни на какие внешние сервера. Все настройки хранятся только у вас.",
    contactPrefix: "E-mail разработчика:",
    copyBtn: "Копировать",
    copiedToast: "E-mail скопирован!",
    readPrivacy: "Открыть Privacy Policy →",
    footerNote:
      "Hidden Replies & Comments Tree for YouTube — независимое расширение. Не связано с YouTube или Google.",
    privTitle: "Политика конфиденциальности (Privacy Policy)",
    privUpdated: "Последнее обновление: 29 ноября 2026 г.",
    privIntro:
      "Расширение Hidden Replies & Comments Tree for YouTube уважает вашу приватность. Ниже описано, как расширение обращается с данными.",
    privH1: "1. Отсутствие сбора и передачи персональных данных",
    privP1:
      "Расширение не собирает, не хранит на сторонних серверах, не продаёт и не передаёт персональные данные, историю просмотров, учётные данные YouTube или тексты комментариев. У расширения нет собственного бэкенд-сервера, в нём отсутствуют аналитика и рекламные трекеры.",
    privH2: "2. Как расширение взаимодействует с YouTube",
    privP2:
      "Загрузка комментариев выполняется строго локально в вашем браузере и только по вашему явному действию (нажатие кнопки «Все ответы» или отправка ссылки на комментарий). Запросы идут напрямую на https://www.youtube.com/ в рамках вашей сессии браузера и никуда больше не передаются.",
    privH3: "3. Используемые разрешения",
    privPerm1:
      "Доступ к сайту (https://www.youtube.com/*): нужен для отображения кнопки «Все ответы» под комментариями и загрузки веток ответов напрямую с YouTube на вашем устройстве.",
    privPerm2:
      "activeTab и scripting: используются только при открытии расширения с вкладки YouTube или запуске загрузки, чтобы прочитать активную ссылку и выполнить запрос на вкладке YouTube.",
    privPerm3:
      "storage: используется исключительно для локального сохранения ваших настроек (язык, светлая/тёмная тема и отображение кнопки на YouTube).",
    privH4: "4. Экспорт и внешние ссылки",
    privP4:
      "Файлы HTML и текст для буфера обмена формируются полностью на вашем устройстве. В интерфейсе есть необязательные ссылки для связи с разработчиком по e-mail и поддержки донатом — переход по ним полностью доброволен.",
    privH5: "5. Контакты",
    privP5:
      "По любым вопросам, связанным с приватностью или работой расширения, пишите разработчику: gimrock@outlook.com",
    donBadge: "Поддержка проекта",
    donTitle: "Поддержать разработчика",
    donDesc:
      "Расширение Hidden Replies & Comments Tree for YouTube полностью бесплатно и без рекламы. Если оно экономит вам время или помогло увидеть скрытые ответы, вы можете поддержать дальнейшие обновления.",
    donCta: "☕ Поддержать через Lava.top",
    donPending:
      "Ссылка на Lava.top пока не вписана — она заработает сразу после прохождения модерации и добавления ссылки в app.js.",
  },
};

let lang = localStorage.getItem("yt_tree_site_lang") || "en";
if (lang !== "en" && lang !== "ru") lang = "en";

function applySiteLang(newLang) {
  lang = newLang;
  localStorage.setItem("yt_tree_site_lang", lang);
  document.documentElement.lang = lang;

  const dict = SITE_I18N[lang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) {
      el.textContent = dict[key];
    }
  });

  const storeBtn = document.getElementById("storeCtaBtn");
  if (storeBtn) {
    if (CHROME_STORE_URL) {
      storeBtn.href = CHROME_STORE_URL;
      storeBtn.target = "_blank";
      storeBtn.rel = "noopener noreferrer";
      storeBtn.textContent = dict.heroCtaStoreReady;
    } else {
      storeBtn.href = "#how-it-works";
      storeBtn.removeAttribute("target");
      storeBtn.textContent = dict.heroCtaStore;
    }
  }

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });
}

document.querySelectorAll(".lang-btn").forEach((btn) => {
  btn.addEventListener("click", () => applySiteLang(btn.dataset.lang));
});

const copyBtn = document.getElementById("siteCopyEmailBtn");
const copyToast = document.getElementById("siteCopyToast");
if (copyBtn && copyToast) {
  let timer = null;
  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText("gimrock@outlook.com");
    } catch {
      const ta = document.createElement("textarea");
      ta.value = "gimrock@outlook.com";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    copyToast.classList.add("visible");
    clearTimeout(timer);
    timer = setTimeout(() => copyToast.classList.remove("visible"), 2200);
  });
}

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");

document.querySelectorAll(".shot-media").forEach((wrap) => {
  const img = wrap.querySelector("img");
  if (!img) return;
  img.addEventListener("error", () => {
    wrap.classList.add("is-missing");
  });
  if (img.complete && img.naturalWidth === 0) {
    wrap.classList.add("is-missing");
  }
  wrap.addEventListener("click", () => {
    if (wrap.classList.contains("is-missing") || !lightbox || !lightboxImg) return;
    lightboxImg.src = img.src;
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
  });
});

if (lightbox) {
  lightbox.addEventListener("click", () => {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
  });
}

// Кнопка доната всегда видна; пока LAVA_DONATE_URL пустой, по клику показывает подсказку
const lavaDirectBtn = document.getElementById("lavaDirectBtn");
const donPendingNote = document.getElementById("donPendingNote");
if (lavaDirectBtn) {
  if (LAVA_DONATE_URL) {
    lavaDirectBtn.href = LAVA_DONATE_URL;
    lavaDirectBtn.target = "_blank";
    lavaDirectBtn.rel = "noopener noreferrer";
  } else {
    lavaDirectBtn.href = "#";
    lavaDirectBtn.addEventListener("click", (e) => {
      e.preventDefault();
      if (donPendingNote) donPendingNote.style.display = "block";
    });
  }
}

applySiteLang(lang);
