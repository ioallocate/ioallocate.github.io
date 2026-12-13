const sections = document.querySelectorAll("section");
const links = document.querySelectorAll("nav a");

function showPage() {
  const wanted = location.hash.slice(1);
  const page = [...sections].some((s) => s.id === wanted) ? wanted : "home";

  sections.forEach((section) => {
    section.hidden = section.id !== page;
  });

  links.forEach((link) => {
    if (link.hash === "#" + page) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

window.addEventListener("hashchange", showPage);
showPage();
