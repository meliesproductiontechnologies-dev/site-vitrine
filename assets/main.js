/* Méliès — site vitrine. JS vanille, aucune dépendance. */
(function () {
  "use strict";

  /* ---------- Configuration (à adapter avant mise en ligne) ---------- */
  var CONFIG = {
    email: "contact@melies.tn",   // adresse de réception (à confirmer)
    formEndpoint: ""              // ex: "https://formspree.io/f/xxxxxxx" ; vide = ouverture du client mail
  };

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* Site en français uniquement (l'ancien sélecteur FR/EN et son dictionnaire ont été retirés) */

  /* ---------- Emails ---------- */
  $$("[data-email]").forEach(function (a) { a.textContent = CONFIG.email; a.href = "mailto:" + CONFIG.email; });

  /* ---------- Header / progress / back to top ---------- */
  var nav = $("#nav"), prog = $("#progress"), totop = $("#totop");
  function onScroll() {
    var y = window.scrollY, h = document.documentElement.scrollHeight - window.innerHeight;
    nav.classList.toggle("scrolled", y > 24);
    prog.style.width = (h > 0 ? (y / h) * 100 : 0) + "%";
    totop.classList.toggle("show", y > 900);
  }
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
  totop.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });

  var burger = $("#burger"), menu = $("#menu");
  burger.addEventListener("click", function () {
    var o = menu.classList.toggle("open"); burger.setAttribute("aria-expanded", String(o));
  });
  $$("#menu a").forEach(function (a) { a.addEventListener("click", function () { menu.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); }); });

  /* Lien actif au scroll */
  var links = $$("#menu a"), secs = links.map(function (a) { return $(a.getAttribute("href")); });
  if ("IntersectionObserver" in window) {
    var so = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) links.forEach(function (a) { a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id); });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    secs.forEach(function (s) { if (s) so.observe(s); });
  }

  /* ---------- Reveal + compteurs ---------- */
  function count(el) {
    var end = +el.dataset.count, t0 = null, dur = 1400;
    function step(t) { if (!t0) t0 = t; var p = Math.min((t - t0) / dur, 1); el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); }
    requestAnimationFrame(step);
  }
  var rv = $$(".rv");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); var c = $("[data-count]", e.target); if (c && !c._d) { c._d = 1; count(c); } io.unobserve(e.target); }
      });
    }, { threshold: .12 });
    rv.forEach(function (n) { io.observe(n); });
  } else { rv.forEach(function (n) { n.classList.add("in"); }); }

  /* ---------- Onglets Solution ---------- */
  $$("[data-tab]").forEach(function (b) {
    b.addEventListener("click", function () {
      $$("[data-tab]").forEach(function (x) { x.setAttribute("aria-selected", String(x === b)); });
      $("#p-dem").hidden = b.dataset.tab !== "dem"; $("#p-off").hidden = b.dataset.tab !== "off";
    });
  });

  /* ---------- Stepper (+ lecture auto tant que l'utilisateur n'a pas cliqué) ---------- */
  var steps = $$(".step"), scr = $$(".screen .s"), cur = 0, auto = true, timer;
  function go(i) {
    cur = i;
    steps.forEach(function (s, k) { s.setAttribute("aria-selected", String(k === i)); });
    scr.forEach(function (s, k) { s.classList.toggle("on", k === i); });
  }
  steps.forEach(function (s, k) { s.addEventListener("click", function () { auto = false; clearInterval(timer); go(k); }); });
  var stepper = $(".stepper");
  if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        clearInterval(timer);
        if (e.isIntersecting && auto) timer = setInterval(function () { go((cur + 1) % steps.length); }, 4500);
      });
    }, { threshold: .4 }).observe(stepper);
  }


  /* ---------- Tarifs ---------- */
  $$("[data-plan]").forEach(function (b) {
    b.addEventListener("click", function () {
      $$("[data-plan]").forEach(function (x) { x.setAttribute("aria-selected", String(x === b)); });
      $("#pl-mk").hidden = b.dataset.plan !== "mk"; $("#pl-ai").hidden = b.dataset.plan !== "ai";
    });
  });

  /* ---------- Formulaire ---------- */
  var form = $("#contactForm"), st = $("#formStatus");
  function msg(k, ok) {
    var en = document.documentElement.lang === "en";
    var T = {
      inv: ["Merci de renseigner nom, email valide et message.", "Please fill in name, a valid email and a message."],
      sent: ["Merci, votre message a bien été envoyé.", "Thank you, your message was sent."],
      mail: ["Votre application mail va s'ouvrir pour envoyer le message.", "Your mail app will open to send the message."],
      fail: ["Envoi impossible pour le moment. Écrivez-nous à " + CONFIG.email, "Could not send right now. Please email " + CONFIG.email]
    };
    st.textContent = T[k][en ? 1 : 0]; st.className = "status " + (ok ? "ok" : "err");
  }
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var d = new FormData(form);
    if (d.get("website")) return; /* anti-spam (honeypot) */
    var name = (d.get("name") || "").trim(), email = (d.get("email") || "").trim(), message = (d.get("message") || "").trim();
    if (!name || !message || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return msg("inv", false);
    if (CONFIG.formEndpoint) {
      fetch(CONFIG.formEndpoint, { method: "POST", headers: { Accept: "application/json" }, body: d })
        .then(function (r) { if (!r.ok) throw 0; form.reset(); msg("sent", true); })
        .catch(function () { msg("fail", false); });
    } else {
      var body = "Nom: " + name + "\nEmail: " + email + "\nProfil: " + d.get("profile") + "\n\n" + message;
      location.href = "mailto:" + CONFIG.email + "?subject=" + encodeURIComponent("Contact site Méliès - " + d.get("profile")) + "&body=" + encodeURIComponent(body);
      msg("mail", true);
    }
  });
})();

