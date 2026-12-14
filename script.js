// O português já está no HTML. Aqui ficam só as traduções.
const translations = {
  en: {
    title: "Lucas Azevedo | Portfolio",
    language: "Language",
    "about-title": "About me",
    about:
      "I build for the web with HTML, CSS and JavaScript. Here are some projects I made while studying with The Odin Project.",
    "work-title": "My work",
    "contact-title": "Contact me",
    contact: "Want to talk? Send me an email.",
    code: "{project} source code",
    demo: "Open {project}",
    battleship:
      "Battleship against the computer, playable with mouse, touch or keyboard.",
    "weather-app":
      "Current weather and a 7-day forecast for any city, in °C or °F.",
    "to-do-list":
      "Tasks grouped by project, with priorities and due dates, saved in the browser.",
    "restaurant-page":
      "A restaurant site with tabs and an interface generated in JavaScript.",
    "admin-dashboard": "A full-page admin dashboard built with CSS Grid.",
    library: "A book catalog where you add, remove and mark books as read.",
    "hero-image":
      "Person wearing headphones, seen from behind, facing a monitor, drawn with lines of code",
    "contact-image": "Envelope with a notification, drawn with lines of code",
    "battleship-image": "Battleship game board with pixel art ships",
    "weather-app-image": "Weather App showing the forecast for Los Angeles",
    "to-do-list-image": "To-Do List showing tasks from the Work project",
    "restaurant-page-image": "Home page of the Hoplon restaurant",
    "admin-dashboard-image":
      "Dashboard with a side menu, projects and announcements",
    "library-image": "Library with five books added",
  },
  es: {
    title: "Lucas Azevedo | Portafolio",
    language: "Idioma",
    "about-title": "Sobre mí",
    about:
      "Desarrollo para la web con HTML, CSS y JavaScript. Aquí hay algunos proyectos que hice estudiando con The Odin Project.",
    "work-title": "Mis proyectos",
    "contact-title": "Contacto",
    contact: "¿Quieres conversar? Envíame un correo.",
    code: "Código de {project}",
    demo: "Abrir {project}",
    battleship:
      "Batalla naval contra la computadora, con ratón, pantalla táctil o teclado.",
    "weather-app":
      "Clima actual y pronóstico de 7 días para cualquier ciudad, en °C o °F.",
    "to-do-list":
      "Tareas separadas por proyecto, con prioridad y fecha límite, guardadas en el navegador.",
    "restaurant-page":
      "Sitio de restaurante con pestañas e interfaz generada en JavaScript.",
    "admin-dashboard":
      "Panel de administración de página completa, hecho con CSS Grid.",
    library:
      "Catálogo de libros para agregar, eliminar y marcar los que ya leíste.",
    "hero-image":
      "Persona con auriculares, de espaldas, frente a un monitor, dibujada con líneas de código",
    "contact-image":
      "Sobre con una notificación, dibujado con líneas de código",
    "battleship-image": "Tablero del juego Battleship con barcos en pixel art",
    "weather-app-image": "Weather App con el pronóstico de Los Ángeles",
    "to-do-list-image": "To-Do List con tareas del proyecto Work",
    "restaurant-page-image": "Página de inicio del restaurante Hoplon",
    "admin-dashboard-image": "Panel con menú lateral, proyectos y avisos",
    "library-image": "Library con cinco libros agregados",
  },
};

const htmlLang = { pt: "pt-BR", en: "en", es: "es" };
const languages = document.querySelector(".languages");
const buttons = languages.querySelectorAll("button");

// Guarda o texto original de cada elemento para poder voltar ao português.
const items = [
  ...collect("data-i18n", "textContent"),
  ...collect("data-i18n-alt", "alt"),
  ...collect("data-i18n-label", "ariaLabel"),
];

function collect(attribute, property) {
  return [...document.querySelectorAll(`[${attribute}]`)].map((element) => ({
    element,
    property,
    key: element.getAttribute(attribute),
    original: element[property],
  }));
}

function setLanguage(lang) {
  items.forEach(({ element, property, key, original }) => {
    element[property] =
      lang === "pt"
        ? original
        : translations[lang][key].replace("{project}", element.dataset.project);
  });

  document.documentElement.lang = htmlLang[lang];
  buttons.forEach((button) => {
    button.ariaPressed = String(button.dataset.lang === lang);
  });
}

function getInitialLanguage() {
  const saved = localStorage.getItem("language");
  if (saved in htmlLang) return saved;

  const preferred = navigator.language.slice(0, 2);
  return preferred in htmlLang ? preferred : "en";
}

languages.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  setLanguage(button.dataset.lang);
  localStorage.setItem("language", button.dataset.lang);
});

setLanguage(getInitialLanguage());
languages.hidden = false;
