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

// ~ modurile pentru activitati: incorporare (?embed=1) si prezentare la proiector (?present=1)
(function () {
  "use strict";
  var activitate = document.querySelector("section.activity");
  var main = document.getElementById("main");
  if (!activitate || !main) return;
  var html = document.documentElement;
  var titlu = main.querySelector("h1");

  // ~ fac adrese fara parametrii de mod, ca sa pot construi linkurile spre celelalte moduri
  function adresa(mod) {
    var p = new URLSearchParams(location.search);
    p.delete("embed");
    p.delete("present");
    if (mod) p.set(mod, "1");
    var q = p.toString();
    return location.pathname + (q ? "?" + q : "") + location.hash;
  }

  function buton(text, eticheta) {
    var b = document.createElement("button");
    b.type = "button";
    b.textContent = text;
    if (eticheta) b.setAttribute("aria-label", eticheta);
    return b;
  }

  function link(text, href, filaNoua) {
    var a = document.createElement("a");
    a.textContent = text;
    a.href = href;
    if (filaNoua) {
      a.target = "_blank";
      a.rel = "noopener";
    }
    return a;
  }

  // ~ instructiunile se pliaza: in embed si in prezentare se vede intai activitatea
  function pliaza(howto, deschis) {
    var h = howto && howto.querySelector("h2");
    if (!h) return;
    var b = document.createElement("button");
    b.type = "button";
    b.className = "howto-toggle";
    b.textContent = h.textContent;
    h.textContent = "";
    h.appendChild(b);
    function seteaza(d) {
      b.setAttribute("aria-expanded", d ? "true" : "false");
      howto.classList.toggle("folded", !d);
    }
    b.addEventListener("click", function () {
      seteaza(howto.classList.contains("folded"));
    });
    seteaza(deschis);
    return b;
  }

  var howto = main.querySelector(".howto");

  if (html.classList.contains("embed")) {
    pliaza(howto, false);
    var bara = document.createElement("p");
    bara.className = "mode-bar";
    bara.appendChild(link("Open full page ↗", adresa(null), true));
    bara.appendChild(link("Present ↗", adresa("present"), true));
    if (titlu) titlu.insertAdjacentElement("afterend", bara);
    // ~ in embed orice link se deschide in fila noua, ca sa nu iasa din pagina gazda
    Array.prototype.forEach.call(document.querySelectorAll("main a[href]"), function (a) {
      if (a.getAttribute("href").charAt(0) === "#") return;
      a.target = "_blank";
      a.rel = "noopener";
    });
    return;
  }

  if (!html.classList.contains("present")) {
    // ~ pe pagina obisnuita pun doar un buton Present sub titlu
    var b2 = document.createElement("p");
    b2.className = "mode-bar";
    b2.appendChild(link("Present on a projector", adresa("present"), false));
    var lead = main.querySelector(".lead");
    (lead || titlu).insertAdjacentElement("afterend", b2);
    return;
  }

  // ~ modul prezentare: o bara sus cu marimea textului, ecran complet si iesire
  var zoom = 1.3;
  var pasi = [1, 1.15, 1.3, 1.5, 1.75, 2];
  function aplica() {
    main.style.setProperty("--pz", String(zoom));
  }
  function mareste(d) {
    var i = pasi.indexOf(zoom);
    if (i < 0) i = 2;
    i = Math.max(0, Math.min(pasi.length - 1, i + d));
    zoom = pasi[i];
    aplica();
  }
  aplica();
  pliaza(howto, false);

  var pb = document.createElement("div");
  pb.className = "present-bar";
  pb.setAttribute("role", "toolbar");
  pb.setAttribute("aria-label", "Presentation controls");
  var t = document.createElement("span");
  t.className = "pb-title";
  t.textContent = titlu ? titlu.textContent : document.title;
  pb.appendChild(t);
  var mic = buton("A−", "Smaller text (minus key)");
  var mare = buton("A+", "Larger text (plus key)");
  mic.addEventListener("click", function () { mareste(-1); });
  mare.addEventListener("click", function () { mareste(1); });
  pb.appendChild(mic);
  pb.appendChild(mare);
  var ecran = null;
  if (document.fullscreenEnabled && html.requestFullscreen) {
    ecran = buton("Full screen (F)");
    ecran.addEventListener("click", comutaEcran);
    pb.appendChild(ecran);
    document.addEventListener("fullscreenchange", function () {
      ecran.textContent = document.fullscreenElement ? "Leave full screen (F)" : "Full screen (F)";
    });
  }
  var iesire = link("Exit (Esc)", adresa(null), false);
  pb.appendChild(iesire);
  document.body.insertBefore(pb, document.body.firstChild);

  function comutaEcran() {
    if (!ecran) return;
    if (document.fullscreenElement) document.exitFullscreen();
    else html.requestFullscreen().catch(function () {});
  }

  // ~ tastele merg doar cand nu scrii intr-o caseta, ca sa nu stric activitatea
  document.addEventListener("keydown", function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    var el = e.target;
    var tag = el && el.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || (el && el.isContentEditable)) return;
    if (e.key === "f" || e.key === "F") { comutaEcran(); e.preventDefault(); }
    else if (e.key === "+" || e.key === "=") { mareste(1); e.preventDefault(); }
    else if (e.key === "-" || e.key === "_") { mareste(-1); e.preventDefault(); }
    else if (e.key === "Escape" && !document.fullscreenElement) {
      // ~ Esc iese din prezentare doar daca nu e deschis un dialog sau un ecran complet
      if (document.querySelector("dialog[open]")) return;
      location.href = iesire.href;
    }
  });
})();

