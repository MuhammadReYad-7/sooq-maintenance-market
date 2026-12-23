"use strict";

const translations = {
  ar: { label: "العربية", navHome: "الرئيسية", navServices: "الخدمات", navTechnicians: "الفنيون", navHow: "كيف يعمل؟", heroKicker: "الخدمة المناسبة، أقرب مما تتخيل", heroTitle: "كل ما تحتاجه<br><em>أمامك الآن.</em>", heroDescription: "اطلب فنيًا موثوقًا في خدمتك. كهرباء، سباكة، تكييف، نجارة، دهانات، تنظيف، عزل، أقمار صناعية، أجهزة كمبيوتر والمزيد.", searchLabel: "ما الخدمة التي تبحث عنها؟", searchPlaceholder: "مثال: سباك، كاميرات، تكييف...", searchButton: "ابحث الآن", languages: "اللغات", title: "سوق الصيانة | فنيون وخدمات موثوقة" },
  en: { label: "English", navHome: "Home", navServices: "Services", navTechnicians: "Technicians", navHow: "How it works", heroKicker: "The right service, closer than you think", heroTitle: "Everything you need<br><em>right now.</em>", heroDescription: "Request trusted technicians for plumbing, electricity, AC, carpentry, painting, cleaning, insulation, satellites, computers and more.", searchLabel: "What service are you looking for?", searchPlaceholder: "Example: plumber, camera, AC...", searchButton: "Search now", languages: "Languages", title: "Maintenance Market | Trusted technicians" },
  fr: { label: "Français", navHome: "Accueil", navServices: "Services", navTechnicians: "Techniciens", navHow: "Comment ça marche", heroKicker: "Le bon service, plus proche que vous ne le pensez", heroTitle: "Tout ce qu'il vous faut<br><em>maintenant.</em>", heroDescription: "Demandez des techniciens fiables pour la plomberie, l'électricité, la climatisation, la menuiserie, la peinture, le nettoyage, l'isolation et plus encore.", searchLabel: "Quel service recherchez-vous ?", searchPlaceholder: "Exemple : plombier, caméra, climatisation...", searchButton: "Rechercher", languages: "Langues", title: "Marché de maintenance | Techniciens fiables" },
  de: { label: "Deutsch", navHome: "Startseite", navServices: "Leistungen", navTechnicians: "Techniker", navHow: "So funktioniert es", heroKicker: "Der richtige Service, näher als gedacht", heroTitle: "Alles, was Sie brauchen,<br><em>jetzt.</em>", heroDescription: "Buchen Sie geprüfte Techniker für Sanitär, Elektrik, Klimaanlagen, Tischlerei, Malerei, Reinigung, Dämmung, Satelliten und Computer.", searchLabel: "Welche Leistung suchen Sie?", searchPlaceholder: "Beispiel: Klempner, Kamera, Klimaanlage...", searchButton: "Jetzt suchen", languages: "Sprachen", title: "Reparaturmarkt | Geprüfte Techniker" },
  zh: { label: "中文", navHome: "首页", navServices: "服务", navTechnicians: "维修师", navHow: "使用流程", heroKicker: "合适的服务就在附近", heroTitle: "您需要的一切<br><em>现在就在身边。</em>", heroDescription: "寻找可信赖的维修师，提供水管、电力、空调、木工、油漆、清洁、隔热、卫星设备和电脑维修等服务。", searchLabel: "您需要什么服务？", searchPlaceholder: "例如：水管、摄像头、空调...", searchButton: "立即搜索", languages: "语言", title: "维修市场 | 可信赖的维修师" },
  ja: { label: "日本語", navHome: "ホーム", navServices: "サービス", navTechnicians: "技術者", navHow: "利用方法", heroKicker: "必要なサービスがすぐそばに", heroTitle: "必要なものが<br><em>今すぐ見つかる。</em>", heroDescription: "配管、電気、エアコン、家具、塗装、清掃、断熱、衛星設備、パソコンなど、信頼できる技術者を探せます。", searchLabel: "どのサービスをお探しですか？", searchPlaceholder: "例：配管、カメラ、エアコン...", searchButton: "検索する", languages: "言語", title: "修理マーケット | 信頼できる技術者" }
};

function setLanguage(code) {
  const language = translations[code] || translations.ar;
  document.documentElement.lang = code === "ar" ? "ar" : code;
  document.documentElement.dir = code === "ar" ? "rtl" : "ltr";
  document.title = language.title;

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (language[key]) element.textContent = language[key];
  });
  document.querySelectorAll("[data-i18n-html]").forEach((element) => {
    const key = element.dataset.i18nHtml;
    if (language[key]) element.innerHTML = language[key];
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    const key = element.dataset.i18nPlaceholder;
    if (language[key]) element.placeholder = language[key];
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
    const key = element.dataset.i18nAria;
    if (language[key]) element.setAttribute("aria-label", language[key]);
  });

  document.getElementById("language-button").firstChild.textContent = `${language.label} `;
  localStorage.setItem("sooqLanguage", code);
}

