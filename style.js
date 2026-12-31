const EMAIL = "neupanaeankit@gmail.com";
const WHATSAPP = "9779812394552"; // country code + number

// Mobile menu
const menuBtn = document.querySelector(".menu-btn");
const nav = document.querySelector(".navbar nav");

function setMenu(open) {
  nav.classList.toggle("open", open);
  menuBtn.setAttribute("aria-expanded", open);
}
menuBtn.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => setMenu(false)));

// Typing animation
const words = ["logos.", "posters.", "brands.", "social media posts."];
const typed = document.getElementById("typed");
let word = 0, letter = 0, deleting = false;

function type() {
  const current = words[word];
  letter += deleting ? -1 : 1;
  typed.textContent = current.slice(0, letter);

  let delay = deleting ? 50 : 100;
  if (!deleting && letter === current.length) {
    deleting = true;
    delay = 1500;
  } else if (deleting && letter === 0) {
    deleting = false;
    word = (word + 1) % words.length;
  }
  setTimeout(type, delay);
}
type();

// Work filter
const filters = document.querySelectorAll(".filter");
const projects = document.querySelectorAll(".project");

filters.forEach(button => {
  button.addEventListener("click", () => {
    filters.forEach(b => b.classList.toggle("active", b === button));
    const choice = button.dataset.filter;
    projects.forEach(p => {
      p.classList.toggle("hidden", choice !== "all" && p.dataset.category !== choice);
    });
  });
});

// Project preview
const preview = document.getElementById("preview");

projects.forEach(project => {
  project.addEventListener("click", () => {
    document.getElementById("preview-art").replaceChildren(project.querySelector(".art").cloneNode(true));
    document.getElementById("preview-title").textContent = project.querySelector(".title").textContent;
    preview.showModal();
  });
});
preview.querySelector(".close").addEventListener("click", () => preview.close());
preview.addEventListener("click", e => { if (e.target === preview) preview.close(); });

// Contact form
document.getElementById("contact-form").addEventListener("submit", e => {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const message = document.getElementById("message").value.trim();
  const text = encodeURIComponent(`Hi, I'm ${name}.\n\n${message}`);

  if (e.submitter && e.submitter.value === "whatsapp") {
    window.open(`https://wa.me/${WHATSAPP}?text=${text}`, "_blank", "noopener");
  } else {
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent("Design project enquiry")}&body=${text}`;
  }
});

// Reveal sections on scroll
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.remove("waiting");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll(".reveal").forEach(section => {
    section.classList.add("waiting");
    observer.observe(section);
  });
}

document.getElementById("year").textContent = new Date().getFullYear();