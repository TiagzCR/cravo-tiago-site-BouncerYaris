const header = document.querySelector(".header-content, .logohead");

const nav = header?.querySelector(".navigation, nav");

const burger = document.createElement("button");
burger.className = "menu-toggle";
burger.textContent = "Menu";

const theme = document.createElement("button");
theme.className = "theme-toggle";
theme.textContent = "Sombre";

header.insertBefore(burger, nav);
header.insertBefore(theme, nav);

burger.onclick = () => nav.classList.toggle("is-open");

theme.onclick = () => {
  document.body.classList.toggle("dark-theme");
  theme.textContent = document.body.classList.contains("dark-theme")
    ? "Clair"
    : "Sombre";
};

theme.onclick = () => {
  document.body.classList.toggle("dark-theme");
  localStorage.setItem(
    "theme-yaris",
    document.body.classList.contains("dark-theme") ? "dark" : "light",
  );
};

if (localStorage.getItem("theme-yaris") === "dark")
  document.body.classList.add("dark-theme");

if (document.querySelector(".swiper") && typeof Swiper !== "undefined") {
  const swiper = new Swiper(".swiper", {
    effect: "fade",
    speed: 700,
    loop: true,
    pagination: { el: ".swiper-pagination", clickable: true },
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
    keyboard: { enabled: true },
  });
}