/* Marketplace : onglets Studios / Matériel / Prestataires */
(function () {
  var tabs = Array.prototype.slice.call(document.querySelectorAll(".mp-cat[data-mp]"));
  var img = document.getElementById("mp-img"), path = document.getElementById("mp-path"), panel = document.getElementById("mp-panel");
  if (!tabs.length || !img) return;
  var ALT = {
    studios: "Capture de la marketplace Méliès, onglet Studios : fiches avec photo, prix, note et bouton Réservez",
    materiel: "Capture de la marketplace Méliès, onglet Matériel : caméras de cinéma avec prix par jour, filtres Louer et Acheter",
    prestataires: "Capture de la marketplace Méliès, onglet Prestataires : techniciens et talents avec prix et bouton Réservez"
  };
  tabs.forEach(function (t) { var p = new Image(); p.src = "assets/capture-" + t.getAttribute("data-mp") + ".jpg"; });
  function select(tab, focus) {
    var k = tab.getAttribute("data-mp");
    tabs.forEach(function (t) { var on = t === tab; t.setAttribute("aria-selected", on ? "true" : "false"); t.tabIndex = on ? 0 : -1; });
    if (focus) tab.focus();
    panel.setAttribute("aria-labelledby", tab.id);
    img.classList.add("swap");
    setTimeout(function () {
      img.src = "assets/capture-" + k + ".jpg"; img.alt = ALT[k]; if (path) path.textContent = k;
      img.onload = function () { img.classList.remove("swap"); };
      setTimeout(function () { img.classList.remove("swap"); }, 300);
    }, 180);
  }
  tabs.forEach(function (t, i) {
    t.tabIndex = i === 0 ? 0 : -1;
    t.addEventListener("click", function () { select(t, false); });
    t.addEventListener("keydown", function (e) {
      var n = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
      if (n) { e.preventDefault(); select(tabs[(i + n + tabs.length) % tabs.length], true); }
    });
  });
})();


