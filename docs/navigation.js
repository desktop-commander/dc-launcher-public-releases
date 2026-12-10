const navigation = document.querySelector(".site-header");
const toggle = navigation.querySelector(".nav-toggle");
const menus = navigation.querySelectorAll(".nav-group");

function closeMenus() {
  menus.forEach((menu) => { menu.open = false; });
}

toggle.hidden = false;
toggle.addEventListener("click", () => {
  const opening = toggle.getAttribute("aria-expanded") === "false";
  toggle.setAttribute("aria-expanded", String(opening));
  if (!opening) closeMenus();
});

document.addEventListener("pointerdown", (event) => {
  if (event.target.closest(".nav-group")) return;
  closeMenus();
  if (!navigation.contains(event.target)) toggle.setAttribute("aria-expanded", "false");
});

navigation.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  const openMenu = navigation.querySelector(".nav-group[open]");
  if (openMenu) {
    openMenu.open = false;
    openMenu.querySelector("summary").focus();
  } else if (getComputedStyle(toggle).display !== "none" && toggle.getAttribute("aria-expanded") === "true") {
    toggle.setAttribute("aria-expanded", "false");
    toggle.focus();
  }
});
