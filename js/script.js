// SELECT ELEMENTS
const pages = document.querySelectorAll(".page");
const links = document.querySelectorAll(".main-nav a");
const menu = document.querySelector(".main-nav");
const menuBtn = document.querySelector(".menu-toggle");
const themeBtn = document.querySelector(".theme-toggle");

// CHANGE PAGES
function showPage() {
  const page = location.hash.slice(1) || "home";

  pages.forEach(section => {
    section.classList.toggle("active", section.id === page);
  });

  links.forEach(link => {
    link.classList.toggle("active", link.hash === "#" + page);
  });

  menu.classList.remove("show");
  menuBtn.setAttribute("aria-expanded", "false");
  menuBtn.textContent = "☰";
}

window.addEventListener("hashchange", showPage);
showPage();

// MOBILE MENU
menuBtn.addEventListener("click", () => {
  const open = menu.classList.toggle("show");

  menuBtn.textContent = open ? "✕" : "☰";
  menuBtn.setAttribute("aria-expanded", open);
});

// DARK AND LIGHT THEME
themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("light-theme");
});

// PROJECT FILTER
document.querySelectorAll(".filter").forEach(button => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    document.querySelectorAll(".filter").forEach(btn => {
      btn.classList.toggle("active", btn === button);
    });

    document.querySelectorAll(".project-card").forEach(card => {
      card.hidden = filter !== "all" &&
                    card.dataset.category !== filter;
    });
  });
});

// CONTACT FORM
document.querySelector("#contact-form").addEventListener("submit", event => {
  event.preventDefault();

  document.querySelector("#form-status").textContent =
    "Thank you! Your form is complete.";

  event.target.reset();
});

// AUTOMATIC YEAR
document.querySelector("#year").textContent =
  new Date().getFullYear();