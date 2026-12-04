
// ==========================================
// FALAK NAZ AYOUB CONSULTANCY
// COMPLETE WEBSITE JAVASCRIPT
// ==========================================

const courses = [
  {
    name: "English",
    category: "Languages",
    description: "Develop English grammar, vocabulary, speaking and communication skills.",
    faName: "انگلیسی",
    faDescription: "گرامر، لغات، مکالمه و مهارت‌های ارتباطی زبان انگلیسی خود را تقویت کنید.",
    image: "course img/English.jpg",
    link: "https://forms.gle/o83VkCKSabmDaccv9"
  },
  {
    name: "Turkish",
    category: "Languages",
    description: "Learn Turkish grammar, vocabulary and everyday communication.",
    faName: "ترکی",
    faDescription: "گرامر، لغات و مکالمات روزمره زبان ترکی را بیاموزید.",
    image: "course img/turkish.jpg",
    link: "https://forms.gle/VPrywh5SoMqxzmE76"
  },
  {
    name: "Russian",
    category: "Languages",
    description: "Explore Russian language, grammar and communication.",
    faName: "روسی",
    faDescription: "زبان روسی، گرامر و مهارت‌های ارتباطی را بیاموزید.",
    image: "course img/russian.jpg",
    link: "https://forms.gle/arR5RFNueZE9K5CG7"
  },
  {
    name: "Chinese",
    category: "Languages",
    description: "Discover Mandarin Chinese and develop practical language skills.",
    faName: "چینی",
    faDescription: "زبان چینی ماندارین و مهارت‌های کاربردی آن را بیاموزید.",
    image: "course img/chinese.jpg",
    link: "https://forms.gle/exsGbJgNWvKT96Nj7"
  },
  {
    name: "Special Speaking",
    category: "Languages",
    description: "Improve confidence, fluency and public speaking skills.",
    faName: "مکالمه ویژه",
    faDescription: "اعتمادبه‌نفس، روان صحبت کردن و مهارت‌های سخنرانی خود را تقویت کنید.",
    image: "course img/speaking.jpg",
    link: "https://forms.gle/onKqLtdcPhECf17Y6"
  },
  {
    name: "Graphic Design",
    category: "Technology",
    description: "Learn visual communication, creative design and professional design tools.",
    faName: "گرافیک دیزاین",
    faDescription: "ارتباط بصری، طراحی خلاقانه و ابزارهای حرفه‌ای طراحی را بیاموزید.",
    image: "course img/graphic-design.jpg",
    link: "https://forms.gle/Y5dhKYtB3g3Tu79h6"
  },
  {
    name: "Web Development",
    category: "Technology",
    description: "Learn HTML, CSS, JavaScript and responsive website development.",
    faName: "ویب دیولوپمنت",
    faDescription: "HTML، CSS، JavaScript و طراحی وب‌سایت‌های واکنش‌گرا را بیاموزید.",
    image: "course img/web-development.jpg",
    link: "https://forms.gle/fftNVykrFzNzy5fA6"
  },
  {
    name: "Data Science",
    category: "Technology",
    description: "Explore data analysis, visualization and data science fundamentals.",
    faName: "دیتا ساینس",
    faDescription: "تحلیل داده‌ها، نمایش بصری اطلاعات و مبانی علم داده را بیاموزید.",
    image: "course img/data-science.jpg",
    link: "https://forms.gle/AGfaXHE6wVVT1pmd7"
  },
  {
    name: "Digital Marketing",
    category: "Technology",
    description: "Learn digital marketing, social media strategies and online promotion.",
    faName: "دیجیتال مارکتینگ",
    faDescription: "بازاریابی دیجیتال، استراتژی‌های شبکه‌های اجتماعی و تبلیغات آنلاین را بیاموزید.",
    image: "course img/digital-marketing.jpg",
    link: "https://forms.gle/RrvPEuD1jTiXzLp79"
  },
  {
    name: "DIT",
    category: "Technology",
    description: "Develop essential computer and information technology skills.",
    faName: "فناوری اطلاعات",
    faDescription: "مهارت‌های اساسی کمپیوتر و فناوری اطلاعات را توسعه دهید.",
    image: "course img/dit.jpg",
    link: "https://forms.gle/fZdCg3Efw5H8DVq87"
  },
  {
    name: "Video Editing",
    category: "Technology",
    description: "Learn video editing, storytelling and professional content creation.",
    faName: "ادیت ویدیو",
    faDescription: "ادیت ویدیو، داستان‌گویی تصویری و تولید محتوای حرفه‌ای را بیاموزید.",
    image: "course img/video-editing.jpg",
    link: "https://forms.gle/CxqqzFKgEUzZNFzA9"
  },
  {
    name: "Quran Karim",
    category: "Islamic Education",
    description: "Learn Quran reading, Nazirah, Tajweed and memorization.",
    faName: "قرآن کریم",
    faDescription: "قرائت قرآن، ناظره، تجوید و حفظ قرآن کریم را بیاموزید.",
    image: "course img/quran.jpg",
    link: "https://docs.google.com/forms/d/e/1FAIpQLSeXKv1GTyWl0TtsmTPUZ6IkGszc8nr01j2HplkRKfhZOjiX7w/viewform?usp=header"
  },
  {
    name: "Tajweed",
    category: "Islamic Education",
    description: "Learn the rules of correct Quran pronunciation and recitation.",
    faName: "تجوید",
    faDescription: "قواعد صحیح تلفظ و تلاوت قرآن کریم را بیاموزید.",
    image: "course img/tajweed.jpg",
    link: "https://forms.gle/wJWLALs2g4HBAPuz9"
  },
  {
    name: "Qiraat",
    category: "Islamic Education",
    description: "Develop Quran recitation and reading skills.",
    faName: "قرائت",
    faDescription: "مهارت‌های قرائت و تلاوت قرآن کریم را تقویت کنید.",
    image: "course img/qiraat.jpg",
    link: "https://forms.gle/Y2nTvf4Y3rfusVrW7"
  },
  {
    name: "Tafseer",
    category: "Islamic Education",
    description: "Understand the meanings and explanations of the Holy Quran.",
    faName: "تفسیر",
    faDescription: "معانی و تفسیر آیات قرآن کریم را بیاموزید.",
    image: "course img/tafsir.jpg",
    link: "https://forms.gle/5HuqYGfMBtxBa7s69"
  },
  {
    name: "Khodashinasi",
    category: "Islamic Education",
    description: "Learn about Allah, His attributes and Islamic knowledge.",
    faName: "خداشناسی",
    faDescription: "درباره الله متعال، صفات او و معارف اسلامی بیاموزید.",
    image: "course img/khodashinasi.jpg",
    link: "https://forms.gle/LH6i6NuFVEzmkdHBA"
  },
  {
    name: "Freelancing",
    category: "Business & Professional Skills",
    description: "Build a professional portfolio and explore freelancing platforms.",
    faName: "فریلنسینگ",
    faDescription: "یک پورتفولیوی حرفه‌ای بسازید و با پلتفرم‌های فریلنسینگ آشنا شوید.",
    image: "course img/freelancing.jpg",
    link: "https://forms.gle/7GLQg9KLUErtD29T8"
  },
  {
    name: "Trading",
    category: "Business & Professional Skills",
    description: "Explore financial markets, trading concepts and market analysis.",
    faName: "تریدینگ",
    faDescription: "با بازارهای مالی، مفاهیم معامله‌گری و تحلیل بازار آشنا شوید.",
    image: "course img/Trading.jpg",
    link: "https://forms.gle/xdsy3UbY72vTavNo9"
  },
  {
    name: "Creativity Class",
    category: "Creativity",
    description: "Develop imagination, creative thinking and problem-solving skills.",
    faName: "صنف خلاقیت",
    faDescription: "تخیل، تفکر خلاق و مهارت‌های حل مسئله خود را تقویت کنید.",
    image: "course img/creativity.jpg",
    link: "https://forms.gle/nkcTeG7GRry5v1Qr9"
  },
  {
    name: "Debate",
    category: "Creativity",
    description: "Develop critical thinking, argumentation and public speaking skills.",
    faName: "مناظره",
    faDescription: "تفکر انتقادی، استدلال و مهارت‌های سخنرانی خود را تقویت کنید.",
    image: "course img/Debate.jpg",
    link: "https://forms.gle/sT8FRzFvydAs8ky6A"
  },
  {
    name: "Makeup Artist",
    category: "Creativity",
    description: "Explore makeup techniques, beauty skills and creative styling.",
    faName: "میکاپ آرتیست",
    faDescription: "تکنیک‌های آرایش، مهارت‌های زیبایی و استایل خلاقانه را بیاموزید.",
    image: "course img/makeup.jpg",
    link: "https://forms.gle/Sme9WWdVfSLRtFa56"
  }
];

