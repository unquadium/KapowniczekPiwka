/* Loch pod Methorem — mini-roguelike strzegący licznika do sesji.
 * Bez bibliotek i serwera. Wygrana zapisuje się w przeglądarce (localStorage).
 */
(function () {
  "use strict";

  /* ═════════ USTAWIENIA SESJI — zmieniaj tutaj ═════════
   * data: rok-miesiąc-dzieńTgodzina:minuta:00+01:00  (zimą +01:00, latem +02:00)
   * Zmiana numeru sesji sprawia, że gracze muszą przejść loch od nowa. */
  var SESJA = { numer: 4, data: "2026-11-25T18:00:00+01:00" };

  var W = 44, H = 28, T = 16;
  var KLUCZ = "messir-licznik-sesja-" + SESJA.numer;

  /* ───────── Bohaterowie ───────── */
  var BOHATEROWIE = [
    {
      id: "ilvaren", imie: "Ilvaren", pelne: "z domu Srebrnego Księżyca", klasa: "Elf · mag",
      pw: 14, kp: 12, atk: 2, kn: 1, ks: 4, kb: 0, bron: "laską z neryanahrei", wzrok: 7,
      zdolnosc: "Magiczny pocisk", ladunki: 5,
      opis: "Trzy pociski zawsze trafiają najbliższego widocznego wroga (3k4+3). 5 komórek zaklęć; każda nowa ciekawostka zwraca jedną.",
      wada: "Słaby w zwarciu. Gadatliwy.",
      pudlo: ["Ilvaren zaczyna tłumaczyć wrogowi teorię magii zamiast go uderzyć.", "Laska trafia w ścianę. Ilvaren przeprasza ścianę."],
      gadki: ["Ilvaren opowiada pustemu korytarzowi o drzewach neryanahrei.", "Ilvaren nuci melodię, którą umie zagrać na skrzypcach. Prawie.", "Ilvaren pyta na głos: „A dlaczego właściwie lochy są wilgotne?”. Nikt nie odpowiada."]
    },
    {
      id: "mave", imie: "Mave", pelne: "", klasa: "Niziołek · druidka",
      pw: 22, kp: 14, atk: 4, kn: 1, ks: 8, kb: 2, bron: "sierpem", wzrok: 5,
      zdolnosc: "Herbata i ciastko", ladunki: 4,
      opis: "Leczy 2k4+4 PW (4 porcje). Co 4 tury odzyskuje 1 PW. Znalezione ciastka leczą ją podwójnie.",
      wada: "Kiepska spostrzegawczość: widzi tylko na 5 pól.",
      pudlo: ["Mave macha sierpem tam, gdzie wróg stał chwilę temu. Chyba.", "Mave nie zauważyła, że wróg jest po drugiej stronie."],
      gadki: ["Mave mija coś ważnego. Chyba.", "Mave zastanawia się, czy w lochu podają herbatę.", "Mave wyczuwa ciastka. Albo pleśń. Trudno powiedzieć."]
    },
    {
      id: "katamin", imie: "Katamin", pelne: "z rodu Kata", klasa: "Krasnolud · tarczownik",
      pw: 28, kp: 17, atk: 1, kn: 1, ks: 10, kb: 3, bron: "młotem", wzrok: 7,
      zdolnosc: "Uderzenie tarczą", odnowa: 6,
      opis: "Ogłusza sąsiedniego wroga na 3 tury i zadaje 1k4+2 (odnowienie 6 tur). Najwięcej PW i najwyższa KP.",
      wada: "Młot bije mocno (1k10+3), ale rzadko trafia.",
      pudlo: ["Młot ze świstem mija cel i wbija się w posadzkę. Klasyka.", "Katamin trafia idealnie w miejsce, gdzie wroga nie ma."],
      gadki: ["Katamin poleruje łysinę. Morale rośnie.", "Katamin gładzi podbródek w zamyśleniu. Brody nadal brak.", "Katamin mruczy, że krasnoludzkie lochy są porządniejsze."]
    },
    {
      id: "norik", imie: "Norik", pelne: "Dralo", klasa: "Elf · łotrzyk",
      pw: 20, kp: 15, atk: 5, kn: 1, ks: 8, kb: 3, bron: "rapierem", wzrok: 7,
      zdolnosc: "Krok w cień", odnowa: 9,
      opis: "Znika na 4 tury: wrogowie gubią trop (odnowienie 9 tur). Atak z ukrycia na nieświadomego wroga: +2k6.",
      wada: "Przemytnik z zasadami. Wrogowie często go nie zauważają.",
      pudlo: ["Norik w ostatniej chwili cofa ostrze. Zasady to zasady.", "Rapier tnie powietrze. Norik udaje, że to był zwód."],
      gadki: ["Norik odruchowo szacuje, ile cła uniknąłby tym korytarzem.", "Norik zauważa świetną skrytkę. Zapamiętuje ją na później.", "Norik upewnia się, że nikt z drużyny niczego stąd nie kradnie."]
    },
    {
      id: "asi", imie: "Asi", pelne: "", klasa: "Człowiek · mnich",
      pw: 24, kp: 16, atk: 4, kn: 1, ks: 6, kb: 2, bron: "pięścią", wzrok: 7,
      zdolnosc: "Nawałnica ciosów", odnowa: 7,
      opis: "Uderza wszystkich wrogów dookoła za 1k8+2 (odnowienie 7 tur). W każdej turze atakuje dwa razy.",
      wada: "Głęboko wierzący. Wrogowie tego nie doceniają.",
      pudlo: ["Asi wznosi modlitwę w najgorszym możliwym momencie.", "Cios mija cel. Asi uznaje to za próbę wiary."],
      gadki: ["Asi szepcze modlitwę i strzela kostkami palców.", "Asi błogosławi korytarz. Na wszelki wypadek także pięścią.", "Asi rozważa miłosierdzie. Krótko."]
    }
  ];

  /* ───────── Przeciwnicy ───────── */
  var WROGOWIE = {
    szczur: { nazwa: "Szczur zarazy", pw: 5, kp: 11, atk: 3, kn: 1, ks: 4, kb: 0, waga: 5 },
    dusiciel: { nazwa: "Dusiciel", pw: 10, kp: 12, atk: 4, kn: 1, ks: 6, kb: 0, waga: 3 },
    zbir: { nazwa: "Zbir z Wysp Korsarzy", pw: 9, kp: 13, atk: 4, kn: 1, ks: 6, kb: 1, waga: 3 },
    ozywieniec: { nazwa: "Ożywieniec", pw: 14, kp: 10, atk: 3, kn: 1, ks: 8, kb: 0, wolny: true, waga: 2 },
    krol: { nazwa: "Szczurzy Król", pw: 26, kp: 14, atk: 5, kn: 1, ks: 8, kb: 2, boss: true, waga: 0 }
  };

  /* ───────── Ciekawostki ze świata Messiru ───────── */
  var KSIEGI = [
    ["Kalendarz Republiki", "Rok liczy 336 dni: dwanaście miesięcy po dwadzieścia osiem dni. Każdy miesiąc zaczyna się nowiem, więc kto zgubił kalendarz, może po prostu spojrzeć na Księżyc."],
    ["Statut Akademii Magii", "Akademią kieruje Rada Magów złożona z dwunastu magów. Ktoś dopisał na marginesie: „I spróbuj ich zebrać na jedno zebranie”."],
    ["Kronika Kręgu Magów", "W 156 roku ludzie i elfy wspólnie założyli w Methorze Krąg Magów, żeby odzyskać wiedzę utraconą w Wojnach Ludów."],
    ["Traktat yautański (odpis)", "Pokój Yautański z 1183 roku zakończył Wielką Rebelię. Królestwo Messiru stało się Republiką, a Curumo, Arandil i Olleendil uzyskały niepodległość."],
    ["Dziennik z kwarantanny", "„Dzień dwusetny. Bramy Methoru nadal zamknięte. Szczury jedzą lepiej niż my”. W 1199 roku zaraza odcięła stolicę od świata na cały rok."],
    ["Księga rachunkowa mennicy", "Mennicę w Grollsey zamknięto osiem lat po wojnie, bo się nie opłacała. Największe mennice Republiki biją monety w Methorze."],
    ["Poradnik przybysza", "Obywatelstwo Republiki dostaje się po pięciu latach życia w kraju i formalnym procesie. Albo od ręki, przez ślub z obywatelem. Autor poleca drugą metodę."],
    ["Regulamin Rady", "Każdy Radca może mieć najwyżej pięciu doradców i żaden nie może być jego krewnym. Rozdział o kuzynach żony ktoś starannie wyrwał."],
    ["Zielnik rolnika", "W Republice uprawia się głównie pszenicę i owies. Chmiel udaje się rzadko, przez glebę i klimat, co tłumaczy miny piwowarów."],
    ["Cennik eksportowy", "Republika sprzedaje za granicę produkty rolne, konie, ogary bojowe i rzadkie komponenty magiczne. Ogarów nie wolno głaskać przed zapłatą."],
    ["Notatki hutnika", "Wielki piec w północnej, przemysłowej dzielnicy Methoru ma około czterdziestu metrów wysokości. Wytapia się w nim surówkę z rudy żelaza, węgla drzewnego i wapienia."],
    ["Katalog biblioteki Akademii", "Najstarsze dzieła spisano po staroelficku. Najgroźniejsze manuskrypty chronią zaklęcia, a zwykli studenci dostają kopie. Ta księga też jest kopią."]
  ];
  var MALOWIDLA = [
    ["Pałac Tutora w słońcu", "Pałac odnawia się zwykle przed wyborem nowego Tutora. Mieszkańcy wierzą, że dopóki pałac jest piękny, Republice będzie się wiodło."],
    ["Godło Republiki", "Krzew różany wpisany w tarczę na białym tle. Ktoś domalował jednej róży wąsy."],
    ["Śmierć Volbomira Warkoczobrodego", "Volbomir poległ w walkach o Methor podczas Wielkiej Rebelii i stał się symbolem walki z tyranią. Malarz bardzo się postarał przy brodzie."],
    ["Portret Saili Innadril", "Bezkompromisowa, inteligentna i politycznie sprytna. Przejęła władzę w 1200 roku, gdy stolica miała dość zimy, powodzi i zarazy. Z portretu patrzy tak, jakby wiedziała, co tu robisz."],
    ["Przemarsz w Święto Niepodległości", "Osiemnastego Lotesse ulicami Methoru idzie uroczysty przemarsz, śpiewa się hymn i słucha przemówień. Na obrazie połowa tłumu ziewa."],
    ["Boska Aktorka", "Posąg Yassea’narre z głównej świątyni panteonu w Methorze. Bogini prawie nie ma świątyń: artyści mówią, że jej świątynia jest wszędzie tam, gdzie widać zalążek sztuki. Tutaj raczej nie."],
    ["Wielka zima 1198", "Tutor wysłał śmiałków na północ, by odnaleźli istotę winną mrozom. Nie zdążyli, bo przyszła wiosna. Na obrazie stoją w śniegu i wyglądają na zawiedzionych."],
    ["Montisiliero z lotu gryfa", "Stolica rzemiosła zbudowana na planie koła. Zewnętrzne dzielnice są surowe: prawie żadnych parków, fresków ani rzeźb. Sam obraz też jest dość surowy."],
    ["Port Methoru", "Ludzie, elfy, krasnoludy, tieflingi i półelfy na jednym nabrzeżu. Na pierwszym planie celnik liczy skrzynie i wygląda na szczęśliwego."]
  ];
  var POSTACIE = [
    ["Zagubiony student Akademii", "Szukam biblioteki… Wiesz, że żeby zostać Mistrzem Domeny, trzeba dokonać znaczącego odkrycia? Ja odkryłem, że te schody nie prowadzą do biblioteki.", "#3d5a8a"],
    ["Celnik Straży Celnej", "Kontrola! Co wnosisz do lochu? Straż Celna pilnuje granic, importu, eksportu, ceł i podatków. Loch też jest granicą, jeśli dobrze poszukać w przepisach.", "#7a6a2a"],
    ["Starsza mieszczanka", "Za moich czasów kobiety nosiły długie włosy, jak obyczaj każe. A tatuaże? Fanaberia. Ubierz się w coś pastelowego, dziecko, wyglądasz jak przyjezdny.", "#b58aa5"],
    ["Bard bez cenzury", "W Republice nie ma cenzury, więc ułożyłem balladę o Radcy i jego pięciu doradcach. Dlatego mieszkam teraz w lochu. Z własnej woli, oczywiście.", "#8a3d6a"],
    ["Zwyczajny kupiec", "Nie jestem agentem Tajnych Służb. Siedziba Tajnych Służb to tajemnica najwyższego stopnia, więc na pewno nie jest tutaj. Proszę iść dalej.", "#4a4a4a"],
    ["Stary szczurołap", "Pamiętam zarazę z 1199. Rok zamkniętych bram! Mówili, że szczury odeszły. Nie odeszły, tylko wybrały sobie króla. Siedzi najgłębiej, przy skrzyni.", "#6a4a2a"],
    ["Kupiec z Ayodelle", "Ayodelle to osobna republika, nie miasto Messiru, zapamiętaj to. Messir i Raan Annon chronią nas zbrojnie w zamian za część naszych dochodów. Uczciwy interes, ale drogi.", "#2a7a6a"],
    ["Daleki kuzyn Notterów", "Jestem z rodu Nottera, z Merdi Gress! Z naszego rodu chętnie wybiera się Tutorów. Mnie akurat nie wybrano. Hodujemy też owce, jeśli to robi wrażenie.", "#8a2a2a"]
  ];

  /* ───────── Grafika: sprite'y 8×8 ───────── */
  function sprite(wiersze, paleta) { return { w: wiersze, p: paleta }; }
  var S = {
    ilvaren: sprite(["...BB...", "..BBBB..", ".BBBBBB.", "y.ssss..", "y.eses..", "ybbbbbb.", "y.bbbb..", "y.b..b.."], { B: "#3d5fae", b: "#5b82d6", s: "#f0cfa8", e: "#2a2a2a", y: "#c9a45a" }),
    mave: sprite(["........", "..hhhh..", ".hssssh.", ".heseSh.", "..ssss..", ".gggggg.", "c.gggg..", "..g..g.."], { h: "#8a5a2a", s: "#f0cfa8", e: "#2a2a2a", S: "#f0cfa8", g: "#4f8a3d", c: "#d9a55a" }),
    katamin: sprite(["..ssss..", ".ssssss.", ".seesee.", ".ssssss.", "TTmmmmh.", "TTmmmmhH", "TT.mm..H", "..m..m.."], { s: "#e8b890", e: "#2a2a2a", m: "#8a8f98", T: "#b03a2e", h: "#6a4a2a", H: "#9aa0a8" }),
    norik: sprite(["..kkkk..", ".kkkkkk.", ".kseskk.", "..ssss..", ".kkkkkk.", ".kkkkkkr", "..kkkk.r", "..k..k.r"], { k: "#3a3f4a", s: "#e8c8a0", e: "#1a1a1a", r: "#d0d4da" }),
    asi: sprite(["...hh...", "..ssss..", "..eses..", "..ssss..", ".oooooo.", "soooooos", "..oyyo..", "..o..o.."], { h: "#2a2018", s: "#e0b088", e: "#2a2a2a", o: "#d98a2a", y: "#f0d060" }),
    szczur: sprite(["........", "........", ".uu.....", "ugguggg.", "rggggggp", ".gggggg.", "..g.g.g.", "........"], { g: "#8a8478", u: "#b5a898", r: "#d04040", p: "#e0a0a0" }),
    dusiciel: sprite(["........", "..gggg..", ".gygggg.", ".gggg...", "..gggg..", "....ggg.", ".gggggg.", "..gggg.."], { g: "#4f8a3d", y: "#f0e060" }),
    zbir: sprite(["..rrrr..", ".rrrrrr.", "..eses..", "..ssss..", ".dddddd.", "kddddddk", "k.dddd..", "..d..d.."], { r: "#b03a2e", s: "#d8a880", e: "#1a1a1a", d: "#5a3a2a", k: "#c0c4ca" }),
    ozywieniec: sprite(["..zzzz..", ".zzzzzz.", ".zrzzrz.", ".zzzzzz.", "..tttt..", "zttttttz", "..tttt..", "..t..t.."], { z: "#a8c8a0", r: "#c03030", t: "#5a6a58" }),
    krol: sprite([".y.yy.y.", ".yyyyyy.", "uggggggu", "grggggrg", "gggggggg", ".ggggggp", ".gg..ggp", ".g....g."], { y: "#f0c840", g: "#6a6258", u: "#9a8f80", r: "#ff3030", p: "#e0a0a0" }),
    ksiega: sprite(["........", ".rrrrrr.", ".rwwwwr.", ".rwwwwr.", ".rrrrrr.", "...dd...", "...dd...", "..dddd.."], { r: "#8a1f1a", w: "#f4ecd9", d: "#6a4a2a" }),
    malowidlo: sprite(["yyyyyyyy", "ybbbbbby", "ybbobbby", "ybgbbgby", "ygggggby", "ygggggby", "yyyyyyyy", "........"], { y: "#d9a53a", b: "#6aa0d0", g: "#4f8a3d", o: "#f0e060" }),
    postac: sprite(["..hhhh..", ".hssssh.", "..eses..", "..ssss..", ".cccccc.", "sccccccs", "..cccc..", "..c..c.."], { h: "#5a4a3a", s: "#f0cfa8", e: "#2a2a2a", c: "#888888" }),
    skrzynia: sprite(["........", ".yyyyyy.", "yddddddy", "yddyyddy", "yyyyyyyy", "yddddddy", "yddddddy", "yyyyyyyy"], { y: "#d9a53a", d: "#6a3a1a" }),
    mikstura: sprite(["........", "...ww...", "...gg...", "..grrg..", ".grrrrg.", ".grrrrg.", "..gggg..", "........"], { w: "#c9a45a", g: "#d0e0e8", r: "#d03030" }),
    ciastko: sprite(["........", "........", "..bbbb..", ".bbdbbb.", ".bbbbdb.", ".bdbbbb.", "..bbbb..", "........"], { b: "#d9a55a", d: "#5a3018" })
  };
  function rysujSprite(ctx, s, x, y, skala, podmiana) {
    for (var j = 0; j < 8; j++) for (var i = 0; i < 8; i++) {
      var z = s.w[j][i];
      if (!z || z === ".") continue;
      ctx.fillStyle = (podmiana && podmiana[z]) || s.p[z] || "#f0f";
      ctx.fillRect(x + i * skala, y + j * skala, skala, skala);
    }
  }

  /* ───────── Dźwięk (syntezowany, bez plików) ───────── */
  var AC = null, wyciszony = false;
  try { wyciszony = localStorage.getItem("messir-loch-cisza") === "1"; } catch (e) {}
  function ton(f1, czas, typ, glosnosc, f2, opoznienie) {
    if (wyciszony) return;
    try {
      if (!AC) AC = new (window.AudioContext || window.webkitAudioContext)();
      if (AC.state === "suspended") AC.resume();
      var t = AC.currentTime + (opoznienie || 0), o = AC.createOscillator(), g = AC.createGain();
      o.type = typ || "square";
      o.frequency.setValueAtTime(f1, t);
      if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + czas);
      g.gain.setValueAtTime(glosnosc || 0.05, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + czas);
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
    leczenie: function () { ton(440, 0.15, "sine", 0.06, 660); ton(660, 0.2, "sine", 0.05, 880, 0.12); },
    cien: function () { ton(400, 0.3, "sine", 0.05, 100); },
    smierc: function () { ton(300, 0.3, "square", 0.07, 150); ton(200, 0.3, "square", 0.07, 100, 0.3); ton(120, 0.6, "square", 0.07, 50, 0.6); },
    wygrana: function () { [523, 659, 784, 1047, 784, 1047].forEach(function (f, i) { ton(f, 0.18, "square", 0.05, null, i * 0.14); }); }
  };

  /* ───────── Kości ───────── */
  function k(n) { return 1 + Math.floor(Math.random() * n); }
  function rzut(ile, scian) { var s = 0; for (var i = 0; i < ile; i++) s += k(scian); return s; }
  function los(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function tasuj(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function wybierz(a) { return a[Math.floor(Math.random() * a.length)]; }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  /* ───────── Stan gry ───────── */
  var G = null; // { mapa, widac, znane, pokoje, obiekty, przedmioty, wrogowie, P, B, tura, ... }
  var el = {};
  var ctx;

  function nowaGra(B) {
    var proba = 0;
    do { G = generuj(); proba++; } while (!G && proba < 50);
    G.B = B;
    G.P = { x: G.start.x, y: G.start.y, pw: B.pw, maxPw: B.pw, ladunki: B.ladunki || 0, odnowa: 0, cien: 0, mikstury: 2 };
    G.tura = 0; G.koniec = false; G.okno = null; G.wiedza = 0;
    el.dziennik.innerHTML = "";
    wpis("Schodzisz do lochu pod Starym Miastem Methoru. Gdzieś tu Szczurzy Król strzeże Klepsydry Tutora.", "wazne");
    wpis("Grasz jako " + B.imie + " (" + B.klasa + "). Zdolność pod Spacją: " + B.zdolnosc + ".", "info");
    obliczWidok();
    pokazEkran("gra");
    rysuj();
  }

  /* ───────── Generator lochu ───────── */
  function generuj() {
    var mapa = [], x, y, i;
    for (y = 0; y < H; y++) { mapa.push([]); for (x = 0; x < W; x++) mapa[y].push(1); }
    var pokoje = [];
    for (i = 0; i < 200 && pokoje.length < 9; i++) {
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

    // najdalszy pokój = komnata króla
    var odl = mapaOdleglosci(g, g.start.x, g.start.y), naj = 1;
    for (i = 1; i < pokoje.length; i++) if (odl[pokoje[i].cy][pokoje[i].cx] > odl[pokoje[naj].cy][pokoje[naj].cx]) naj = i;
    var komnata = pokoje[naj];
    g.obiekty[komnata.cy * W + komnata.cx] = { typ: "skrzynia" };
    g.skrzynia = { x: komnata.cx, y: komnata.cy };

    var ksiegi = tasuj(KSIEGI), malowidla = tasuj(MALOWIDLA), postacie = tasuj(POSTACIE), naPrzemian = 0;
    g.wiedzaRazem = 0;
    pokoje.forEach(function (p, idx) {
      if (idx === 0) return;
      // malowidło na górnej ścianie
      if (malowidla.length) {
        var mx = los(p.x + 1, p.x + p.w - 2), my = p.y - 1;
        if (mapa[my][mx] === 1 && mapa[my - 1] && mapa[my - 1][mx] === 1) { g.obiekty[my * W + mx] = { typ: "malowidlo", tresc: malowidla.pop() }; g.wiedzaRazem++; }
      }
      if (p === komnata) return;
      var ile = p.w * p.h >= 35 ? 2 : 1;
      for (var n = 0; n < ile; n++) {
        var pole = wolneWnetrze(g, p);
        if (!pole) break;
        if (naPrzemian++ % 2 === 0 && ksiegi.length) { g.obiekty[pole.y * W + pole.x] = { typ: "ksiega", tresc: ksiegi.pop() }; g.wiedzaRazem++; }
        else if (postacie.length) { g.obiekty[pole.y * W + pole.x] = { typ: "postac", tresc: postacie.pop() }; g.wiedzaRazem++; }
      }
    });

    // wrogowie
    var pula = [];
    Object.keys(WROGOWIE).forEach(function (id) { for (var n = 0; n < WROGOWIE[id].waga; n++) pula.push(id); });
    pokoje.forEach(function (p, idx) {
      if (idx === 0) return;
      if (p === komnata) { dodajWroga(g, "krol", komnata.cx + (komnata.cx + 1 < komnata.x + komnata.w - 1 ? 1 : -1), komnata.cy); postawWroga(g, p, "szczur"); return; }
      var ile = los(1, 2);
      for (var n = 0; n < ile; n++) postawWroga(g, p, wybierz(pula));
    });

    // przedmioty
    var doRozlozenia = ["mikstura", "mikstura", "mikstura", "ciastko", "ciastko", "ciastko", "ciastko"];
    doRozlozenia.forEach(function (typ) {
      for (var n = 0; n < 30; n++) {
        var p = wybierz(pokoje), xx = los(p.x, p.x + p.w - 1), yy = los(p.y, p.y + p.h - 1), kl = yy * W + xx;
        if (!g.obiekty[kl] && !g.przedmioty[kl] && !(xx === g.start.x && yy === g.start.y)) { g.przedmioty[kl] = typ; break; }
      }
    });
    return g;
  }
  function poziomo(m, x1, x2, y) { for (var x = Math.min(x1, x2); x <= Math.max(x1, x2); x++) m[y][x] = 0; }
  function pionowo(m, y1, y2, x) { for (var y = Math.min(y1, y2); y <= Math.max(y1, y2); y++) m[y][x] = 0; }
  function wolneWnetrze(g, p) {
    // pola o 1 od krawędzi pokoju: dzięki temu obiekty nigdy nie blokują przejścia
    for (var n = 0; n < 30; n++) {
      var x = los(p.x + 1, p.x + p.w - 2), y = los(p.y + 1, p.y + p.h - 2);
      if (!g.obiekty[y * W + x] && !(x === g.start.x && y === g.start.y)) return { x: x, y: y };
    }
    return null;
  }
  function wrogNa(g, x, y) { for (var i = 0; i < g.wrogowie.length; i++) if (g.wrogowie[i].x === x && g.wrogowie[i].y === y) return g.wrogowie[i]; return null; }
  function dodajWroga(g, id, x, y) {
    var w = WROGOWIE[id];
    g.wrogowie.push({ id: id, d: w, x: x, y: y, pw: w.pw, swiadomy: false, ogluszony: 0 });
  }
  function postawWroga(g, p, id) {
    for (var n = 0; n < 30; n++) {
      var x = los(p.x, p.x + p.w - 1), y = los(p.y, p.y + p.h - 1);
      if (!g.obiekty[y * W + x] && !wrogNa(g, x, y)) { dodajWroga(g, id, x, y); return; }
    }
  }
  function przejscie(g, x, y) { return x >= 0 && y >= 0 && x < W && y < H && g.mapa[y][x] === 0 && !g.obiekty[y * W + x]; }
  function mapaOdleglosci(g, sx, sy) {
    var d = [], y; for (y = 0; y < H; y++) d.push(new Array(W).fill(9999));
    var kol = [[sx, sy]]; d[sy][sx] = 0;
    for (var i = 0; i < kol.length; i++) {
      var cx = kol[i][0], cy = kol[i][1];
      [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (v) {
        var nx = cx + v[0], ny = cy + v[1];
        if (przejscie(g, nx, ny) && d[ny][nx] > d[cy][cx] + 1) { d[ny][nx] = d[cy][cx] + 1; kol.push([nx, ny]); }
      });
    }
    return d;
  }

  /* ───────── Pole widzenia ───────── */
  function obliczWidok() {
    var P = G.P, R = G.B.wzrok, x, y;
    for (y = 0; y < H; y++) for (x = 0; x < W; x++) G.widac[y][x] = false;
    for (y = P.y - R; y <= P.y + R; y++) for (x = P.x - R; x <= P.x + R; x++) {
      if (x < 0 || y < 0 || x >= W || y >= H) continue;
      if ((x - P.x) * (x - P.x) + (y - P.y) * (y - P.y) > R * R + 1) continue;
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

  /* ───────── Dziennik ───────── */
  function wpis(tekst, klasa) {
    var p = document.createElement("p");
    if (klasa) p.className = klasa;
    p.innerHTML = '<span class="t">T' + (G ? G.tura : 0) + "</span>" + esc(tekst);
    el.dziennik.appendChild(p);
    while (el.dziennik.children.length > 80) el.dziennik.removeChild(el.dziennik.firstChild);
    el.dziennik.scrollTop = el.dziennik.scrollHeight;
  }
  function kosc(n, s, b) { return n + "k" + s + (b ? "+" + b : ""); }

  /* ───────── Akcje gracza ───────── */
  function ruch(dx, dy) {
    var P = G.P, nx = P.x + dx, ny = P.y + dy, kl = ny * W + nx;
    var o = G.obiekty[kl];
    if (o) { obiekt(o); return; }
    var w = wrogNa(G, nx, ny);
    if (w) { atakGracza(w); if (G.B.id === "asi" && w.pw > 0) atakGracza(w, true); koniecTury(); return; }
    if (G.mapa[ny][nx] === 1) { DZWIEK.sciana(); return; }
    P.x = nx; P.y = ny; DZWIEK.krok();
    var prz = G.przedmioty[kl];
    if (prz) {
      delete G.przedmioty[kl]; DZWIEK.podnies();
      if (prz === "mikstura") { P.mikstury++; wpis("Znajdujesz miksturę leczenia. (Q, żeby wypić)", "dobry"); }
      else {
        var ile = G.B.id === "mave" ? 6 : 3;
        lecz(ile);
        wpis(G.B.id === "mave" ? "Ciastko! Mave zjada je z namaszczeniem. +" + ile + " PW." : "Znajdujesz ciastko. Czerstwe, ale ciastko. +" + ile + " PW.", "dobry");
      }
    } else if (Math.random() < 0.03) wpis(wybierz(G.B.gadki), "info");
    koniecTury();
  }
  function lecz(ile) { G.P.pw = Math.min(G.P.maxPw, G.P.pw + ile); }

  function atakGracza(w, drugi) {
    var B = G.B, P = G.P, r = k(20), suma = r + B.atk;
    var zUkrycia = B.id === "norik" && (!w.swiadomy || P.cien > 0);
    var wstep = (drugi ? "Drugi cios: " : "Atakujesz " + B.bron + ": ") + "k20 (" + r + ") + " + B.atk + " = " + suma + " kontra KP " + w.d.kp;
    if (P.cien > 0) P.cien = 0;
    if (r === 1) { DZWIEK.pudlo(); wpis("Naturalna 1! " + wybierz(B.pudlo), "zly"); w.swiadomy = true; return; }
    if (r === 20 || suma >= w.d.kp) {
      var kn = drugi ? 1 : B.kn, ks = drugi ? 4 : B.ks;
      var obr = rzut(r === 20 ? kn * 2 : kn, ks) + B.kb, opis = kosc(kn, ks, B.kb);
      if (zUkrycia) { obr += rzut(2, 6); opis += " + 2k6 z ukrycia"; }
      if (r === 20) { DZWIEK.krytyk(); wpis("Naturalna 20! Trafienie krytyczne: " + w.d.nazwa + " obrywa " + obr + " (" + opis + ", kości podwojone).", "dobry wazne"); }
      else { DZWIEK.trafienie(); wpis(wstep + " — trafienie. " + w.d.nazwa + " obrywa " + obr + " (" + opis + ").", "dobry"); }
      zran(w, obr);
    } else { DZWIEK.pudlo(); wpis(wstep + " — pudło.", ""); }
    w.swiadomy = true;
  }
  function zran(w, obr) {
    w.pw -= obr;
    if (w.pw <= 0) {
      G.wrogowie.splice(G.wrogowie.indexOf(w), 1);
      DZWIEK.zgon();
      if (w.d.boss) wpis("Szczurzy Król pada martwy! Pieczęć na skrzyni pęka z trzaskiem.", "dobry wazne");
      else wpis(w.d.nazwa + " pada martwy.", "dobry");
    }
  }

  function zdolnosc() {
    var B = G.B, P = G.P, i;
    if (B.id === "ilvaren") {
      if (P.ladunki <= 0) { wpis("Brak komórek zaklęć. Poczytaj coś, żeby je odzyskać.", "info"); return; }
      var cel = null, naj = 9999;
      G.wrogowie.forEach(function (w) { if (G.widac[w.y][w.x]) { var d = Math.abs(w.x - P.x) + Math.abs(w.y - P.y); if (d < naj) { naj = d; cel = w; } } });
      if (!cel) { wpis("Nie widzisz żadnego celu dla pocisków.", "info"); return; }
      P.ladunki--; DZWIEK.czar();
      var obr = rzut(3, 4) + 3;
      wpis("Rzucasz Magiczny pocisk (komórka 1. poziomu). Trzy pociski trafiają bez rzutu: " + cel.d.nazwa + " obrywa " + obr + " (3k4+3 od mocy).", "dobry");
      cel.swiadomy = true; zran(cel, obr); koniecTury(); return;
    }
    if (B.id === "mave") {
      if (P.ladunki <= 0) { wpis("Termos pusty. Tragedia.", "info"); return; }
      if (P.pw >= P.maxPw) { wpis("Mave jest w pełni sił. Szkoda herbaty.", "info"); return; }
      P.ladunki--; DZWIEK.leczenie();
      var ile = rzut(2, 4) + 4; lecz(ile);
      wpis("Krótki odpoczynek: herbata i ciastko. Odzyskujesz " + ile + " PW (2k4+4).", "dobry"); koniecTury(); return;
    }
    if (P.odnowa > 0) { wpis(B.zdolnosc + ": jeszcze " + P.odnowa + " tur odnowienia.", "info"); return; }
    if (B.id === "katamin") {
      var obok = sasiedzi(false);
      if (!obok.length) { wpis("Nie ma kogo uderzyć tarczą.", "info"); return; }
      var w = obok[0], o = rzut(1, 4) + 2;
      P.odnowa = B.odnowa; DZWIEK.krytyk();
      wpis("Akcja dodatkowa: Uderzenie tarczą! " + w.d.nazwa + " nie zdaje rzutu obronnego na Kondycję: " + o + " obrażeń i ogłuszenie na 3 tury. Tarcza przynajmniej trafia.", "dobry");
      w.ogluszony = 3; w.swiadomy = true; zran(w, o); koniecTury(); return;
    }
    if (B.id === "norik") {
      P.odnowa = B.odnowa; P.cien = 4; DZWIEK.cien();
      wpis("Akcja dodatkowa: Ukrycie. Rzut na Skradanie: " + (k(20) + 9) + ". Znikasz w cieniu na 4 tury, wrogowie gubią trop.", "dobry");
      G.wrogowie.forEach(function (x) { x.swiadomy = false; });
      koniecTury(); return;
    }
    if (B.id === "asi") {
      var wokol = sasiedzi(true);
      if (!wokol.length) { wpis("Wokół nie ma nikogo, na kim można by ćwiczyć pokorę.", "info"); return; }
      P.odnowa = B.odnowa; DZWIEK.krytyk();
      wpis("Wydajesz punkt skupienia: Nawałnica ciosów!", "dobry wazne");
      wokol.forEach(function (x) { var d = rzut(1, 8) + 2; wpis(x.d.nazwa + " obrywa " + d + " (1k8+2).", "dobry"); x.swiadomy = true; zran(x, d); });
      koniecTury(); return;
    }
  }
  function sasiedzi(skos) {
    var P = G.P;
    return G.wrogowie.filter(function (w) {
      var dx = Math.abs(w.x - P.x), dy = Math.abs(w.y - P.y);
      return skos ? (dx <= 1 && dy <= 1 && dx + dy > 0) : dx + dy === 1;
    });
  }
  function mikstura() {
    var P = G.P;
    if (P.mikstury <= 0) { wpis("Nie masz mikstur.", "info"); return; }
    if (P.pw >= P.maxPw) { wpis("Jesteś w pełni sił, szkoda mikstury.", "info"); return; }
    P.mikstury--; DZWIEK.leczenie();
    var ile = rzut(2, 4) + 2; lecz(ile);
    wpis("Wypijasz miksturę leczenia: +" + ile + " PW (2k4+2).", "dobry"); koniecTury();
  }

  /* ───────── Obiekty: księgi, malowidła, postacie, skrzynia ───────── */
  function obiekt(o) {
    if (o.typ === "skrzynia") {
      var krol = G.wrogowie.some(function (w) { return w.d.boss; });
      if (krol) { DZWIEK.sciana(); wpis("Skrzynię zamyka magiczna pieczęć. Dopóki żyje Szczurzy Król, nie ustąpi.", "info"); return; }
      wygrana(); return;
    }
    var etykieta = o.typ === "ksiega" ? "Księga" : o.typ === "malowidlo" ? "Malowidło" : "Spotkanie";
    var bonus = "";
    if (!o.czytane) {
      o.czytane = true; G.wiedza++;
      lecz(3); bonus = "Inspiracja: +3 PW";
      if (G.B.id === "ilvaren" && G.P.ladunki < G.B.ladunki) { G.P.ladunki++; bonus += " i odzyskana komórka zaklęć"; }
      wpis(etykieta + ": „" + o.tresc[0] + "”. " + bonus + ".", "wiedza");
    }
    DZWIEK.wiedza();
    okno('<p class="etykieta">' + etykieta + "</p><h3>" + esc(o.tresc[0]) + "</h3><p>" + (o.typ === "postac" ? "„" + esc(o.tresc[1]) + "”" : esc(o.tresc[1])) + "</p>" +
      (bonus ? '<p class="bonus">' + esc(bonus) + "</p>" : "") + '<p class="dalej">Naciśnij dowolny klawisz</p>');
    rysuj();
  }
  function okno(html, poZamknieciu) { G.okno = poZamknieciu || true; el.okno.innerHTML = html; el.okno.hidden = false; }
  function zamknijOkno() {
    var f = G.okno; G.okno = null; el.okno.hidden = true;
    if (typeof f === "function") f();
  }

  /* ───────── Tura przeciwników ───────── */
  function koniecTury() {
    var P = G.P, B = G.B;
    G.tura++;
    if (P.odnowa > 0) P.odnowa--;
    if (B.id === "mave" && G.tura % 4 === 0 && P.pw < P.maxPw) P.pw++;
    obliczWidok();
    var odl = mapaOdleglosci(G, P.x, P.y);
    G.wrogowie.slice().forEach(function (w) {
      if (G.koniec) return;
      if (w.ogluszony > 0) { w.ogluszony--; return; }
      if (P.cien > 0) { w.swiadomy = false; return; }
      if (!w.swiadomy && G.widac[w.y][w.x]) {
        if (B.id === "norik" && Math.random() < 0.7) return; // łotrzyk się skrada
        w.swiadomy = true;
        wpis(w.d.nazwa + " cię zauważa" + (w.d.boss ? ". Inicjatywa! Piszczy tak, że sypie się tynk." : "."), "zly");
        return; // tura zaskoczenia
      }
      if (!w.swiadomy) return;
      var dx = Math.abs(w.x - P.x), dy = Math.abs(w.y - P.y);
      if (dx + dy === 1) { atakWroga(w); return; }
      if (w.d.boss && G.tura % 8 === 0 && G.wrogowie.length < 14) {
        var wolne = [[1, 0], [-1, 0], [0, 1], [0, -1]].map(function (v) { return [w.x + v[0], w.y + v[1]]; })
          .filter(function (c) { return przejscie(G, c[0], c[1]) && !wrogNa(G, c[0], c[1]) && !(c[0] === P.x && c[1] === P.y); });
        if (wolne.length) { var c = wybierz(wolne); dodajWroga(G, "szczur", c[0], c[1]); G.wrogowie[G.wrogowie.length - 1].swiadomy = true; wpis("Szczurzy Król przyzywa poddanego z kanałów!", "zly"); return; }
      }
      if (w.d.wolny && G.tura % 2 === 0) return;
      var naj = odl[w.y][w.x], cel = null;
      [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (v) {
        var nx = w.x + v[0], ny = w.y + v[1];
        if (przejscie(G, nx, ny) && odl[ny][nx] < naj && !wrogNa(G, nx, ny) && !(nx === P.x && ny === P.y)) { naj = odl[ny][nx]; cel = [nx, ny]; }
      });
      if (cel) { w.x = cel[0]; w.y = cel[1]; }
    });
    if (P.cien > 0) { P.cien--; if (P.cien === 0) wpis("Wychodzisz z cienia.", "info"); }
    rysuj();
  }
  function atakWroga(w) {
    var P = G.P, r = k(20), suma = r + w.d.atk;
    var wstep = w.d.nazwa + " atakuje: k20 (" + r + ") + " + w.d.atk + " = " + suma + " kontra twoja KP " + G.B.kp;
    if (r !== 1 && (r === 20 || suma >= G.B.kp)) {
      var obr = rzut(r === 20 ? w.d.kn * 2 : w.d.kn, w.d.ks) + w.d.kb;
      P.pw -= obr; DZWIEK.rana();
      wpis((r === 20 ? w.d.nazwa + " wyrzuca naturalną 20! Krytyk: " : wstep + " — trafienie. ") + "Tracisz " + obr + " PW.", "zly");
      if (P.pw <= 0) smierc(w);
    } else wpis(wstep + " — pudło.", "");
  }

  /* ───────── Koniec gry ───────── */
  function smierc(w) {
    G.koniec = true; G.P.pw = 0; DZWIEK.smierc();
    wpis("Padasz na posadzkę. Rzuty przeciw śmierci: 3, 5, 1. No cóż.", "zly wazne");
    rysuj();
    okno('<p class="etykieta">Koniec przygody</p><h3>' + esc(G.B.imie) + " pada w lochu</h3><p>Ostatni cios zadał: " + esc(w.d.nazwa) +
      ". Dotarłeś do tury " + G.tura + " i poznałeś " + G.wiedza + " z " + G.wiedzaRazem + " ciekawostek.</p><p>Klepsydra Tutora czeka dalej. Loch zostanie wylosowany od nowa.</p>" +
      '<p class="dalej">Naciśnij dowolny klawisz, by wybrać bohatera</p>', ekranWyboru);
  }
  function wygrana() {
    G.koniec = true; DZWIEK.wygrana();
    wpis("Otwierasz skrzynię. W środku spokojnie przesypuje się piasek: Klepsydra Tutora!", "dobry wazne");
    var wynik = { bohater: G.B.imie, tury: G.tura, wiedza: G.wiedza, razem: G.wiedzaRazem };
    try { localStorage.setItem(KLUCZ, JSON.stringify(wynik)); } catch (e) {}
    okno('<p class="etykieta">Zwycięstwo</p><h3>Klepsydra Tutora jest twoja</h3><p>' + esc(G.B.imie) + " pokonuje Szczurzego Króla w " + G.tura + " tur i poznaje " + G.wiedza + " z " + G.wiedzaRazem +
      ' ciekawostek.</p><p class="dalej">Naciśnij dowolny klawisz, by zobaczyć licznik</p>', function () { ekranLicznika(wynik); });
  }

  /* ───────── Rysowanie ───────── */
  function szum(x, y) { var n = (x * 73856093) ^ (y * 19349663); n = (n ^ (n >> 13)) * 1274126177; return ((n ^ (n >> 16)) >>> 0) % 100; }
  function rysuj() {
    var x, y, kl, P = G.P;
    ctx.fillStyle = "#0e0b09"; ctx.fillRect(0, 0, W * T, H * T);
    for (y = 0; y < H; y++) for (x = 0; x < W; x++) {
      if (!G.znane[y][x]) continue;
      var px = x * T, py = y * T, s = szum(x, y);
      if (G.mapa[y][x] === 1) {
        ctx.fillStyle = s < 50 ? "#4a3c33" : "#44372f"; ctx.fillRect(px, py, T, T);
        ctx.fillStyle = "#2e241e"; ctx.fillRect(px, py + 7, T, 1); ctx.fillRect(px, py + 15, T, 1);
        ctx.fillRect(px + (s % 2 ? 4 : 10), py, 1, 7); ctx.fillRect(px + (s % 2 ? 11 : 3), py + 8, 1, 7);
      } else {
        ctx.fillStyle = s < 33 ? "#7a6850" : s < 66 ? "#75634c" : "#7f6d55"; ctx.fillRect(px, py, T, T);
        if (s < 12) { ctx.fillStyle = "#665540"; ctx.fillRect(px + (s % 9) + 2, py + ((s * 3) % 9) + 2, 2, 2); }
      }
      kl = y * W + x;
      var o = G.obiekty[kl];
      if (o) {
        if (o.typ === "postac") rysujSprite(ctx, S.postac, px, py, 2, { c: o.tresc[2] });
        else rysujSprite(ctx, S[o.typ], px, py, 2);
        if (o.tresc && !o.czytane) { ctx.fillStyle = "#ffe066"; ctx.fillRect(px + 13, py, 2, 4); ctx.fillRect(px + 13, py + 5, 2, 2); }
      }
      var prz = G.przedmioty[kl];
      if (prz) rysujSprite(ctx, S[prz], px, py, 2);
      if (!G.widac[y][x]) { ctx.fillStyle = "rgba(10,8,6,.6)"; ctx.fillRect(px, py, T, T); }
    }
    G.wrogowie.forEach(function (w) {
      if (!G.widac[w.y][w.x]) return;
      rysujSprite(ctx, S[w.id], w.x * T, w.y * T, 2);
      if (w.pw < w.d.pw) { ctx.fillStyle = "#200"; ctx.fillRect(w.x * T + 1, w.y * T - 2, 14, 2); ctx.fillStyle = "#e03030"; ctx.fillRect(w.x * T + 1, w.y * T - 2, Math.max(1, Math.round(14 * w.pw / w.d.pw)), 2); }
      if (w.ogluszony > 0) { ctx.fillStyle = "#ffe066"; ctx.fillRect(w.x * T + 3, w.y * T - 5, 2, 2); ctx.fillRect(w.x * T + 7, w.y * T - 6, 2, 2); ctx.fillRect(w.x * T + 11, w.y * T - 5, 2, 2); }
    });
    ctx.globalAlpha = P.cien > 0 ? 0.45 : 1;
    rysujSprite(ctx, S[G.B.id], P.x * T, P.y * T, 2);
    ctx.globalAlpha = 1;
    hud();
  }
  function hud() {
    var P = G.P, B = G.B, zd;
    if (B.ladunki) zd = B.zdolnosc + ": " + P.ladunki + "/" + B.ladunki;
    else zd = B.zdolnosc + ": " + (P.odnowa > 0 ? "za " + P.odnowa + " tur" : '<span class="gotowa">gotowa</span>');
    el.hud.innerHTML =
      '<span class="kto">' + esc(B.imie) + "</span>" +
      '<span class="pw"><b>PW</b> <span class="pw-pasek"><span style="width:' + Math.max(0, Math.round(100 * P.pw / P.maxPw)) + '%"></span></span> ' + Math.max(0, P.pw) + "/" + P.maxPw + "</span>" +
      "<span><b>KP</b> " + B.kp + "</span>" +
      "<span><b>Spacja</b> " + zd + "</span>" +
      "<span><b>Mikstury</b> " + P.mikstury + "</span>" +
      "<span><b>Ciekawostki</b> " + G.wiedza + "/" + G.wiedzaRazem + "</span>" +
      "<span><b>Wrogowie</b> " + G.wrogowie.length + "</span>" +
      (P.cien > 0 ? '<span class="gotowa">W cieniu (' + P.cien + ")</span>" : "") +
      (wyciszony ? "<span>🔇</span>" : "");
  }

  /* ───────── Ekrany ───────── */
  function pokazEkran(n) {
    el.wybor.hidden = n !== "wybor"; el.gra.hidden = n !== "gra"; el.licznik.hidden = n !== "licznik";
    el.okno.hidden = true; ekran = n;
  }
  var ekran = "wybor", zegar = null;
  function ekranWyboru() {
    if (zegar) { clearInterval(zegar); zegar = null; }
    G = null; pokazEkran("wybor"); window.scrollTo(0, 0);
  }
  function zbudujWybor() {
    BOHATEROWIE.forEach(function (B, i) {
      var b = document.createElement("button");
      b.className = "bohater";
      b.innerHTML = '<canvas width="56" height="56"></canvas>' +
        '<span class="imie"><kbd>' + (i + 1) + "</kbd>" + esc(B.imie) + "<small>" + esc((B.pelne ? B.pelne + " · " : "") + B.klasa) + "</small></span>" +
        '<span class="cechy">PW ' + B.pw + " · KP " + B.kp + " · atak +" + B.atk + " · " + kosc(B.kn, B.ks, B.kb) + "</span>" +
        '<p class="opis"><b>' + esc(B.zdolnosc) + ".</b> " + esc(B.opis) + " <em>" + esc(B.wada) + "</em></p>";
      b.addEventListener("click", function () { nowaGra(B); });
      el.bohaterowie.appendChild(b);
      rysujSprite(b.querySelector("canvas").getContext("2d"), S[B.id], 4, 4, 6);
    });
  }
  function ekranLicznika(wynik) {
    pokazEkran("licznik"); window.scrollTo(0, 0);
    var cel = new Date(SESJA.data).getTime();
    document.getElementById("licznik-tytul").textContent = "Do sesji nr " + SESJA.numer + " zostało";
    document.getElementById("licznik-data").textContent = "Sesja: " + new Date(cel).toLocaleString("pl-PL", { weekday: "long", day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit" });
    document.getElementById("licznik-wynik").textContent = wynik && wynik.bohater
      ? "Klepsydrę zdobył " + wynik.bohater + " w " + wynik.tury + " tur, poznając " + wynik.wiedza + " z " + wynik.razem + " ciekawostek." : "";
    var box = document.getElementById("licznik");
    function tik() {
      var r = cel - Date.now();
      if (r <= 0) {
        document.getElementById("licznik-tytul").textContent = "Sesja nr " + SESJA.numer;
        box.innerHTML = '<div class="juz">Czas minął. Sesja właśnie trwa albo już się odbyła!</div>';
        return;
      }
      var s = Math.floor(r / 1000), d = Math.floor(s / 86400), g = Math.floor(s % 86400 / 3600), m = Math.floor(s % 3600 / 60);
      function dwa(n) { return (n < 10 ? "0" : "") + n; }
      box.innerHTML = "<div><strong>" + d + "</strong><span>dni</span></div><div><strong>" + dwa(g) + "</strong><span>godz.</span></div><div><strong>" + dwa(m) + "</strong><span>min</span></div><div><strong>" + dwa(s % 60) + "</strong><span>sek</span></div>";
    }
    tik();
    if (zegar) clearInterval(zegar);
    zegar = setInterval(tik, 1000);
  }

  /* ───────── Sterowanie ───────── */
  var KIERUNKI = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0], w: [0, -1], s: [0, 1], a: [-1, 0], d: [1, 0] };
  function klawisz(key) {
    var kk = key.length === 1 ? key.toLowerCase() : key;
    if (kk === "m") {
      wyciszony = !wyciszony;
      try { localStorage.setItem("messir-loch-cisza", wyciszony ? "1" : "0"); } catch (e) {}
      if (G) hud();
      return true;
    }
    if (ekran === "wybor") {
      var n = parseInt(kk, 10);
      if (n >= 1 && n <= BOHATEROWIE.length) { nowaGra(BOHATEROWIE[n - 1]); return true; }
      return false;
    }
    if (ekran !== "gra" || !G) return false;
    if (G.okno) { zamknijOkno(); return true; }
    if (G.koniec) return false;
    if (KIERUNKI[kk]) { ruch(KIERUNKI[kk][0], KIERUNKI[kk][1]); return true; }
    if (kk === " ") { zdolnosc(); return true; }
    if (kk === "q") { mikstura(); return true; }
    if (kk === "." || kk === "z") { koniecTury(); return true; }
    return false;
  }

  document.addEventListener("DOMContentLoaded", function () {
    el.wybor = document.getElementById("ekran-wybor"); el.gra = document.getElementById("ekran-gra"); el.licznik = document.getElementById("ekran-licznik");
    el.hud = document.getElementById("hud"); el.dziennik = document.getElementById("dziennik"); el.okno = document.getElementById("okno");
    el.bohaterowie = document.getElementById("bohaterowie");
    ctx = document.getElementById("c").getContext("2d");
    document.getElementById("nr-sesji").textContent = SESJA.numer;
    zbudujWybor();

    document.addEventListener("keydown", function (e) {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.target && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
      if (klawisz(e.key)) e.preventDefault();
    });
    document.getElementById("dotyk").addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (b) { klawisz(b.dataset.k); b.blur(); }
    });
    el.okno.addEventListener("click", function () { if (G && G.okno) zamknijOkno(); });
    document.getElementById("nowy-loch").addEventListener("click", function () { this.blur(); ekranWyboru(); });
    document.getElementById("reset").addEventListener("click", function () {
      try { localStorage.removeItem(KLUCZ); } catch (e) {}
      ekranWyboru();
    });

    var zapis = null;
    try { zapis = JSON.parse(localStorage.getItem(KLUCZ)); } catch (e) {}
    if (zapis) ekranLicznika(zapis); else ekranWyboru();
  });

  // uchwyt do testów
  window.__LOCH = { stan: function () { return G; }, klawisz: klawisz, bohaterowie: BOHATEROWIE };
})();
