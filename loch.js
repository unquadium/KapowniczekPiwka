/* Loch pod Methorem — silnik gry (roguelike z piętrami, awansami i kartami).
 * Wymaga plików: loch-ustawienia.js, loch-dane.js, loch-ciekawostki.js, loch-grafika.js.
 * Postęp i odblokowania zapisują się w przeglądarce (localStorage). */
(function () {
  "use strict";

  var U = window.LOCH_USTAWIENIA || {}, D = window.LOCH_DANE, CIEK = window.LOCH_CIEKAWOSTKI, GR = window.LOCH_GRAFIKA;
  var SESJA = U.sesja || { numer: 0, data: "2000-01-01T00:00:00Z" };
  var W = 44, H = 28, T = 16;
  var KL = {
    meta: "messir-loch-meta-v2", zapis: "messir-loch-zapis-v2", kolejka: "messir-loch-kolejka",
    gracz: "messir-loch-gracz", cisza: "messir-loch-cisza", dotyk: "messir-loch-dotyk"
  };

  /* ═════════ Pomocnicze ═════════ */
  function wczytaj(kl, dom) { try { var v = JSON.parse(localStorage.getItem(kl)); return v == null ? dom : v; } catch (e) { return dom; } }
  function zapisz(kl, v) { try { localStorage.setItem(kl, JSON.stringify(v)); } catch (e) {} }
  function usun(kl) { try { localStorage.removeItem(kl); } catch (e) {} }
  function esc(t) { return String(t == null ? "" : t).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function k(n) { return 1 + Math.floor(Math.random() * n); }
  function rzut(ile, sc) { var s = 0; for (var i = 0; i < ile; i++) s += k(sc); return s; }
  function los(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function wybierz(a) { return a[Math.floor(Math.random() * a.length)]; }
  function losWazony(obj) {
    var suma = 0, kl; for (kl in obj) suma += obj[kl];
    var r = Math.random() * suma; for (kl in obj) { r -= obj[kl]; if (r < 0) return kl; }
    return kl;
  }
  function odm(n, jeden, kilka, wiele) { var d = n % 10, s = n % 100; return n === 1 ? jeden : (d >= 2 && d <= 4 && (s < 12 || s > 14)) ? kilka : wiele; }
  function cheb(a, b, c, d) { return Math.max(Math.abs(a - c), Math.abs(b - d)); }
  function bohater(id) { for (var i = 0; i < D.BOHATEROWIE.length; i++) if (D.BOHATEROWIE[i].id === id) return D.BOHATEROWIE[i]; return null; }
  function karta(id) { for (var i = 0; i < D.KARTY.length; i++) if (D.KARTY[i].id === id) return D.KARTY[i]; return null; }
  function nazwaMotywu(m) { return D.MOTYWY[m] ? D.MOTYWY[m].nazwa : m; }

  /* ═════════ Ciekawostki ═════════ */
  var FAKTY = {}, WSZYSTKIE = [];
  Object.keys(CIEK).forEach(function (m) {
    FAKTY[m] = CIEK[m].map(function (f) { var o = { id: f[1], typ: f[0], n: f[1], x: f[2], c: f[3], motyw: m }; WSZYSTKIE.push(o); return o; });
  });

  /* ═════════ Trwały postęp (meta) ═════════ */
  var meta = wczytaj(KL.meta, {});
  meta.najglebiej = meta.najglebiej || {}; meta.krol = meta.krol || {}; meta.przeczytane = meta.przeczytane || {};
  meta.proby = meta.proby || 0; meta.historia = meta.historia || [];
  function zapiszMeta() { zapisz(KL.meta, meta); }
  function liczPrzeczytane() { return WSZYSTKIE.filter(function (f) { return meta.przeczytane[f.id]; }).length; }
  function rozeQuizu() {
    var s = wczytaj("messir-gra-v1", null), n = 0;
    if (!s || !s.wyniki) return 0;
    Object.keys(s.wyniki).forEach(function (kl) { var p = (s.wyniki[kl] || {}).najlepszy || 0; n += p >= 0.999 ? 3 : p >= 0.75 ? 2 : p >= 0.5 ? 1 : 0; });
    return n;
  }
  function najglebiejOgolnie() { var m = 0; for (var kl in meta.najglebiej) m = Math.max(m, meta.najglebiej[kl]); return m; }
  function odbl() {
    var krole = D.BOHATEROWIE.filter(function (b) { return meta.krol[b.id]; }).length;
    return {
      zapasy: najglebiejOgolnie() >= 3,
      przelosowanie: krole >= D.BOHATEROWIE.length,
      erudyta: liczPrzeczytane() >= 50,
      quizPw: Math.floor(rozeQuizu() / 5),
      alt: function (id) { return (meta.najglebiej[id] || 0) >= 5; },
      krole: krole
    };
  }
  function listaOdblokowan() {
    var o = odbl(), g = najglebiejOgolnie(), p = liczPrzeczytane(), r = rozeQuizu();
    var l = [
      { n: "Zapasy z Methoru", opis: "Każda wyprawa zaczyna się z dodatkową miksturą.", war: "Dotrzyj na 3. piętro dowolnym bohaterem.", ok: o.zapasy, post: Math.min(g, 3) + "/3" },
      { n: "Przelosowanie kart", opis: "Raz na wyprawę możesz przelosować karty przy awansie (klawisz R).", war: "Pokonaj Szczurzego Króla każdym bohaterem.", ok: o.przelosowanie, post: o.krole + "/" + D.BOHATEROWIE.length },
      { n: "Karta Erudyta", opis: "Do puli kart dochodzi Erudyta.", war: "Poznaj 50 różnych ciekawostek.", ok: o.erudyta, post: Math.min(p, 50) + "/50" },
      { n: "Wiedza z Księgi", opis: "+1 maks. PW na start za każde 5 róż z quizu „Księga Wiedzy Messiru”.", war: "Zdobywaj róże w quizie (co 5 róż = +1 PW).", ok: o.quizPw > 0, post: r + " róż = +" + o.quizPw + " PW" }
    ];
    D.BOHATEROWIE.forEach(function (b) {
      l.push({ n: b.imie + ": " + b.alt.nazwa, opis: "Druga zdolność startowa do wyboru. " + b.alt.opis, war: "Dotrzyj na 5. piętro jako " + b.imie + ".", ok: o.alt(b.id), post: Math.min(meta.najglebiej[b.id] || 0, 5) + "/5" });
    });
    return l;
  }

  /* ═════════ Dźwięk (syntezowany) ═════════ */
  var AC = null, wyciszony = wczytaj(KL.cisza, false) === true;
  function ton(f1, czas, typ, gl, f2, op) {
    if (wyciszony) return;
    try {
      if (!AC) AC = new (window.AudioContext || window.webkitAudioContext)();
      if (AC.state === "suspended") AC.resume();
      var t = AC.currentTime + (op || 0), o = AC.createOscillator(), g = AC.createGain();
      o.type = typ || "square"; o.frequency.setValueAtTime(f1, t);
      if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + czas);
      g.gain.setValueAtTime(gl || 0.05, t); g.gain.exponentialRampToValueAtTime(0.0001, t + czas);
      o.connect(g); g.connect(AC.destination); o.start(t); o.stop(t + czas + 0.02);
    } catch (e) {}
  }
  var DZWIEK = {
    krok: function () { ton(95, 0.04, "square", 0.025); },
    sciana: function () { ton(60, 0.06, "square", 0.04); },
    trafienie: function () { ton(240, 0.1, "sawtooth", 0.06, 110); },
    krytyk: function () { ton(330, 0.08, "sawtooth", 0.07, 660); ton(660, 0.15, "sawtooth", 0.06, 220, 0.08); },
    pudlo: function () { ton(320, 0.07, "triangle", 0.05, 520); },
    rana: function () { ton(150, 0.18, "square", 0.07, 60); },
    zgon: function () { ton(330, 0.25, "sawtooth", 0.06, 70); },
    podnies: function () { ton(660, 0.07, "square", 0.04); ton(880, 0.1, "square", 0.04, null, 0.07); },
    wiedza: function () { ton(523, 0.1, "triangle", 0.06); ton(659, 0.1, "triangle", 0.06, null, 0.1); ton(784, 0.18, "triangle", 0.06, null, 0.2); },
    czar: function () { ton(880, 0.2, "sine", 0.07, 1760); ton(990, 0.2, "sine", 0.05, 1980, 0.06); },
    ogien: function () { ton(120, 0.4, "sawtooth", 0.08, 40); ton(400, 0.3, "square", 0.04, 80, 0.05); },
    grom: function () { ton(80, 0.35, "square", 0.09, 30); },
    skrzypce: function () { ton(659, 0.25, "sawtooth", 0.05, 610); ton(698, 0.25, "sawtooth", 0.05, 640, 0.02); ton(523, 0.3, "sawtooth", 0.05, 480, 0.25); },
    ryk: function () { ton(110, 0.5, "sawtooth", 0.08, 70); },
    leczenie: function () { ton(440, 0.15, "sine", 0.06, 660); ton(660, 0.2, "sine", 0.05, 880, 0.12); },
    cien: function () { ton(400, 0.3, "sine", 0.05, 100); },
    schody: function () { [392, 330, 262, 196].forEach(function (f, i) { ton(f, 0.12, "triangle", 0.06, null, i * 0.1); }); },
    awans: function () { [523, 659, 784, 1047].forEach(function (f, i) { ton(f, 0.16, "square", 0.05, null, i * 0.12); }); },
    karta: function () { ton(784, 0.08, "triangle", 0.06); ton(1175, 0.15, "triangle", 0.05, null, 0.08); },
    smierc: function () { ton(300, 0.3, "square", 0.07, 150); ton(200, 0.3, "square", 0.07, 100, 0.3); ton(120, 0.6, "square", 0.07, 50, 0.6); }
  };

  /* ═════════ Stan ═════════ */
  var R = null;    // wyprawa (zapisywana): bohater, statystyki, piętro, karty
  var G = null;    // bieżące piętro (losowane od nowa)
  var OKNO = null; // otwarte okno: { typ, cb, dane, od }
  var ekran = "start";
  var el = {}, ctx;

  function idLos() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 8); }
  function ma(id) { return (R && R.P.karty[id]) || 0; }
  function bieglosc() { var l = R.P.poziom; return l >= 17 ? 4 : l >= 13 ? 3 : l >= 9 ? 2 : l >= 5 ? 1 : 0; }
  function kpG() { return R.B.kp + ma("twardziel") + 2 * ma("zwinnosc"); }
  function atakG() {
    if (R.P.dzika > 0) return 5 + bieglosc();
    return R.B.atk + bieglosc() + ma("trening") + 2 * ma("mistrz_mlota") + (ma("sztuki_walki") ? 1 : 0);
  }
  function wzrokG() { return R.B.wzrok + ma("czujnosc") + 2 * ma("okulary"); }
  function bronG() {
    if (R.P.dzika > 0) return { kn: 2, ks: 6, kb: 3, nazwa: "pazurami" };
    var ks = R.B.ks; if (R.B.id === "asi" && ma("sztuki_walki")) ks = 8;
    return { kn: R.B.kn, ks: ks, kb: R.B.kb, nazwa: R.B.bron };
  }
  function prog(l) { return Math.round(45 * (l - 1) * (l + 1.5)); } // PD potrzebne, by osiągnąć poziom l
  function lecz(n) { R.P.pw = Math.min(R.P.maxPw, R.P.pw + n); }
  function mnoznik(n) { return 1 + 0.12 * (n - 1) + 0.008 * (n - 1) * (n - 1); }

  /* ═════════ Wyprawa ═════════ */
  function nowaWyprawa(B, alt) {
    var o = odbl(), maxPw = B.pw + o.quizPw;
    R = {
      bid: B.id, B: B, alt: !!alt, pietro: 1, tura: 0, wiedza: 0, zabici: 0, awanse: 0, id: idLos(),
      przelosowania: o.przelosowanie ? 1 : 0, uzyte: {},
      P: { x: 0, y: 0, pw: maxPw, maxPw: maxPw, poziom: 1, pd: 0, ladunki: B.ladunki || 0, maxLadunki: B.ladunki || 0,
        odnowa: 0, cien: 0, mikstury: 2 + (o.zapasy ? 1 : 0), karty: {}, aktywne: [], cd: {}, raz: {},
        tymczasowe: 0, dzika: 0, trucizna: 0, siec: 0, darmowe: 0, krokWiatru: false, tarczaCd: 0, unikCd: 0 }
    };
    meta.proby++; zapiszMeta();
    el.dziennik.innerHTML = "";
    wpis("Schodzisz do lochu pod Starym Miastem Methoru. Im głębiej, tym groźniej — i tym ciekawiej.", "wazne");
    wpis("Grasz jako " + B.imie + " (" + B.klasa + "). Spacja: " + (R.alt ? B.alt.nazwa : B.zdolnosc) + "." + (o.quizPw ? " Wiedza z Księgi: +" + o.quizPw + " maks. PW." : "") + (o.zapasy ? " Zapasy z Methoru: dodatkowa mikstura." : ""), "info");
    wejdzNaPietro();
  }
  function kontynuuj() {
    var z = wczytaj(KL.zapis, null), B = z && bohater(z.bid);
    if (!B) { usun(KL.zapis); ekranStart(); return; }
    R = z; R.B = B;
    el.dziennik.innerHTML = "";
    wpis("Wracasz do lochu na początek " + R.pietro + ". piętra.", "info");
    wejdzNaPietro();
  }
  function zapiszWyprawe() {
    var kopia = {}; for (var kl in R) if (kl !== "B") kopia[kl] = R[kl];
    zapisz(KL.zapis, kopia);
  }
  function infoPietra(n) {
    if (n === 1) return { motyw: "kanaly", boss: "krol", nazwa: nazwaMotywu("kanaly") };
    if (n % 5 === 0) { var b = D.BOSSOWIE[(n / 5 - 1) % D.BOSSOWIE.length]; return { motyw: b.motyw, boss: b.id, nazwa: b.nazwa }; }
    var m = D.CYKL_MOTYWOW[(n - 2) % D.CYKL_MOTYWOW.length];
    return { motyw: m, boss: null, nazwa: nazwaMotywu(m) };
  }
  function wejdzNaPietro() {
    var info = infoPietra(R.pietro), g = null, proby = 0;
    while (!g && proby < 80) { g = generuj(info, R.pietro); proby++; }
    G = g; G.info = info; G.koniec = false;
    var P = R.P;
    P.x = G.start.x; P.y = G.start.y; P.raz = {}; P.dzika = 0; P.tymczasowe = 0; P.cien = 0; P.siec = 0; P.krokWiatru = false; P.darmowe = 0;
    if (ma("wyczucie")) G.znane[G.schody.y][G.schody.x] = true;
    pokazEkran("gra");
    ustawRozmiar();
    obliczWidok();
    wpis("— Piętro " + R.pietro + ": " + info.nazwa + " —", "wazne naglowek-pietra");
    if (info.boss) wpis(D.WROGOWIE[info.boss].wejscie, "zly");
    zapiszWyprawe();
    rysuj();
  }

  /* ═════════ Generator piętra ═════════ */
  function generuj(info, n) {
    var mapa = [], x, y, i;
    for (y = 0; y < H; y++) { mapa.push([]); for (x = 0; x < W; x++) mapa[y].push(1); }
    var pokoje = [];
    for (i = 0; i < 260 && pokoje.length < 9; i++) {
      var w = los(5, 9), h = los(4, 6), px = los(1, W - w - 2), py = los(2, H - h - 2), ok = true;
      for (var j = 0; j < pokoje.length; j++) {
        var p = pokoje[j];
        if (px < p.x + p.w + 2 && px + w + 2 > p.x && py < p.y + p.h + 2 && py + h + 2 > p.y) { ok = false; break; }
      }
      if (ok) pokoje.push({ x: px, y: py, w: w, h: h, cx: px + (w >> 1), cy: py + (h >> 1) });
    }
    if (pokoje.length < 7) return null;
    pokoje.forEach(function (p) { for (var yy = p.y; yy < p.y + p.h; yy++) for (var xx = p.x; xx < p.x + p.w; xx++) mapa[yy][xx] = 0; });
    for (i = 1; i < pokoje.length; i++) {
      var a = pokoje[i - 1], b = pokoje[i];
      if (Math.random() < 0.5) { poziomo(mapa, a.cx, b.cx, a.cy); pionowo(mapa, a.cy, b.cy, b.cx); }
      else { pionowo(mapa, a.cy, b.cy, a.cx); poziomo(mapa, a.cx, b.cx, b.cy); }
    }
    var g = { mapa: mapa, pokoje: pokoje, obiekty: {}, przedmioty: {}, wrogowie: [], widac: [], znane: [] };
    for (y = 0; y < H; y++) { g.widac.push(new Array(W).fill(false)); g.znane.push(new Array(W).fill(false)); }
    g.start = { x: pokoje[0].cx, y: pokoje[0].cy };

    var odl = mapaOdl(g, g.start.x, g.start.y), naj = 1;
    for (i = 1; i < pokoje.length; i++) if (odl[pokoje[i].cy][pokoje[i].cx] > odl[pokoje[naj].cy][pokoje[naj].cx]) naj = i;
    var komnata = pokoje[naj];
    if (odl[komnata.cy][komnata.cx] >= 9999) return null;
    g.schody = { x: komnata.cx, y: komnata.cy };
    g.obiekty[komnata.cy * W + komnata.cx] = { typ: "schody" };

    // ciekawostki: malowidła na ścianach, księgi i postacie w pokojach
    var naPrzemian = Math.random() < 0.5 ? 0 : 1;
    pokoje.forEach(function (p, idx) {
      if (idx === 0) return;
      if (Math.random() < 0.45) {
        var mx = los(p.x + 1, p.x + p.w - 2), my = p.y - 1;
        if (mapa[my][mx] === 1 && mapa[my - 1] && mapa[my - 1][mx] === 1) {
          var fm = wybierzFakt(["m"], info.motyw);
          if (fm) g.obiekty[my * W + mx] = { typ: "malowidlo", fakt: fm };
        }
      }
      if (p === komnata) return;
      var ile = p.w * p.h >= 42 ? 2 : 1;
      for (var q = 0; q < ile; q++) {
        var pole = wolneWnetrze(g, p);
        if (!pole) break;
        var typ = naPrzemian++ % 2 === 0 ? "k" : "p";
        var f = wybierzFakt([typ], info.motyw) || wybierzFakt([typ === "k" ? "p" : "k"], info.motyw);
        if (f) g.obiekty[pole.y * W + pole.x] = { typ: f.typ === "k" ? "ksiega" : "postac", fakt: f };
      }
    });

    // przeciwnicy
    var pula = D.MOTYWY[info.motyw].wrogowie, dodatkowi = Math.min(3, Math.floor((n - 1) / 3));
    pokoje.forEach(function (p, idx) {
      if (idx === 0) return;
      if (p === komnata && info.boss) {
        var bx = komnata.cx + (komnata.cx + 1 < komnata.x + komnata.w ? 1 : -1);
        stworzWroga(g, info.boss, bx, komnata.cy, n);
        postawWroga(g, p, losWazony(pula), n);
        return;
      }
      var ile = los(1, 2) + dodatkowi;
      for (var q = 0; q < ile; q++) postawWroga(g, p, losWazony(pula), n);
    });

    // przedmioty
    var lista = [], m = Math.max(1, 3 - Math.floor((n - 1) / 4)), c = Math.max(1, 4 - Math.floor((n - 1) / 3));
    for (i = 0; i < m; i++) lista.push("mikstura");
    for (i = 0; i < c; i++) lista.push("ciastko");
    lista.forEach(function (typ) {
      for (var q = 0; q < 40; q++) {
        var p = wybierz(pokoje), xx = los(p.x, p.x + p.w - 1), yy = los(p.y, p.y + p.h - 1), kl = yy * W + xx;
        if (!g.obiekty[kl] && !g.przedmioty[kl] && !(xx === g.start.x && yy === g.start.y)) { g.przedmioty[kl] = typ; break; }
      }
    });
    return g;
  }
  function poziomo(m, x1, x2, y) { for (var x = Math.min(x1, x2); x <= Math.max(x1, x2); x++) m[y][x] = 0; }
  function pionowo(m, y1, y2, x) { for (var y = Math.min(y1, y2); y <= Math.max(y1, y2); y++) m[y][x] = 0; }
  function wolneWnetrze(g, p) {
    for (var q = 0; q < 30; q++) {
      var x = los(p.x + 1, p.x + p.w - 2), y = los(p.y + 1, p.y + p.h - 2);
      if (!g.obiekty[y * W + x] && !(x === g.start.x && y === g.start.y)) return { x: x, y: y };
    }
    return null;
  }
  function wybierzFakt(typy, motyw) {
    function filtr(lista, tylkoNowe) {
      return lista.filter(function (f) { return typy.indexOf(f.typ) >= 0 && !R.uzyte[f.id] && (!tylkoNowe || !meta.przeczytane[f.id]); });
    }
    var kand = filtr(FAKTY[motyw] || [], true);
    if (!kand.length) kand = filtr(WSZYSTKIE, true);
    if (!kand.length) kand = filtr(FAKTY[motyw] || [], false);
    if (!kand.length) kand = filtr(WSZYSTKIE, false);
    if (!kand.length) return null;
    var f = wybierz(kand); R.uzyte[f.id] = 1; return f;
  }
  function stworzWroga(g, id, x, y, n) {
    var d = D.WROGOWIE[id], m = mnoznik(n);
    var w = {
      id: id, d: d, x: x, y: y, nazwa: d.nazwa,
      maxPw: Math.max(1, Math.round(d.pw * m)), kp: d.kp + Math.floor((n - 1) / 3), atk: d.atk + Math.floor((n - 1) / 3),
      kn: d.kn, ks: d.ks, kb: d.kb + Math.floor((n - 1) / 3), pd: Math.round(d.pd * (1 + 0.2 * (n - 1))),
      swiadomy: false, sprowokowany: false, ogluszony: 0, strach: 0, korzenie: 0, trucizna: 0, spowolniony: 0, cdPrzyz: d.coIle || 0, cdSiec: 0, cdStrzal: 0
    };
    w.pw = w.maxPw; g.wrogowie.push(w); return w;
  }
  function postawWroga(g, p, id, n) {
    for (var q = 0; q < 30; q++) {
      var x = los(p.x, p.x + p.w - 1), y = los(p.y, p.y + p.h - 1);
      if (!g.obiekty[y * W + x] && !wrogW(g, x, y)) { stworzWroga(g, id, x, y, n); return; }
    }
  }
  function wrogW(g, x, y) { for (var i = 0; i < g.wrogowie.length; i++) if (g.wrogowie[i].x === x && g.wrogowie[i].y === y) return g.wrogowie[i]; return null; }
  function wrogNa(x, y) { return wrogW(G, x, y); }
  function przejscieW(g, x, y) { return x >= 0 && y >= 0 && x < W && y < H && g.mapa[y][x] === 0 && !g.obiekty[y * W + x]; }
  function przejscie(x, y) { return przejscieW(G, x, y); }
  function mapaOdl(g, sx, sy) {
    var d = [], y; for (y = 0; y < H; y++) d.push(new Array(W).fill(9999));
    var kol = [[sx, sy]]; d[sy][sx] = 0;
    for (var i = 0; i < kol.length; i++) {
      var cx = kol[i][0], cy = kol[i][1];
      for (var v = 0; v < 4; v++) {
        var nx = cx + [1, -1, 0, 0][v], ny = cy + [0, 0, 1, -1][v];
        if (przejscieW(g, nx, ny) && d[ny][nx] > d[cy][cx] + 1) { d[ny][nx] = d[cy][cx] + 1; kol.push([nx, ny]); }
      }
    }
    return d;
  }
  function bossZyje() { return G.wrogowie.some(function (w) { return w.d.boss; }); }

  /* ═════════ Pole widzenia ═════════ */
  function obliczWidok() {
    var P = R.P, Rz = wzrokG(), x, y;
    for (y = 0; y < H; y++) for (x = 0; x < W; x++) G.widac[y][x] = false;
    for (y = P.y - Rz; y <= P.y + Rz; y++) for (x = P.x - Rz; x <= P.x + Rz; x++) {
      if (x < 0 || y < 0 || x >= W || y >= H) continue;
      if ((x - P.x) * (x - P.x) + (y - P.y) * (y - P.y) > Rz * Rz + 1) continue;
      linia(P.x, P.y, x, y);
    }
  }
  function linia(x0, y0, x1, y1) {
    var dx = Math.abs(x1 - x0), dy = Math.abs(y1 - y0), sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1, err = dx - dy;
    for (;;) {
      G.widac[y0][x0] = true; G.znane[y0][x0] = true;
      if (G.mapa[y0][x0] === 1) return;
      if (x0 === x1 && y0 === y1) return;
      var e2 = 2 * err;
      if (e2 > -dy) { err -= dy; x0 += sx; }
      if (e2 < dx) { err += dx; y0 += sy; }
    }
  }

  /* ═════════ Dziennik ═════════ */
  function wpis(tekst, klasa) {
    var p = document.createElement("p");
    if (klasa) p.className = klasa;
    p.innerHTML = '<span class="t">T' + (R ? R.tura : 0) + "</span>" + esc(tekst);
    el.dziennik.appendChild(p);
    while (el.dziennik.children.length > 120) el.dziennik.removeChild(el.dziennik.firstChild);
    el.dziennik.scrollTop = el.dziennik.scrollHeight;
  }

  /* ═════════ Akcje gracza ═════════ */
  var KIER = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0], w: [0, -1], s: [0, 1], a: [-1, 0], d: [1, 0] };

  function ruch(dx, dy) {
    var P = R.P;
    if (P.krokWiatru) { P.krokWiatru = false; skok(dx, dy); return; }
    var nx = P.x + dx, ny = P.y + dy, kl = ny * W + nx, o = G.obiekty[kl];
    if (o) { obiekt(o); return; }
    var w = wrogNa(nx, ny);
    if (w) { atakGracza(w); if (R.B.id === "asi" && G.wrogowie.indexOf(w) >= 0) atakGracza(w, true); koniecTury(); return; }
    if (G.mapa[ny][nx] === 1) { DZWIEK.sciana(); return; }
    if (P.siec > 0) { wpis("Szarpiesz się w pajęczynie. Nie możesz się ruszyć.", "zly"); koniecTury(); return; }
    P.x = nx; P.y = ny; DZWIEK.krok();
    podnies(kl);
    if (Math.random() < 0.025) wpis(wybierz(R.B.gadki), "info");
    koniecTury();
  }
  function skok(dx, dy) {
    var P = R.P, kroki = 0;
    for (var i = 0; i < 3; i++) {
      var nx = P.x + dx, ny = P.y + dy, w = wrogNa(nx, ny);
      if (w) { wpis("Krok wiatru kończy się ciosem!", "dobry"); atakGracza(w); if (G.wrogowie.indexOf(w) >= 0) atakGracza(w, true); break; }
      if (!przejscie(nx, ny)) break;
      P.x = nx; P.y = ny; kroki++; podnies(ny * W + nx);
    }
    DZWIEK.cien();
    if (kroki) wpis("Krok wiatru: przemieszczasz się o " + kroki + (kroki === 1 ? " pole." : " pola."), "info");
    koniecTury();
  }
  function podnies(kl) {
    var prz = G.przedmioty[kl], P = R.P;
    if (!prz) return;
    delete G.przedmioty[kl]; DZWIEK.podnies();
    if (prz === "mikstura") { P.mikstury++; wpis("Znajdujesz miksturę leczenia. (Q, żeby wypić)", "dobry"); return; }
    var ile = (3 + 2 * ma("zielarz")) * (R.B.id === "mave" ? 2 : 1);
    lecz(ile);
    wpis(R.B.id === "mave" ? "Ciastko! Mave zjada je z namaszczeniem. +" + ile + " PW." : "Znajdujesz ciastko. Czerstwe, ale ciastko. +" + ile + " PW.", "dobry");
  }
  function mikstura() {
    var P = R.P;
    if (P.mikstury <= 0) { wpis("Nie masz mikstur.", "info"); return; }
    if (P.pw >= P.maxPw) { wpis("Jesteś w pełni sił, szkoda mikstury.", "info"); return; }
    P.mikstury--; DZWIEK.leczenie();
    var ile = rzut(2, 4) + 2 + 4 * ma("zielarz"); lecz(ile);
    wpis("Wypijasz miksturę leczenia: +" + ile + " PW (2k4+2" + (ma("zielarz") ? "+4" : "") + ").", "dobry");
    koniecTury();
  }
  function czekaj() { koniecTury(); }

  function atakGracza(w, drugi) {
    var P = R.P, B = R.B, r = k(20);
    if (r === 1 && ma("szczesciarz") && !P.raz.szczescie) { P.raz.szczescie = 1; wpis("Szczęściarz! Przerzucasz naturalną 1.", "info"); r = k(20); }
    var atk = atakG(), suma = r + atk, bron = bronG();
    var nieswiadomy = !w.swiadomy || P.cien > 0;
    var zUkrycia = B.id === "norik" && nieswiadomy;
    var krytyk = r === 20 || (zUkrycia && ma("smiertelny") > 0);
    var opis = (drugi ? "Drugi cios" : "Atakujesz " + bron.nazwa) + ": k20 (" + r + ") + " + atk + " = " + suma + " kontra KP " + w.kp;
    if (P.cien > 0) P.cien = 0;
    w.swiadomy = true; w.sprowokowany = true;
    if (r === 1) { DZWIEK.pudlo(); wpis("Naturalna 1! " + wybierz(B.pudlo), "zly"); return; }
    if (!krytyk && suma < w.kp) { DZWIEK.pudlo(); wpis(opis + " — pudło."); return; }
    var kn = drugi ? 1 : bron.kn, ks = drugi ? 4 : bron.ks, kb = bron.kb;
    var obr = rzut(krytyk ? kn * 2 : kn, ks) + kb, sklad = kn + "k" + ks + (kb ? "+" + kb : "");
    if (zUkrycia) { obr += rzut(krytyk ? 4 : 2, 6); sklad += " + " + (krytyk ? 4 : 2) + "k6 z ukrycia"; }
    if (ma("determinacja") && P.pw < P.maxPw / 2) { obr += k(6); sklad += " + 1k6 determinacji"; }
    if (ma("bezwzglednosc") && w.pw < w.maxPw) { obr += k(4); sklad += " + 1k4"; }
    if (krytyk) { DZWIEK.krytyk(); wpis((r === 20 ? "Naturalna 20! " : "Śmiertelny cios! ") + "Trafienie krytyczne: " + w.nazwa + " obrywa " + obr + " (" + sklad + ", kości podwojone).", "dobry wazne"); }
    else { DZWIEK.trafienie(); wpis(opis + " — trafienie. " + w.nazwa + " obrywa " + obr + " (" + sklad + ").", "dobry"); }
    if (ma("zatrute")) w.trucizna = 3;
    if (ma("ogluszajace") && Math.random() < 0.25) { w.ogluszony = Math.max(w.ogluszony, 1); wpis(w.nazwa + " zatacza się ogłuszony.", "dobry"); }
    zran(w, obr);
  }
  function zran(w, obr) {
    if (G.wrogowie.indexOf(w) < 0) return;
    w.pw -= obr;
    if (w.pw > 0) return;
    G.wrogowie.splice(G.wrogowie.indexOf(w), 1);
    DZWIEK.zgon(); R.zabici++;
    wpis(w.nazwa + " pada martwy. +" + w.pd + " PD.", "dobry");
    if (w.d.boss) {
      wpis("Pieczęć na schodach pęka z trzaskiem. Droga w dół stoi otworem.", "dobry wazne");
      if (w.id === "krol" && !meta.krol[R.B.id]) { meta.krol[R.B.id] = true; zapiszMeta(); }
    }
    if (ma("gorliwosc")) { var h = k(6) + Math.floor(R.P.poziom / 2); lecz(h); wpis("Gorliwość: +" + h + " PW.", "dobry"); }
    dodajPD(w.pd);
  }
  function najblizszyWidoczny(zasieg) {
    var P = R.P, cel = null, naj = 9999;
    G.wrogowie.forEach(function (w) {
      if (!G.widac[w.y][w.x] || cheb(w.x, w.y, P.x, P.y) > zasieg) return;
      var d = Math.abs(w.x - P.x) + Math.abs(w.y - P.y);
      if (d < naj) { naj = d; cel = w; }
    });
    return cel;
  }
  function sasiedzi(skos) {
    var P = R.P;
    return G.wrogowie.filter(function (w) {
      var dx = Math.abs(w.x - P.x), dy = Math.abs(w.y - P.y);
      return skos ? (dx <= 1 && dy <= 1 && dx + dy > 0) : dx + dy === 1;
    });
  }
  function odepchnij(w) {
    var P = R.P, sx = Math.sign(w.x - P.x), sy = Math.sign(w.y - P.y), nx = w.x + sx, ny = w.y + sy;
    if (przejscie(nx, ny) && !wrogNa(nx, ny) && !(nx === P.x && ny === P.y)) { w.x = nx; w.y = ny; }
  }
  function rzutNaTrafienie(w, premia, nazwa) {
    var r = k(20), suma = r + premia;
    var traf = r !== 1 && (r === 20 || suma >= w.kp);
    wpis(nazwa + ": k20 (" + r + ") + " + premia + " = " + suma + " kontra KP " + w.kp + (traf ? (r === 20 ? " — krytyk!" : " — trafienie.") : " — pudło."), traf ? "dobry" : "");
    return traf ? (r === 20 ? 2 : 1) : 0;
  }

  /* ───── Zdolność pod Spacją ───── */
  function zdolnosc() {
    var B = R.B, P = R.P, cel, o;
    if (B.id === "ilvaren") {
      if (P.ladunki <= 0) { sztuczka(); return; }
      if (R.alt) {
        var wok = sasiedzi(true);
        if (!wok.length) {
          if (najblizszyWidoczny(8)) { wpis("Fala gromu działa tylko na wrogów tuż obok — zamiast niej rzucasz sztuczkę (bez zużycia komórki).", "info"); sztuczka(); return; }
          wpis("Wokół nie ma wrogów dla Fali gromu.", "info"); return;
        }
        P.ladunki--; DZWIEK.grom();
        wpis("Rzucasz Falę gromu (komórka zaklęć)! Powietrze huczy.", "dobry wazne");
        wok.forEach(function (w) { var d = rzut(2, 8) + bieglosc(); odepchnij(w); w.swiadomy = true; wpis(w.nazwa + " obrywa " + d + " (2k8" + (bieglosc() ? "+" + bieglosc() : "") + ") i odlatuje.", "dobry"); zran(w, d); });
        koniecTury(); return;
      }
      cel = najblizszyWidoczny(99);
      if (!cel) { wpis("Nie widzisz żadnego celu dla pocisków.", "info"); return; }
      P.ladunki--; DZWIEK.czar();
      var n = ma("wzmocnione") ? 4 : 3; o = rzut(n, 4) + n;
      wpis("Rzucasz Magiczny pocisk: " + n + " pociski trafiają bez rzutu. " + cel.nazwa + " obrywa " + o + " (" + n + "k4+" + n + ").", "dobry");
      cel.swiadomy = true; cel.sprowokowany = true; zran(cel, o); koniecTury(); return;
    }
    if (B.id === "mave") {
      if (R.alt) {
        if (P.odnowa > 0) { wpis("Splątanie: jeszcze " + P.odnowa + " tur odnowienia.", "info"); return; }
        if (!splatanie()) return;
        P.odnowa = 9; koniecTury(); return;
      }
      if (P.ladunki <= 0) { wpis("Termos pusty. Tragedia. Na schodach dolejesz porcję.", "info"); return; }
      if (P.pw >= P.maxPw) { wpis("Mave jest w pełni sił. Szkoda herbaty.", "info"); return; }
      P.ladunki--; DZWIEK.leczenie();
      o = rzut(2, 4) + 5 + 3 * ma("pelny_termos"); lecz(o);
      wpis("Krótki odpoczynek: herbata i ciastko. Odzyskujesz " + o + " PW.", "dobry"); koniecTury(); return;
    }
    if (P.odnowa > 0) { wpis((R.alt ? B.alt.nazwa : B.zdolnosc) + ": jeszcze " + P.odnowa + " tur odnowienia.", "info"); return; }
    if (B.id === "katamin") {
      if (R.alt) { if (!drugiOddech()) return; P.odnowa = 15; koniecTury(); return; }
      var obok = sasiedzi(false);
      if (!obok.length) { wpis("Nie ma kogo uderzyć tarczą.", "info"); return; }
      var cele = ma("wielka_tarcza") ? obok : [obok[0]];
      P.odnowa = 6 - 2 * ma("wielka_tarcza"); DZWIEK.krytyk();
      wpis("Akcja dodatkowa: Uderzenie tarczą! Tarcza przynajmniej trafia.", "dobry wazne");
      cele.forEach(function (w) {
        var d = rzut(1, 4) + 2 + bieglosc(); w.ogluszony = w.d.boss ? 1 : 3; w.swiadomy = true;
        wpis(w.nazwa + " nie zdaje rzutu obronnego na Kondycję: " + d + " obrażeń i ogłuszenie.", "dobry"); zran(w, d);
      });
      koniecTury(); return;
    }
    if (B.id === "norik") {
      if (R.alt) {
        cel = najblizszyWidoczny(6);
        if (!cel) { wpis("Nie widzisz celu w zasięgu sztyletu (6 pól).", "info"); return; }
        var nies = !cel.swiadomy || P.cien > 0, kr = nies && ma("smiertelny");
        var t = kr ? 2 : rzutNaTrafienie(cel, atakG(), "Rzut sztyletem");
        P.odnowa = 3; if (P.cien > 0) P.cien = 0; cel.swiadomy = true; cel.sprowokowany = true;
        if (t) {
          var d2 = rzut(t, 4) + 3 + (nies ? rzut(2 * t, 6) : 0);
          wpis((kr ? "Śmiertelny cios! " : "") + "Sztylet wbija się w cel: " + cel.nazwa + " obrywa " + d2 + (nies ? " (z ukrycia)." : "."), "dobry");
          if (ma("zatrute")) cel.trucizna = 3;
          zran(cel, d2);
        }
        koniecTury(); return;
      }
      P.odnowa = 9 - 3 * ma("skradanie"); P.cien = 4; DZWIEK.cien();
      wpis("Akcja dodatkowa: Ukrycie. Rzut na Skradanie: " + (k(20) + 9) + ". Znikasz w cieniu na 4 tury, wrogowie gubią trop.", "dobry");
      G.wrogowie.forEach(function (x) { x.swiadomy = false; });
      koniecTury(); return;
    }
    if (B.id === "asi") {
      if (R.alt) {
        var s = sasiedzi(true);
        if (!s.length) { wpis("Ogłuszający cios wymaga wroga tuż obok.", "info"); return; }
        var cel2 = s[0], tr = rzutNaTrafienie(cel2, atakG(), "Ogłuszający cios"), br = bronG();
        P.odnowa = 5; cel2.swiadomy = true; cel2.sprowokowany = true;
        if (tr) { var d3 = rzut(br.kn * tr, br.ks) + br.kb; cel2.ogluszony = cel2.d.boss ? 1 : 2; wpis(cel2.nazwa + " obrywa " + d3 + " i jest ogłuszony.", "dobry"); zran(cel2, d3); }
        koniecTury(); return;
      }
      var wokol = sasiedzi(true);
      if (!wokol.length) { wpis("Wokół nie ma nikogo, na kim można by ćwiczyć pokorę.", "info"); return; }
      P.odnowa = 7 - 3 * ma("dyscyplina"); DZWIEK.krytyk();
      wpis("Wydajesz punkt skupienia: Nawałnica ciosów!", "dobry wazne");
      wokol.forEach(function (x) { var d = rzut(1, 8) + 2 + (ma("dyscyplina") ? rzut(1, 8) : 0); x.swiadomy = true; x.sprowokowany = true; wpis(x.nazwa + " obrywa " + d + ".", "dobry"); zran(x, d); });
      koniecTury(); return;
    }
  }
  function sztuczka() {
    var cel = najblizszyWidoczny(8), mroz = ma("promien_mrozu") > 0, nazwa = mroz ? "Promień mrozu" : "Ognisty pocisk";
    if (!cel) { wpis("Brak komórek zaklęć, a dla sztuczki (" + nazwa + ") nie ma celu w zasięgu 8 pól.", "info"); return; }
    DZWIEK.czar();
    var t = rzutNaTrafienie(cel, 5 + bieglosc(), nazwa + " (sztuczka, nie zużywa komórek)");
    cel.swiadomy = true; cel.sprowokowany = true;
    if (t) {
      var d = rzut(t, 10) + bieglosc() + (mroz ? rzut(t, 6) : 0);
      if (mroz) cel.spowolniony = 2;
      wpis(cel.nazwa + " obrywa " + d + (mroz ? " i porusza się wolniej." : "."), "dobry"); zran(cel, d);
    }
    koniecTury();
  }
  function splatanie() {
    var P = R.P, cele = G.wrogowie.filter(function (w) { return G.widac[w.y][w.x] && cheb(w.x, w.y, P.x, P.y) <= 3; });
    if (!cele.length) { wpis("W promieniu 3 pól nie ma wrogów do oplątania.", "info"); return false; }
    DZWIEK.leczenie();
    cele.forEach(function (w) { w.korzenie = 3; w.swiadomy = true; w.sprowokowany = true; });
    wpis("Pnącza wyrastają z posadzki i oplatają " + cele.length + (cele.length === 1 ? " wroga" : " wrogów") + " na 3 tury.", "dobry");
    return true;
  }
  function drugiOddech() {
    var P = R.P;
    if (P.pw >= P.maxPw) { wpis("Jesteś w pełni sił. Drugi oddech zostaw na później.", "info"); return false; }
    var h = k(10) + P.poziom; lecz(h); DZWIEK.leczenie();
    wpis("Drugi oddech: Katamin otrząsa się i odzyskuje " + h + " PW (1k10 + poziom).", "dobry");
    return true;
  }

  /* ───── Zdolności z kart (klawisze 1–3) ───── */
  var EFEKTY = {
    kula_ognia: function () {
      var cel = najblizszyWidoczny(99);
      if (!cel) { wpis("Kula ognia: nie widzisz celu.", "info"); return false; }
      var d = rzut(3, 6) + bieglosc(), trafieni = G.wrogowie.filter(function (w) { return cheb(w.x, w.y, cel.x, cel.y) <= 2; });
      DZWIEK.ogien();
      wpis("Kula ognia rozkwita wokół celu! " + trafieni.length + (trafieni.length === 1 ? " wróg obrywa " : " wrogów obrywa po ") + d + " (3k6" + (bieglosc() ? "+" + bieglosc() : "") + ").", "dobry wazne");
      trafieni.forEach(function (w) { w.swiadomy = true; w.sprowokowany = true; zran(w, d); });
      return true;
    },
    mglisty_krok: function () {
      var P = R.P, naj = null, wynik = -1;
      for (var y = P.y - 6; y <= P.y + 6; y++) for (var x = P.x - 6; x <= P.x + 6; x++) {
        if (x < 0 || y < 0 || x >= W || y >= H || !G.widac[y][x] || !przejscie(x, y) || wrogNa(x, y) || cheb(x, y, P.x, P.y) < 2) continue;
        var m = 99; G.wrogowie.forEach(function (w) { if (w.swiadomy || G.widac[w.y][w.x]) m = Math.min(m, cheb(w.x, w.y, x, y)); });
        if (m > wynik) { wynik = m; naj = [x, y]; }
      }
      if (!naj) { wpis("Mglisty krok: nie ma dokąd się przenieść.", "info"); return false; }
      P.x = naj[0]; P.y = naj[1]; DZWIEK.cien();
      wpis("Mglisty krok: znikasz w srebrnej mgle i pojawiasz się kilka pól dalej.", "dobry");
      podnies(P.y * W + P.x); obliczWidok();
      return true;
    },
    skrzypce: function () {
      var P = R.P, cele = G.wrogowie.filter(function (w) { return G.widac[w.y][w.x] && cheb(w.x, w.y, P.x, P.y) <= 5; });
      if (!cele.length) { wpis("Nie ma przed kim grać. Ilvaren chowa skrzypce z żalem.", "info"); return false; }
      DZWIEK.skrzypce();
      cele.forEach(function (w) { w.strach = w.d.boss ? 1 : 3; w.swiadomy = true; });
      wpis("Ilvaren gra na skrzypcach. Okropnie. " + cele.length + (cele.length === 1 ? " wróg ucieka" : " wrogów ucieka") + " w popłochu.", "dobry wazne");
      return true;
    },
    dzika_postac: function () {
      var P = R.P; P.dzika = 15; P.tymczasowe = 15; DZWIEK.ryk();
      wpis("Dzika postać! Mave zmienia się w niedźwiedzia: +15 tymczasowych PW i pazury 2k6+3.", "dobry wazne");
      return true;
    },
    splatanie: function () { return splatanie(); },
    drugi_oddech: function () { return drugiOddech(); },
    przyplyw: function () { R.P.darmowe = 3; DZWIEK.awans(); wpis("Przypływ sił! Twoje 2 kolejne akcje nie dadzą wrogom tury.", "dobry wazne"); return true; },
    krok_wiatru: function () { R.P.krokWiatru = true; DZWIEK.cien(); wpis("Krok wiatru: następny ruch przeniesie cię nawet o 3 pola.", "dobry"); return "bez-tury"; }
  };
  function aktywna(i) {
    var P = R.P, id = P.aktywne[i];
    if (!id) { wpis("Pod klawiszem " + (i + 1) + " nie masz jeszcze zdolności. Zdobywaj karty przy awansie.", "info"); return; }
    var c = karta(id);
    if (c.razNaPietro && P.raz[id]) { wpis(c.nazwa + ": już użyte na tym piętrze.", "info"); return; }
    if (c.odnowa && (P.cd[id] || 0) > 0) { wpis(c.nazwa + ": jeszcze " + P.cd[id] + " tur odnowienia.", "info"); return; }
    if (c.koszt && P.ladunki < c.koszt) { wpis(c.nazwa + ": potrzebujesz " + c.koszt + (c.koszt === 1 ? " komórki" : " komórek") + " zaklęć.", "info"); return; }
    var w = EFEKTY[id]();
    if (!w) return;
    if (c.koszt) P.ladunki -= c.koszt;
    if (c.odnowa) P.cd[id] = c.odnowa;
    if (c.razNaPietro) P.raz[id] = 1;
    if (w === "bez-tury") { rysuj(); return; }
    koniecTury();
  }

  /* ═════════ Obiekty: schody i ciekawostki ═════════ */
  function obiekt(o) {
    if (o.typ === "schody") {
      if (bossZyje()) { DZWIEK.sciana(); wpis("Schody zamyka pieczęć. Dopóki żyje strażnik piętra, nie ustąpi.", "info"); return; }
      pokazOkno("schody",
        '<p class="etykieta">Schody w dół</p><h3>Zejść na ' + (R.pietro + 1) + ". piętro?</h3>" +
        "<p>Niżej czeka: <b>" + esc(infoPietra(R.pietro + 1).nazwa) + "</b>. Na schodach krótko odpoczniesz, ale na to piętro już nie wrócisz.</p>" +
        '<div class="okno-przyciski"><button class="przycisk" data-akcja="zejdz">Zejdź niżej (T / Enter)</button><button class="przycisk drugi" data-akcja="zostan">Zostań (inny klawisz)</button></div>', "okno-maly");
      return;
    }
    var f = o.fakt, etyk = { k: "Księga", m: "Malowidło", p: "Spotkanie" }[f.typ], bonus = "", P = R.P;
    var nowa = !meta.przeczytane[f.id];
    if (!o.czytane) {
      o.czytane = true;
      var h = 2 + (nowa ? 1 : 0) + (nowa ? 2 * ma("erudyta") : 0);
      var pd = nowa ? Math.round(6 * (1 + 0.2 * (R.pietro - 1))) * (ma("erudyta") ? 2 : 1) : 2;
      lecz(h);
      bonus = (nowa ? "Nowa ciekawostka" : "Znasz już tę historię") + ": +" + h + " PW, +" + pd + " PD";
      if (R.B.id === "ilvaren" && P.ladunki < P.maxLadunki) { P.ladunki++; bonus += ", komórka zaklęć"; }
      if (nowa) { meta.przeczytane[f.id] = 1; zapiszMeta(); R.wiedza++; }
      wpis(etyk + ": „" + f.n + "”" + (nowa ? "" : " (już znana)") + ". " + bonus + ".", nowa ? "wiedza" : "info");
      dodajPD(pd);
    }
    DZWIEK.wiedza();
    pokazOkno("info",
      '<p class="etykieta">' + etyk + (nowa ? ' · <span class="nowa">nowa</span>' : "") + "</p><h3>" + esc(f.n) + "</h3><p>" +
      (f.typ === "p" ? "„" + esc(f.x) + "”" : esc(f.x)) + "</p>" + (bonus ? '<p class="bonus">' + esc(bonus) + "</p>" : "") +
      '<p class="dalej">Naciśnij dowolny klawisz</p>', "okno-maly");
    rysuj();
  }
  function zejdz() {
    var P = R.P, B = R.B;
    R.pietro++;
    var ulecz = Math.round(P.maxPw * 0.25) + 8 * ma("dobrojagody"), msg = [];
    P.pw = Math.min(P.maxPw, P.pw + ulecz); msg.push("Krótki odpoczynek na schodach: +" + ulecz + " PW");
    if (B.id === "ilvaren") {
      var odz = ma("regeneracja") ? P.maxLadunki - P.ladunki : Math.min(2, P.maxLadunki - P.ladunki);
      if (odz > 0) { P.ladunki += odz; msg.push("+" + odz + (odz === 1 ? " komórka" : " komórki") + " zaklęć"); }
    }
    if (B.id === "mave" && !R.alt && P.ladunki < P.maxLadunki) { P.ladunki++; msg.push("+1 porcja herbaty"); }
    if (ma("kontakty") && Math.random() < 0.6) { P.mikstury++; msg.push("ktoś zostawił ci miksturę"); }
    P.trucizna = 0;
    meta.najglebiej[B.id] = Math.max(meta.najglebiej[B.id] || 0, R.pietro); zapiszMeta();
    DZWIEK.schody();
    wejdzNaPietro();
    wpis(msg.join(", ") + ".", "dobry");
  }

  /* ═════════ Doświadczenie, awans i karty ═════════ */
  function dodajPD(n) {
    var P = R.P; P.pd += n;
    while (P.pd >= prog(P.poziom + 1)) {
      P.poziom++; R.awanse++;
      DZWIEK.awans();
      wpis("Awans! " + R.B.imie + " osiąga " + P.poziom + ". poziom.", "dobry wazne");
      przyrostPoziomu();
    }
  }
  function przyrostPoziomu() {
    var P = R.P, B = R.B, r = k(B.kosc), przyrost = Math.max(r, Math.ceil(B.kosc / 2)) + 1 + 2 * ma("krasnoludzka");
    P.maxPw += przyrost; P.pw += przyrost;
    wpis("Rzut kością wytrzymałości: k" + B.kosc + " (" + r + ") → +" + przyrost + " maks. PW.", "dobry");
    if ([5, 9, 13, 17].indexOf(P.poziom) >= 0) wpis("Premia z biegłości rośnie: +1 do trafienia i do mocy zdolności.", "dobry");
    if (B.id === "ilvaren" && P.poziom % 2 === 1) { P.maxLadunki++; P.ladunki++; wpis("Nowa komórka zaklęć.", "dobry"); }
    if (B.id === "mave" && P.poziom % 4 === 0) { P.maxLadunki++; P.ladunki++; wpis("Do termosu mieści się kolejna porcja herbaty.", "dobry"); }
  }
  function dostepna(c) {
    if (c.dla !== "*" && c.dla !== R.B.id) return false;
    if (c.wymaga === "podst" && R.alt) return false;
    if (c.wymaga === "alt" && !R.alt) return false;
    if (c.wymaga === "erudyta" && !odbl().erudyta) return false;
    return ma(c.id) < (c.max || 1);
  }
  function losujOferte() {
    var pula = D.KARTY.filter(dostepna), wynik = [];
    while (wynik.length < 3 && pula.length) {
      var wagi = {}; pula.forEach(function (c, i) { wagi[i] = c.dla === "*" ? 2 : 3; });
      var i = +losWazony(wagi); wynik.push(pula[i]); pula.splice(i, 1);
    }
    if (!wynik.length) wynik.push(karta("wytrzymalosc"));
    return wynik;
  }
  function pokazKarty() {
    var oferta = losujOferte(), P = R.P, poziom = P.poziom - R.awanse + 1;
    var html = '<p class="etykieta">Awans na ' + poziom + '. poziom</p><h3>Wybierz kartę</h3><div class="karty-rzad">' +
      oferta.map(function (c, i) { return kartaHTML(c, i); }).join("") + "</div>" +
      '<p class="maly srodek-txt">Klawisze 1–' + oferta.length + " albo kliknij kartę." +
      (R.przelosowania > 0 ? ' <button class="przycisk drugi maly-przycisk" data-akcja="przelosuj">R — przelosuj (zostało: ' + R.przelosowania + ")</button>" : "") + "</p>";
    pokazOkno("karty", html, "okno-karty", null, oferta);
  }
  function wybierzKarte(i) {
    var oferta = OKNO && OKNO.dane, c = oferta && oferta[i];
    if (!c) return;
    zamknijOkno(true);
    wezKarte(c); R.awanse--; DZWIEK.karta();
    poTurze();
  }
  function przelosuj() { if (R.przelosowania > 0) { R.przelosowania--; zamknijOkno(true); pokazKarty(); } }
  function wezKarte(c) {
    var P = R.P;
    P.karty[c.id] = (P.karty[c.id] || 0) + 1;
    if (c.id === "wytrzymalosc") { P.maxPw += 6; P.pw += 6; }
    if (c.id === "zapasy") P.mikstury += 2;
    if (c.id === "krasnoludzka") { P.maxPw += 2 * P.poziom; P.pw += 2 * P.poziom; }
    if (c.id === "regeneracja") { P.maxLadunki++; P.ladunki++; }
    if (c.id === "pelny_termos") { P.maxLadunki += 2; P.ladunki += 2; }
    if (c.id === "wyczucie" && G) G.znane[G.schody.y][G.schody.x] = true;
    if (c.aktywna && P.aktywne.indexOf(c.id) < 0) P.aktywne.push(c.id);
    wpis("Nowa karta: „" + c.nazwa + "”" + (c.aktywna ? " (klawisz " + (P.aktywne.indexOf(c.id) + 1) + ")" : "") + ".", "dobry");
  }
  function opisTypu(c) {
    if (!c.aktywna) return "Pasywna";
    return "Aktywna · " + (c.koszt ? c.koszt + (c.koszt === 1 ? " komórka" : " komórki") : c.odnowa ? "odnowienie " + c.odnowa + " tur" : "raz na piętro");
  }
  function kartaHTML(c, i, mini) {
    var B = c.dla === "*" ? null : bohater(c.dla), ile = R ? ma(c.id) : 0;
    if (mini) {
      return '<span class="karta-mini" style="--kolor:' + (B ? B.kolor : "#b08a45") + '" title="' + esc(c.nazwa + " — " + c.opis) + '">' +
        '<canvas width="24" height="24" data-ikona="' + c.ikona + '"></canvas>' + (ile > 1 ? "<b>×" + ile + "</b>" : "") + "</span>";
    }
    return '<button class="karta-ul ' + (B ? "klasowa" : "ogolna") + '" data-karta="' + i + '" style="--kolor:' + (B ? B.kolor : "#b08a45") + '">' +
      '<span class="k-gora">' + (B ? esc(B.imie) : "Ogólna") + "</span>" +
      '<span class="k-obraz"><canvas width="64" height="64" data-ikona="' + c.ikona + '"></canvas></span>' +
      '<span class="k-nazwa">' + esc(c.nazwa) + "</span>" +
      '<span class="k-typ">' + esc(opisTypu(c)) + "</span>" +
      '<span class="k-opis">' + esc(c.opis) + "</span>" +
      (ile ? '<span class="k-ile">Masz już: ' + ile + "</span>" : "") +
      '<span class="k-klawisz">' + (i + 1) + "</span></button>";
  }
  function narysujIkony(root) {
    root.querySelectorAll("canvas[data-ikona]").forEach(function (cv) {
      var cx = cv.getContext("2d"), sz = cv.width, skala = Math.floor(sz / 8), off = Math.floor((sz - skala * 8) / 2);
      cx.clearRect(0, 0, sz, sz);
      GR.rysuj(cx, GR.IKONY[cv.getAttribute("data-ikona")], off, off, skala);
    });
  }

  /* ═════════ Tura przeciwników ═════════ */
  function koniecTury() {
    var P = R.P;
    if (G.koniec) return;
    R.tura++;
    if (P.odnowa > 0) P.odnowa--;
    for (var id in P.cd) if (P.cd[id] > 0) P.cd[id]--;
    if (P.tarczaCd > 0) P.tarczaCd--;
    if (P.unikCd > 0) P.unikCd--;
    if (R.B.id === "mave" && R.tura % 3 === 0 && P.pw < P.maxPw) P.pw++;
    if (P.dzika > 0) { P.dzika--; if (!P.dzika) { P.tymczasowe = 0; wpis("Mave wraca do swojej postaci. Trochę zdyszana.", "info"); } }
    if (P.siec > 0) P.siec--;
    if (P.trucizna > 0) {
      P.trucizna--; var t = k(4); P.pw -= t; wpis("Trucizna pali w żyłach: −" + t + " PW.", "zly");
      if (P.pw <= 0) { smierc("trucizna"); return; }
    }
    obliczWidok();
    if (P.darmowe > 0) { P.darmowe--; if (P.darmowe < 2) wpis("Przypływ sił: wrogowie nie nadążają.", "info"); poTurze(); return; }
    var odl = mapaOdl(G, P.x, P.y), lista = G.wrogowie.slice();
    for (var i = 0; i < lista.length; i++) {
      if (G.koniec) return;
      if (G.wrogowie.indexOf(lista[i]) >= 0) turaWroga(lista[i], odl);
    }
    if (G.koniec) return;
    if (P.cien > 0) { P.cien--; if (!P.cien) wpis("Wychodzisz z cienia.", "info"); }
    poTurze();
  }
  function poTurze() {
    rysuj();
    if (R && R.awanse > 0 && !OKNO && G && !G.koniec) pokazKarty();
  }
  function turaWroga(w, odl) {
    var P = R.P;
    if (w.trucizna > 0) { w.trucizna--; var t = k(4); wpis(w.nazwa + " słabnie od trucizny: −" + t + ".", "dobry"); zran(w, t); if (G.wrogowie.indexOf(w) < 0) return; }
    var zakorzeniony = w.korzenie > 0; if (w.korzenie > 0) w.korzenie--;
    if (w.ogluszony > 0) { w.ogluszony--; return; }
    if (w.strach > 0) { w.strach--; uciekaj(w, odl); return; }
    if (P.cien > 0) { w.swiadomy = false; return; }
    if (!w.swiadomy) {
      if (!G.widac[w.y][w.x]) return;
      if (R.B.id === "norik" && Math.random() < (ma("skradanie") ? 0.75 : 0.5)) return;
      if (ma("przyjaciel") && w.d.zwierze && !w.sprowokowany) return;
      w.swiadomy = true;
      wpis(w.nazwa + " cię zauważa" + (w.d.boss ? "! Rzut na inicjatywę!" : "."), "zly");
      return;
    }
    var dx = Math.abs(w.x - P.x), dy = Math.abs(w.y - P.y), dyst = Math.max(dx, dy);
    if (w.d.przyzywa) {
      w.cdPrzyz--;
      if (w.cdPrzyz <= 0 && G.wrogowie.length < 16) {
        var wolne = [[1, 0], [-1, 0], [0, 1], [0, -1]].map(function (v) { return [w.x + v[0], w.y + v[1]]; })
          .filter(function (c) { return przejscie(c[0], c[1]) && !wrogNa(c[0], c[1]) && !(c[0] === P.x && c[1] === P.y); });
        if (wolne.length) {
          w.cdPrzyz = w.d.coIle;
          var c = wybierz(wolne), s = stworzWroga(G, wybierz(w.d.przyzywa), c[0], c[1], R.pietro);
          s.swiadomy = true; s.pd = Math.round(s.pd / 2);
          wpis(w.nazwa + " przyzywa sługę: " + s.nazwa + "!", "zly");
          return;
        }
      }
    }
    if (dx + dy === 1) { atakWroga(w, false); return; }
    if (w.d.dystans && G.widac[w.y][w.x] && dyst <= w.d.dystans) {
      if (w.d.siec) {
        if (w.cdSiec <= 0) { w.cdSiec = 4; atakWroga(w, true); return; }
        w.cdSiec--;
      } else if (w.cdStrzal <= 0) { w.cdStrzal = w.d.przeladowanie || 0; atakWroga(w, true); return; }
      else { w.cdStrzal--; if (w.d.przeladowanie) { if (G.widac[w.y][w.x] && Math.random() < 0.5) wpis(w.nazwa + " " + (w.d.przeladowanieTxt || "przeładowuje") + ".", "info"); return; } }
    }
    if (zakorzeniony) return;
    if (w.d.wolny && R.tura % 2 === 0) return;
    if (w.spowolniony > 0) { w.spowolniony--; if (R.tura % 2 === 0) return; }
    var kroki = w.d.szybki ? 2 : 1;
    for (var q = 0; q < kroki; q++) {
      if (Math.abs(w.x - P.x) + Math.abs(w.y - P.y) === 1) break;
      krok(w, odl, -1);
    }
  }
  function krok(w, odl, kier) { // kier -1 = do gracza, +1 = od gracza
    var P = R.P, akt = odl[w.y][w.x], cel = null;
    [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (v) {
      var nx = w.x + v[0], ny = w.y + v[1];
      if (!przejscie(nx, ny) || wrogNa(nx, ny) || (nx === P.x && ny === P.y)) return;
      var d = odl[ny][nx];
      if (d >= 9999) return;
      if (kier < 0 ? d < akt : d > akt) { akt = d; cel = [nx, ny]; }
    });
    if (cel) { w.x = cel[0]; w.y = cel[1]; }
  }
  function uciekaj(w, odl) { krok(w, odl, 1); }
  function atakWroga(w, dystansowy) {
    var P = R.P, r = k(20), suma = r + w.atk, lap = dystansowy && ma("lapanie");
    if (lap) suma -= 4;
    var kp = kpG(), trafia = r !== 1 && (r === 20 || suma >= kp);
    var wstep = w.nazwa + (dystansowy ? " strzela (" + (w.d.pocisk || "pocisk") + ")" : " atakuje") + ": k20 (" + r + ") + " + w.atk + (lap ? " − 4" : "") + " = " + suma + " kontra twoja KP " + kp;
    if (trafia && r !== 20 && ma("tarcza_ilv") && P.tarczaCd <= 0 && suma < kp + 5) {
      P.tarczaCd = 6; DZWIEK.czar();
      wpis(wstep + ". Reakcja: Tarcza! +5 KP i cios zamienia się w pudło.", "dobry"); return;
    }
    if (!trafia) { wpis(wstep + " — pudło."); return; }
    var obr = rzut(r === 20 ? w.kn * 2 : w.kn, w.ks) + w.kb, dop = "";
    if (ma("mistrz_tarczy")) { obr = Math.max(1, obr - 2); dop += ", tarcza −2"; }
    if (lap) { var l = k(10); obr = Math.max(0, obr - l); dop += ", łapiesz pocisk: −" + l; }
    if (ma("unik") && P.unikCd <= 0 && obr > 1) { obr = Math.ceil(obr / 2); P.unikCd = 3; dop += ", unik: połowa"; }
    if (P.tymczasowe > 0) { var wch = Math.min(P.tymczasowe, obr); P.tymczasowe -= wch; obr -= wch; if (wch) dop += ", futro pochłania " + wch; }
    P.pw -= obr; DZWIEK.rana();
    wpis((r === 20 ? w.nazwa + " wyrzuca naturalną 20! Krytyk: " : wstep + " — trafienie. ") + "Tracisz " + obr + " PW" + (dop ? " (" + dop.slice(2) + ")" : "") + ".", "zly");
    if (!dystansowy && ma("ciernie")) { var c = k(4) + 1; wpis("Ciernie ranią: " + w.nazwa + " obrywa " + c + ".", "dobry"); zran(w, c); }
    if (w.d.trucizna && obr > 0 && Math.random() < 0.5) { P.trucizna = 2; wpis("Zostajesz zatruty!", "zly"); }
    if (w.d.siec && Math.random() < (dystansowy ? 0.6 : 0.3)) { P.siec = dystansowy ? 2 : 1; wpis("Pajęczyna oplata ci nogi!", "zly"); }
    if (P.pw <= 0) smierc(w.nazwa);
  }

  /* ═════════ Koniec wyprawy ═════════ */
  function smierc(przyczyna) {
    if (G.koniec) return;
    G.koniec = true; R.P.pw = 0; DZWIEK.smierc();
    wpis("Padasz na posadzkę. Rzuty przeciw śmierci: 3, 5, 1. No cóż.", "zly wazne");
    rysuj();
    zakonczWyprawe(przyczyna === "trucizna" ? "Trucizna" : przyczyna, false);
  }
  function lepszy(a, b) { return a.pietro > b.pietro || (a.pietro === b.pietro && (a.poziom > b.poziom || (a.poziom === b.poziom && a.tury < b.tury))); }
  function zakonczWyprawe(przyczyna, porzucona) {
    var B = R.B, P = R.P;
    G.koniec = true;
    meta.najglebiej[B.id] = Math.max(meta.najglebiej[B.id] || 0, R.pietro);
    var wynik = { id: R.id, gracz: imieGracza() || "Bezimienny", bohater: B.imie, pietro: R.pietro, poziom: P.poziom, tury: R.tura, ciekawostki: R.wiedza, przyczyna: przyczyna, sesja: SESJA.numer };
    var rekord = !meta.najlepszy || lepszy(wynik, meta.najlepszy);
    if (rekord) meta.najlepszy = wynik;
    meta.historia.unshift(wynik); meta.historia = meta.historia.slice(0, 8);
    zapiszMeta(); usun(KL.zapis);
    dodajDoKolejki(wynik); wyslijKolejke();
    var talia = Object.keys(P.karty).map(function (id) { return kartaHTML(karta(id), 0, true); }).join("");
    pokazOkno("koniec",
      '<p class="etykieta">' + (porzucona ? "Wyprawa przerwana" : "Koniec wyprawy") + "</p><h3>" + esc(B.imie) + (porzucona ? " wraca na powierzchnię z " : " pada na ") + R.pietro + ". piętrze</h3>" +
      "<p>" + (porzucona ? "" : "Ostatni cios: " + esc(przyczyna) + ". ") + "Poziom " + P.poziom + ", " + R.tura + odm(R.tura, " tura", " tury", " tur") + ", " +
      R.zabici + odm(R.zabici, " pokonany wróg", " pokonanych wrogów", " pokonanych wrogów") + ", " + R.wiedza + odm(R.wiedza, " nowa ciekawostka", " nowe ciekawostki", " nowych ciekawostek") + ".</p>" +
      (rekord ? '<p class="bonus">Twój najlepszy wynik!</p>' : "") +
      (talia ? '<div class="talia talia-podsumowanie">' + talia + "</div>" : "") +
      (adresWynikow() ? '<p class="maly">Wynik trafi do tabeli drużyny.</p>' : "") +
      '<div class="okno-przyciski"><button class="przycisk" data-akcja="dalej">Dalej</button></div>', "okno-maly", function () { ekranStart(); });
  }

  /* ═════════ Rysowanie ═════════ */
  function szum(x, y) { var n = (x * 73856093) ^ (y * 19349663); n = (n ^ (n >> 13)) * 1274126177; return ((n ^ (n >> 16)) >>> 0) % 100; }
  function ustawRozmiar() {
    if (!G) return;
    var szer = el.plansza.clientWidth || 700, mob = szer < 600;
    G.vw = mob ? 21 : W; G.vh = mob ? 15 : H;
    if (el.canvas.width !== G.vw * T) el.canvas.width = G.vw * T;
    if (el.canvas.height !== G.vh * T) el.canvas.height = G.vh * T;
  }
  function rysujKafel(x, y, px, py, M) {
    var s = szum(x, y);
    if (G.mapa[y][x] === 1) {
      ctx.fillStyle = M.sciana[s % 2]; ctx.fillRect(px, py, T, T);
      if (M.wzor === "regaly" && y + 1 < H && G.mapa[y + 1][x] === 0) {
        ctx.fillStyle = "#4a3020"; ctx.fillRect(px, py, T, T);
        var kol = ["#8a2a2a", "#2a5a8a", "#3a7a3a", "#8a7a2a", "#5a3a7a"];
        for (var i = 0; i < 5; i++) { ctx.fillStyle = kol[(s + i) % 5]; ctx.fillRect(px + 1 + i * 3, py + 2 + ((s + i) % 2), 2, 5); ctx.fillRect(px + 1 + i * 3, py + 9 + ((s + i + 1) % 2), 2, 5); }
        ctx.fillStyle = "#2a1a10"; ctx.fillRect(px, py + 7, T, 1); ctx.fillRect(px, py + 15, T, 1);
        return;
      }
      ctx.fillStyle = M.fuga;
      if (M.wzor === "skala") { ctx.fillRect(px + (s % 9) + 2, py + ((s * 7) % 9) + 2, 3, 2); ctx.fillRect(px + ((s * 3) % 11), py + ((s * 5) % 12) + 1, 2, 2); return; }
      if (M.wzor === "plyty") { ctx.fillRect(px, py + 15, T, 1); ctx.fillRect(px + 15, py, 1, T); ctx.fillRect(px, py + 7, T, 1); return; }
      ctx.fillRect(px, py + 7, T, 1); ctx.fillRect(px, py + 15, T, 1);
      ctx.fillRect(px + (s % 2 ? 4 : 10), py, 1, 7); ctx.fillRect(px + (s % 2 ? 11 : 3), py + 8, 1, 7);
      return;
    }
    ctx.fillStyle = M.podloga[s % 3]; ctx.fillRect(px, py, T, T);
    if (M.wzor === "deski") { ctx.fillStyle = "rgba(40,20,10,.35)"; ctx.fillRect(px, py + 5, T, 1); ctx.fillRect(px, py + 10, T, 1); ctx.fillRect(px + (s % 12) + 2, py, 1, 5); }
    else if (M.wzor === "plyty" || M.wzor === "regaly") { ctx.fillStyle = "rgba(20,20,30,.25)"; ctx.fillRect(px, py + 15, T, 1); ctx.fillRect(px + 15, py, 1, T); }
    if (M.wzor === "cegla" && s < 8) { ctx.fillStyle = M.plamka; ctx.fillRect(px + 3, py + 5, 9, 5); }
    else if (M.wzor === "runy" && s < 4) { ctx.fillStyle = M.plamka; ctx.fillRect(px + 7, py + 4, 2, 8); ctx.fillRect(px + 4, py + 7, 8, 2); }
    else if (s < 12) { ctx.fillStyle = M.plamka; ctx.fillRect(px + (s % 9) + 2, py + ((s * 3) % 9) + 2, 2, 2); }
  }
  function rysuj() {
    if (!G || !R) return;
    var P = R.P, M = GR.MOTYWY[G.info.motyw], vw = G.vw || W, vh = G.vh || H;
    var ox = Math.max(0, Math.min(W - vw, P.x - (vw >> 1))), oy = Math.max(0, Math.min(H - vh, P.y - (vh >> 1)));
    ctx.fillStyle = "#0e0b09"; ctx.fillRect(0, 0, vw * T, vh * T);
    var x, y;
    for (y = oy; y < oy + vh; y++) for (x = ox; x < ox + vw; x++) {
      if (!G.znane[y][x]) continue;
      var px = (x - ox) * T, py = (y - oy) * T, kl = y * W + x;
      rysujKafel(x, y, px, py, M);
      var o = G.obiekty[kl];
      if (o) {
        if (o.typ === "postac") GR.rysuj(ctx, GR.S.postac, px, py, 2, { c: o.fakt.c || "#888" });
        else GR.rysuj(ctx, GR.S[o.typ], px, py, 2);
        if (o.typ === "schody" && bossZyje()) {
          ctx.strokeStyle = "#e03030"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(px + 2, py + 2); ctx.lineTo(px + 14, py + 14); ctx.moveTo(px + 14, py + 2); ctx.lineTo(px + 2, py + 14); ctx.stroke();
        }
        if (o.fakt && !o.czytane) {
          ctx.fillStyle = meta.przeczytane[o.fakt.id] ? "#c0b080" : "#ffe066";
          ctx.fillRect(px + 13, py, 2, 4); ctx.fillRect(px + 13, py + 5, 2, 2);
        }
      }
      var prz = G.przedmioty[kl];
      if (prz) GR.rysuj(ctx, GR.S[prz], px, py, 2);
      if (!G.widac[y][x]) { ctx.fillStyle = "rgba(10,8,6,.6)"; ctx.fillRect(px, py, T, T); }
    }
    G.wrogowie.forEach(function (w) {
      if (!G.widac[w.y][w.x] || w.x < ox || w.y < oy || w.x >= ox + vw || w.y >= oy + vh) return;
      var px = (w.x - ox) * T, py = (w.y - oy) * T;
      GR.rysuj(ctx, GR.S[w.id], px, py, 2);
      if (w.d.boss) { ctx.strokeStyle = "rgba(255,210,80,.8)"; ctx.lineWidth = 1; ctx.strokeRect(px + 0.5, py + 0.5, T - 1, T - 1); }
      if (w.pw < w.maxPw) { ctx.fillStyle = "#200"; ctx.fillRect(px + 1, py - 2, 14, 2); ctx.fillStyle = "#e03030"; ctx.fillRect(px + 1, py - 2, Math.max(1, Math.round(14 * w.pw / w.maxPw)), 2); }
      if (w.ogluszony > 0) { ctx.fillStyle = "#ffe066"; ctx.fillRect(px + 3, py - 5, 2, 2); ctx.fillRect(px + 7, py - 6, 2, 2); ctx.fillRect(px + 11, py - 5, 2, 2); }
      if (w.strach > 0) { ctx.fillStyle = "#ffffff"; ctx.fillRect(px + 14, py + 1, 2, 5); ctx.fillRect(px + 14, py + 7, 2, 2); }
      if (w.korzenie > 0) { ctx.fillStyle = "#4f9a3d"; ctx.fillRect(px + 1, py + 14, 14, 2); ctx.fillRect(px + 3, py + 11, 2, 3); ctx.fillRect(px + 11, py + 11, 2, 3); }
      if (w.trucizna > 0) { ctx.fillStyle = "#60e040"; ctx.fillRect(px, py + 1, 3, 3); }
    });
    ctx.globalAlpha = P.cien > 0 ? 0.45 : 1;
    GR.rysuj(ctx, P.dzika > 0 ? GR.S.niedzwiedz : GR.S[R.B.id], (P.x - ox) * T, (P.y - oy) * T, 2);
    ctx.globalAlpha = 1;
    if (P.siec > 0) { ctx.strokeStyle = "rgba(230,230,230,.8)"; ctx.lineWidth = 1; var sx = (P.x - ox) * T, sy = (P.y - oy) * T; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx + T, sy + T); ctx.moveTo(sx + T, sy); ctx.lineTo(sx, sy + T); ctx.stroke(); }
    hud();
  }
  function statusZdolnosci() {
    var P = R.P, B = R.B, nazwa = R.alt ? B.alt.nazwa : B.zdolnosc;
    if (B.id === "ilvaren") return P.ladunki > 0 ? nazwa + ": " + P.ladunki + "/" + P.maxLadunki + " kom." : '0/' + P.maxLadunki + ' kom. → <span class="gotowa">' + (ma("promien_mrozu") ? "Promień mrozu" : "Ognisty pocisk") + "</span> (sztuczka, bez limitu)";
    if (B.id === "mave" && !R.alt) return nazwa + ": " + P.ladunki + "/" + P.maxLadunki;
    return nazwa + ": " + (P.odnowa > 0 ? "za " + P.odnowa : '<span class="gotowa">gotowa</span>');
  }
  function statusAktywnej(id) {
    var c = karta(id), P = R.P;
    if (c.razNaPietro) return P.raz[id] ? "użyta" : '<span class="gotowa">gotowa</span>';
    if (c.odnowa) return (P.cd[id] || 0) > 0 ? "za " + P.cd[id] : '<span class="gotowa">gotowa</span>';
    if (c.koszt) return P.ladunki >= c.koszt ? '<span class="gotowa">' + c.koszt + " kom.</span>" : c.koszt + " kom.";
    return "";
  }
  function hud() {
    var P = R.P, B = R.B, nast = prog(P.poziom + 1), pop = prog(P.poziom);
    var pwProc = Math.max(0, Math.round(100 * P.pw / P.maxPw)), pdProc = Math.max(0, Math.min(100, Math.round(100 * (P.pd - pop) / (nast - pop))));
    var h = '<span class="kto">' + esc(B.imie) + " <small>poz. " + P.poziom + "</small></span>" +
      '<span class="pw"><b>PW</b> <span class="pasek-hud"><span style="width:' + pwProc + '%"></span></span> ' + Math.max(0, P.pw) + "/" + P.maxPw + (P.tymczasowe > 0 ? ' <span class="gotowa">+' + P.tymczasowe + "</span>" : "") + "</span>" +
      '<span class="pd"><b>PD</b> <span class="pasek-hud pd-pasek"><span style="width:' + pdProc + '%"></span></span> ' + P.pd + "/" + nast + "</span>" +
      "<span><b>KP</b> " + kpG() + "</span>" +
      "<span><b>Atak</b> +" + atakG() + "</span>" +
      "<span><b>Spacja</b> " + statusZdolnosci() + "</span>";
    P.aktywne.forEach(function (id, i) { h += "<span><b>" + (i + 1) + "</b> " + esc(karta(id).nazwa) + ": " + statusAktywnej(id) + "</span>"; });
    h += "<span><b>Q</b> mikstury: " + P.mikstury + "</span>";
    if (P.cien > 0) h += '<span class="gotowa">W cieniu (' + P.cien + ")</span>";
    if (P.dzika > 0) h += '<span class="gotowa">Niedźwiedź (' + P.dzika + ")</span>";
    if (P.krokWiatru) h += '<span class="gotowa">Krok wiatru gotowy</span>';
    if (P.darmowe > 0) h += '<span class="gotowa">Przypływ sił</span>';
    if (P.trucizna > 0) h += '<span class="zly-txt">Zatruty</span>';
    if (P.siec > 0) h += '<span class="zly-txt">W pajęczynie</span>';
    if (wyciszony) h += "<span>🔇</span>";
    el.hud.innerHTML = h;
    el.nazwaPietra.innerHTML = "<b>Piętro " + R.pietro + "</b> · " + esc(G.info.nazwa) + (bossZyje() ? ' · <span class="zly-txt">strażnik żyje</span>' : "") +
      ' <span class="maly-info">wrogowie: ' + G.wrogowie.length + " · nowe ciekawostki: " + R.wiedza + "</span>";
    var ids = Object.keys(P.karty);
    el.talia.innerHTML = ids.length ? ids.map(function (id) { return kartaHTML(karta(id), 0, true); }).join("") : '<span class="maly-info">Karty dostaniesz przy awansie na kolejny poziom.</span>';
    narysujIkony(el.talia);
  }

  /* ═════════ Okna ═════════ */
  function pokazOkno(typ, html, klasa, cb, dane) {
    OKNO = { typ: typ, cb: cb, dane: dane, od: Date.now() };
    el.nakladka.className = "nakladka " + (klasa || "");
    el.nakladkaTresc.innerHTML = html;
    el.nakladka.hidden = false;
    narysujIkony(el.nakladka);
  }
  function zamknijOkno(bezCb) {
    var o = OKNO; OKNO = null; el.nakladka.hidden = true;
    if (bezCb) return;
    if (o && typeof o.cb === "function") o.cb();
    else if (ekran === "gra") poTurze();
  }
  function akcjaOkna(akcja, nr) {
    if (!OKNO) return;
    if (OKNO.typ === "karty") { if (akcja === "karta") wybierzKarte(nr); else if (akcja === "przelosuj") przelosuj(); return; }
    if (OKNO.typ === "schody") { zamknijOkno(); if (akcja === "zejdz") zejdz(); return; }
    if (OKNO.typ === "alt") { if (akcja === "alt0" || akcja === "alt1") { var b = OKNO.dane; zamknijOkno(true); nowaWyprawa(b, akcja === "alt1"); } else zamknijOkno(true); return; }
    zamknijOkno();
  }

  /* ═════════ Ekrany ═════════ */
  function pokazEkran(n) {
    ekran = n;
    el.start.hidden = n !== "start"; el.wybor.hidden = n !== "wybor"; el.gra.hidden = n !== "gra";
    document.body.classList.toggle("w-grze", n === "gra");
  }
  function imieGracza() { return String(wczytaj(KL.gracz, "") || "").slice(0, 30); }
  function ekranStart() {
    if (OKNO) { OKNO = null; el.nakladka.hidden = true; }
    G = null; R = null;
    pokazEkran("start"); window.scrollTo(0, 0);
    var z = wczytaj(KL.zapis, null), zb = z && bohater(z.bid), adres = adresWynikow();
    var h = '<div class="start-uklad">' +
      '<section class="karta"><h2 class="sekcja-mala">Wyprawa</h2>' +
      (zb ? '<button class="przycisk szeroki" id="kontynuuj">Kontynuuj: ' + esc(zb.imie) + ", " + z.pietro + ". piętro, poz. " + z.P.poziom + " (K)</button>" : "") +
      '<button class="przycisk ' + (zb ? "drugi " : "") + 'szeroki" id="nowa">Nowa wyprawa (N)</button>' +
      (zb ? '<p class="maly">Nowa wyprawa zastąpi zapisaną.</p>' : "") +
      '<label class="pole">Imię gracza (do tabeli drużyny)<input id="imie-gracza" maxlength="30" value="' + esc(imieGracza()) + '" placeholder="np. Maciek"></label>' +
      "</section>" +
      '<section class="karta"><h2 class="sekcja-mala">Tabela drużyny</h2><div id="tabela"></div></section>' +
      '<section class="karta"><h2 class="sekcja-mala">Twoje rekordy</h2>' + htmlRekordy() + "</section>" +
      '<section class="karta"><h2 class="sekcja-mala">Odblokowania</h2><ul class="odblokowania">' +
      listaOdblokowan().map(function (o) { return '<li class="' + (o.ok ? "ok" : "") + '"><span class="znak">' + (o.ok ? "✓" : "🔒") + "</span><div><b>" + esc(o.n) + '</b> <span class="maly-info">' + esc(o.post) + '</span><br><span class="maly-info">' + esc(o.ok ? o.opis : o.war) + "</span></div></li>"; }).join("") +
      "</ul></section>" +
      '<section class="karta szeroka"><h2 class="sekcja-mala">Notatnik lochu <span class="maly-info">' + liczPrzeczytane() + " / " + WSZYSTKIE.length + " ciekawostek</span></h2>" + htmlNotatnik() + "</section>" +
      "</div>";
    el.startTresc.innerHTML = h;
    if (zb) document.getElementById("kontynuuj").addEventListener("click", kontynuuj);
    document.getElementById("nowa").addEventListener("click", ekranWybor);
    var ig = document.getElementById("imie-gracza");
    ig.addEventListener("input", function () { zapisz(KL.gracz, ig.value.trim()); });
    renderTabela();
    if (adres) { pobierzTabele(); wyslijKolejke(); }
    tik();
  }
  function htmlRekordy() {
    var h = '<ul class="rekordy">' + D.BOHATEROWIE.map(function (b) {
      var g = meta.najglebiej[b.id] || 0;
      return "<li><b>" + esc(b.imie) + "</b>: " + (g ? "najgłębiej " + g + ". piętro" : "jeszcze nie schodził(a)") + (meta.krol[b.id] ? ' <span title="Pokonał(a) Szczurzego Króla">👑</span>' : "") + "</li>";
    }).join("") + "</ul>";
    if (meta.najlepszy) h += '<p class="maly">Najlepsza wyprawa: ' + esc(meta.najlepszy.bohater) + ", " + meta.najlepszy.pietro + ". piętro, poziom " + meta.najlepszy.poziom + ".</p>";
    if (meta.historia.length) h += '<p class="maly">Ostatnio: ' + meta.historia.slice(0, 3).map(function (w) { return esc(w.bohater) + " — " + w.pietro + ". piętro"; }).join(" · ") + "</p>";
    return h;
  }
  function htmlNotatnik() {
    return Object.keys(FAKTY).map(function (m) {
      var znane = FAKTY[m].filter(function (f) { return meta.przeczytane[f.id]; });
      return '<details class="notatka"><summary>' + esc(nazwaMotywu(m)) + ' <span class="maly-info">' + znane.length + "/" + FAKTY[m].length + "</span></summary>" +
        (znane.length ? "<ul>" + znane.map(function (f) { return "<li><b>" + esc(f.n) + ".</b> " + esc(f.x) + "</li>"; }).join("") + "</ul>" : '<p class="maly-info">Jeszcze nic tu nie znalazłeś.</p>') + "</details>";
    }).join("");
  }
  function ekranWybor() {
    pokazEkran("wybor"); window.scrollTo(0, 0);
    var o = odbl();
    el.bohaterowie.innerHTML = "";
    D.BOHATEROWIE.forEach(function (B, i) {
      var b = document.createElement("button"), alt = o.alt(B.id), g = meta.najglebiej[B.id] || 0;
      b.className = "bohater";
      b.innerHTML = '<canvas width="56" height="56"></canvas>' +
        '<span class="imie"><kbd>' + (i + 1) + "</kbd>" + esc(B.imie) + "<small>" + esc((B.pelne ? B.pelne + " · " : "") + B.klasa) + "</small></span>" +
        '<span class="cechy">PW ' + B.pw + " · KP " + B.kp + " · atak +" + B.atk + " · " + B.kn + "k" + B.ks + (B.kb ? "+" + B.kb : "") + " · kość k" + B.kosc + "</span>" +
        '<p class="opis"><b>' + esc(B.zdolnosc) + ".</b> " + esc(B.opis) + " <em>" + esc(B.wada) + "</em></p>" +
        '<p class="opis alt-info">' + (alt ? "✓ <b>" + esc(B.alt.nazwa) + "</b> odblokowana — wybierzesz po kliknięciu." : "🔒 " + esc(B.alt.nazwa) + ": dotrzyj tym bohaterem na 5. piętro.") +
        (g ? " Rekord: " + g + ". piętro." : "") + "</p>";
      b.addEventListener("click", function () { wybierzBohatera(i); });
      el.bohaterowie.appendChild(b);
      GR.rysuj(b.querySelector("canvas").getContext("2d"), GR.S[B.id], 4, 4, 6);
    });
  }
  function wybierzBohatera(i) {
    var B = D.BOHATEROWIE[i];
    if (!odbl().alt(B.id)) { nowaWyprawa(B, false); return; }
    pokazOkno("alt", '<p class="etykieta">' + esc(B.imie) + "</p><h3>Wybierz zdolność startową</h3>" +
      '<div class="okno-przyciski kolumna">' +
      '<button class="przycisk" data-akcja="alt0">1 — ' + esc(B.zdolnosc) + "<small>" + esc(B.opis) + "</small></button>" +
      '<button class="przycisk" data-akcja="alt1">2 — ' + esc(B.alt.nazwa) + "<small>" + esc(B.alt.opis) + "</small></button></div>" +
      '<p class="dalej">Esc — wróć</p>', "okno-maly", null, B);
  }

  /* ═════════ Licznik do sesji ═════════ */
  function dwa(n) { return (n < 10 ? "0" : "") + n; }
  function tik() {
    var cel = new Date(SESJA.data).getTime(), r = cel - Date.now();
    var dataTxt = new Date(cel).toLocaleString("pl-PL", { weekday: "long", day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" });
    var duzy = document.getElementById("licznik-duzy");
    if (r <= 0) {
      if (el.pasek) el.pasek.innerHTML = "<b>Sesja nr " + SESJA.numer + "</b> · czas minął — sesja trwa albo już się odbyła!";
      if (duzy) duzy.innerHTML = '<div class="juz">Sesja nr ' + SESJA.numer + " — czas minął. Sesja trwa albo już się odbyła!</div>";
      return;
    }
    var s = Math.floor(r / 1000), d = Math.floor(s / 86400), g = Math.floor(s % 86400 / 3600), m = Math.floor(s % 3600 / 60), sk = s % 60;
    if (el.pasek) el.pasek.innerHTML = "<b>Do sesji nr " + SESJA.numer + ":</b> " + d + " d " + dwa(g) + ":" + dwa(m) + ":" + dwa(sk) + ' <span class="maly-info">· ' + esc(dataTxt) + "</span>";
    if (duzy) {
      duzy.innerHTML = '<p class="nadtytul">Do sesji nr ' + SESJA.numer + ' zostało</p><div class="licznik">' +
        "<div><strong>" + d + "</strong><span>dni</span></div><div><strong>" + dwa(g) + "</strong><span>godz.</span></div>" +
        "<div><strong>" + dwa(m) + "</strong><span>min</span></div><div><strong>" + dwa(sk) + "</strong><span>sek</span></div></div>" +
        '<p class="maly">' + esc(dataTxt.charAt(0).toUpperCase() + dataTxt.slice(1)) + "</p>";
    }
  }

  /* ═════════ Tabela wyników (serwer Cloudflare Workers + D1) ═════════ */
  var stanTabeli = { tekst: "", lista: null, razem: 0 }, wysylanie = false;
  function adresWynikow() { var a = (U.wyniki && U.wyniki.adres) || ""; return /^https?:\/\//.test(a) ? a : ""; }
  function dodajDoKolejki(w) { if (!adresWynikow()) return; var q = wczytaj(KL.kolejka, []); q.push(w); zapisz(KL.kolejka, q.slice(-20)); }
  function ustawStatus(t) { stanTabeli.tekst = t; renderTabela(); }
  function wyslijKolejke() {
    var a = adresWynikow();
    if (!a || wysylanie) return;
    var q = wczytaj(KL.kolejka, []);
    if (!q.length) return;
    wysylanie = true;
    var w = q[0], dane = new URLSearchParams();
    dane.append("akcja", "zapisz");
    Object.keys(w).forEach(function (kl) { dane.append(kl, String(w[kl])); });
    fetch(a, { method: "POST", body: dane }).then(function (r) { return r.json(); }).then(function (j) {
      wysylanie = false;
      if (j && j.ok) {
        var q2 = wczytaj(KL.kolejka, []).filter(function (x) { return x.id !== w.id; });
        zapisz(KL.kolejka, q2);
        if (q2.length) wyslijKolejke(); else pobierzTabele();
      } else ustawStatus("Serwer zwrócił błąd: " + ((j && j.blad) || "nieznany") + ".");
    }).catch(function () {
      wysylanie = false;
      ustawStatus("Nie udało się połączyć z serwerem. Wynik poczeka i wyśle się przy następnej wizycie.");
    });
  }
  function pobierzTabele() {
    var a = adresWynikow();
    if (!a) return;
    ustawStatus("Wczytuję tabelę…");
    fetch(a + (a.indexOf("?") < 0 ? "?" : "&") + "akcja=tabela")
      .then(function (r) { return r.json(); }).then(function (j) {
        if (j && j.ok) { stanTabeli.lista = j.wyniki || []; stanTabeli.razem = j.razem || 0; stanTabeli.tekst = ""; }
        else stanTabeli.tekst = "Błąd serwera: " + ((j && j.blad) || "nieznany") + ".";
        renderTabela();
      }).catch(function () { ustawStatus("Nie udało się wczytać tabeli (brak połączenia z serwerem)."); });
  }
  function renderTabela() {
    var box = document.getElementById("tabela");
    if (!box) return;
    if (!adresWynikow()) {
      box.innerHTML = '<p class="maly-info">Wspólna tabela nie jest jeszcze podłączona. Właściciel strony włącza ją według pliku INSTRUKCJA-TABELA-WYNIKOW.md.</p>';
      return;
    }
    var h = "", q = wczytaj(KL.kolejka, []);
    if (stanTabeli.lista && stanTabeli.lista.length) {
      h += '<table class="tabela-wynikow"><thead><tr><th>#</th><th>Gracz</th><th>Bohater</th><th>Piętro</th><th>Poz.</th></tr></thead><tbody>' +
        stanTabeli.lista.slice(0, 10).map(function (w, i) {
          return '<tr title="' + esc((w.przyczyna ? "Ostatni cios: " + w.przyczyna + " · " : "") + w.tury + " tur") + '"><td>' + (i + 1) + "</td><td>" + esc(w.gracz) + "</td><td>" + esc(w.bohater) + "</td><td>" + esc(w.pietro) + "</td><td>" + esc(w.poziom) + "</td></tr>";
        }).join("") + "</tbody></table>";
      if (stanTabeli.razem > 10) h += '<p class="maly-info">Wszystkich wypraw w tabeli: ' + stanTabeli.razem + ".</p>";
    } else if (stanTabeli.lista) h += '<p class="maly-info">Tabela jest pusta. Bądź pierwszy!</p>';
    if (stanTabeli.tekst) h += '<p class="maly-info">' + esc(stanTabeli.tekst) + "</p>";
    if (q.length) h += '<p class="maly-info">Czeka na wysłanie: ' + q.length + ".</p>";
    h += '<button class="przycisk drugi maly-przycisk" id="odswiez">Odśwież</button>';
    box.innerHTML = h;
    document.getElementById("odswiez").addEventListener("click", function () { pobierzTabele(); wyslijKolejke(); });
  }

  /* ═════════ Sterowanie ═════════ */
  function klawisz(key, powtorzony) {
    var kk = key.length === 1 ? key.toLowerCase() : key;
    if (kk === "m" && !OKNO) { wyciszony = !wyciszony; zapisz(KL.cisza, wyciszony); if (R && G) hud(); return true; }
    if (OKNO) return klawiszOkna(kk, powtorzony);
    if (ekran === "start") {
      if (kk === "n") { ekranWybor(); return true; }
      if ((kk === "k" || kk === "Enter") && wczytaj(KL.zapis, null)) { kontynuuj(); return true; }
      return false;
    }
    if (ekran === "wybor") {
      var n = parseInt(kk, 10);
      if (n >= 1 && n <= D.BOHATEROWIE.length) { wybierzBohatera(n - 1); return true; }
      if (kk === "Escape") { ekranStart(); return true; }
      return false;
    }
    if (ekran !== "gra" || !G || G.koniec) return false;
    if (KIER[kk]) { ruch(KIER[kk][0], KIER[kk][1]); return true; }
    if (kk === " ") { zdolnosc(); return true; }
    if (kk === "1" || kk === "2" || kk === "3") { aktywna(+kk - 1); return true; }
    if (kk === "q") { mikstura(); return true; }
    if (kk === "." || kk === "z") { czekaj(); return true; }
    return false;
  }
  function klawiszOkna(kk, powtorzony) {
    if (powtorzony || Date.now() - OKNO.od < 180) return true;
    var t = OKNO.typ;
    if (t === "karty") {
      if (kk === "1" || kk === "2" || kk === "3") wybierzKarte(+kk - 1);
      else if (kk === "r") przelosuj();
      return true;
    }
    if (t === "schody") { akcjaOkna(kk === "t" || kk === "Enter" ? "zejdz" : "zostan"); return true; }
    if (t === "alt") {
      if (kk === "1" || kk === "2") akcjaOkna(kk === "1" ? "alt0" : "alt1");
      else if (kk === "Escape") akcjaOkna("anuluj");
      return true;
    }
    akcjaOkna("dalej");
    return true;
  }
  function czyDotykowe() {
    var zap = wczytaj(KL.dotyk, null);
    if (zap !== null) return zap;
    return !!((window.matchMedia && window.matchMedia("(pointer: coarse)").matches) || "ontouchstart" in window || (navigator.maxTouchPoints || 0) > 0);
  }

  /* ═════════ Start ═════════ */
  document.addEventListener("DOMContentLoaded", function () {
    el.start = document.getElementById("ekran-start"); el.wybor = document.getElementById("ekran-wybor"); el.gra = document.getElementById("ekran-gra");
    el.startTresc = document.getElementById("start-tresc"); el.bohaterowie = document.getElementById("bohaterowie");
    el.hud = document.getElementById("hud"); el.nazwaPietra = document.getElementById("nazwa-pietra"); el.talia = document.getElementById("talia");
    el.dziennik = document.getElementById("dziennik"); el.plansza = document.getElementById("plansza"); el.canvas = document.getElementById("c");
    el.nakladka = document.getElementById("nakladka"); el.nakladkaTresc = document.getElementById("nakladka-tresc"); el.pasek = document.getElementById("licznik-pasek");
    ctx = el.canvas.getContext("2d");
    document.getElementById("nr-sesji").textContent = SESJA.numer;
    document.body.classList.toggle("dotyk-wl", czyDotykowe());

    document.addEventListener("keydown", function (e) {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.target && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
      if (klawisz(e.key, e.repeat)) e.preventDefault();
    });
    document.getElementById("dotyk").addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (b) { klawisz(b.getAttribute("data-k")); b.blur(); }
    });
    el.nakladka.addEventListener("click", function (e) {
      var b = e.target.closest("[data-akcja],[data-karta]");
      if (b) { if (b.hasAttribute("data-karta")) akcjaOkna("karta", +b.getAttribute("data-karta")); else akcjaOkna(b.getAttribute("data-akcja")); return; }
      if (OKNO && (OKNO.typ === "info" || OKNO.typ === "koniec") && Date.now() - OKNO.od > 180) akcjaOkna("dalej");
    });
    document.getElementById("menu").addEventListener("click", function () { this.blur(); ekranStart(); });
    document.getElementById("porzuc").addEventListener("click", function () {
      var b = this; b.blur();
      if (!R || !G || G.koniec) return;
      if (b.getAttribute("data-potwierdz")) { b.removeAttribute("data-potwierdz"); b.textContent = "Porzuć wyprawę"; zakonczWyprawe("Wycofał się z lochu", true); }
      else { b.setAttribute("data-potwierdz", "1"); b.textContent = "Na pewno? Kliknij jeszcze raz"; setTimeout(function () { b.removeAttribute("data-potwierdz"); b.textContent = "Porzuć wyprawę"; }, 4000); }
    });
    document.getElementById("przelacz-dotyk").addEventListener("click", function () {
      var wl = !document.body.classList.contains("dotyk-wl");
      document.body.classList.toggle("dotyk-wl", wl); zapisz(KL.dotyk, wl); this.blur();
      if (G) { ustawRozmiar(); rysuj(); }
    });
    window.addEventListener("resize", function () { if (G && ekran === "gra") { ustawRozmiar(); rysuj(); } });
    document.getElementById("wybor-wstecz").addEventListener("click", ekranStart);

    ekranStart();
    setInterval(tik, 1000);
  });

  // uchwyt do testów automatycznych
  window.__LOCH = {
    R: function () { return R; }, G: function () { return G; }, okno: function () { return OKNO; }, ekran: function () { return ekran; },
    klawisz: klawisz, meta: function () { return meta; }, prog: prog, akcjaOkna: akcjaOkna,
    dajPD: function (n) { dodajPD(n); poTurze(); }, smierc: function () { smierc("Test"); }
  };
})();
