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

  /* Formulario de cotización */
  var form = document.getElementById("form-cotizacion");
  if (!form) return;

  var status = form.querySelector(".form-status");
  var fields = ["nombre", "empresa", "email", "telefono", "mensaje"].map(function (n) {
    return form.elements[n];
  });

  function setStatus(msg, type) {
    status.textContent = msg;
    status.className = "form-status" + (type ? " is-" + type : "");
  }

  function clearError(input) {
    input.removeAttribute("aria-invalid");
    var err = document.getElementById(input.id + "-error");
    if (err) err.remove();
    input.removeAttribute("aria-describedby");
  }

  function showError(input, msg) {
    input.setAttribute("aria-invalid", "true");
    var err = document.createElement("span");
    err.className = "field-error";
    err.id = input.id + "-error";
    err.textContent = msg;
    input.setAttribute("aria-describedby", err.id);
    input.parentNode.appendChild(err);
  }

  function validate() {
    var firstInvalid = null;
    fields.forEach(function (input) {
      clearError(input);
      var value = input.value.trim();
      var msg = "";
      if (!value) msg = "Este campo es obligatorio.";
      else if (input.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) msg = "Revisa el formato del correo.";
      if (msg) {
        showError(input, msg);
        if (!firstInvalid) firstInvalid = input;
      }
    });
    if (firstInvalid) firstInvalid.focus();
    return !firstInvalid;
  }

  fields.forEach(function (input) {
    input.addEventListener("input", function () { clearError(input); });
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!validate()) {
      setStatus("Faltan datos por completar.", "error");
      return;
    }
    if (form.action.indexOf("[FORMSPREE_ID]") !== -1 || form.action.indexOf("%5BFORMSPREE_ID%5D") !== -1) {
      setStatus("El formulario aún no está activado. Mientras tanto, envíanos tu solicitud por WhatsApp o correo.", "error");
      return;
    }

    var button = form.querySelector("button[type=submit]");
    button.disabled = true;
    setStatus("Enviando…");

    fetch(form.action, {
      method: "POST",
      body: new FormData(form),
      headers: { Accept: "application/json" }
    }).then(function (res) {
      if (!res.ok) throw new Error("http " + res.status);
      form.reset();
      setStatus("Recibimos tu solicitud. Te contactaremos a la brevedad.", "ok");
    }).catch(function () {
      setStatus("No pudimos enviar el formulario. Intenta de nuevo o escríbenos por WhatsApp.", "error");
    }).then(function () {
      button.disabled = false;
    });
  });

  /* Enviar el contenido del formulario por WhatsApp */
  var waBtn = form.querySelector(".js-form-whatsapp");
  if (waBtn) {
    waBtn.addEventListener("click", function () {
      var v = function (n) { return (form.elements[n].value || "").trim(); };
      var lines = ["Hola, quiero solicitar una cotización a Comercial Lafertte."];
      if (v("nombre")) lines.push("Nombre: " + v("nombre"));
      if (v("empresa")) lines.push("Empresa: " + v("empresa"));
      if (v("email")) lines.push("Correo: " + v("email"));
      if (v("telefono")) lines.push("Teléfono: " + v("telefono"));
      if (v("mensaje")) lines.push("Requerimiento: " + v("mensaje"));
      window.open(waUrl(lines.join("\n")), "_blank", "noopener");
    });
  }
})();
