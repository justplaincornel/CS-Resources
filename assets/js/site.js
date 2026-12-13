// ~ am scris aici doar codul comun tuturor paginilor
(function () {
  "use strict";
  // ~ am pus adresa in bucati ca sa nu o gaseasca robotii care cauta adrese de e-mail
  var parti = ["contact", "justplaincornel", "co", "uk"];
  function adresa() {
    return parti[0] + "@" + parti.slice(1).join(".");
  }
  // ~ construiesc linkul abia dupa ce cineva apasa pe buton
  Array.prototype.forEach.call(document.querySelectorAll("[data-contact]"), function (loc) {
    var buton = loc.querySelector("button");
    if (!buton) return;
    buton.hidden = false;
    var fallback = loc.querySelector(".contact-text");
    if (fallback) fallback.hidden = true;
    buton.addEventListener("click", function () {
      var a = document.createElement("a");
      a.href = "mailto:" + adresa();
      a.textContent = adresa();
      loc.replaceChild(a, buton);
      a.focus();
    });
  });

  // ~ bara de sus se ascunde cand cobori si revine cand urci, ca sa ai mai mult loc pentru activitate
  var cap = document.querySelector(".site-head");
  var miscareRedusa = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var sus = document.createElement("button");
  sus.type = "button";
  sus.className = "sus";
  sus.setAttribute("aria-label", "Back to the top of the page");
  sus.title = "Back to the top";
  sus.textContent = "\u2191";
  // ~ il scot din ordinea Tab cat timp nu se vede, ca sa nu ajungi pe un buton invizibil
  sus.tabIndex = -1;
  document.body.appendChild(sus);
  sus.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: miscareRedusa ? "auto" : "smooth" });
    // ~ mut focusul sus ca cei care folosesc tastatura sa porneasca de la inceput
    var tinta = document.querySelector(".brand");
    if (tinta) tinta.focus({ preventScroll: true });
  });

  var ultimul = window.pageYOffset;
  var asteapta = false;
  function laDerulare() {
    asteapta = false;
    var y = Math.max(window.pageYOffset, 0);
    if (cap) {
      var inalt = cap.offsetHeight;
      // ~ cat timp meniul e deschis, bara ramane pe ecran
      var focusInCap = cap.contains(document.activeElement) || (meniu && meniu.classList.contains("deschis"));
      if (y <= inalt || focusInCap) {
        cap.classList.remove("ascuns");
      } else if (y > ultimul + 4) {
        cap.classList.add("ascuns");
      } else if (y < ultimul - 4) {
        cap.classList.remove("ascuns");
      }
      cap.classList.toggle("umbra", y > 0);
    }
    var arata = y > 600;
    sus.classList.toggle("vizibil", arata);
    sus.tabIndex = arata ? 0 : -1;
    if (Math.abs(y - ultimul) > 4) ultimul = y;
  }
  window.addEventListener("scroll", function () {
    if (!asteapta) {
      asteapta = true;
      window.requestAnimationFrame(laDerulare);
    }
  }, { passive: true });
  // ~ daca ajungi cu Tab in meniu, bara apare imediat
  if (cap) {
    cap.addEventListener("focusin", function () {
      cap.classList.remove("ascuns");
    });
  }
  laDerulare();

  // ~ de aici aflu cat de adanc e pagina, ca sa pot face linkuri catre restul site-ului
  var foaie = document.querySelector('link[rel="stylesheet"][href$="assets/css/site.css"]');
  var radacina = foaie ? foaie.getAttribute("href").replace("assets/css/site.css", "") : "";

  // ~ pe ecrane mici meniul sta ascuns sub butonul Menu
  var meniuBtn = document.querySelector(".menu-btn");
  var meniu = document.getElementById("site-nav");
  function inchideMeniul(focus) {
    if (!meniu || !meniu.classList.contains("deschis")) return;
    meniu.classList.remove("deschis");
    meniuBtn.setAttribute("aria-expanded", "false");
    if (focus) meniuBtn.focus();
  }
  if (meniuBtn && meniu) {
    meniuBtn.hidden = false;
    meniuBtn.addEventListener("click", function () {
      var deschis = meniu.classList.toggle("deschis");
      meniuBtn.setAttribute("aria-expanded", deschis ? "true" : "false");
    });
    // ~ Esc inchide meniul si te intoarce la buton
    meniu.addEventListener("keydown", function (e) {
      if (e.key === "Escape") inchideMeniul(true);
    });
    meniuBtn.addEventListener("keydown", function (e) {
      if (e.key === "Escape") inchideMeniul(false);
    });
  }

  // ~ cautarea din bara de sus: o fereastra peste pagina, care cauta in toate activitatile
  var butoane = document.querySelectorAll("[data-search]");
  if (!butoane.length || typeof HTMLDialogElement !== "function") return;
  var fereastra = null, camp, nota, lista, subiecte, deUnde = null;

  function escape(t) {
    return String(t).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  function construieste() {
    fereastra = document.createElement("dialog");
    fereastra.className = "search-dlg";
    fereastra.setAttribute("aria-label", "Search the activities");
    var lupa = document.querySelector(".search-btn svg");
    fereastra.innerHTML =
      '<div class="sd-row">' + (lupa ? lupa.outerHTML : "") +
      '<input class="sd-q" type="search" aria-label="Search the activities" placeholder="Search activities" autocomplete="off" spellcheck="false" aria-describedby="sd-nota">' +
      '<button type="button" class="sd-close">Close</button></div>' +
      '<div class="sd-body"><p class="sd-note" id="sd-nota" aria-live="polite"></p><ul class="sd-list"></ul><ul class="sd-topics" aria-label="Topics"></ul></div>' +
      '<div class="sd-foot" aria-hidden="true"><span><kbd>↑</kbd> <kbd>↓</kbd> to move</span><span><kbd>Enter</kbd> to open</span><span><kbd>Esc</kbd> to close</span></div>';
    document.body.appendChild(fereastra);
    camp = fereastra.querySelector(".sd-q");
    nota = fereastra.querySelector(".sd-note");
    lista = fereastra.querySelector(".sd-list");
    subiecte = fereastra.querySelector(".sd-topics");
    // ~ capitolele le iau din meniu, ca sa am mereu aceleasi linkuri ca in bara de sus
    var capitole = meniu ? meniu.querySelectorAll("a") : [];
    Array.prototype.forEach.call(capitole, function (a) {
      var t = a.textContent;
      if (t === "Home" || t === "About") return;
      var li = document.createElement("li");
      li.innerHTML = '<a href="' + escape(a.getAttribute("href")) + '">' + escape(t) + "</a>";
      subiecte.appendChild(li);
    });
    fereastra.querySelector(".sd-close").addEventListener("click", function () { fereastra.close(); });
    // ~ un clic pe fundalul intunecat inchide fereastra
    fereastra.addEventListener("click", function (e) {
      if (e.target === fereastra) fereastra.close();
    });
    fereastra.addEventListener("close", function () {
      document.body.classList.remove("cautare-deschisa");
      if (deUnde && document.contains(deUnde)) deUnde.focus();
    });
    camp.addEventListener("input", arata);
    // ~ cu sagetile treci de la casuta la rezultate si inapoi
    fereastra.addEventListener("keydown", function (e) {
      // ~ Esc inchide fereastra din prima, chiar daca ai scris ceva in casuta
      if (e.key === "Escape") {
        e.preventDefault();
        fereastra.close();
        return;
      }
      if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
      var tinte = [camp].concat(Array.prototype.slice.call(fereastra.querySelectorAll(".sd-list a, .sd-topics a")));
      var i = tinte.indexOf(document.activeElement);
      if (i < 0) return;
      e.preventDefault();
      var j = e.key === "ArrowDown" ? Math.min(i + 1, tinte.length - 1) : Math.max(i - 1, 0);
      tinte[j].focus();
    });
  }

  function arata() {
    if (!window.CAUTARE) {
      nota.textContent = "Loading the list of activities…";
      return;
    }
    var q = camp.value.toLowerCase().trim();
    var cuvinte = q.split(/\s+/).filter(Boolean);
    lista.innerHTML = "";
    if (!cuvinte.length) {
      nota.textContent = "Type a word, such as binary, loop or network. Or choose a topic:";
      subiecte.hidden = false;
      return;
    }
    // ~ pastrez doar activitatile care contin toate cuvintele; cele cu potrivire in titlu vin primele
    var gasite = window.CAUTARE.filter(function (a) {
      return cuvinte.every(function (c) { return a.k.indexOf(c) !== -1; });
    }).map(function (a) {
      var titlu = a.t.toLowerCase();
      var scor = titlu.indexOf(q) === 0 ? 0 : titlu.indexOf(q) !== -1 ? 1 :
        cuvinte.some(function (c) { return titlu.indexOf(c) !== -1; }) ? 2 : 3;
      return { a: a, scor: scor };
    }).sort(function (x, y) { return x.scor - y.scor; });
    lista.innerHTML = gasite.map(function (g) {
      var a = g.a;
      return '<li><a href="' + escape(radacina + a.u) + '"><span class="sd-t">' + escape(a.t) +
        '<span class="sd-s">' + escape(a.s) + '</span></span><span class="sd-c">' + escape(a.c) + "</span></a></li>";
    }).join("");
    subiecte.hidden = gasite.length > 0;
    nota.textContent = gasite.length === 0 ? "No activities match “" + camp.value.trim() + "”. Try a shorter word, or choose a topic:" :
      gasite.length === 1 ? "1 activity found." : gasite.length + " activities found.";
  }

  function deschide(e) {
    if (!fereastra) construieste();
    deUnde = e && e.currentTarget && e.currentTarget.focus ? e.currentTarget : document.activeElement;
    inchideMeniul(false);
    // ~ lista de activitati o incarc doar prima data cand deschizi cautarea
    if (!window.CAUTARE && !document.getElementById("cautare-date")) {
      var s = document.createElement("script");
      s.id = "cautare-date";
      s.src = radacina + "assets/js/search-index.js";
      s.onload = arata;
      document.head.appendChild(s);
    }
    document.body.classList.add("cautare-deschisa");
    fereastra.showModal();
    camp.focus();
    camp.select();
    arata();
  }

  Array.prototype.forEach.call(butoane, function (b) {
    b.hidden = false;
    b.addEventListener("click", deschide);
  });
  // ~ tasta / deschide cautarea, dar nu cand scrii deja intr-o casuta
  document.addEventListener("keydown", function (e) {
    if (e.key !== "/" || e.ctrlKey || e.metaKey || e.altKey) return;
    var t = e.target;
    if (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)) return;
    if (fereastra && fereastra.open) return;
    e.preventDefault();
    deschide(null);
  });
})();
