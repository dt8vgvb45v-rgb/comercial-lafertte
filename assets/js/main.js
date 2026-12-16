/* Comercial Lafertte — JavaScript mínimo del sitio */
(function () {
  "use strict";

  document.documentElement.classList.add("js");

  var WA_NUMBER = (document.body.getAttribute("data-whatsapp") || "").replace(/\D/g, "");

  function waUrl(text) {
    return "https://wa.me/" + WA_NUMBER + (text ? "?text=" + encodeURIComponent(text) : "");
  }

  /* Enlaces de WhatsApp con mensaje prellenado */
  document.querySelectorAll(".js-whatsapp").forEach(function (a) {
    a.href = waUrl(a.getAttribute("data-wa-text"));
  });

  /* Año del footer */
  document.querySelectorAll(".js-year").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  /* Menú móvil */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("menu-principal");

  function closeMenu(returnFocus) {
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    if (returnFocus) toggle.focus();
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      nav.classList.toggle("is-open", !open);
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) closeMenu(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) closeMenu(true);
    });
  }

  /* Borde de la cabecera al hacer scroll */
  var header = document.querySelector(".site-header");
  function onScroll() {
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* Aparición suave de bloques */
  var items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* Carrusel de marcas: duplica los logos para que avancen sin cortes */
  var carousels = document.querySelectorAll(".js-carousel");
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduceMotion && "IntersectionObserver" in window) {
    carousels.forEach(function (box) {
      var track = box.querySelector(".brand-track");
      var originals = Array.prototype.slice.call(track.children);
      var section = box.closest("section");
      var pauseBtn = section ? section.querySelector(".brand-pause") : null;
      var built = false;
      var lastWidth = 0;

      function build() {
        Array.prototype.slice.call(track.querySelectorAll("[data-clone]")).forEach(function (el) { el.remove(); });
        var slot = originals[0].getBoundingClientRect().width;
        var setWidth = slot * originals.length;
        if (!setWidth) return;
        var copies = Math.max(1, Math.ceil(box.clientWidth / setWidth));
        var total = copies * 2;
        for (var i = 1; i < total; i++) {
          originals.forEach(function (li) {
            var c = li.cloneNode(true);
            c.setAttribute("data-clone", "");
            c.setAttribute("aria-hidden", "true");
            c.querySelectorAll("img").forEach(function (img) { img.alt = ""; img.removeAttribute("loading"); });
            track.appendChild(c);
          });
        }
        box.style.setProperty("--brand-dur", Math.round(setWidth * copies / 45) + "s");
        box.classList.add("is-ready");
        lastWidth = box.clientWidth;
        built = true;
      }

      var co = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            if (!built) build();
            box.classList.add("is-running");
            if (pauseBtn) pauseBtn.hidden = false;
          } else {
            box.classList.remove("is-running");
          }
        });
      }, { rootMargin: "200px 0px" });
      co.observe(box);

      var resizeTimer;
      window.addEventListener("resize", function () {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(function () {
          if (built && box.clientWidth !== lastWidth) build();
        }, 200);
      });

      if (pauseBtn) {
        pauseBtn.addEventListener("click", function () {
          var paused = box.classList.toggle("is-paused");
          pauseBtn.classList.toggle("is-paused", paused);
          pauseBtn.textContent = paused ? "Continuar" : "Pausar";
        });
      }
    });
  }

  /* Efecto que se repite al bajar o subir (logos de marcas) */
  var replay = document.querySelectorAll(".js-replay");
  if ("IntersectionObserver" in window) {
    var ro = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.intersectionRatio >= 0.35) entry.target.classList.add("is-in");
        else if (!entry.isIntersecting) entry.target.classList.remove("is-in");
      });
    }, { threshold: [0, 0.35] });
    replay.forEach(function (el) { ro.observe(el); });
  } else {
    replay.forEach(function (el) { el.classList.add("is-in"); });
  }
})();