// ==========================================
// CATEGORY TRANSLATIONS
// ==========================================

const categoryTranslations = {
  "All Courses": "تمام کورس‌ها",
  "Languages": "زبان‌ها",
  "Technology": "تکنالوژی",
  "Islamic Education": "آموزش اسلامی",
  "Business & Professional Skills": "تجارت و مهارت‌های مسلکی",
  "Creativity": "خلاقیت"
};

const categoryIcons = {
  "Languages": "fa-language",
  "Technology": "fa-laptop-code",
  "Islamic Education": "fa-book-quran",
  "Business & Professional Skills": "fa-briefcase",
  "Creativity": "fa-lightbulb"
};

// ==========================================
// GLOBAL VARIABLES
// ==========================================

const categoryFilter = document.getElementById("categoryFilter");
const courseGrid = document.getElementById("courseGrid");
const languageSwitcher = document.getElementById("languageSwitcher");

let currentCategory = "All Courses";
let currentLanguage = "en";

// ==========================================
// CATEGORY LIST
// ==========================================

function getCategories() {
  return [
    "All Courses",
    ...new Set(courses.map(course => course.category))
  ];
}

// ==========================================
// RENDER FILTER BUTTONS
// ==========================================

function renderFilters() {
  if (!categoryFilter) return;

  categoryFilter.innerHTML = "";

  getCategories().forEach(category => {
    const button = document.createElement("button");

    button.className =
      "filter-btn" +
      (currentCategory === category ? " active" : "");

    const categoryName =
      currentLanguage === "fa"
        ? categoryTranslations[category]
        : category;

    button.textContent = categoryName;

    button.addEventListener("click", () => {
      currentCategory = category;
      renderFilters();
      renderCourses();
    });

    categoryFilter.appendChild(button);
  });
}

