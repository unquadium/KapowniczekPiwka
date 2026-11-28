/* Księga Wiedzy Messiru — silnik gry
 * Nie wymaga serwera ani bibliotek. Postęp zapisuje się w przeglądarce (localStorage).
 */
(function () {
  "use strict";

  /* ───────── Konfiguracja ───────── */
  var KLUCZ_ZAPISU = "messir-gra-v1";
  var RANGI = [
    { od: 0, nazwa: "Przybysz z dalekich stron" },
    { od: 3, nazwa: "Gość stolicy" },
    { od: 7, nazwa: "Mieszczanin z Methoru" },
    { od: 12, nazwa: "Obywatel Republiki" },
    { od: 17, nazwa: "Doradca Radcy" },
    { od: 21, nazwa: "Radca Republiki" },
    { od: 35, nazwa: "Mistrz Domeny" },
    { od: 50, nazwa: "Godny Pałacu Tutora" }
  ];
  var PROG_ODBLOKOWANIA = 0.5; // ile trzeba zdobyć w etapie, by otworzyć następny
  var NAZWY_TYPOW = {
    wybor: "Pytanie",
    pf: "Prawda czy fałsz?",
    dopasuj: "Połącz w pary",
    kolejnosc: "Ułóż w kolejności",
    kategorie: "Przyporządkuj",
    luki: "Uzupełnij"
  };

  var rozdzialy = [];
  var zapowiedzi = [];

  /* ───────── Zapis ───────── */
  function wczytaj() {
    try {
      var s = JSON.parse(localStorage.getItem(KLUCZ_ZAPISU));
      if (s && typeof s === "object") return { imie: s.imie || "", wyniki: s.wyniki || {}, sprawdzian: s.sprawdzian || 0 };
    } catch (e) {}
    return { imie: "", wyniki: {}, sprawdzian: 0 };
  }
  var stan = wczytaj();
  function zapisz() {
    try { localStorage.setItem(KLUCZ_ZAPISU, JSON.stringify(stan)); } catch (e) {}
  }

  /* ───────── Pomocnicze ───────── */
  function esc(t) {
    return String(t).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function tasuj(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function zakres(n) { var a = []; for (var i = 0; i < n; i++) a.push(i); return a; }
  function tasujInaczej(n) {
    // permutacja różna od identyczności (o ile n > 1)
    var p;
    do { p = tasuj(zakres(n)); } while (n > 1 && p.every(function (v, i) { return v === i; }));
    return p;
  }
  function roze(proc) { return proc >= 0.999 ? 3 : proc >= 0.75 ? 2 : proc >= PROG_ODBLOKOWANIA ? 1 : 0; }
  function rozeHTML(n, max) {
    max = max || 3;
    var s = "";
    for (var i = 0; i < max; i++) s += '<span class="roza' + (i < n ? " zdobyta" : "") + '" aria-hidden="true">❀</span>';
    return '<span class="roze" title="' + n + " z " + max + ' róż">' + s + "</span>";
  }
  function klucz(r, e) { return r.id + "/" + e.id; }
  function wynik(r, e) { return stan.wyniki[klucz(r, e)]; }
  function czyOtwarty(r, i) {
    if (i === 0) return true;
    var w = wynik(r, r.etapy[i - 1]);
    return !!(w && w.najlepszy >= PROG_ODBLOKOWANIA);
  }
  function sumaRoz() {
    var s = 0;
    rozdzialy.forEach(function (r) { r.etapy.forEach(function (e) { var w = wynik(r, e); if (w) s += roze(w.najlepszy); }); });
    return s;
  }
  function maxRoz() {
    var s = 0; rozdzialy.forEach(function (r) { s += r.etapy.length * 3; }); return s;
  }
  function ranga(n) {
    var r = RANGI[0], nast = null;
    for (var i = 0; i < RANGI.length; i++) { if (n >= RANGI[i].od) r = RANGI[i]; else { nast = RANGI[i]; break; } }
    return { obecna: r, nastepna: nast };
  }
  var app;
  function pokaz(html) {
    app.innerHTML = html;
    window.scrollTo(0, 0);
    var h = app.querySelector("h1, h2");
    if (h) { h.setAttribute("tabindex", "-1"); h.focus({ preventScroll: true }); }
  }
  function ornament() { return '<div class="ornament" aria-hidden="true">✦ ❧ ✦</div>'; }

  /* ───────── Ekran główny ───────── */
  function ekranGlowny() {
    var n = sumaRoz(), rg = ranga(n);
    var html =
      '<header class="tytulowa">' +
      '<img class="herb" src="assets/img/herb.jpg" alt="Herb Republiki Messiru — krzew różany w tarczy">' +
      '<p class="nadtytul">Księga świata</p>' +
      "<h1>Księga Wiedzy<br>Messiru</h1>" +
      '<p class="podtytul">Gra dla drużyny — sprawdź, ile wiesz o świecie kampanii</p>' +
      ornament() +
      "</header>" +
      '<section class="karta gracz">' +
      '<label for="imie">Imię bohatera</label>' +
      '<input id="imie" maxlength="40" placeholder="Jak się zwiesz, wędrowcze?" value="' + esc(stan.imie) + '">' +
      '<div class="statystyka"><div><span class="maly">Ranga</span><strong>' + esc(rg.obecna.nazwa) + "</strong>" +
      (rg.nastepna ? '<span class="maly">Do rangi „' + esc(rg.nastepna.nazwa) + "” brakuje " + (rg.nastepna.od - n) + " róż</span>" : "") +
      '</div><div class="licznik-roz"><span class="duza">' + n + '</span><span class="maly">z ' + maxRoz() + " róż</span></div></div>" +
      "</section>" +
      "<h2 class=\"sekcja\">Rozdziały</h2>" +
      '<div class="rozdzialy">';

    rozdzialy.forEach(function (r, ri) {
      var zdobyte = 0, ukonczone = 0;
      r.etapy.forEach(function (e) { var w = wynik(r, e); if (w) { zdobyte += roze(w.najlepszy); if (w.najlepszy >= PROG_ODBLOKOWANIA) ukonczone++; } });
      html +=
        '<button class="karta-rozdzialu" data-rozdzial="' + ri + '">' +
        '<span class="obraz" style="background-image:url(\'' + esc(r.obraz) + '\')"></span>' +
        '<span class="tresc"><span class="nr">Rozdział ' + esc(r.numer) + "</span>" +
        '<span class="tyt">' + esc(r.tytul) + "</span>" +
        '<span class="pod">' + esc(r.podtytul || "") + "</span>" +
        '<span class="postep"><span class="pasek"><span style="width:' + Math.round((100 * ukonczone) / r.etapy.length) + '%"></span></span>' +
        "<span>" + ukonczone + "/" + r.etapy.length + " etapów · " + zdobyte + " ❀</span></span></span></button>";
    });
    zapowiedzi.forEach(function (z) {
      html +=
        '<div class="karta-rozdzialu zablokowany" aria-disabled="true">' +
        '<span class="obraz"></span><span class="tresc"><span class="nr">Rozdział ' + esc(z.numer) + "</span>" +
        '<span class="tyt">' + esc(z.tytul) + "</span>" +
        '<span class="pod">' + esc(z.opis || "Otworzy się wraz z rozwojem kampanii.") + "</span></span></div>";
    });
    html += "</div>" +
      '<div class="przyciski-dol">' +
      '<button class="przycisk drugi" id="notatnik">📜 Notatnik drużyny</button>' +
      '<button class="przycisk drugi" id="sprawdzian">🎲 Losowy sprawdzian</button>' +
      '<a class="przycisk drugi" href="licznik.html">⏳ Loch i licznik do sesji</a>' +
      "</div>" +
      '<p class="stopka">Fakty pochodzą z <em>Encyklopedii Świata — Kontynent Messir</em>. Postęp zapisuje się tylko w tej przeglądarce.</p>';
    pokaz(html);

    var inp = document.getElementById("imie");
    inp.addEventListener("input", function () { stan.imie = inp.value.trim(); zapisz(); });
    app.querySelectorAll("[data-rozdzial]").forEach(function (b) {
      b.addEventListener("click", function () { ekranRozdzialu(rozdzialy[+b.dataset.rozdzial]); });
    });
    document.getElementById("notatnik").addEventListener("click", ekranNotatnika);
    document.getElementById("sprawdzian").addEventListener("click", startSprawdzianu);
  }

  /* ───────── Ekran rozdziału ───────── */
  function ekranRozdzialu(r) {
    var html =
      '<button class="wstecz" id="wstecz">← Spis rozdziałów</button>' +
      '<header class="naglowek-rozdzialu"><p class="nadtytul">Rozdział ' + esc(r.numer) + "</p><h1>" + esc(r.tytul) + "</h1>" + ornament() + "</header>" +
      '<figure class="ilustracja"><img src="' + esc(r.obraz) + '" alt=""><figcaption>' + esc(r.podtytul || "") + "</figcaption></figure>" +
      '<p class="wstep">' + esc(r.opis) + "</p>" +
      '<ol class="etapy">';
    r.etapy.forEach(function (e, i) {
      var otw = czyOtwarty(r, i), w = wynik(r, e);
      html +=
        '<li><button class="etap' + (otw ? "" : " zamkniety") + '" ' + (otw ? 'data-etap="' + i + '"' : "disabled") + ">" +
        '<span class="nr-etapu">' + (i + 1) + "</span>" +
        '<span class="opis-etapu"><strong>' + esc(e.tytul) + "</strong><span>" + (otw ? esc(e.opis) : "Zdobądź co najmniej jedną różę w poprzednim etapie, by go otworzyć.") + "</span></span>" +
        '<span class="wynik-etapu">' + (otw ? rozeHTML(w ? roze(w.najlepszy) : 0) : "🔒") +
        '<span class="maly">' + e.zadania.length + " zadań</span></span></button></li>";
    });
    html += "</ol>";
    pokaz(html);
    document.getElementById("wstecz").addEventListener("click", ekranGlowny);
    app.querySelectorAll("[data-etap]").forEach(function (b) {
      b.addEventListener("click", function () { startEtapu(r, r.etapy[+b.dataset.etap]); });
    });
  }

  /* ───────── Rozgrywka ───────── */
  var gra = null; // { tryb, r, e, zadania:[{z, r, e}], i, punkty, odp:[] }

  function startEtapu(r, e) {
    gra = { tryb: "etap", r: r, e: e, zadania: e.zadania.map(function (z) { return { z: z, r: r, e: e }; }), i: 0, punkty: 0 };
    ekranZadania();
  }
  function startSprawdzianu() {
    var pula = [];
    rozdzialy.forEach(function (r) {
      r.etapy.forEach(function (e, i) {
        if (czyOtwarty(r, i) && wynik(r, e)) e.zadania.forEach(function (z) { pula.push({ z: z, r: r, e: e }); });
      });
    });
    if (pula.length < 5) {
      pokaz('<button class="wstecz" id="wstecz">← Wróć</button><div class="karta srodek"><h2>Losowy sprawdzian</h2>' + ornament() +
        "<p>Sprawdzian losuje pytania z etapów, które już rozegrałeś. Ukończ najpierw choć jeden etap.</p></div>");
      document.getElementById("wstecz").addEventListener("click", ekranGlowny);
      return;
    }
    gra = { tryb: "sprawdzian", zadania: tasuj(pula).slice(0, 10), i: 0, punkty: 0 };
    ekranZadania();
  }

  function ekranZadania() {
    var poz = gra.zadania[gra.i], z = poz.z;
    var naglowek = gra.tryb === "etap" ? esc(gra.e.tytul) : "Losowy sprawdzian";
    var html =
      '<div class="pasek-gry"><button class="wstecz" id="przerwij">✕ Przerwij</button>' +
      '<span class="maly">' + naglowek + " · " + (gra.i + 1) + " / " + gra.zadania.length + "</span></div>" +
      '<div class="pasek postep-gry"><span style="width:' + Math.round((100 * gra.i) / gra.zadania.length) + '%"></span></div>' +
      '<article class="karta zadanie">' +
      '<p class="typ">' + esc(NAZWY_TYPOW[z.typ] || "Zadanie") + "</p>" +
      '<div id="tresc-zadania"></div>' +
      '<div id="informacja" aria-live="polite"></div>' +
      '<div class="akcje"><button class="przycisk" id="sprawdz" disabled>Sprawdź</button></div>' +
      "</article>";
    pokaz(html);
    document.getElementById("przerwij").addEventListener("click", function () {
      if (gra.tryb === "etap") ekranRozdzialu(gra.r); else ekranGlowny();
    });
    var obsl = TYPY[z.typ];
    var kontr = obsl(z, document.getElementById("tresc-zadania"), function (gotowe) {
      document.getElementById("sprawdz").disabled = !gotowe;
    });
    var btn = document.getElementById("sprawdz");
    btn.addEventListener("click", function sprawdz() {
      btn.removeEventListener("click", sprawdz);
      var pkt = kontr.sprawdz(); // 0..1
      gra.punkty += pkt;
      pokazInformacje(z, pkt);
      btn.textContent = gra.i + 1 < gra.zadania.length ? "Dalej →" : "Zakończ";
      btn.disabled = false;
      btn.addEventListener("click", function () {
        gra.i++;
        if (gra.i < gra.zadania.length) ekranZadania(); else koniecGry();
      });
      btn.focus();
    });
  }

  function pokazInformacje(z, pkt) {
    var wer = pkt >= 0.999 ? ["dobrze", "Doskonale!"] : pkt > 0 ? ["czesciowo", "Częściowo dobrze."] : ["zle", "Niestety, nie."];
    var html = '<div class="werdykt ' + wer[0] + '"><strong>' + wer[1] + "</strong>" +
      (pkt > 0 && pkt < 0.999 ? " Zdobywasz " + Math.round(pkt * 100) + "% punktu." : "") + "</div>";
    if (z.wyjasnienie) html += '<div class="ciekawostka"><p class="etykieta">Ciekawostka</p><p>' + esc(z.wyjasnienie) + "</p></div>";
    if (z.przyStole) html += '<div class="przy-stole"><p class="etykieta">🎲 Przy stole</p><p>' + esc(z.przyStole) + "</p></div>";
    document.getElementById("informacja").innerHTML = html;
  }

  function koniecGry() {
    var proc = gra.punkty / gra.zadania.length;
    var n = roze(proc), html, nowyRekord = false;
    if (gra.tryb === "etap") {
      var k = klucz(gra.r, gra.e), stary = stan.wyniki[k];
      var przedRanga = ranga(sumaRoz()).obecna.nazwa;
      if (!stary || proc > stary.najlepszy) { stan.wyniki[k] = { najlepszy: proc }; nowyRekord = !!stary; }
      zapisz();
      var poRanga = ranga(sumaRoz()).obecna.nazwa;
      var idx = gra.r.etapy.indexOf(gra.e), nast = gra.r.etapy[idx + 1];
      var otwartyNast = nast && czyOtwarty(gra.r, idx + 1);
      html =
        '<div class="karta srodek podsumowanie"><p class="nadtytul">Etap ukończony</p><h1>' + esc(gra.e.tytul) + "</h1>" + ornament() +
        '<div class="wielkie-roze">' + rozeHTML(n) + "</div>" +
        '<p class="wynik-proc">' + Math.round(proc * 100) + "%</p>" +
        "<p>" + komentarz(proc) + "</p>" +
        (nowyRekord ? '<p class="wyroznienie">Nowy najlepszy wynik!</p>' : "") +
        (poRanga !== przedRanga ? '<p class="wyroznienie">Awans! Twoja nowa ranga: <strong>' + esc(poRanga) + "</strong></p>" : "") +
        (nast && !otwartyNast ? "<p class=\"maly\">Zdobądź co najmniej jedną różę (50%), by otworzyć kolejny etap.</p>" : "") +
        '<div class="akcje kolumna">' +
        (otwartyNast ? '<button class="przycisk" id="nastepny">Następny etap: ' + esc(nast.tytul) + " →</button>" : "") +
        '<button class="przycisk drugi" id="powtorz">Spróbuj jeszcze raz</button>' +
        '<button class="przycisk drugi" id="udostepnij">Skopiuj wynik dla drużyny</button>' +
        '<button class="przycisk drugi" id="dorozdzialu">Wróć do rozdziału</button>' +
        "</div></div>";
      pokaz(html);
      var r = gra.r, e = gra.e;
      if (otwartyNast) document.getElementById("nastepny").addEventListener("click", function () { startEtapu(r, nast); });
      document.getElementById("powtorz").addEventListener("click", function () { startEtapu(r, e); });
      document.getElementById("dorozdzialu").addEventListener("click", function () { ekranRozdzialu(r); });
      udostepnianie("Rozdział " + r.numer + ", etap „" + e.tytul + "”", proc, n);
    } else {
      if (proc > stan.sprawdzian) { nowyRekord = true; stan.sprawdzian = proc; zapisz(); }
      html =
        '<div class="karta srodek podsumowanie"><p class="nadtytul">Losowy sprawdzian</p><h1>Wynik</h1>' + ornament() +
        '<p class="wynik-proc">' + Math.round(proc * 100) + "%</p><p>" + komentarz(proc) + "</p>" +
        (nowyRekord ? '<p class="wyroznienie">Nowy rekord sprawdzianu!</p>' : '<p class="maly">Twój rekord: ' + Math.round(stan.sprawdzian * 100) + "%</p>") +
        '<div class="akcje kolumna"><button class="przycisk" id="powtorz">Nowy sprawdzian</button>' +
        '<button class="przycisk drugi" id="udostepnij">Skopiuj wynik dla drużyny</button>' +
        '<button class="przycisk drugi" id="dorozdzialu">Spis rozdziałów</button></div></div>';
      pokaz(html);
      document.getElementById("powtorz").addEventListener("click", startSprawdzianu);
      document.getElementById("dorozdzialu").addEventListener("click", ekranGlowny);
      udostepnianie("Losowy sprawdzian", proc, null);
    }
  }
  function komentarz(p) {
    if (p >= 0.999) return "Bezbłędnie! Nawet archiwiści Akademii Magii nie mieliby się do czego przyczepić.";
    if (p >= 0.75) return "Świetnie. Mówisz jak ktoś, kto mieszka w Methorze od lat.";
    if (p >= 0.5) return "Nieźle — na ulicach stolicy już się nie zgubisz.";
    return "Straż Celna spojrzałaby na ciebie podejrzliwie. Spróbuj jeszcze raz!";
  }
  function udostepnianie(co, proc, n) {
    var b = document.getElementById("udostepnij");
    b.addEventListener("click", function () {
      var txt = "📜 Księga Wiedzy Messiru\n" + (stan.imie || "Bezimienny bohater") + " — " + co + ": " + Math.round(proc * 100) + "%" +
        (n !== null ? " " + "❀".repeat(n) : "") + "\nRanga: " + ranga(sumaRoz()).obecna.nazwa;
      var ok = function () { b.textContent = "Skopiowano ✓"; };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(ok, function () { awaryjnie(txt); ok(); });
      else { awaryjnie(txt); ok(); }
    });
  }
  function awaryjnie(txt) {
    var t = document.createElement("textarea"); t.value = txt; document.body.appendChild(t); t.select();
    try { document.execCommand("copy"); } catch (e) {}
    document.body.removeChild(t);
  }

  /* ───────── Notatnik ───────── */
  function ekranNotatnika() {
    var html = '<button class="wstecz" id="wstecz">← Spis rozdziałów</button>' +
      '<header class="naglowek-rozdzialu"><p class="nadtytul">Zebrane ciekawostki</p><h1>Notatnik drużyny</h1>' + ornament() + "</header>" +
      '<p class="wstep">Tu trafia wiedza z każdego rozegranego etapu — przydatna ściągawka przed sesją.</p>';
    var cos = false;
    rozdzialy.forEach(function (r) {
      var sekcje = "";
      r.etapy.forEach(function (e) {
        if (!wynik(r, e)) return;
        cos = true;
        sekcje += "<details class=\"notatka\"><summary>" + esc(e.tytul) + "</summary><ul>";
        e.zadania.forEach(function (z) {
          if (!z.wyjasnienie) return;
          sekcje += "<li><p>" + esc(z.wyjasnienie) + "</p>" + (z.przyStole ? '<p class="przy-stole-maly">🎲 ' + esc(z.przyStole) + "</p>" : "") + "</li>";
        });
        sekcje += "</ul></details>";
      });
      if (sekcje) html += '<h2 class="sekcja">Rozdział ' + esc(r.numer) + ": " + esc(r.tytul) + "</h2>" + sekcje;
    });
    if (!cos) html += '<div class="karta srodek"><p>Notatnik jest jeszcze pusty. Rozegraj pierwszy etap, a zapiszą się tu ciekawostki.</p></div>';
    html += '<div class="przyciski-dol"><button class="przycisk drugi" id="reset">Wyczyść mój postęp</button></div>';
    pokaz(html);
    document.getElementById("wstecz").addEventListener("click", ekranGlowny);
    document.getElementById("reset").addEventListener("click", function () {
      var b = this;
      if (b.dataset.potwierdz) { stan = { imie: stan.imie, wyniki: {}, sprawdzian: 0 }; zapisz(); ekranGlowny(); }
      else { b.dataset.potwierdz = "1"; b.textContent = "Na pewno? Kliknij ponownie, by usunąć postęp"; }
    });
  }

  /* ───────── Typy zadań ─────────
   * Każdy typ dostaje (zadanie, kontener, ustawGotowe) i zwraca { sprawdz: () => 0..1 }
   */
  var TYPY = {};

  TYPY.wybor = function (z, el, gotowe) {
    var kol = tasuj(zakres(z.opcje.length)), wybrana = null;
    el.innerHTML = '<h2 class="pytanie">' + esc(z.pytanie) + '</h2><div class="opcje" role="radiogroup">' +
      kol.map(function (o) { return '<button class="opcja" role="radio" aria-checked="false" data-o="' + o + '">' + esc(z.opcje[o]) + "</button>"; }).join("") + "</div>";
    var przyc = el.querySelectorAll(".opcja");
    przyc.forEach(function (b) {
      b.addEventListener("click", function () {
        if (el.dataset.zablokowane) return;
        przyc.forEach(function (x) { x.classList.remove("wybrana"); x.setAttribute("aria-checked", "false"); });
        b.classList.add("wybrana"); b.setAttribute("aria-checked", "true");
        wybrana = +b.dataset.o; gotowe(true);
      });
    });
    return {
      sprawdz: function () {
        el.dataset.zablokowane = "1";
        przyc.forEach(function (b) {
          var o = +b.dataset.o; b.disabled = true;
          if (o === z.poprawna) b.classList.add("poprawna");
          else if (o === wybrana) b.classList.add("bledna");
        });
        return wybrana === z.poprawna ? 1 : 0;
      }
    };
  };

  TYPY.pf = function (z, el, gotowe) {
    var wybor = null;
    el.innerHTML = '<h2 class="pytanie">' + esc(z.twierdzenie) + '</h2><div class="opcje dwie" role="radiogroup">' +
      '<button class="opcja" role="radio" aria-checked="false" data-v="1">Prawda</button>' +
      '<button class="opcja" role="radio" aria-checked="false" data-v="0">Fałsz</button></div>';
    var przyc = el.querySelectorAll(".opcja");
    przyc.forEach(function (b) {
      b.addEventListener("click", function () {
        if (el.dataset.zablokowane) return;
        przyc.forEach(function (x) { x.classList.remove("wybrana"); x.setAttribute("aria-checked", "false"); });
        b.classList.add("wybrana"); b.setAttribute("aria-checked", "true");
        wybor = b.dataset.v === "1"; gotowe(true);
      });
    });
    return {
      sprawdz: function () {
        el.dataset.zablokowane = "1";
        przyc.forEach(function (b) {
          var v = b.dataset.v === "1"; b.disabled = true;
          if (v === z.prawda) b.classList.add("poprawna"); else if (v === wybor) b.classList.add("bledna");
        });
        return wybor === z.prawda ? 1 : 0;
      }
    };
  };

  TYPY.dopasuj = function (z, el, gotowe) {
    var n = z.pary.length, prawe = tasujInaczej(n);
    var przypisanie = {}; // lewa -> prawa
    var aktywna = null;
    el.innerHTML = '<h2 class="pytanie">' + esc(z.polecenie) + '</h2><p class="podpowiedz">Kliknij element po lewej, a potem pasujący po prawej. Kliknij ponownie, by rozłączyć.</p>' +
      '<div class="pary"><div class="kol">' +
      zakres(n).map(function (i) { return '<button class="element lewy" data-l="' + i + '"><span class="znacznik"></span>' + esc(z.pary[i][0]) + "</button>"; }).join("") +
      '</div><div class="kol">' +
      prawe.map(function (i) { return '<button class="element prawy" data-p="' + i + '"><span class="znacznik"></span>' + esc(z.pary[i][1]) + "</button>"; }).join("") +
      "</div></div>";
    var L = el.querySelectorAll(".lewy"), P = el.querySelectorAll(".prawy");
    function odswiez() {
      var nr = {}, k = 1;
      zakres(n).forEach(function (l) { if (przypisanie[l] !== undefined) nr[l] = k++; });
      L.forEach(function (b) {
        var l = +b.dataset.l, m = nr[l];
        b.classList.toggle("aktywny", aktywna === l);
        b.classList.toggle("polaczony", !!m);
        b.querySelector(".znacznik").textContent = m || "";
        b.dataset.kolor = m ? ((m - 1) % 6) : "";
      });
      P.forEach(function (b) {
        var p = +b.dataset.p, l = null;
        for (var x in przypisanie) if (przypisanie[x] === p) l = +x;
        var m = l !== null ? nr[l] : 0;
        b.classList.toggle("polaczony", !!m);
        b.querySelector(".znacznik").textContent = m || "";
        b.dataset.kolor = m ? ((m - 1) % 6) : "";
      });
      gotowe(Object.keys(przypisanie).length === n);
    }
    L.forEach(function (b) {
      b.addEventListener("click", function () {
        if (el.dataset.zablokowane) return;
        var l = +b.dataset.l;
        if (przypisanie[l] !== undefined) { delete przypisanie[l]; aktywna = l; }
        else aktywna = aktywna === l ? null : l;
        odswiez();
      });
    });
    P.forEach(function (b) {
      b.addEventListener("click", function () {
        if (el.dataset.zablokowane) return;
        var p = +b.dataset.p;
        for (var x in przypisanie) if (przypisanie[x] === p) { delete przypisanie[x]; if (aktywna === null) { odswiez(); return; } }
        if (aktywna === null) {
          // pozwól zacząć od prawej: wybierz pierwszą wolną lewą
          return;
        }
        przypisanie[aktywna] = p;
        var wolna = zakres(n).filter(function (l) { return przypisanie[l] === undefined; });
        aktywna = wolna.length ? wolna[0] : null;
        odswiez();
      });
    });
    aktywna = 0; odswiez();
    return {
      sprawdz: function () {
        el.dataset.zablokowane = "1"; aktywna = null;
        var dobre = 0;
        L.forEach(function (b) {
          var l = +b.dataset.l, ok = przypisanie[l] === l;
          if (ok) dobre++;
          b.disabled = true; b.classList.remove("aktywny");
          b.classList.add(ok ? "poprawna" : "bledna");
        });
        P.forEach(function (b) { b.disabled = true; });
        var ul = document.createElement("ul"); ul.className = "rozwiazanie";
        ul.innerHTML = "<li><strong>Poprawne pary:</strong></li>" + z.pary.map(function (p) { return "<li>" + esc(p[0]) + " → " + esc(p[1]) + "</li>"; }).join("");
        if (dobre < n) el.appendChild(ul);
        return dobre / n;
      }
    };
  };

  TYPY.kolejnosc = function (z, el, gotowe) {
    var n = z.elementy.length, kol = tasujInaczej(n);
    el.innerHTML = '<h2 class="pytanie">' + esc(z.polecenie) + '</h2><p class="podpowiedz">Przesuwaj strzałkami. Pierwszy element jest na górze.</p><ol class="lista-kolejnosc"></ol>';
    var ol = el.querySelector("ol");
    function rysuj(fokus) {
      ol.innerHTML = kol.map(function (e, i) {
        return '<li class="element-kol" data-e="' + e + '"><span class="poz">' + (i + 1) + '</span><span class="txt">' + esc(z.elementy[e]) + "</span>" +
          '<span class="strzalki"><button data-g="' + i + '" aria-label="Przesuń wyżej"' + (i === 0 ? " disabled" : "") + ">▲</button>" +
          '<button data-d="' + i + '" aria-label="Przesuń niżej"' + (i === n - 1 ? " disabled" : "") + ">▼</button></span></li>";
      }).join("");
      ol.querySelectorAll("[data-g]").forEach(function (b) { b.addEventListener("click", function () { zamien(+b.dataset.g, -1); }); });
      ol.querySelectorAll("[data-d]").forEach(function (b) { b.addEventListener("click", function () { zamien(+b.dataset.d, 1); }); });
      if (fokus) { var f = ol.querySelector(fokus); if (f && !f.disabled) f.focus(); }
    }
    function zamien(i, k) {
      if (el.dataset.zablokowane) return;
      var j = i + k, t = kol[i]; kol[i] = kol[j]; kol[j] = t;
      rysuj(k < 0 ? '[data-g="' + j + '"]' : '[data-d="' + j + '"]');
    }
    rysuj(); gotowe(true);
    return {
      sprawdz: function () {
        el.dataset.zablokowane = "1";
        var dobre = 0;
        ol.querySelectorAll(".element-kol").forEach(function (li, i) {
          var ok = +li.dataset.e === i; if (ok) dobre++;
          li.classList.add(ok ? "poprawna" : "bledna");
          li.querySelectorAll("button").forEach(function (b) { b.disabled = true; });
        });
        if (dobre < n) {
          var d = document.createElement("ol"); d.className = "rozwiazanie";
          d.innerHTML = z.elementy.map(function (e) { return "<li>" + esc(e) + "</li>"; }).join("");
          var p = document.createElement("p"); p.className = "maly"; p.innerHTML = "<strong>Właściwa kolejność:</strong>";
          el.appendChild(p); el.appendChild(d);
        }
        return dobre / n;
      }
    };
  };

  TYPY.kategorie = function (z, el, gotowe) {
    var kol = tasuj(zakres(z.elementy.length)), wybory = {};
    el.innerHTML = '<h2 class="pytanie">' + esc(z.polecenie) + '</h2><div class="kategorie">' +
      kol.map(function (i) {
        return '<div class="wiersz-kat" data-i="' + i + '"><span class="txt">' + esc(z.elementy[i][0]) + '</span><span class="przelacznik">' +
          z.kategorie.map(function (k, ki) { return '<button data-k="' + ki + '" aria-pressed="false">' + esc(k) + "</button>"; }).join("") + "</span></div>";
      }).join("") + "</div>";
    el.querySelectorAll(".wiersz-kat").forEach(function (w) {
      var i = +w.dataset.i;
      w.querySelectorAll("button").forEach(function (b) {
        b.addEventListener("click", function () {
          if (el.dataset.zablokowane) return;
          wybory[i] = +b.dataset.k;
          w.querySelectorAll("button").forEach(function (x) { x.classList.toggle("wybrana", x === b); x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
          gotowe(Object.keys(wybory).length === z.elementy.length);
        });
      });
    });
    return {
      sprawdz: function () {
        el.dataset.zablokowane = "1";
        var dobre = 0;
        el.querySelectorAll(".wiersz-kat").forEach(function (w) {
          var i = +w.dataset.i, ok = wybory[i] === z.elementy[i][1]; if (ok) dobre++;
          w.classList.add(ok ? "poprawna" : "bledna");
          w.querySelectorAll("button").forEach(function (b) {
            b.disabled = true;
            if (+b.dataset.k === z.elementy[i][1]) b.classList.add("wlasciwa");
          });
        });
        return dobre / z.elementy.length;
      }
    };
  };

  TYPY.luki = function (z, el, gotowe) {
    var html = esc(z.tekst).replace(/\{(\d+)\}/g, function (_, d) {
      var opcje = tasuj(z.luki[+d]);
      return '<select class="luka" data-l="' + d + '"><option value="">— wybierz —</option>' +
        opcje.map(function (o) { return '<option value="' + esc(o) + '">' + esc(o) + "</option>"; }).join("") + "</select>";
    });
    el.innerHTML = '<h2 class="pytanie">' + esc(z.polecenie) + '</h2><p class="tekst-luk">' + html + "</p>";
    var sel = el.querySelectorAll("select");
    sel.forEach(function (s) {
      s.addEventListener("change", function () {
        gotowe([].every.call(sel, function (x) { return x.value; }));
      });
    });
    return {
      sprawdz: function () {
        var dobre = 0;
        sel.forEach(function (s) {
          var ok = s.value === z.luki[+s.dataset.l][0]; if (ok) dobre++;
          s.disabled = true; s.classList.add(ok ? "poprawna" : "bledna");
          if (!ok) { var sp = document.createElement("span"); sp.className = "korekta"; sp.textContent = " (" + z.luki[+s.dataset.l][0] + ")"; s.after(sp); }
        });
        return dobre / sel.length;
      }
    };
  };

  /* ───────── API dla plików rozdziałów ───────── */
  window.MessirGra = {
    dodajRozdzial: function (r) { rozdzialy.push(r); },
    dodajZapowiedz: function (z) { zapowiedzi.push(z); }
  };

  document.addEventListener("DOMContentLoaded", function () {
    app = document.getElementById("app");
    ekranGlowny();
  });
})();
