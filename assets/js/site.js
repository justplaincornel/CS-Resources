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
      var focusInCap = cap.contains(document.activeElement);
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

  // ~ cautarea de pe prima pagina: ascund activitatile care nu contin toate cuvintele scrise
  var cauta = document.getElementById("find-q");
  var lista = document.getElementById("find-list");
  if (cauta && lista) {
    var eticheta = document.querySelector(".find-label");
    var numar = document.getElementById("find-count");
    var randuri = Array.prototype.slice.call(lista.children);
    cauta.hidden = false;
    if (eticheta) eticheta.hidden = false;
    // ~ fara JavaScript lista ramane intreaga; cu JavaScript o arat doar dupa ce scrii
    lista.hidden = true;
    var filtreaza = function () {
      var cuvinte = cauta.value.toLowerCase().split(/\s+/).filter(Boolean);
      if (!cuvinte.length) {
        lista.hidden = true;
        numar.textContent = "";
        return;
      }
      var gasite = 0;
      randuri.forEach(function (r) {
        var text = r.getAttribute("data-find") || "";
        var ok = cuvinte.every(function (c) { return text.indexOf(c) !== -1; });
        r.hidden = !ok;
        if (ok) gasite++;
      });
      lista.hidden = gasite === 0;
      numar.textContent = gasite === 0 ? "No activities match \u201c" + cauta.value.trim() + "\u201d. Try a shorter word." :
        gasite === 1 ? "1 activity found." : gasite + " activities found.";
    };
    cauta.addEventListener("input", filtreaza);
  }
})();