// ==========================================
// RENDER COURSE CARDS
// ==========================================

function renderCourses() {
  if (!courseGrid) return;

  const visibleCourses =
    currentCategory === "All Courses"
      ? courses
      : courses.filter(course => course.category === currentCategory);

  courseGrid.innerHTML = "";

  visibleCourses.forEach((course, index) => {
    const name =
      currentLanguage === "fa" ? course.faName : course.name;

    const description =
      currentLanguage === "fa"
        ? course.faDescription
        : course.description;

    const category =
      currentLanguage === "fa"
        ? categoryTranslations[course.category]
        : course.category;

    const registerText =
      currentLanguage === "fa"
        ? "ثبت‌نام در این کورس"
        : "Register for This Course";

    const card = document.createElement("article");
    card.className = "course-card";
    card.style.animationDelay = `${index * 0.06}s`;

    const image = document.createElement("img");
    image.src = course.image;
    image.alt = name;
    image.className = "course-image";
    image.loading = "lazy";

    image.onerror = () => {
      image.src = "course img/School.jpg";
    };

    const top = document.createElement("div");
    top.className = "course-card-top";
    top.appendChild(image);

    const body = document.createElement("div");
    body.className = "course-card-body";

    const categoryLabel = document.createElement("span");
    categoryLabel.className = "course-category";
    categoryLabel.textContent = category;

    const title = document.createElement("h3");
    title.textContent = name;

    const paragraph = document.createElement("p");
    paragraph.textContent = description;

    const link = document.createElement("a");
    link.className = "course-link";
    link.href = course.link;
    link.target = "_blank";
    link.rel = "noopener noreferrer";

    const linkText = document.createElement("span");
    linkText.textContent = registerText;

    const icon = document.createElement("i");
    icon.className = "fa-solid fa-arrow-right";

    link.append(linkText, icon);
    body.append(categoryLabel, title, paragraph, link);
    card.append(top, body);

    courseGrid.appendChild(card);
  });
}

