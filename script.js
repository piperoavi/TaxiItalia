/* ============================================================
   TAXI ITALIA — SCRIPT
   Sections: 1) translations  2) language switching
             3) navbar behaviour  4) lightbox  5) reservation form
   ============================================================ */

(function () {
  "use strict";

  /* ---------------------------------------------------------
     1) TRANSLATIONS
     Every visible string lives here. Add a new language by
     adding a new top-level key and wiring a button in the HTML.
  --------------------------------------------------------- */
  const translations = {
    sq: {
      nav: { home: "Kreu", services: "Sherbimet", prices: "Çmimet", gallery: "Galeria", contact: "Kontakt" },
      hero: {
        eyebrow: "Taxi Privat — Tiranë &amp; Rrethina",
        subtitle: "Transport taksi i sigurt, komod dhe i besueshëm — 24 orë në ditë, çdo ditë.",
        ctaCall: "Telefono Tani",
        ctaWa: "WhatsApp",
        badge1: "Shërbim 24/7",
        badge2: "Transfer Aeroporti",
        badge3: "Makinë Komode",
        badge4: "Udhëtim i Sigurt",
        waText: "Përshëndetje, dua të rezervoj një taxi"
      },
      about: {
        eyebrow: "Rreth Nesh",
        title: "Pse Taxi Italia",
        text: "Taxi Italia ofron transport të sigurt, komod dhe të pikëtë për udhëtime brenda qytetit, transferta aeroporti, dhe udhëtime jashtë qytetit.",
        text2: "Rezervo direkt me telefon ose WhatsApp dhe nisemi menjëherë — pa pritje, pa ndërlikime.",
        stat1: "Në dispozicion",
        stat2: "Udhëtim i sigurt",
        stat3: "Shërbim premium",
        cta: "Telefono për rezervim"
      },
      services: {
        eyebrow: "Sherbimet",
        title: "Shërbimet Tona",
        s1: { title: "Taxi në Qytet", desc: "Udhëtime të shpejta e komode brenda qytetit, në çdo orë të ditës." },
        s2: { title: "Transfer Aeroporti", desc: "Të marrim në kohë për fluturimin tuaj — pa stres, pa vonesa." },
        s3: { title: "Udhëtime Jashtë Qytetit", desc: "Për pushime, takime apo vizita — udhëtojmë kudo ju dëshironi." },
        s4: { title: "Rezervime Private", desc: "Shërbim ekskluziv për evente, biznese dhe udhëtime të planifikuara." }
      },
      prices: {
        eyebrow: "Çmimet",
        title: "Lista e Çmimeve",
        note: "Çmimet janë në EUR. Për konfirmim apo destinacione të tjera, na kontaktoni direkt.",
        zoom: "Kliko për ta zmadhuar"
      },
      gallery: { eyebrow: "Galeria", title: "Makina Jonë" },
      contact: {
        eyebrow: "Kontakt",
        title: "Na Kontaktoni",
        subtitle: "Rezervo tani me një telefonatë apo mesazh",
        phoneLabel: "Na telefononi",
        callBtn: "Telefono Taxi Italia",
        waBtn: "Mesazh në WhatsApp"
      },
      form: {
        name: "Emri",
        pickup: "Vendndodhja e Marrjes",
        dest: "Destinacioni",
        message: "Mesazhi (opsionale)",
        submit: "Dërgo në WhatsApp",
        template: "Përshëndetje Taxi Italia, jam {name}. Dua një taxi nga {pickup} për në {destination}. Mesazhi: {message}",
        alertFill: "Të lutem plotëso emrin, vendndodhjen e marrjes dhe destinacionin."
      },
      footer: {
        tagline: "Udhëtoni të qetë, ne kujdesemi për ju.",
        copy: "© 2026 Taxi Italia. Të gjitha të drejtat e rezervuara."
      }
    },

    it: {
      nav: { home: "Home", services: "Servizi", prices: "Listino", gallery: "Galleria", contact: "Contatti" },
      hero: {
        eyebrow: "Taxi Privato — Tirana &amp; Dintorni",
        subtitle: "Trasporto taxi sicuro, comodo e affidabile — 24 ore su 24, ogni giorno.",
        ctaCall: "Chiama Ora",
        ctaWa: "WhatsApp",
        badge1: "Servizio 24/7",
        badge2: "Transfer Aeroporto",
        badge3: "Auto Comoda",
        badge4: "Viaggio Sicuro",
        waText: "Ciao, vorrei prenotare un taxi"
      },
      about: {
        eyebrow: "Chi Siamo",
        title: "Perché Taxi Italia",
        text: "Taxi Italia offre un trasporto sicuro, comodo e puntuale per spostamenti in città, transfer aeroportuali e viaggi fuori città.",
        text2: "Prenota direttamente per telefono o WhatsApp e partiamo subito — senza attese, senza complicazioni.",
        stat1: "Sempre disponibili",
        stat2: "Viaggio sicuro",
        stat3: "Servizio premium",
        cta: "Chiama per prenotare"
      },
      services: {
        eyebrow: "Servizi",
        title: "I Nostri Servizi",
        s1: { title: "Taxi in Città", desc: "Spostamenti rapidi e comodi in città, a qualsiasi ora del giorno." },
        s2: { title: "Transfer Aeroporto", desc: "Puntuali per il tuo volo — senza stress, senza ritardi." },
        s3: { title: "Viaggi Fuori Città", desc: "Per vacanze, incontri o visite — andiamo dove desideri." },
        s4: { title: "Prenotazioni Private", desc: "Servizio esclusivo per eventi, aziende e viaggi pianificati." }
      },
      prices: {
        eyebrow: "Listino",
        title: "Listino Prezzi",
        note: "I prezzi sono in EUR. Per conferme o altre destinazioni, contattaci direttamente.",
        zoom: "Clicca per ingrandire"
      },
      gallery: { eyebrow: "Galleria", title: "La Nostra Auto" },
      contact: {
        eyebrow: "Contatti",
        title: "Contattaci",
        subtitle: "Prenota ora con una chiamata o un messaggio",
        phoneLabel: "Chiamaci",
        callBtn: "Chiama Taxi Italia",
        waBtn: "Messaggio su WhatsApp"
      },
      form: {
        name: "Nome",
        pickup: "Luogo di Ritiro",
        dest: "Destinazione",
        message: "Messaggio (opzionale)",
        submit: "Invia su WhatsApp",
        template: "Ciao Taxi Italia, sono {name}. Vorrei un taxi da {pickup} a {destination}. Messaggio: {message}",
        alertFill: "Per favore compila nome, luogo di ritiro e destinazione."
      },
      footer: {
        tagline: "Viaggia tranquillo, noi ci prendiamo cura di te.",
        copy: "© 2026 Taxi Italia. Tutti i diritti riservati."
      }
    },

    en: {
      nav: { home: "Home", services: "Services", prices: "Price List", gallery: "Gallery", contact: "Contact" },
      hero: {
        eyebrow: "Private Taxi — Tirana &amp; Surroundings",
        subtitle: "Safe, comfortable and reliable taxi transport — 24 hours a day, every day.",
        ctaCall: "Call Now",
        ctaWa: "WhatsApp",
        badge1: "24/7 Service",
        badge2: "Airport Transfers",
        badge3: "Comfortable Car",
        badge4: "Safe Travel",
        waText: "Hello, I'd like to book a taxi"
      },
      about: {
        eyebrow: "About Us",
        title: "Why Taxi Italia",
        text: "Taxi Italia provides safe, comfortable and punctual transport for city rides, airport transfers, and trips outside the city.",
        text2: "Book directly by phone or WhatsApp and we'll be on our way — no waiting, no hassle.",
        stat1: "Available",
        stat2: "Safe travel",
        stat3: "Premium service",
        cta: "Call to book"
      },
      services: {
        eyebrow: "Services",
        title: "Our Services",
        s1: { title: "City Taxi", desc: "Fast, comfortable rides around the city, any time of day." },
        s2: { title: "Airport Transfer", desc: "On time for your flight — no stress, no delays." },
        s3: { title: "Trips Outside the City", desc: "For holidays, meetings or visits — we go wherever you need." },
        s4: { title: "Private Bookings", desc: "Exclusive service for events, businesses and planned travel." }
      },
      prices: {
        eyebrow: "Prices",
        title: "Price List",
        note: "Prices are shown in EUR. For confirmation or other destinations, contact us directly.",
        zoom: "Click to enlarge"
      },
      gallery: { eyebrow: "Gallery", title: "Our Car" },
      contact: {
        eyebrow: "Contact",
        title: "Contact Us",
        subtitle: "Book now with a call or a message",
        phoneLabel: "Call us",
        callBtn: "Call Taxi Italia",
        waBtn: "Message on WhatsApp"
      },
      form: {
        name: "Name",
        pickup: "Pickup Location",
        dest: "Destination",
        message: "Message (optional)",
        submit: "Send via WhatsApp",
        template: "Hello Taxi Italia, I'm {name}. I'd like a taxi from {pickup} to {destination}. Message: {message}",
        alertFill: "Please fill in your name, pickup location and destination."
      },
      footer: {
        tagline: "Travel easy, we take care of you.",
        copy: "© 2026 Taxi Italia. All rights reserved."
      }
    }
  };

  let currentLang = "sq";
  const WA_NUMBER = "355689090125";

  /* ---------------------------------------------------------
     Helper: read a dotted path ("hero.badge1") off an object
  --------------------------------------------------------- */
  function getByPath(obj, path) {
    return path.split(".").reduce((o, k) => (o ? o[k] : undefined), obj);
  }

  /* ---------------------------------------------------------
     2) LANGUAGE SWITCHING
  --------------------------------------------------------- */
  function applyLanguage(lang) {
    if (!translations[lang]) return;
    currentLang = lang;
    document.documentElement.setAttribute("lang", lang);

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const value = getByPath(translations[lang], el.getAttribute("data-i18n"));
      if (typeof value === "string") el.innerHTML = value;
    });

    // Update the language switch buttons' active state
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-lang") === lang);
    });

    // Update WhatsApp links that carry a prefilled, language-specific message
    const heroWaText = encodeURIComponent(translations[lang].hero.waText);
    const heroWaBtn = document.getElementById("heroWaBtn");
    if (heroWaBtn) heroWaBtn.href = `https://wa.me/${WA_NUMBER}?text=${heroWaText}`;

    localStorage && null; // (no localStorage usage — language resets each visit by design)
  }

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.getAttribute("data-lang")));
  });

  /* ---------------------------------------------------------
     3) NAVBAR: scroll shadow, mobile menu, active link, close-on-click
  --------------------------------------------------------- */
  const navbar = document.getElementById("navbar");
  const navToggle = document.getElementById("navToggle");
  const primaryNav = document.getElementById("primaryNav");

  window.addEventListener("scroll", () => {
    navbar.classList.toggle("is-scrolled", window.scrollY > 30);
  });

  navToggle.addEventListener("click", () => {
    const isOpen = primaryNav.classList.toggle("is-open");
    navToggle.classList.toggle("is-open", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  // Close the mobile menu after a link is tapped
  document.querySelectorAll(".nav__link").forEach((link) => {
    link.addEventListener("click", () => {
      primaryNav.classList.remove("is-open");
      navToggle.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });

  /* ---------------------------------------------------------
     4) LIGHTBOX — shared by the gallery grid and the price list
  --------------------------------------------------------- */
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxClose = document.getElementById("lightboxClose");

  function openLightbox(src, alt) {
    lightboxImg.src = src;
    lightboxImg.alt = alt || "";
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  document.querySelectorAll(".gallery__item").forEach((item) => {
    item.addEventListener("click", () => {
      const img = item.querySelector("img");
      openLightbox(item.getAttribute("data-img"), img ? img.alt : "");
    });
  });

  const priceImgTrigger = document.getElementById("priceImgTrigger");
  if (priceImgTrigger) {
    priceImgTrigger.addEventListener("click", () => {
      const img = priceImgTrigger.querySelector("img");
      openLightbox(img.getAttribute("src"), img.alt);
    });
  }

  lightboxClose.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
  });

  /* ---------------------------------------------------------
     5) RESERVATION FORM — builds a pre-filled WhatsApp message,
        no backend required.
  --------------------------------------------------------- */
  const reservationForm = document.getElementById("reservationForm");

  reservationForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("f-name").value.trim();
    const pickup = document.getElementById("f-pickup").value.trim();
    const destination = document.getElementById("f-dest").value.trim();
    const message = document.getElementById("f-msg").value.trim();

    const t = translations[currentLang].form;

    if (!name || !pickup || !destination) {
      alert(t.alertFill);
      return;
    }

    const text = t.template
      .replace("{name}", name)
      .replace("{pickup}", pickup)
      .replace("{destination}", destination)
      .replace("{message}", message || "-");

    const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank", "noopener");
  });

  /* ---------------------------------------------------------
     INIT — Albanian is the default language on load
  --------------------------------------------------------- */
  applyLanguage("sq");
})();
