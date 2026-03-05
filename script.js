// ===== Skills Data =====
const skills = [
  { name: "React Native", icon: "fab fa-react", color: "#61DAFB" },
  { name: "React.js", icon: "fab fa-react", color: "#61DAFB" },
  { name: "JavaScript", icon: "fab fa-js-square", color: "#F7DF1E" },
  { name: "TypeScript", icon: "fas fa-code", color: "#3178C6" },
  { name: "Firebase", icon: "fas fa-fire", color: "#FFCA28" },
  { name: "Redux", icon: "fas fa-layer-group", color: "#764ABC" },
  { name: "Tailwind CSS", icon: "fab fa-css3-alt", color: "#06B6D4" },
  { name: "HTML & CSS", icon: "fab fa-html5", color: "#E34F26" },
  { name: "Jest", icon: "fas fa-vial", color: "#C21325" },
  { name: "Socket.io", icon: "fas fa-plug", color: "#25c2a0" },
  { name: "GraphQL", icon: "fas fa-project-diagram", color: "#E10098" },
  { name: "RESTful APIs", icon: "fas fa-exchange-alt", color: "#68A063" },
  { name: "Git / GitHub", icon: "fab fa-git-alt", color: "#F05032" },
  { name: "CI/CD", icon: "fas fa-sync-alt", color: "#4A90D9" },
  { name: "SQLite", icon: "fas fa-database", color: "#003B57" },
  { name: "Xcode", icon: "fab fa-apple", color: "#A3AAAE" },
  { name: "Android Studio", icon: "fab fa-android", color: "#3DDC84" },
  { name: "App Store & Play Store", icon: "fas fa-store", color: "#FF6F61" },
];

// ===== Projects Data =====
const projects = [
  {
    title: "MOEI APP",
    desc: "Collaborated with the Ministry of Energy & Infrastructure, UAE. Built mobile screens in React Native ensuring seamless UX for individual and corporate users.",
    tags: ["React Native", "Firebase", "REST APIs"],
    gradient: "linear-gradient(135deg, #1a1a5e 0%, #2d1b69 50%, #0f3460 100%)",
    icon: "fas fa-building",
    iconBg: "rgba(99, 102, 241, 0.3)",
  },
  {
    title: "TAQA Water Solutions",
    desc: "Built an internal management web app to assign tasks, track workflows, monitor water usage, and manage project documentation with dashboards.",
    tags: ["React", "Ant Design", "Dashboards"],
    gradient: "linear-gradient(135deg, #0c2461 0%, #1a3a6c 50%, #182848 100%)",
    icon: "fas fa-tint",
    iconBg: "rgba(139, 92, 246, 0.3)",
  },
  {
    title: "Voltussprint App",
    desc: "Developed a no-code app in React Native. Architected the framework for scalability. Integrated Firebase, GraphQL, Google Maps, and interactive charts.",
    tags: ["React Native", "GraphQL", "Google Maps"],
    gradient: "linear-gradient(135deg, #1b1464 0%, #2d1b69 50%, #341f97 100%)",
    icon: "fas fa-bolt",
    iconBg: "rgba(99, 102, 241, 0.3)",
  },
  {
    title: "Wehouse App",
    desc: "Built a construction management app in React Native with exemplary UI/UX design, delivering a seamless user experience for project tracking.",
    tags: ["React Native", "Firebase", "UI/UX"],
    gradient: "linear-gradient(135deg, #0a1628 0%, #1a237e 50%, #1a1a5e 100%)",
    icon: "fas fa-hard-hat",
    iconBg: "rgba(139, 92, 246, 0.3)",
  },
];

// ===== Render Skills =====
const skillsGrid = document.getElementById("skillsGrid");
skills.forEach((skill, i) => {
  const el = document.createElement("div");
  el.className = "skill-pill flex items-center";
  el.style.animationDelay = `${i * 0.05}s`;
  el.innerHTML = `<i class="${skill.icon}" style="color:${skill.color}"></i> ${skill.name}`;
  skillsGrid.appendChild(el);
});

// ===== Render Projects =====
const projectsGrid = document.getElementById("projectsGrid");
projects.forEach((p) => {
  const card = document.createElement("div");
  card.className = "project-card";
  card.innerHTML = `
        <div class="project-gradient" style="background:${p.gradient}">
            <div class="project-icon" style="background:${p.iconBg}; color:white;">
                <i class="${p.icon}"></i>
            </div>
        </div>
        <div class="p-6">
            <h3 class="font-outfit font-bold text-lg mb-2">${p.title}</h3>
            <p class="text-gray-400 text-sm mb-4 leading-relaxed">${p.desc}</p>
            <div class="flex flex-wrap gap-2">
                ${p.tags.map((t) => `<span class="text-xs px-3 py-1 rounded-full bg-primary-600/15 text-primary-400 border border-primary-600/20">${t}</span>`).join("")}
            </div>
        </div>
    `;
  projectsGrid.appendChild(card);
});

// ===== Particles =====
const particleContainer = document.getElementById("particles");
for (let i = 0; i < 30; i++) {
  const p = document.createElement("div");
  p.className = "particle";
  p.style.left = Math.random() * 100 + "%";
  p.style.top = Math.random() * 100 + "%";
  p.style.animationDuration = Math.random() * 10 + 8 + "s";
  p.style.animationDelay = Math.random() * 5 + "s";
  p.style.width = Math.random() * 3 + 1 + "px";
  p.style.height = p.style.width;
  particleContainer.appendChild(p);
}

// ===== Scroll Animations =====
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.2 },
);

document
  .querySelectorAll(".section-title")
  .forEach((el) => observer.observe(el));

// ===== Mobile Menu =====
const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");
menuBtn.addEventListener("click", () => {
  mobileMenu.classList.toggle("hidden");
  menuBtn.querySelector("i").classList.toggle("fa-bars");
  menuBtn.querySelector("i").classList.toggle("fa-xmark");
});
mobileMenu.querySelectorAll("a").forEach((a) => {
  a.addEventListener("click", () => {
    mobileMenu.classList.add("hidden");
    menuBtn.querySelector("i").classList.add("fa-bars");
    menuBtn.querySelector("i").classList.remove("fa-xmark");
  });
});

// ===== Navbar scroll effect =====
let lastScroll = 0;
window.addEventListener("scroll", () => {
  const navbar = document.getElementById("navbar");
  const scrollY = window.scrollY;
  if (scrollY > 100) {
    navbar.classList.add("py-2");
    navbar.style.boxShadow = "0 4px 30px rgba(0,0,0,0.3)";
  } else {
    navbar.classList.remove("py-2");
    navbar.style.boxShadow = "none";
  }
  lastScroll = scrollY;
});

// ===== Contact form (frontend only) =====
document.getElementById("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const btn = e.target.querySelector("button");
  btn.textContent = "Message Sent! ✓";
  btn.classList.add("from-green-600", "to-green-500");
  setTimeout(() => {
    btn.textContent = "Send Message";
    btn.classList.remove("from-green-600", "to-green-500");
    e.target.reset();
  }, 2500);
});
