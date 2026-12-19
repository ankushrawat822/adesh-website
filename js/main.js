/* main.js — reads window.SITE (js/site-config.js). No dependencies. */
(function () {
  "use strict";

  var S = window.SITE || {};
  var doc = document;
  var AREAS = {
    criminal: "Criminal Law",
    civil: "Civil Litigation",
    corporate: "Corporate & Commercial",
    family: "Family & Matrimonial",
    property: "Property & Real Estate",
    consumer: "Consumer Protection",
    constitutional: "Constitutional Law",
    consultation: "Legal Consultation",
    other: "Other"
  };

  /* ---------- helpers ---------- */
  function $(sel, root) { return (root || doc).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || doc).querySelectorAll(sel)); }
  function real(v) { return typeof v === "string" && v.trim() !== "" && !/X{3,}/.test(v); }
  function list(v) { return Array.isArray(v) ? v : []; }
  function el(tag, cls, text) {
    var n = doc.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function store(op, key, val) {
    var kinds = ["localStorage", "sessionStorage"];
    for (var i = 0; i < kinds.length; i++) {
      try {
        var s = window[kinds[i]];
        if (op === "get") { if (s.getItem(key) === val) return true; }
        else { s.setItem(key, val); return true; }
      } catch (e) { /* storage unavailable */ }
    }
    return false;
  }
  function validWhatsapp() { return /^\d{10,15}$/.test(String(S.whatsapp || "")); }

  /* ---------- data-site fill ---------- */
  function enrolmentLine() {
    var e = S.enrolment || {};
    if (!real(e.number) && !real(e.year)) return "";
    var s = "Enrolled with the " + (e.council || "Bar Council");
    if (real(e.year)) s += " in " + e.year;
    if (real(e.number)) s += ", Enrolment No. " + e.number;
    return s;
  }

  function siteValue(key) {
    switch (key) {
      case "year": return String(new Date().getFullYear());
      case "languages": return list(S.languages).join(" and ").replace(/, ([^,]*)$/, " and $1");
      case "enrolmentLine": return enrolmentLine();
      case "yearsOfPractice": return S.stats ? S.stats.yearsOfPractice : "";
      case "matters": return S.stats ? S.stats.matters : "";
      case "practiceAreas": return S.stats ? S.stats.practiceAreas : "";
      default: return S[key];
    }
  }

  function mapsHref() {
    if (real(S.mapsUrl)) return S.mapsUrl;
    if (real(S.address)) {
      return "https://www.google.com/maps/search/?api=1&query=" +
        encodeURIComponent(S.address + ", " + (S.city || ""));
    }
    return "";
  }

  function fillSite() {
    $$("[data-site]").forEach(function (n) {
      var v = siteValue(n.getAttribute("data-site"));
      var row = n.closest("[data-row]") || n;
      if (v === null || v === undefined || v === "" || (typeof v === "string" && !real(v))) {
        row.hidden = true;
      } else {
        n.textContent = v;
        row.hidden = false;
      }
    });

    $$("[data-site-href]").forEach(function (a) {
      var kind = a.getAttribute("data-site-href");
      var href = "";
      if (kind === "tel" && real(S.phone)) href = "tel:" + S.phone.replace(/[^\d+]/g, "");
      if (kind === "mailto" && real(S.email)) href = "mailto:" + S.email;
      if (kind === "maps") href = mapsHref();
      if (kind === "linkedin" && S.links && real(S.links.linkedin)) href = S.links.linkedin;
      if (kind === "advocateindex" && S.links && real(S.links.advocateindex)) href = S.links.advocateindex;
      if (kind === "whatsapp") {
        if (validWhatsapp()) {
          a.href = "https://wa.me/" + S.whatsapp;
          a.target = "_blank";
          a.rel = "noopener";
        }
        return; // falls back to the consultation form link already in the HTML
      }
      var row = a.closest("[data-row]") || a;
      if (href) {
        a.href = href;
        row.hidden = false;
        if (kind === "maps" || kind === "linkedin" || kind === "advocateindex") { a.target = "_blank"; a.rel = "noopener"; }
      } else {
        row.hidden = true;
      }
    });
  }

  /* ---------- data-requires ---------- */
  function satisfied(name) {
    var st = S.stats || {};
    switch (name) {
      case "stats": return !!(st.yearsOfPractice && st.matters && st.practiceAreas);
      case "testimonials": return S.showTestimonials === true && list(S.testimonials).length > 0;
      case "enrolment": return !!(S.enrolment && (real(S.enrolment.number) || real(S.enrolment.year)));
      case "education": return list(S.education).length > 0;
      case "memberships": return list(S.memberships).length > 0;
      case "courts": return list(S.courts).length > 0;
      case "achievements": return list(S.achievements).length > 0;
      case "linkedin": return !!(S.links && real(S.links.linkedin));
      case "advocateindex": return !!(S.links && real(S.links.advocateindex));
      default: return real(S[name]);
    }
  }

  function applyRequires() {
    $$("[data-requires]").forEach(function (n) {
      n.hidden = !satisfied(n.getAttribute("data-requires"));
    });
    // wrappers that stay visible if any of the named data exists
    $$("[data-requires-any]").forEach(function (n) {
      var ok = n.getAttribute("data-requires-any").split(/\s+/).some(satisfied);
      n.hidden = !ok;
    });
  }

  function renderLists() {
    var map = {
      education: function (it) {
        var main = el("span", "li-main", it.degree || "");
        var sub = [it.institution, it.year].filter(Boolean).join(", ");
        return [main, el("span", "li-sub", sub)];
      },
      memberships: function (it) { return [el("span", "li-main", String(it))]; },
      courts: function (it) { return [el("span", "li-main", String(it))]; },
      achievements: function (it) { return [el("span", "li-main", String(it))]; }
    };
    $$("[data-list]").forEach(function (ul) {
      var key = ul.getAttribute("data-list");
      if (!map[key]) return;
      ul.textContent = "";
      list(S[key]).forEach(function (it) {
        var li = el("li");
        map[key](it).forEach(function (c) { li.appendChild(c); });
        ul.appendChild(li);
      });
    });
  }

  /* ---------- testimonials (only when enabled) ---------- */
  function renderTestimonials() {
    var box = $("[data-testimonial-stage]");
    if (!box || !satisfied("testimonials")) return;
    var items = list(S.testimonials);
    var i = 0;
    var quote = $("[data-t-quote]", box), who = $("[data-t-who]", box), ctrls = $("[data-t-controls]", box);
    function show(n) {
      i = (n + items.length) % items.length;
      var t = items[i];
      quote.textContent = t.quote || "";
      who.textContent = [t.name || t.initials, t.matterType].filter(Boolean).join(" · ");
    }
    show(0);
    if (items.length > 1 && ctrls) {
      ctrls.hidden = false;
      $("[data-t-prev]", ctrls).addEventListener("click", function () { show(i - 1); });
      $("[data-t-next]", ctrls).addEventListener("click", function () { show(i + 1); });
    }
  }

  /* ---------- header / menu ---------- */
  function initHeader() {
    var header = $(".site-header");
    var toggle = $(".nav-toggle");
    var nav = $("#site-nav");
    if (header) {
      var onScroll = function () { header.classList.toggle("is-scrolled", window.scrollY > 8); };
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    }
    if (!toggle || !nav) return;
    var root = doc.documentElement;
    function setOpen(open) {
      nav.classList.toggle("is-open", open);
      root.classList.toggle("menu-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.textContent = open ? "Close" : "Menu";
    }
    toggle.addEventListener("click", function () { setOpen(!nav.classList.contains("is-open")); });
    $$("a", nav).forEach(function (a) { a.addEventListener("click", function () { setOpen(false); }); });
    doc.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) { setOpen(false); toggle.focus(); }
    });
    window.addEventListener("resize", function () { if (window.innerWidth >= 900) setOpen(false); });
  }

  /* ---------- reveal on scroll ---------- */
  function initReveal() {
    var items = $$(".reveal");
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) {
      items.forEach(function (n) { n.classList.add("is-in"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.08 });
    items.forEach(function (n) { io.observe(n); });
  }

  /* ---------- practice-areas sub-nav highlight ---------- */
  function initSpy() {
    var links = $$(".subnav a");
    if (!links.length || !("IntersectionObserver" in window)) return;
    var byId = {};
    links.forEach(function (a) { byId[a.getAttribute("href").slice(1)] = a; });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting && byId[en.target.id]) {
          links.forEach(function (a) { a.removeAttribute("aria-current"); });
          byId[en.target.id].setAttribute("aria-current", "true");
          if (window.innerWidth < 900) {
            var a = byId[en.target.id], bar = a.parentNode;
            bar.scrollLeft = a.offsetLeft - 20;
          }
        }
      });
    }, { rootMargin: "-25% 0px -65% 0px" });
    Object.keys(byId).forEach(function (id) { var s = doc.getElementById(id); if (s) io.observe(s); });
  }

  /* ---------- disclaimer gate ---------- */
  function initGate() {
    var KEY = "ar_disclaimer_ok";
    if (store("get", KEY, "1")) return;

    var gate = el("div", "gate");
    gate.setAttribute("role", "dialog");
    gate.setAttribute("aria-modal", "true");
    gate.setAttribute("aria-labelledby", "gate-title");
    gate.setAttribute("aria-describedby", "gate-desc");

    var card = el("div", "gate__card");
    card.appendChild(el("p", "label", "Before you continue"));
    var h = el("h2", null, "Disclaimer");
    h.id = "gate-title";
    card.appendChild(h);

    var body = el("div", "gate__body");
    body.id = "gate-desc";
    [
      "Under the rules of the Bar Council of India, advocates may not advertise or solicit work.",
      "By entering this website you confirm that you are visiting of your own accord to find information about the advocate.",
      "Nothing on this website is legal advice, and nothing on it creates an advocate\u2013client relationship."
    ].forEach(function (t) { body.appendChild(el("p", null, t)); });
    card.appendChild(body);

    var actions = el("div", "gate__actions");
    var agree = el("button", "btn", "I agree");
    agree.type = "button";
    var leave = el("button", "btn btn--ghost", "Leave");
    leave.type = "button";
    actions.appendChild(agree);
    actions.appendChild(leave);
    card.appendChild(actions);
    gate.appendChild(card);

    var prevFocus = doc.activeElement;
    doc.body.appendChild(gate);
    doc.documentElement.classList.add("gate-open");
    agree.focus();

    function close() {
      store("set", KEY, "1");
      gate.remove();
      doc.documentElement.classList.remove("gate-open");
      if (prevFocus && prevFocus.focus) prevFocus.focus();
    }
    agree.addEventListener("click", close);
    leave.addEventListener("click", function () { window.location.href = "https://www.google.com/"; });
    gate.addEventListener("keydown", function (e) {
      if (e.key !== "Tab") return;
      var first = agree, last = leave;
      if (e.shiftKey && doc.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && doc.activeElement === last) { e.preventDefault(); first.focus(); }
    });
  }

  /* ---------- consultation form ---------- */
  function normalisePhone(raw) {
    var d = String(raw || "").replace(/[\s\-().]/g, "");
    if (/^\+91\d{10}$/.test(d)) d = d.slice(3);
    else if (/^91\d{10}$/.test(d)) d = d.slice(2);
    else if (/^0\d{10}$/.test(d)) d = d.slice(1);
    return d;
  }
  function validPhone(raw) { return /^[6-9]\d{9}$/.test(normalisePhone(raw)); }

  function buildMessage(v) {
    return "Consultation request \u2014 website\n" +
      "Name: " + v.name + "\n" +
      "Phone: " + v.phone + "\n" +
      "Area: " + v.area + "\n" +
      "Language: " + v.language + "\n" +
      "Matter: " + v.matter;
  }
  function buildUrl(number, v) {
    return "https://wa.me/" + number + "?text=" + encodeURIComponent(buildMessage(v));
  }

  function initForm() {
    var form = $("#consult-form");
    if (!form) return;
    var f = {
      name: $("#f-name"), phone: $("#f-phone"), area: $("#f-area"),
      lang: $("#f-lang"), matter: $("#f-matter"), consent: $("#f-consent")
    };
    var notice = $("#form-notice");
    var count = $("#matter-count");
    var MAX = 500;

    var param = new URLSearchParams(window.location.search).get("area");
    if (param && AREAS[param]) f.area.value = param;

    function updateCount() {
      var n = f.matter.value.length;
      count.textContent = n + " / " + MAX;
    }
    f.matter.addEventListener("input", updateCount);
    updateCount();

    function setErr(key, msg) {
      var input = f[key], box = $("#e-" + key);
      box.textContent = msg || "";
      if (msg) input.setAttribute("aria-invalid", "true"); else input.removeAttribute("aria-invalid");
      return !msg;
    }

    function validate() {
      var ok = [];
      ok.push(setErr("name", f.name.value.trim().length < 2 ? "Please enter your full name." : ""));
      ok.push(setErr("phone", validPhone(f.phone.value) ? "" :
        "Please enter a valid 10-digit mobile number, for example 98765 43210."));
      ok.push(setErr("matter", f.matter.value.trim().length < 10 ?
        "Please describe the matter in a few words (at least 10 characters)." :
        (f.matter.value.length > MAX ? "Please keep the description within " + MAX + " characters." : "")));
      ok.push(setErr("consent", f.consent.checked ? "" : "Please confirm this to continue."));
      return ok.every(Boolean);
    }

    function showNotice(msg) { notice.textContent = msg; notice.hidden = false; }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      notice.hidden = true;
      if (!validate()) {
        var bad = form.querySelector("[aria-invalid='true']");
        if (bad) bad.focus();
        return;
      }
      if (!validWhatsapp()) {
        var alt = real(S.phone) ? " You can call " + S.phone + " instead." :
          (real(S.email) ? " You can write to " + S.email + " instead." : "");
        showNotice("Online messaging is not available just now." + alt);
        return;
      }
      var url = buildUrl(S.whatsapp, {
        name: f.name.value.trim(),
        phone: normalisePhone(f.phone.value),
        area: AREAS[f.area.value] || AREAS.other,
        language: f.lang.value,
        matter: f.matter.value.trim()
      });
      var w = window.open(url, "_blank");
      if (w) { try { w.opener = null; } catch (err) { /* ignore */ } }
      else { window.location.href = url; }
    });

    ["name", "phone", "matter"].forEach(function (k) {
      f[k].addEventListener("input", function () { if (f[k].getAttribute("aria-invalid")) setErr(k, ""); });
    });
    f.consent.addEventListener("change", function () { if (f.consent.checked) setErr("consent", ""); });
  }

  /* ---------- JSON-LD ---------- */
  function injectSchema() {
    var d = { "@context": "https://schema.org", "@type": "Attorney" };
    var name = [S.name, S.designation].filter(Boolean).join(", ");
    if (name) d.name = name;
    if (real(S.phone)) d.telephone = S.phone;
    if (real(S.email)) d.email = S.email;
    if (real(S.address)) {
      d.address = {
        "@type": "PostalAddress",
        streetAddress: S.address,
        addressLocality: "Indore",
        addressRegion: "Madhya Pradesh",
        addressCountry: "IN"
      };
    }
    d.areaServed = { "@type": "City", name: "Indore" };
    if (list(S.languages).length) d.knowsLanguage = S.languages;
    if (real(S.hours)) d.openingHours = S.hours;
    if (S.links && real(S.links.linkedin)) d.sameAs = [S.links.linkedin];
    if (/^https?:/.test(window.location.protocol)) d.url = window.location.origin + "/";
    var s = doc.createElement("script");
    s.type = "application/ld+json";
    s.textContent = JSON.stringify(d);
    doc.head.appendChild(s);
  }

  /* ---------- init ---------- */
  fillSite();
  applyRequires();
  renderLists();
  renderTestimonials();
  initHeader();
  initReveal();
  initSpy();
  initForm();
  injectSchema();
  initGate();

  // exposed for testing only
  window.__AR = { validPhone: validPhone, normalisePhone: normalisePhone, buildMessage: buildMessage, buildUrl: buildUrl };
})();