/* Cartes « Vous êtes » + rôles du formulaire */
(function () {
  function openTab(t) { var b = document.querySelector('[data-tab="' + t + '"]'); if (b) b.click(); }
  Array.prototype.slice.call(document.querySelectorAll("[data-goto]")).forEach(function (a) {
    a.addEventListener("click", function () { openTab(a.getAttribute("data-goto")); });
  });
  var sel = document.getElementById("fprofile");
  Array.prototype.slice.call(document.querySelectorAll(".role-card")).forEach(function (b) {
    b.addEventListener("click", function () {
      if (sel) sel.value = b.getAttribute("data-profile");
      var f = document.getElementById("contactForm"); if (f) { f.scrollIntoView({ behavior: "smooth", block: "center" }); var n = f.querySelector("input[name=name]"); if (n) setTimeout(function () { n.focus({ preventScroll: true }); }, 500); }
    });
  });
})();

/* Défilement fluide des outils de l’assistant IA : pause au survol / au toucher */
(function () {
  var mq = document.querySelector(".tmarq"); if (!mq) return;
  var t;
  function pause(v) { mq.classList.toggle("paused", v); }
  mq.addEventListener("mouseenter", function () { pause(true); });
  mq.addEventListener("mouseleave", function () { pause(false); });
  mq.addEventListener("focusin", function () { pause(true); });
  mq.addEventListener("focusout", function () { pause(false); });
  mq.addEventListener("touchstart", function () { clearTimeout(t); pause(true); }, { passive: true });
  mq.addEventListener("touchend", function () { t = setTimeout(function () { pause(false); }, 2500); }, { passive: true });
})();

/* ---------- Carrousel coverflow de l’assistant IA ---------- */
(function () {
  var root = document.querySelector(".aic"); if (!root) return;
  var stage = root.querySelector(".aic-stage"), slides = [].slice.call(root.querySelectorAll(".aic-slide")),
      tabs = [].slice.call(root.querySelectorAll(".aic-tab")), n = slides.length, cur = 0;
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var visible = true, hover = false;
  function render() {
    slides.forEach(function (s, i) {
      var d = i - cur; if (d > n / 2) d -= n; if (d < -n / 2) d += n;
      var p = Math.max(-2, Math.min(2, d));
      s.dataset.pos = String(p);
      s.setAttribute("aria-hidden", d === 0 ? "false" : "true");
    });
    tabs.forEach(function (t, i) {
      t.classList.remove("on"); t.removeAttribute("aria-current");
      if (i === cur) { void t.offsetWidth; t.classList.add("on"); t.setAttribute("aria-current", "true"); }
    });
  }
  function go(i) { cur = (i + n) % n; render(); }
  function pause() { root.classList.toggle("is-paused", hover || !visible); }
  if (reduce) root.classList.add("no-auto");
  tabs.forEach(function (t) { t.addEventListener("animationend", function (e) { if (e.animationName === "aicfill" && !reduce) go(cur + 1); }); });
  tabs.forEach(function (t, i) { t.addEventListener("click", function () { go(i); }); });
  slides.forEach(function (s, i) { s.addEventListener("click", function () { if (i !== cur) go(i); }); });
  root.querySelector(".prev").addEventListener("click", function () { go(cur - 1); });
  root.querySelector(".next").addEventListener("click", function () { go(cur + 1); });
  stage.addEventListener("keydown", function (e) {
    if (e.key === "ArrowRight") { e.preventDefault(); go(cur + 1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); go(cur - 1); }
  });
  var x0 = null;
  stage.addEventListener("pointerdown", function (e) { x0 = e.clientX; });
  window.addEventListener("pointerup", function (e) {
    if (x0 === null) return; var dx = e.clientX - x0; x0 = null;
    if (Math.abs(dx) > 45) go(cur + (dx < 0 ? 1 : -1));
  });
  ["mouseenter", "focusin"].forEach(function (ev) { root.addEventListener(ev, function () { hover = true; pause(); }); });
  ["mouseleave", "focusout"].forEach(function (ev) { root.addEventListener(ev, function () { hover = false; pause(); }); });
  root.addEventListener("touchstart", function () { hover = true; pause(); }, { passive: true });
  root.addEventListener("touchend", function () { setTimeout(function () { hover = false; pause(); }, 2500); }, { passive: true });
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (es) { visible = es[0].isIntersecting; pause(); }, { threshold: 0.3 }).observe(root);
  }
  render(); pause();
})();
