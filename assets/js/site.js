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
})();