// ==========================================
// LANGUAGE SWITCHER
// ==========================================

function setLanguage(language) {
  currentLanguage = language;

  const isPersian = language === "fa";

  document.documentElement.lang = isPersian ? "fa" : "en";
  document.documentElement.dir = isPersian ? "rtl" : "ltr";
  document.body.dir = isPersian ? "rtl" : "ltr";

  document.querySelectorAll("[data-en][data-fa]").forEach(element => {
    element.textContent = isPersian
      ? element.dataset.fa
      : element.dataset.en;
  });

  const placeholders = {
    name: ["نام شما", "Your name"],
    email: ["ایمیل شما", "Your email"],
    subject: ["موضوع پیام", "How can we help?"],
    message: ["پیام خود را اینجا بنویسید...", "Write your message here..."]
  };

  Object.entries(placeholders).forEach(([id, values]) => {
    const element = document.getElementById(id);
    if (element) {
      element.placeholder = isPersian ? values[0] : values[1];
    }
  });

  renderFilters();
  renderCourses();
}

if (languageSwitcher) {
  languageSwitcher.addEventListener("change", event => {
    setLanguage(event.target.value);
  });
}

// ==========================================
// MOBILE NAVIGATION
// ==========================================

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

if (menuToggle && navMenu) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", String(isOpen));

    menuToggle.innerHTML = isOpen
      ? '<i class="fa-solid fa-xmark"></i>'
      : '<i class="fa-solid fa-bars"></i>';
  });

  navMenu.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
    });
  });
}

// ==========================================
// SCROLL REVEAL ANIMATIONS
// ==========================================

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealElements.forEach(element => {
    revealObserver.observe(element);
  });
} else {
  revealElements.forEach(element => {
    element.classList.add("visible");
  });
}

// ==========================================
// ACTIVE NAVIGATION WHILE SCROLLING
// ==========================================

const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(
  '.nav-menu a[href^="#"]'
);

if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          link.classList.toggle(
            "active",
            link.getAttribute("href") === `#${entry.target.id}`
          );
        });
      }
    });
  }, {
    rootMargin: "-25% 0px -60% 0px",
    threshold: 0
  });

  sections.forEach(section => {
    sectionObserver.observe(section);
  });
}

// ==========================================
// ANIMATED STATISTICS
// ==========================================

let countersStarted = false;
const statsPanel = document.querySelector(".stats-panel");

if (statsPanel && "IntersectionObserver" in window) {
  const counterObserver = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting && !countersStarted) {
      countersStarted = true;

      document.querySelectorAll(".counter").forEach(counter => {
        const target = Number(counter.dataset.count);
        const suffix = counter.dataset.suffix || "";
        const duration = 1300;
        const start = performance.now();

        function update(now) {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);

          counter.textContent =
            Math.floor(target * eased) + suffix;

          if (progress < 1) {
            requestAnimationFrame(update);
          }
        }

        requestAnimationFrame(update);
      });

      counterObserver.disconnect();
    }
  }, { threshold: 0.35 });

  counterObserver.observe(statsPanel);
}

// ==========================================
// CONTACT FORM
// OPENS THE VISITOR'S EMAIL APPLICATION
// ==========================================

const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", event => {
    event.preventDefault();

    const formData = new FormData(contactForm);

    const name = formData.get("name");
    const email = formData.get("email");
    const subject = formData.get("subject");
    const message = formData.get("message");

    const body =
      `Name: ${name}\nEmail: ${email}\n\n${message}`;

    const mailto =
      `mailto:info@falak-naz.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    const formMessage = document.getElementById("formMessage");

    if (formMessage) {
      formMessage.textContent =
        currentLanguage === "fa"
          ? "برنامه ایمیل شما باز می‌شود. لطفاً پیام را ارسال کنید."
          : "Your email application is opening. Please review and send your message.";
    }

    window.location.href = mailto;
  });
}

// ==========================================
// FOOTER YEAR
// ==========================================

const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// ==========================================
// INITIALIZE WEBSITE
// ==========================================

renderFilters();
renderCourses();
