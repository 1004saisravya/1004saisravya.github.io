// Highlights the menu item for the section you are reading
const links = document.querySelectorAll("nav a");

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    links.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id);
    });
  });
}, { rootMargin: "-30% 0px -60% 0px" });

document.querySelectorAll("section").forEach((section) => observer.observe(section));