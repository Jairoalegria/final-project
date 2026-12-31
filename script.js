function openMenu() {
  document.body.classList.add("menu--open");
  const menu = document.querySelector(".menu");
  const menuButton = document.querySelector(".btn__menu");
  if (menu) menu.setAttribute("aria-hidden", "false");
  if (menuButton) menuButton.setAttribute("aria-expanded", "true");
}

function closeMenu() {
  document.body.classList.remove("menu--open");
  const menu = document.querySelector(".menu");
  const menuButton = document.querySelector(".btn__menu");
  if (menu) menu.setAttribute("aria-hidden", "true");
  if (menuButton) menuButton.setAttribute("aria-expanded", "false");
}

const translations = {
  "About": "Acerca de",
  "Blog": "Blog",
  "Pricing": "Precios",
  "Contact Us": "Contáctanos",
  "Login": "Iniciar sesión",
  "Log In": "Iniciar sesión",
  "Sign Up": "Registrarse",
  "Beautiful React Templates": "Hermosas plantillas de React",
  "for you.": "para ti.",
  "Our templates are easy to setup, understand and customize. Fully modular components with a variety of pages and components.":
    "Nuestras plantillas son fáciles de configurar, entender y personalizar. Componentes totalmente modulares con una variedad de páginas y componentes.",
  "Get Started": "Comenzar",
  "YOUR TRUSTED CUSTOMERS": "NUESTROS CLIENTES CONFIABLES",
  "OUR TRUSTED CUSTOMERS": "NUESTROS CLIENTES CONFIABLES",
  "Your E-mail Address": "Tu dirección de correo",
  "FEATURES": "CARACTERÍSTICAS",
  "We Have Amazing": "Tenemos un",
  "Service.": "servicio increíble.",
  "Everything you need to launch a professional web presence, with thoughtful components that are simple to use and easy to tailor.":
    "Todo lo que necesitas para lanzar una presencia web profesional, con componentes bien pensados que son fáciles de usar y adaptar.",
  "Secure": "Seguro",
  "Built-in safeguards and best practices protect your customer data and keep every interaction secure.":
    "Las protecciones integradas y las mejores prácticas protegen los datos de tus clientes y mantienen segura cada interacción.",
  "24/7 Support": "Soporte 24/7",
  "Get help whenever you need it from a responsive support team that understands your project.":
    "Obtén ayuda cuando la necesites de un equipo de soporte atento que entiende tu proyecto.",
  "Customizable": "Personalizable",
  "Adjust colors, content, and layouts to match your brand without rebuilding the entire page.":
    "Ajusta colores, contenido y diseños para que coincidan con tu marca sin reconstruir toda la página.",
  "Reliable": "Confiable",
  "Rely on stable components that are tested for real-world content and consistent results.":
    "Confía en componentes estables probados con contenido real para obtener resultados consistentes.",
  "Fast": "Rápido",
  "Launch quickly with lightweight pages and reusable blocks designed for excellent performance.":
    "Lanza rápidamente con páginas ligeras y bloques reutilizables diseñados para un rendimiento excelente.",
  "Easy": "Fácil",
  "Clear structure and straightforward setup make every template approachable for beginners and efficient for experts.":
    "Una estructura clara y una configuración sencilla hacen que cada plantilla sea accesible para principiantes y eficiente para expertos.",
  "QUALITY WORK": "TRABAJO DE CALIDAD",
  "Designed & Developed by": "Diseñado y desarrollado por",
  "Professionals.": "profesionales.",
  "Every template is built with clean code, responsive layouts, and the details that help your product look polished on every screen.":
    "Cada plantilla está creada con código limpio, diseños adaptables y detalles que hacen que tu producto se vea pulido en cualquier pantalla.",
  "Learn More": "Más información",
  "STEPS": "PASOS",
  "Easy to": "Fácil de",
  "Get Started.": "comenzar.",
  "Register": "Registrarse",
  "Create an account with us using Google or Facebook.":
    "Crea una cuenta con nosotros usando Google o Facebook.",
  "Download": "Descargar",
  "Browse and Download the template that you like from the marketplace.":
    "Busca y descarga la plantilla que prefieras desde el mercado.",
  "Run": "Ejecutar",
  "Follow the instructions to setup and customize the template to your needs.":
    "Sigue las instrucciones para configurar y personalizar la plantilla según tus necesidades.",
  "VALUES": "VALORES",
  "We Always Abide by Our": "Siempre cumplimos nuestros",
  "Principles.": "principios.",
  "We combine considered design with dependable implementation to help teams create better digital experiences without unnecessary complexity.":
    "Combinamos un diseño cuidadoso con una implementación confiable para ayudar a los equipos a crear mejores experiencias digitales sin complejidad innecesaria.",
  "Affordable": "Asequible",
  "We promise to offer you the best rate we can - at par with the industry standard.":
    "Prometemos ofrecerte la mejor tarifa posible, a la par con el estándar del sector.",
  "Professionalism": "Profesionalismo",
  "We assure you that our templates are designed and created by professional designers.":
    "Te aseguramos que nuestras plantillas están diseñadas y creadas por diseñadores profesionales.",
  "Pricing": "Precios",
  "Reasonable & Flexible": "Planes razonables y flexibles",
  "Plans": "Planes",
  "Flexible plans for every stage, from a first landing page to a complete library of pages for a growing organization.":
    "Planes flexibles para cada etapa, desde una primera página de inicio hasta una biblioteca completa para una organización en crecimiento.",
  "PERSONAL": "PERSONAL",
  "BUSINESS": "NEGOCIOS",
  "ENTERPRISE": "EMPRESAS",
  "MONTHLY": "MENSUAL",
  "For Individuals": "Para particulares",
  "For Small Businesses": "Para pequeñas empresas",
  "For Large Companies": "Para grandes empresas",
  "30 Templates": "30 plantillas",
  "7 Landing Pages": "7 páginas de inicio",
  "12 Internal Pages": "12 páginas internas",
  "Basic Assistance": "Asistencia básica",
  "60 Templates": "60 plantillas",
  "15 Landing Pages": "15 páginas de inicio",
  "22 Internal Pages": "22 páginas internas",
  "Priority Assistance": "Asistencia prioritaria",
  "90 Templates": "90 plantillas",
  "27 Landing Pages": "27 páginas de inicio",
  "37 Internal Pages": "37 páginas internas",
  "Personal Assistance": "Asistencia personalizada",
  "buy now": "comprar ahora",
  "testimonials": "testimonios",
  "Our Clients": "Nuestros clientes",
  "Love Us.": "nos aman.",
  "Teams trust Treact because we make it simple to launch quickly, stay consistent, and give every customer a polished experience.":
    "Los equipos confían en Treact porque hacemos sencillo lanzar rápidamente, mantener la consistencia y ofrecer a cada cliente una experiencia pulida.",
  "Amazing User Experience": "Experiencia de usuario increíble",
  "Treact helped our team ship a polished marketing site in days, not weeks. The components feel consistent, flexible, and easy for every team member to work with.":
    "Treact ayudó a nuestro equipo a lanzar un sitio de marketing pulido en días, no en semanas. Los componentes se sienten consistentes, flexibles y fáciles de usar para todo el equipo.",
  "Director, Delos Inc.": "Directora, Delos Inc.",
  "Developers all over the world are happily using Treact.":
    "Desarrolladores de todo el mundo usan Treact con satisfacción.",
  "MAIN": "PRINCIPAL",
  "FAQs": "Preguntas frecuentes",
  "Support": "Soporte",
  "About Us": "Sobre nosotros",
  "PRODUCT": "PRODUCTO",
  "Personal": "Personal",
  "Business": "Negocios",
  "Team": "Equipo",
  "PRESS": "PRENSA",
  "Logos": "Logotipos",
  "Events": "Eventos",
  "Stories": "Historias",
  "Office": "Oficina",
  "TEAM": "EQUIPO",
  "Career": "Carreras",
  "Founders": "Fundadores",
  "Culture": "Cultura",
  "Onboarding": "Integración",
  "LEGAL": "LEGAL",
  "GDPR": "RGPD",
  "Privacy Policy": "Política de privacidad",
  "Terms of Service": "Términos del servicio",
  "Disclaimer": "Aviso legal",
  "Treact Inc.": "Treact Inc.",
  "© 2018 Treact Inc. All Rights Reserved.": "© 2018 Treact Inc. Todos los derechos reservados.",
  "You're on the list!": "¡Ya estás en la lista!"
};