const professionals = [
  { name: "محمد حسن", category: "كهرباء", area: "شرم الشيخ", rating: "4.9", jobs: 84, experience: "8 سنوات", status: "متاح اليوم", image: "images/person-mohamed.jpg" },
  { name: "أحمد عمر", category: "سباكة", area: "شرم الشيخ", rating: "4.8", jobs: 67, experience: "6 سنوات", status: "متاح اليوم", image: "images/person-ahmed.jpg" },
  { name: "خالد يوسف", category: "تكييف", area: "الدهب", rating: "4.9", jobs: 102, experience: "10 سنوات", status: "مشغول الآن", image: "images/person-khaled.jpg" },
  { name: "سامي محمود", category: "نجارة", area: "شرم الشيخ", rating: "4.7", jobs: 55, experience: "5 سنوات", status: "متاح اليوم", image: "images/person-sami.jpg" },
  { name: "عمر سعيد", category: "دهانات", area: "نويبع", rating: "4.8", jobs: 71, experience: "7 سنوات", status: "متاح غدًا", image: "images/person-omar.jpg" },
  { name: "يوسف سالم", category: "كاميرات مراقبة", area: "شرم الشيخ", rating: "5.0", jobs: 93, experience: "9 سنوات", status: "متاح اليوم", image: "images/person-yousef.jpg" },
  { name: "محمود سامي", category: "تنظيف", area: "شرم الشيخ", rating: "4.8", jobs: 76, experience: "6 سنوات", status: "متاح اليوم", image: "images/person-mahmoud.jpg" },
  { name: "حسن علي", category: "عزل", area: "الدهب", rating: "4.7", jobs: 48, experience: "5 سنوات", status: "متاح غدًا", image: "images/person-hassan.jpg" },
  { name: "إبراهيم خالد", category: "أقمار صناعية", area: "نويبع", rating: "4.9", jobs: 61, experience: "7 سنوات", status: "متاح اليوم", image: "images/person-khaled.jpg" },
  { name: "مريم أحمد", category: "كمبيوتر وطابعات", area: "شرم الشيخ", rating: "5.0", jobs: 88, experience: "8 سنوات", status: "متاح اليوم", image: "images/person-mariam.jpg" }
];

const grid = document.getElementById("professionals-grid");
const emptyState = document.getElementById("empty-state");
const areaSelect = document.getElementById("area-select");
const searchForm = document.getElementById("service-search");
const searchInput = document.getElementById("search-input");
const categoryCards = document.querySelectorAll(".category-card");
let activeCategory = "الكل";

function professionalCard(person) {
  return `
    <article class="professional-card">
      <div class="professional-image">
        <img src="${person.image}" alt="الفني ${person.name}" onerror="this.onerror=null;this.src='images/unsplash-photo-1558002038-1055907df827.jpg'">
        <span class="professional-status ${person.status === "مشغول الآن" ? "busy" : ""}">${person.status}</span>
      </div>
      <div class="professional-info">
        <div class="professional-top">
          <div class="professional-name"><strong>${person.name}</strong><small>${person.category}</small></div>
          <div class="professional-rating" aria-label="التقييم ${person.rating}"><b>${person.rating}</b> ★</div>
        </div>
        <div class="professional-meta"><span>${person.area}</span><span>${person.experience}</span><span>${person.jobs} خدمة</span></div>
        <div class="professional-transfer"><span>رسوم الانتقال</span><strong>100–200 ج.م</strong></div>
        <div class="professional-actions"><button class="profile-action" type="button" data-profile="${person.name}">ملف الفني</button><button class="professional-action" type="button" data-person="${person.name}" data-category="${person.category}">احجز الآن</button></div>
      </div>
    </article>`;
}

function renderProfessionals() {
  const area = areaSelect.value;
  const query = searchInput.value.trim();
  const matches = professionals.filter((person) => {
    const categoryMatch = activeCategory === "الكل" || person.category.includes(activeCategory);
    const areaMatch = area === "الكل" || person.area === area;
    const queryMatch = !query || `${person.name} ${person.category} ${person.area}`.includes(query);
    return categoryMatch && areaMatch && queryMatch;
  });

  grid.innerHTML = matches.map(professionalCard).join("");
  grid.hidden = matches.length === 0;
  emptyState.hidden = matches.length !== 0;
}

