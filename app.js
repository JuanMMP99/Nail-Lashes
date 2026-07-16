document.addEventListener("DOMContentLoaded", () => {
  renderNavbar();
  renderHeroAndSections();
  renderServices();
  renderFAQs();
  renderContact();
  setupWhatsAppWidget();
  setupScrollAnimations();
});

function getWhatsAppUrl(msg = "") {
  const baseText = msg || `Hola, me interesa agendar un espacio exclusivo en el Loft.`;
  return `https://wa.me/${CONFIG.business.phone}?text=${encodeURIComponent(baseText)}`;
}

function renderNavbar() {
  document.getElementById("brand-logo").innerText = CONFIG.navbar.brand;
  const links = document.getElementById("navbar-links");
  links.innerHTML = CONFIG.navbar.links.map(link => `
    <li class="nav-item">
      <a class="nav-link px-3" href="${link.url}">${link.name}</a>
    </li>
  `).join('');

  const navCta = document.getElementById("nav-cta");
  navCta.innerText = CONFIG.navbar.ctaText;
  navCta.href = getWhatsAppUrl("Hola, me encantaría agendar una cita para consentirme hoy mismo.");
}

function renderHeroAndSections() {
  document.getElementById("hero-title").innerText = CONFIG.hero.title;
  document.getElementById("hero-subtitle").innerText = CONFIG.hero.subtitle;
  document.getElementById("hero-img").src = CONFIG.hero.image;
  
  const cta1 = document.getElementById("hero-cta-1");
  cta1.innerText = CONFIG.hero.ctaText1;
  cta1.href = getWhatsAppUrl("Hola, vengo de ver su sitio web y me gustaría reservar una cita general.");

  document.getElementById("split-title").innerText = CONFIG.splitBanner.title;
  document.getElementById("split-subtitle").innerText = CONFIG.splitBanner.subtitle;
  document.getElementById("split-img").src = CONFIG.splitBanner.image;
  const splitCtaLashes = document.getElementById("split-cta-lashes");
  splitCtaLashes.href = getWhatsAppUrl("Hola, me interesa agendar un diseño de *Pestañas Premium*.");

  document.getElementById("split-title-nails").innerText = CONFIG.splitBannerNails.title;
  document.getElementById("split-subtitle-nails").innerText = CONFIG.splitBannerNails.subtitle;
  document.getElementById("split-img-nails").src = CONFIG.splitBannerNails.image;
  const splitCtaNails = document.getElementById("split-cta-nails");
  splitCtaNails.href = getWhatsAppUrl("Hola, me gustaría reservar un espacio para un diseño de *Uñas Esculturales*.");
}

function renderServices() {
  document.getElementById("services-subtitle").innerText = CONFIG.services.subtitle;
  const grid = document.getElementById("services-grid");
  
  grid.innerHTML = CONFIG.services.items.map((service, index) => {
    const delayClass = `delay-${(index % 4) + 1}`;
    
    return `
      <div class="col-sm-6 col-xl-3 animate-box fade-in-up ${delayClass}">
        <div class="card loft-menu-card p-0 h-100 border-0 rounded-0 text-start d-flex flex-column justify-content-between">
          <div>
            <!-- Contenedor dinámico listo para las fotos de servicios -->
            <div class="service-img-container">
              <img src="${service.image || '/img/placeholder-service.jpg'}" alt="${service.name}" class="service-card-img">
            </div>
            <div class="px-3 pb-2">
              <span class="menu-category tracking-widest d-block mb-2">— ${service.category}</span>
              <h4 class="menu-name mb-3">${service.name}</h4>
              <p class="text-muted small lh-lg mb-4">${service.desc}</p>
            </div>
          </div>
          <div class="px-3 pb-4">
            <div class="d-flex justify-content-between align-items-center pt-3 border-top border-light-subtle">
              <span class="menu-price">${service.price}</span>
              <a href="${getWhatsAppUrl(service.waMessage)}" target="_blank" class="text-dark text-uppercase tracking-wider small fw-bold text-decoration-none">
                AGENDAR <i class="bi bi-whatsapp ms-1 text-success"></i>
              </a>
            </div>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

function renderFAQs() {
  const accordion = document.getElementById("faqAccordion");
  accordion.innerHTML = CONFIG.faqs.map((faq, index) => `
    <div class="accordion-item border-0">
      <h3 class="accordion-header">
        <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse${index}">
          ${faq.question}
        </button>
      </h3>
      <div id="collapse${index}" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
        <div class="accordion-body">
          ${faq.answer}
        </div>
      </div>
    </div>
  `).join('');
}

function renderContact() {
  document.getElementById("contact-address").innerText = CONFIG.business.address;
  document.getElementById("contact-phone").innerText = CONFIG.business.phone;
  document.getElementById("contact-schedule").innerText = CONFIG.business.schedule;
  document.getElementById("footer-brand").innerText = CONFIG.navbar.brand;
  document.getElementById("year").innerText = new Date().getFullYear();
  document.getElementById("contact-map").src = CONFIG.business.mapIframe;

  const socials = document.getElementById("footer-socials");
  socials.innerHTML = `
    <a href="${CONFIG.business.socials.facebook}" target="_blank" class="text-secondary fs-5"><i class="bi bi-facebook"></i></a>
    <a href="${CONFIG.business.socials.instagram}" target="_blank" class="text-secondary fs-5"><i class="bi bi-instagram"></i></a>
  `;
}

function setupWhatsAppWidget() {
  const trigger = document.getElementById("wa-trigger");
  const popup = document.getElementById("wa-popup");
  const close = document.getElementById("close-popup");
  const cta = document.getElementById("wa-widget-btn");

  document.getElementById("wa-title-business").innerText = CONFIG.business.name;

  trigger.addEventListener("click", (e) => {
    e.stopPropagation();
    popup.classList.toggle("show");
  });

  close.addEventListener("click", (e) => {
    e.stopPropagation();
    popup.classList.remove("show");
  });

  document.addEventListener("click", () => popup.classList.remove("show"));
  popup.addEventListener("click", (e) => e.stopPropagation());

  cta.href = getWhatsAppUrl("Hola, deseo consultar los horarios disponibles para agendar una sesión personalizada.");

  setTimeout(() => {
    if (!popup.classList.contains("show")) popup.classList.add("show");
  }, 5000);
}

function setupScrollAnimations() {
  const animatableElements = document.querySelectorAll(".animate-box");

  const observerOptions = {
    root: null,
    rootMargin: "0px 0px -10% 0px",
    threshold: 0.1
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  animatableElements.forEach(element => {
    observer.observe(element);
  });
}