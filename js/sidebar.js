const menuToggle = document.getElementById("menuToggle");
const sideMenu = document.getElementById("sideMenu");
const menuClose = document.getElementById("menuClose");
const menuOverlay = document.getElementById("menuOverlay");

function openSideMenu() {
  sideMenu.classList.add("active");
  menuOverlay.classList.add("active");
  document.body.classList.add("menu-open");
  sideMenu.setAttribute("aria-hidden", "false");
  menuToggle.setAttribute("aria-expanded", "true");
}

function closeSideMenu() {
  sideMenu.classList.remove("active");
  menuOverlay.classList.remove("active");
  document.body.classList.remove("menu-open");
  sideMenu.setAttribute("aria-hidden", "true");
  menuToggle.setAttribute("aria-expanded", "false");
}

menuToggle.addEventListener("click", openSideMenu);
menuClose.addEventListener("click", closeSideMenu);
menuOverlay.addEventListener("click", closeSideMenu);

document.addEventListener("keydown", function(event) {
  if (event.key === "Escape") {
    closeSideMenu();
  }
});

sideMenu.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", closeSideMenu);
});