const reverseTranslations = Object.fromEntries(
  Object.entries(translations).map(([english, spanish]) => [spanish, english])
);

function setPageLanguage(language) {
  const toSpanish = language === "es";
  const dictionary = toSpanish ? translations : reverseTranslations;

  document.documentElement.lang = language;
  document.title = toSpanish
    ? "Treact - Hermosas plantillas de React"
    : "Treact - Beautiful React Templates";

  const textWalker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const textNodes = [];
  while (textWalker.nextNode()) textNodes.push(textWalker.currentNode);

  textNodes.forEach((node) => {
    const original = node.textContent.trim();
    if (dictionary[original]) {
      const leading = node.textContent.match(/^\s*/)?.[0] || "";
      const trailing = node.textContent.match(/\s*$/)?.[0] || "";
      node.textContent = `${leading}${dictionary[original]}${trailing}`;
    }
  });

  const emailInput = document.querySelector(".header__email--input");
  if (emailInput) {
    emailInput.placeholder = toSpanish ? "Tu dirección de correo" : "Your E-mail Address";
  }

  document.querySelectorAll(".translate__button").forEach((button) => {
    button.textContent = toSpanish ? "EN" : "ES";
    button.setAttribute(
      "aria-label",
      toSpanish ? "Translate page to English" : "Translate page to Spanish"
    );
  });

  localStorage.setItem("treact-language", language);
}

document.addEventListener("DOMContentLoaded", () => {
  const savedLanguage = localStorage.getItem("treact-language") === "es" ? "es" : "en";
  if (savedLanguage === "es") setPageLanguage("es");

  document.querySelectorAll(".translate__button").forEach((button) => {
    button.addEventListener("click", () => {
      const nextLanguage = document.documentElement.lang === "es" ? "en" : "es";
      setPageLanguage(nextLanguage);
      if (button.classList.contains("menu__translate")) closeMenu();
    });
  });

  document.querySelectorAll(".menu__link").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 1024) closeMenu();
  });

  const emailInput = document.querySelector(".header__email--input");
  const emailButton = document.querySelector(".header__email--btn");
  emailButton?.addEventListener("click", () => {
    if (!emailInput) return;
    emailInput.setCustomValidity("");
    if (!emailInput.checkValidity()) {
      emailInput.reportValidity();
      return;
    }
    emailButton.textContent =
      document.documentElement.lang === "es" ? "¡Ya estás en la lista!" : "You're on the list!";
    emailButton.disabled = true;
    emailInput.disabled = true;
  });
});