categoryCards.forEach((card) => {
  card.addEventListener("click", () => {
    categoryCards.forEach((item) => item.classList.remove("active"));
    card.classList.add("active");
    activeCategory = card.dataset.category;
    if (activeCategory !== "الكل" && activeCategory !== "كاميرات مراقبة") {
      searchInput.value = activeCategory;
    } else if (activeCategory === "الكل") {
      searchInput.value = "";
    }
    renderProfessionals();
    document.getElementById("professionals").scrollIntoView({ behavior: "smooth" });
  });
});

areaSelect.addEventListener("change", renderProfessionals);
searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  renderProfessionals();
  document.getElementById("professionals").scrollIntoView({ behavior: "smooth" });
});

const modal = document.getElementById("booking-modal");
const backdrop = document.getElementById("modal-backdrop");
const closeModalButton = document.getElementById("modal-close");
const bookingForm = document.getElementById("booking-form");
const bookingService = document.getElementById("booking-service");
const bookingFeedback = document.getElementById("booking-feedback");
const trackingCard = document.getElementById("tracking-card");
const trackingFeedback = document.getElementById("tracking-feedback");
const trackingStatuses = ["تم الطلب", "تم تأكيد الفني", "الفني في الطريق", "اكتمال الصيانة"];

function showTrackingBooking(booking) {
  const statusIndex = trackingStatuses.indexOf(booking.status);
  if (statusIndex === -1) return false;

  trackingFeedback.textContent = "";
  trackingCard.hidden = false;
  document.getElementById("tracked-code").textContent = booking.code;
  document.getElementById("tracked-status").textContent = booking.status;
  document.querySelectorAll(".tracking-steps .tracked").forEach((step, index) => {
    const isDone = index < statusIndex;
    const isCurrent = index === statusIndex;
    step.classList.toggle("done", isDone);
    step.classList.toggle("current", isCurrent);
    step.querySelector("span").textContent = isDone ? "✓" : String(index + 1);
  });
  return true;
}

function openModal(category = "سباكة") {
  if ([...bookingService.options].some((option) => option.value === category)) bookingService.value = category;
  modal.hidden = false;
  backdrop.hidden = false;
  document.body.style.overflow = "hidden";
  document.getElementById("booking-name").focus();
}

function closeModal() {
  modal.hidden = true;
  backdrop.hidden = true;
  document.body.style.overflow = "";
}

grid.addEventListener("click", (event) => {
  const bookingButton = event.target.closest(".professional-action");
  if (bookingButton) {
    openModal(bookingButton.dataset.category);
    return;
  }

  const profileButton = event.target.closest(".profile-action");
  if (profileButton) openProfile(profileButton.dataset.profile);
});

closeModalButton.addEventListener("click", closeModal);
backdrop.addEventListener("click", closeModal);
bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("booking-name").value.trim();
  const phone = document.getElementById("booking-phone").value.trim();
  if (!name || !phone) {
    bookingFeedback.textContent = "يرجى إدخال الاسم ورقم الهاتف.";
    return;
  }
  const code = `SQ-${1000 + Math.floor(Math.random() * 9000)}`;
  const booking = { code, name, phone, service: bookingService.value, date: new Date().toISOString(), status: "تم تأكيد الفني" };
  localStorage.setItem("sooqMaintenanceBooking", JSON.stringify(booking));
  bookingFeedback.textContent = `تم إرسال طلبك بنجاح. رقم الطلب: ${code}`;
  showTrackingBooking(booking);
  document.getElementById("tracking-code").value = code;
  bookingForm.reset();
  setTimeout(closeModal, 1800);
});

document.getElementById("join-professional").addEventListener("click", () => openAccount("فني"));
document.getElementById("provider-login").addEventListener("click", () => openAccount("عميل"));

const menuButton = document.getElementById("menu-button");
const mainNav = document.getElementById("main-nav");
menuButton.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("is-open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

mainNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    mainNav.classList.remove("is-open");
    menuButton.setAttribute("aria-expanded", "false");
  }
});

const profileModal = document.getElementById("profile-modal");
function openProfile(name) {
  const person = professionals.find((item) => item.name === name);
  if (!person) return;
  document.getElementById("profile-image").src = person.image;
  document.getElementById("profile-category").textContent = person.category;
  document.getElementById("profile-name").textContent = person.name;
  document.getElementById("profile-rating").textContent = `${person.rating} ★`;
  document.getElementById("profile-jobs").textContent = person.jobs;
  document.getElementById("profile-experience").textContent = person.experience;
  profileModal.hidden = false;
  backdrop.hidden = false;
  document.body.style.overflow = "hidden";
}
function closeProfile() {
  profileModal.hidden = true;
  backdrop.hidden = true;
  document.body.style.overflow = "";
}
document.getElementById("profile-close").addEventListener("click", closeProfile);
document.getElementById("profile-book").addEventListener("click", () => {
  closeProfile();
  openModal(document.getElementById("profile-category").textContent);
});