// ~ dupa fiecare activitate pun un card cu urmatoarea activitate din acelasi capitol
(function () {
  "use strict";
  var act = document.querySelector("section.activity");
  var html = document.documentElement;
  if (!act || html.classList.contains("embed") || html.classList.contains("present")) return;
  var foaie = document.querySelector('link[rel="stylesheet"][href$="assets/css/site.css"]');
  var radacina = foaie ? foaie.getAttribute("href").replace("assets/css/site.css", "") : "";

  function curat(p) { return p.replace(/index\.html$/, ""); }

  function pune() {
    var lista = window.CAUTARE || [];
    var aici = curat(location.pathname), poz = -1;
    for (var i = 0; i < lista.length; i++) {
      if (curat(new URL(radacina + lista[i].u, location.href).pathname) === aici) { poz = i; break; }
    }
    if (poz < 0 || document.querySelector(".next-up")) return;
    var cap = lista[poz].s;
    var din = lista.filter(function (a) { return a.s === cap; });
    var k = din.indexOf(lista[poz]);
    var urm = din[(k + 1) % din.length];
    if (!urm || urm === lista[poz]) return;
    var nav = document.createElement("nav");
    nav.className = "next-up";
    nav.setAttribute("aria-label", "Keep going");
    var a = document.createElement("a");
    a.className = "next-card";
    a.href = radacina + urm.u;
    a.innerHTML = '<span class="nu-l"></span><span class="nu-t"></span><span class="nu-c"></span>';
    a.children[0].textContent = (k + 1 === din.length ? "Back to the first in " : "Next in ") + cap;
    a.children[1].textContent = urm.t;
    a.children[2].textContent = urm.c;
    var toate = document.createElement("a");
    toate.className = "next-all";
    toate.href = "../";
    toate.textContent = "All " + din.length + " " + cap + " activities";
    nav.appendChild(a);
    nav.appendChild(toate);
    act.parentNode.insertBefore(nav, act.nextSibling);
  }

  if (window.CAUTARE) { pune(); return; }
  var s = document.createElement("script");
  s.src = radacina + "assets/js/search-index.js";
  s.onload = pune;
  document.head.appendChild(s);
})();

// ~ pe toate activitatile: iconita la raspuns si indiciile din hints.js
(function () {
  "use strict";
  var act = document.querySelector("section.activity");
  if (!act) return;
  var foaie = document.querySelector('link[rel="stylesheet"][href$="assets/css/site.css"]');
  var radacina = foaie ? foaie.getAttribute("href").replace("assets/css/site.css", "") : "";

  // ~ urmaresc raspunsurile: pun bifa sau X si o mica animatie cand se schimba ceva
  var ultim = new WeakMap();
  function marcheaza(fb) {
    if (fb.classList.contains("kit")) return;
    var c = fb.classList, text = fb.textContent.trim();
    var fel = (c.contains("good") || c.contains("ok")) ? "good" : (c.contains("bad") || c.contains("no")) ? "bad" : "";
    // ~ unele activitati scriu deja bifa in text, asa ca nu o mai pun inca o data
    var areDeja = /^[✓✔✗✘]/.test(text);
    var vrea = { "fbi-good": fel === "good" && !areDeja && text !== "", "fbi-bad": fel === "bad" && !areDeja && text !== "" };
    for (var k in vrea) if (c.contains(k) !== vrea[k]) c.toggle(k, vrea[k]);
    var semn = fel + "|" + text;
    if (ultim.has(fb) && ultim.get(fb) !== semn && fel && text) {
      c.remove("pop");
      void fb.offsetWidth;
      c.add("pop");
    }
    ultim.set(fb, semn);
  }
  var toate = act.querySelectorAll(".fb");
  for (var i = 0; i < toate.length; i++) marcheaza(toate[i]);
  if (window.MutationObserver) {
    new MutationObserver(function (lista) {
      lista.forEach(function (m) {
        var t = m.target.nodeType === 1 ? m.target : m.target.parentNode;
        var fb = t && t.closest ? t.closest(".fb") : null;
        if (fb && act.contains(fb)) marcheaza(fb);
      });
    }).observe(act, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ["class"] });
  }

  // ~ indiciile: incarc trusa si lista doar daca pagina nu le are deja pe ale ei
  if (act.querySelector(".kit-hints")) return;
  var cale = location.pathname.replace(/index\.html$/, "").replace(/\/$/, "").split("/").slice(-2).join("/");
  function incarca(src, gata) {
    var s = document.createElement("script");
    s.src = radacina + src;
    s.onload = gata;
    document.head.appendChild(s);
  }
  function pune() {
    var lista = window.INDICII && window.INDICII[cale];
    if (!lista || !window.Kit) return;
    lista.forEach(function (x) {
      var dupa = x.at ? act.querySelector(x.at) : null;
      var loc = document.createElement("div");
      if (dupa) dupa.parentNode.insertBefore(loc, dupa.nextSibling);
      else {
        var jos = act.querySelector(".act-foot");
        if (jos) act.insertBefore(loc, jos); else act.appendChild(loc);
        loc.className = "kit-hints-end";
      }
      Kit.hints(loc).set(x.h);
    });
  }
  function cuLista() { if (window.INDICII) pune(); else incarca("assets/js/hints.js", pune); }
  if (window.Kit) cuLista(); else incarca("assets/js/kit.js", cuLista);
})();
