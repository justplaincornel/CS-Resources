/* ~ trusa comuna pentru activitati: raspuns cu iconita, indicii pe trepte si seria de raspunsuri corecte.
   ~ o incarc inaintea scriptului activitatii, ca sa o poata folosi imediat; nu salveaza nimic si nu trimite nimic */
(function () {
  "use strict";

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  // ~ scriu raspunsul si repornesc mica animatie, ca sa se vada ca s-a schimbat ceva chiar daca textul e acelasi
  function say(node, text, kind) {
    node.textContent = text || "";
    node.className = "fb kit" + (kind ? " " + kind : "");
    if (text && kind) {
      node.classList.remove("pop");
      void node.offsetWidth;
      node.classList.add("pop");
    }
  }

  // ~ seria: puncte pentru ultimele raspunsuri, cate la rand si cel mai bun rezultat
  function streak(host, opts) {
    opts = opts || {};
    var goal = opts.goal || 5, run = 0, best = 0, right = 0, total = 0, done = false;
    host.classList.add("kit-streak");
    host.innerHTML = "";
    var dots = el("span", "kit-dots");
    dots.setAttribute("aria-hidden", "true");
    var txt = el("span", "kit-txt");
    var badge = el("span", "kit-badge");
    badge.hidden = true;
    host.appendChild(dots);
    host.appendChild(txt);
    host.appendChild(badge);
    // ~ anunt doar reusita mare; restul se citeste din raspunsul obisnuit
    var live = el("span", "kit-sr");
    live.setAttribute("role", "status");
    host.appendChild(live);

    function draw() {
      var h = "";
      for (var i = 0; i < goal; i++) h += '<i class="' + (i < Math.min(run, goal) ? "on" : "") + '"></i>';
      dots.innerHTML = h;
      txt.textContent = total
        ? run + " in a row · best " + best + " · " + right + " of " + total + " right"
        : "Get " + goal + " right in a row";
    }

    function hit(ok) {
      total++;
      if (ok) { right++; run++; } else { run = 0; }
      if (run > best) best = run;
      if (ok && run === goal) {
        badge.textContent = "★ " + goal + " in a row!";
        badge.hidden = false;
        badge.classList.remove("pop");
        void badge.offsetWidth;
        badge.classList.add("pop");
        live.textContent = goal + " right in a row. Well done!";
        if (!done && opts.onGoal) opts.onGoal();
        done = true;
      } else if (!ok) {
        badge.hidden = true;
        live.textContent = "";
      }
      draw();
    }

    draw();
    return { hit: hit, reached: function () { return done; } };
  }

  // ~ indiciile apar unul cate unul, de la cel mai vag la cel mai clar, ca sa gandesti tu cat mai mult
  function hints(host) {
    var list = [], shown = 0;
    host.classList.add("kit-hints");
    host.innerHTML = "";
    var btn = el("button", "btn sm kit-hint-btn");
    btn.type = "button";
    var ol = el("ol", "kit-hint-list");
    ol.setAttribute("aria-live", "polite");
    host.appendChild(btn);
    host.appendChild(ol);

    function label() {
      if (!list.length) { host.hidden = true; return; }
      host.hidden = false;
      btn.disabled = shown >= list.length;
      btn.textContent = shown === 0 ? "I need a hint"
        : shown < list.length ? "Another hint (" + shown + " of " + list.length + " shown)"
        : "All " + list.length + " hints shown";
    }

    btn.addEventListener("click", function () {
      if (shown >= list.length) return;
      var li = el("li");
      li.innerHTML = list[shown];
      ol.appendChild(li);
      shown++;
      label();
    });

    // ~ la fiecare intrebare noua pun alte indicii si le ascund pe cele vechi
    function set(newList) {
      list = newList || [];
      shown = 0;
      ol.innerHTML = "";
      label();
    }

    set([]);
    return { set: set, used: function () { return shown; } };
  }

  window.Kit = { say: say, streak: streak, hints: hints };
})();
