document.addEventListener("DOMContentLoaded", () => {
  const root = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const STORAGE_KEY = "aurora-theme";

  function applyTheme(theme) {
    if (theme === "light") {
      root.setAttribute("data-theme", "light");
      if (themeToggle) {
        themeToggle.setAttribute("aria-label", "Switch to dark mode");
      }
    } else {
      root.removeAttribute("data-theme");
      if (themeToggle) {
        themeToggle.setAttribute("aria-label", "Switch to light mode");
      }
    }
  }

  const savedTheme = localStorage.getItem(STORAGE_KEY) || "dark";
  applyTheme(savedTheme);

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const isLight = root.getAttribute("data-theme") === "light";
      const nextTheme = isLight ? "dark" : "light";
      localStorage.setItem(STORAGE_KEY, nextTheme);
      applyTheme(nextTheme);
    });
  }

  const menuToggle = document.getElementById("menuToggle");
  const navDrawer = document.getElementById("navDrawer");
  const navBackdrop = document.getElementById("navBackdrop");

  if (!menuToggle || !navDrawer || !navBackdrop) return;

  const navLinks = navDrawer.querySelectorAll(".nav-link");

  function setMenuState(open) {
    navDrawer.classList.toggle("is-open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    navBackdrop.hidden = !open;
  }

  menuToggle.addEventListener("click", () => {
    const isOpen = navDrawer.classList.contains("is-open");
    setMenuState(!isOpen);
  });

  navBackdrop.addEventListener("click", () => {
    setMenuState(false);
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      setMenuState(false);
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navDrawer.classList.contains("is-open")) {
      setMenuState(false);
    }
  });
});

// lo de abajo es para la musica
// que se pare y se reproduzca manualmente gigigigi

const musicToggle = document.getElementById("musicToggle");
const musicIcon = document.getElementById("musicIcon");
const bgMusic = document.getElementById("bgMusic");

const PLAY_ICON = '<polygon points="6,4 20,12 6,20"></polygon>';
const PAUSE_ICON = '<rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect>';

if (musicToggle && bgMusic) {
  musicToggle.addEventListener("click", async () => {
    try {
      if (bgMusic.paused) {
        await bgMusic.play();
        musicToggle.setAttribute("aria-pressed", "true");
        musicToggle.setAttribute("aria-label", "Pause background music");
        if (musicIcon) musicIcon.innerHTML = PAUSE_ICON;
      } else {
        bgMusic.pause();
        musicToggle.setAttribute("aria-pressed", "false");
        musicToggle.setAttribute("aria-label", "Play background music");
        if (musicIcon) musicIcon.innerHTML = PLAY_ICON;
      }
    } catch (error) {
      console.error("Error reproducing audio:", error);
    }
  });
}