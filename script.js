document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector(".logohead, .header-content");

  if (!header) {
    console.error("En-tête introuvable : ajoute .logohead ou .header-content.");
    return;
  }

  const navigation = header.querySelector("nav");

  if (!navigation) {
    console.error("Navigation introuvable dans l'en-tête.");
    return;
  }

  const menuButton = document.createElement("button");
  menuButton.className = "menu-toggle";
  menuButton.type = "button";
  menuButton.textContent = "☰ Menu";
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Ouvrir le menu");

  const themeButton = document.createElement("button");
  themeButton.className = "theme-toggle";
  themeButton.type = "button";

  header.insertBefore(menuButton, navigation);
  header.insertBefore(themeButton, navigation);

  function fermerMenu() {
    navigation.classList.remove("is-open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Ouvrir le menu");
    menuButton.textContent = "☰ Menu";
  }

  menuButton.addEventListener("click", () => {
    const menuOuvert = navigation.classList.toggle("is-open");

    menuButton.setAttribute("aria-expanded", String(menuOuvert));
    menuButton.setAttribute(
      "aria-label",
      menuOuvert ? "Fermer le menu" : "Ouvrir le menu",
    );
    menuButton.textContent = menuOuvert ? "✕ Fermer" : "☰ Menu";
  });

  navigation.querySelectorAll("a").forEach((lien) => {
    lien.addEventListener("click", fermerMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      fermerMenu();
    }
  });

  function appliquerTheme(theme) {
    const sombre = theme === "dark";

    document.body.classList.toggle("dark-theme", sombre);
    themeButton.textContent = sombre ? "☀️ Clair" : "🌙 Sombre";
    themeButton.setAttribute(
      "aria-label",
      sombre ? "Activer le thème clair" : "Activer le thème sombre",
    );

    try {
      localStorage.setItem("theme-yaris", theme);
    } catch (error) {}
  }

  let themeEnregistre = "light";

  try {
    themeEnregistre = localStorage.getItem("theme-yaris") || "light";
  } catch (error) {}

  appliquerTheme(themeEnregistre);

  themeButton.addEventListener("click", () => {
    const themeActuel = document.body.classList.contains("dark-theme")
      ? "dark"
      : "light";

    appliquerTheme(themeActuel === "dark" ? "light" : "dark");
  });
});
