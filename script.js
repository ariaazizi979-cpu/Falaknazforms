const courses = [
  {
    name: "English",
    category: "Language",
    description: "Develop English language proficiency, grammar, vocabulary and communication skills.",
    image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=900&q=85",
    link: "https://forms.gle/frdSrvwuzTfqhse18"
  },
  {
    name: "Mathematics",
    category: "Academic",
    description: "Strengthen mathematical understanding, analytical thinking and problem-solving abilities.",
    image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=900&q=85",
    link: "https://forms.gle/SnQXDCcyapQptMF86"
  },
  {
    name: "Graphic Design",
    category: "Creative Skills",
    description: "Learn visual communication, design principles and essential creative software skills.",
    image: "graphic-design.jpg",
    link: "https://forms.gle/jVUKM1kN2pKCaRZ37"
  },
  {
    name: "Special Speaking",
    category: "Communication",
    description: "Improve public speaking, presentation techniques and confident communication.",
    image: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=900&q=85",
    link: "https://forms.gle/zVwE9vNeTp6u8MEk7"
  },
  {
    name: "Khodashinasi",
    category: "Islamic Learning",
    description: "A class dedicated to knowing Allah, learning about Him, reflecting on His greatness, and developing a deeper understanding of our relationship with our Creator.",
    image: "khodashinasi.jpg",
    link: "https://forms.gle/WkhXkRqTZWFE7Rbf7"
  },
  {
    name: "Turkish",
    category: "Language",
    description: "Develop Turkish language skills through structured and engaging language learning.",
    image: "turkish.jpg",
    link: "https://forms.gle/xCuaSXyhEVhn5t2p7"
  },
  {
    name: "Arabic",
    category: "Language",
    description: "Build Arabic vocabulary, grammar and language comprehension step by step.",
    image: "arabic.jpg",
    link: "https://forms.gle/B97cTfimq4cgNM467"
  },
  {
    name: "Freelancing",
    category: "Career Skills",
    description: "Discover digital freelancing, build practical professional skills and explore online career opportunities.",
    image: "freelancing.jpg",
    link: "https://forms.gle/qnjqPZ16tVPHA8ec9"
  },
  {
    name: "Quran Karim",
    category: "Islamic Learning",
    description: "Develop Quranic reading, recitation and understanding through Quran education.",
    image: "https://images.unsplash.com/photo-1609599006353-e629aaabfeae?w=900&q=85",
    link: "https://forms.gle/ryMCTqSYYjK7TrH26"
  },
  {
    name: "DIT",
    category: "Technology",
    description: "Build digital literacy and develop essential information technology skills.",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=900&q=85",
    link: "https://forms.gle/JxKwfXWUN6QShaAe9"
  },


{
    name: "Trading",
    category: "Finance & Investment",
    description: "Learn the fundamentals of financial trading, understand market trends, and develop essential trading knowledge and skills.",
    image: "Trading.jpg",
    link: "https://forms.gle/KoHBkiGvATDWqN8u5"
  },


{
    name: "Makeup Artist",
    category: "Beauty & Personal Care",
    description: "Explore the art of makeup, learn professional techniques, and develop creative makeup skills.",
    image: "makeup.jpg",
    link: "https://forms.gle/GmBRsC3q47xPLBie8"
  },


  {
    name: "Debate",
    category: "Communication & Leadership",
    description: "Develop critical thinking, strengthen public speaking skills, and express ideas confidently through structured debates.",
    image: "Debate.jpg",
    link: "https://forms.gle/rZpHdtnhTT9SBSXv7"
  }



];

const courseGrid = document.getElementById("courseGrid");

courses.forEach((course, index) => {
  const card = document.createElement("article");
  card.className = "course-card";
  card.style.setProperty("--card-index", index);

  const imageWrap = document.createElement("div");
  imageWrap.className = "course-image-wrap";
  const image = document.createElement("img");
  image.className = "course-image";
  image.src = course.image;
  image.alt = `${course.name} course`; 
  image.loading = "lazy";
  image.onerror = () => {
    image.src = "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=900&q=85";
    image.onerror = null;
  };
  imageWrap.appendChild(image);

  const content = document.createElement("div");
  content.className = "course-content";
  const category = document.createElement("span");
  category.className = "course-category";
  category.textContent = course.category;
  const title = document.createElement("h3");
  title.textContent = course.name;
  const description = document.createElement("p");
  description.textContent = course.description;
  const registerLink = document.createElement("a");
  registerLink.className = "register-button";
  registerLink.href = course.link;
  registerLink.target = "_blank";
  registerLink.rel = "noopener noreferrer";
  registerLink.innerHTML = '<span>Register for this Course</span><span aria-hidden="true">↗</span>';

  content.append(category, title, description, registerLink);
  card.append(imageWrap, content);
  courseGrid.appendChild(card);
});

document.getElementById("year").textContent = new Date().getFullYear();

const revealTargets = document.querySelectorAll(".section-heading, .course-card, .closing-section > *");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.1, rootMargin: "0px 0px -30px 0px" });
  revealTargets.forEach((element, index) => {
    if (element.classList.contains("course-card")) {
      element.style.transitionDelay = `${(index % 3) * 85}ms`;
    }
    revealObserver.observe(element);
  });
} else {
  revealTargets.forEach((element) => element.classList.add("is-visible"));
}