const accountModal = document.getElementById("account-modal");
function openAccount(role = "عميل") {
  accountModal.hidden = false;
  backdrop.hidden = false;
  document.body.style.overflow = "hidden";
  document.getElementById("account-title").textContent = `دخول ${role}`;
  document.querySelectorAll(".account-tabs button").forEach((button) => button.classList.toggle("active", button.dataset.role === role));
}
function closeAccount() {
  accountModal.hidden = true;
  backdrop.hidden = true;
  document.body.style.overflow = "";
}
document.getElementById("account-close").addEventListener("click", closeAccount);
document.querySelectorAll(".account-tabs button").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".account-tabs button").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    document.getElementById("account-title").textContent = `دخول ${button.dataset.role}`;
  });
});
document.getElementById("account-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const role = document.querySelector(".account-tabs button.active").dataset.role;
  document.getElementById("account-feedback").textContent = `تم تسجيل دخول تجريبي لحساب ${role}.`;
});

backdrop.addEventListener("click", () => {
  closeModal();
  closeProfile();
  closeAccount();
});

document.getElementById("tracking-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const code = document.getElementById("tracking-code").value.trim();
  if (!code) {
    trackingFeedback.textContent = "اكتب رقم الطلب أولًا.";
    return;
  }

  let booking;
  try {
    booking = JSON.parse(localStorage.getItem("sooqMaintenanceBooking") || "null");
  } catch (error) {
    console.error("تعذر قراءة بيانات الطلب المحفوظة.", error);
    trackingCard.hidden = true;
    trackingFeedback.textContent = "تعذر قراءة بيانات الطلب المحفوظة. حاول إنشاء طلب جديد.";
    return;
  }

  if (!booking || typeof booking.code !== "string" || booking.code.toUpperCase() !== code.toUpperCase()) {
    trackingCard.hidden = true;
    trackingFeedback.textContent = "لم يتم العثور على هذا الطلب في بيانات هذا الجهاز.";
    return;
  }

  if (!showTrackingBooking(booking)) {
    trackingCard.hidden = true;
    trackingFeedback.textContent = "حالة الطلب المحفوظة غير صالحة.";
  }
});

let savedBooking;
try {
  savedBooking = JSON.parse(localStorage.getItem("sooqMaintenanceBooking") || "null");
} catch (error) {
  console.error("تعذر قراءة بيانات الطلب المحفوظة.", error);
  trackingCard.hidden = true;
  trackingFeedback.textContent = "تعذر قراءة بيانات الطلب المحفوظة. حاول إنشاء طلب جديد.";
}
if (savedBooking && !showTrackingBooking(savedBooking)) {
  trackingCard.hidden = true;
  trackingFeedback.textContent = "حالة الطلب المحفوظة غير صالحة.";
} else if (!savedBooking) {
  trackingCard.hidden = true;
}

const languageDropdown = document.querySelector(".language-dropdown");
const languageButton = document.getElementById("language-button");
const languageMenu = document.getElementById("language-menu");

function updateLanguageSelection(code) {
  document.querySelectorAll(".language-menu button[data-lang], .footer-language[data-lang]").forEach((button) => {
    button.classList.toggle("active", button.dataset.lang === code);
  });
}

languageButton.addEventListener("click", (event) => {
  event.stopPropagation();
  const isOpen = languageDropdown.classList.toggle("is-open");
  languageButton.setAttribute("aria-expanded", String(isOpen));
});

languageMenu.addEventListener("click", (event) => {
  const option = event.target.closest("button[data-lang]");
  if (!option) return;
  setLanguage(option.dataset.lang);
  updateLanguageSelection(option.dataset.lang);
  languageDropdown.classList.remove("is-open");
  languageButton.setAttribute("aria-expanded", "false");
});

document.querySelectorAll(".footer-language[data-lang]").forEach((button) => {
  button.addEventListener("click", () => {
    setLanguage(button.dataset.lang);
    updateLanguageSelection(button.dataset.lang);
  });
});

document.addEventListener("click", (event) => {
  if (!languageDropdown.contains(event.target)) {
    languageDropdown.classList.remove("is-open");
    languageButton.setAttribute("aria-expanded", "false");
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    languageDropdown.classList.remove("is-open");
    languageButton.setAttribute("aria-expanded", "false");
  }
});

const savedLanguage = localStorage.getItem("sooqLanguage") || "ar";
setLanguage(savedLanguage);
updateLanguageSelection(savedLanguage);
renderProfessionals();
