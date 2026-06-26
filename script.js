const navButton = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");

if (navButton && navLinks) {
  navButton.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    navButton.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.addEventListener("click", (event) => {
    const target = event.target;
    if (target instanceof HTMLAnchorElement) {
      navLinks.classList.remove("open");
      navButton.setAttribute("aria-expanded", "false");
    }
  });
}
