/* Grafika lochu: postacie, wrogowie, przedmioty, ikony kart i kolory pięter.
 * Każdy obrazek to 8 wierszy po 8 znaków; kropka = przezroczystość, litery = kolory z palety. */
(function () {
  "use strict";
  function s(w, p) { return { w: w, p: p }; }

  /* ───────── Bohaterowie ───────── */
  var S = {
    ilvaren: s(["...BB...", "..BBBB..", ".BBBBBB.", "y.ssss..", "y.eses..", "ybbbbbb.", "y.bbbb..", "y.b..b.."], { B: "#3d5fae", b: "#5b82d6", s: "#f0cfa8", e: "#2a2a2a", y: "#c9a45a" }),
    mave: s(["........", "..hhhh..", ".hssssh.", ".heseSh.", "..ssss..", ".gggggg.", "c.gggg..", "..g..g.."], { h: "#8a5a2a", s: "#f0cfa8", e: "#2a2a2a", S: "#f0cfa8", g: "#4f8a3d", c: "#d9a55a" }),
    katamin: s(["..ssss..", ".ssssss.", ".seesee.", ".ssssss.", "TTmmmmh.", "TTmmmmhH", "TT.mm..H", "..m..m.."], { s: "#e8b890", e: "#2a2a2a", m: "#8a8f98", T: "#b03a2e", h: "#6a4a2a", H: "#9aa0a8" }),
    norik: s(["..kkkk..", ".kkkkkk.", ".kseskk.", "..ssss..", ".kkkkkk.", ".kkkkkkr", "..kkkk.r", "..k..k.r"], { k: "#3a3f4a", s: "#e8c8a0", e: "#1a1a1a", r: "#d0d4da" }),
    asi: s(["...hh...", "..ssss..", "..eses..", "..ssss..", ".oooooo.", "soooooos", "..oyyo..", "..o..o.."], { h: "#2a2018", s: "#e0b088", e: "#2a2a2a", o: "#d98a2a", y: "#f0d060" }),
    niedzwiedz: s([".b....b.", ".bbbbbb.", ".bebbeb.", ".bbnnbb.", "bbbbbbbb", "bbbbbbbb", ".bb..bb.", ".bb..bb."], { b: "#7a4f2a", e: "#1a1a1a", n: "#2a1a10" }),

    /* ───────── Wrogowie ───────── */
    szczur: s(["........", "........", ".uu.....", "ugguggg.", "rggggggp", ".gggggg.", "..g.g.g.", "........"], { g: "#8a8478", u: "#b5a898", r: "#d04040", p: "#e0a0a0" }),
    kleszcz: s(["........", "..k..k..", "...rr...", "k.rrrr.k", ".rrRrrr.", "k.rrrr.k", "..k..k..", "........"], { k: "#3a1a1a", r: "#b82020", R: "#e86060" }),
    dusiciel: s(["........", "..gggg..", ".gygggg.", ".gggg...", "..gggg..", "....ggg.", ".gggggg.", "..gggg.."], { g: "#4f8a3d", y: "#f0e060" }),
    zbir: s(["..rrrr..", ".rrrrrr.", "..eses..", "..ssss..", ".dddddd.", "kddddddk", "k.dddd..", "..d..d.."], { r: "#b03a2e", s: "#d8a880", e: "#1a1a1a", d: "#5a3a2a", k: "#c0c4ca" }),
    kusznik: s(["..hhhh..", ".hhhhhh.", "..eses..", "..ssss..", "wwbbbb..", ".wbbbbb.", "..bbbb..", "..b..b.."], { h: "#4a3a2a", s: "#d8a880", e: "#1a1a1a", b: "#6a5a3a", w: "#a07040" }),
    pies: s(["........", "......bb", "b....bbe", "bbbbbbbn", ".bbbbbb.", ".bbbbbb.", ".b.b.b.b", "........"], { b: "#5a4030", e: "#ffcc33", n: "#1a1010" }),
    ozywieniec: s(["..zzzz..", ".zzzzzz.", ".zrzzrz.", ".zzzzzz.", "..tttt..", "zttttttz", "..tttt..", "..t..t.."], { z: "#a8c8a0", r: "#c03030", t: "#5a6a58" }),
    ghul: s(["........", "..gggg..", ".grggrg.", ".gggggg.", "..gwwg..", ".gggggg.", "g.gggg.g", "..g..g.."], { g: "#6a9a7a", r: "#e04040", w: "#f0f0e0" }),
    krupiej: s(["........", "........", ".....g.g", "g...gggr", "gwgwgggg", ".gggggg.", ".g.g.g.g", "........"], { g: "#7a8a6a", w: "#e8e4d8", r: "#e04040" }),
    gnilec: s(["w......w", "ww....ww", "www..www", ".wwwwww.", "..wrrw..", "...ww...", "...w....", "....w..."], { w: "#d8d0c0", r: "#c03030" }),
    bibliotecznik: s(["...gg...", "..ssss..", "..eses..", "...ss...", "..bbbb..", "s.bbbb.s", "...bb...", "..s..s.."], { g: "#c0c0c0", s: "#a8b890", e: "#1a1a1a", b: "#6a4a2a" }),
    mag: s(["...pp...", "..pppp..", ".pppppp.", "..ssss.y", "..eses.y", ".pppppy.", "..ppppy.", "..p..p.y"], { p: "#6a3d8a", s: "#e0c0a0", e: "#1a1a1a", y: "#c9a45a" }),
    dusza: s(["..wwww..", ".wwwwww.", ".wkwwkw.", ".wwwwww.", ".wwkkww.", "wwwwwwww", "wwwwwwww", "w.ww.ww."], { w: "#bcd8e8", k: "#2a3a4a" }),
    pajaczek: s(["........", "k......k", ".k.kk.k.", "..kkkk..", "kkkbbkkk", ".k.kk.k.", "k......k", "........"], { k: "#2a2a30", b: "#40a0e0" }),

    /* ───────── Bossowie ───────── */
    krol: s([".y.yy.y.", ".yyyyyy.", "uggggggu", "grggggrg", "gggggggg", ".ggggggp", ".gg..ggp", ".g....g."], { y: "#f0c840", g: "#6a6258", u: "#9a8f80", r: "#ff3030", p: "#e0a0a0" }),
    nekromanta: s(["..kkkk.G", ".kkkkkkb", ".kwwwwkb", ".kgwwgkb", "..kwwk.b", ".kkkkkkb", "kkkkkkkb", "kk.kk..b"], { k: "#1e1a24", w: "#e8e0d0", g: "#40ff80", G: "#80ffb0", b: "#6a4a2a" }),
    trumiennik: s(["d.zzzz..", "ddzzzzz.", "ddzttzz.", "ddzzzzzz", "ddzzzzz.", "ddzzzzz.", "d.zz.zz.", "..zz.zz."], { z: "#2f4f8f", d: "#7a4a22", t: "#f0f0e0" }),
    pajak: s(["k.k..k.k", ".k.kk.k.", "kkkkkkkk", ".kbkkbk.", "kkbbbbkk", ".kkbbkk.", "k.kkkk.k", "k......k"], { k: "#18181c", b: "#50c0ff" }),
    bazyliszek: s(["........", "gg......", "ygg.....", "gggggg..", "gGgGgggg", "ggggggg.", "g.g.g.g.", ".g.g.g.g"], { g: "#3f7a3a", G: "#8ac060", y: "#ffe020" }),

    /* ───────── Obiekty i przedmioty ───────── */
    ksiega: s(["........", ".rrrrrr.", ".rwwwwr.", ".rwwwwr.", ".rrrrrr.", "...dd...", "...dd...", "..dddd.."], { r: "#8a1f1a", w: "#f4ecd9", d: "#6a4a2a" }),
    malowidlo: s(["yyyyyyyy", "ybbbbbby", "ybbobbby", "ybgbbgby", "ygggggby", "ygggggby", "yyyyyyyy", "........"], { y: "#d9a53a", b: "#6aa0d0", g: "#4f8a3d", o: "#f0e060" }),
    postac: s(["..hhhh..", ".hssssh.", "..eses..", "..ssss..", ".cccccc.", "sccccccs", "..cccc..", "..c..c.."], { h: "#5a4a3a", s: "#f0cfa8", e: "#2a2a2a", c: "#888888" }),
    schody: s(["ssssssss", "kkkkkkkk", ".ssssss.", ".kkkkkk.", "..ssss..", "..kkkk..", "...ss...", "...kk..."], { s: "#b8a888", k: "#1a1410" }),
    mikstura: s(["........", "...ww...", "...gg...", "..grrg..", ".grrrrg.", ".grrrrg.", "..gggg..", "........"], { w: "#c9a45a", g: "#d0e0e8", r: "#d03030" }),
    ciastko: s(["........", "........", "..bbbb..", ".bbdbbb.", ".bbbbdb.", ".bdbbbb.", "..bbbb..", "........"], { b: "#d9a55a", d: "#5a3018" })
  };

  /* ───────── Ikony kart ───────── */
  var K = {
    serce: [".rr..rr.", "rRrrrrrr", "rRrrrrrr", "rrrrrrrr", ".rrrrrr.", "..rrrr..", "...rr...", "........"],
    oko: ["........", "..wwww..", ".wwbbww.", "wwbkkbww", "wwbkkbww", ".wwbbww.", "..wwww..", "........"],
    koniczyna: [".gg..gg.", "gGg..gGg", ".gggggg.", "...gg...", ".gggggg.", "gGg..gGg", ".gg..gg.", "....g..."],
    tarcza: ["ssssssss", "sSsrrsss", "srrrrrrs", "sSsrrsss", ".ssrrss.", ".ssrrss.", "..ssss..", "...ss..."],
    lisc: ["......g.", ".....gg.", "...gggG.", "..ggGgg.", ".ggGgg..", ".gGgg...", ".bgg....", "b......."],
    miecz: [".......w", "......ww", ".....ww.", "....ww..", ".y.ww...", "..yy....", ".bby....", "bb..y..."],
    ksiegi: ["........", ".bbbbbb.", ".bwwwwb.", ".rrrrrr.", ".rwwwwr.", "gggggg..", "gwwwwg..", "........"],
    ogien: ["...o....", "..oo..o.", ".ooyo.o.", ".oyyoo..", "oyyyyoo.", "oyYYyyo.", ".oyyyo..", "..ooo..."],
    wir: ["..cccc..", ".c....c.", "c..cc..c", "c.c..c.c", "c.c.cc.c", "c..c...c", ".c....c.", "..cccc.."],
    skrzypce: [".......k", "......k.", ".....k..", "..ooo...", ".oyoo...", ".oooo...", "ooyooo..", ".ooo...."],
    krysztal: ["...cc...", "..cCcc..", ".cCcccc.", "cCcccccc", ".cccccc.", "..cccc..", "...cc...", "........"],
    gwiazdki: [".y....y.", "yYy..yYy", ".y....y.", "...y....", "..yYy...", "...y....", ".y......", "yYy....."],
    sniezynka: ["...b....", ".b.b.b..", "..bbb...", "bbbBbbb.", "..bbb...", ".b.b.b..", "...b....", "........"],
    pnacza: ["g.....g.", ".g...g..", ".gg.gg..", "..ggg...", ".g.g.g..", "g..g..g.", "...g....", "..ggg..."],
    okulary: ["........", "........", "kkkkkkkk", "kcckkcck", "kcckkcck", "kkk..kkk", "........", "........"],
    czajnik: ["...tt...", "..tttt..", ".tttttt.", "htttttts", "h.ttttss", ".tttttt.", "..tttt..", "........"],
    jagody: ["....g...", "..ggg...", ".g...g..", "rr..rr..", "rRr.rRr.", ".r...r..", "...rr...", "..rRr..."],
    lapa: ["........", ".b.bb.b.", ".b.bb.b.", "........", "..bbbb..", ".bbbbbb.", ".bbbbbb.", "..bbbb.."],
    ciernie: ["..g.....", ".ggg..g.", "g.g.ggg.", "..gg.g..", ".g.ggg.g", "gggg.g..", "..g.ggg.", ".g...g.."],
    sercePlus: [".rr..rr.", "rrrwwrrr", "rrwwwwrr", "rrrwwrrr", ".rrrrrr.", "..rrrr..", "...rr...", "........"],
    mlot: ["ssssssss", "sSssssss", "ssssssss", "...bb...", "...bb...", "...bb...", "...bb...", "...bb..."],
    glowa: ["..ssss..", ".sSssss.", "ssssssss", "skksskks", "ssssssss", "sssrrsss", ".ssssss.", "..ssss.."],
    piorun: ["....yy..", "...yy...", "..yy....", ".yyyyy..", "...yy...", "..yy....", ".yy.....", "y......."],
    kowadlo: ["........", "kkkkkkk.", ".kKkkkkk", "..kkkk..", "...kk...", "..kkkk..", ".kkkkkk.", "........"],
    kropla: ["...g....", "...g....", "..ggg...", ".ggGgg..", ".gGggg..", ".ggggg..", "..ggg...", "........"],
    sakiewka: ["...kk...", "..b..b..", "...bb...", "..bbbb..", ".bbybbb.", ".bbbbbb.", "..bbbb..", "........"],
    maska: ["........", "........", "kkkkkkkk", "kk.kk.kk", "kkkkkkkk", ".kkk.kk.", "........", "........"],
    czaszka: ["..wwww..", ".wwwwww.", "wwwwwwww", "wkkwwkkw", "wkkwwkkw", "wwwkkwww", ".wwwwww.", "..w.w.w."],
    piorko: [".......w", "......ww", ".....www", "....www.", "...www..", "..www...", ".bww....", "b......."],
    piesc: ["..ssss..", ".ssssss.", "sSssssss", "ssssssss", "ssssssss", ".ssssss.", "..oooo..", "..oooo.."],
    wiatr: ["........", "cccccc..", ".....c..", "ccc..c..", "..c.cc..", "cccc....", "....cc..", "..ccc..."],
    lotos: ["...pp...", "..pPPp..", ".p.pp.p.", "pp.pp.pp", ".pppppp.", "..pppp..", "gggggggg", "........"],
    strzala: ["......k.", ".....kk.", "kkkkkkkk", ".....kk.", "......k.", "........", "..ssss..", ".ssssss."]
  };
  function ik(ksztalt, paleta) { return { w: K[ksztalt], p: paleta }; }
  var IKONY = {
    serce: ik("serce", { r: "#d03a3a", R: "#ff9a9a" }),
    oko: ik("oko", { w: "#f4ecd9", b: "#3d6fae", k: "#1a1a1a" }),
    koniczyna: ik("koniczyna", { g: "#3f8a3a", G: "#8ad070" }),
    tarcza: ik("tarcza", { s: "#9aa0a8", S: "#e0e4e8", r: "#a83a2e" }),
    tarczaZlota: ik("tarcza", { s: "#c9a045", S: "#f8e0a0", r: "#6a3a1a" }),
    tarczaWielka: ik("tarcza", { s: "#7a8088", S: "#c0c8d0", r: "#3a5aa0" }),
    tarczaMagiczna: ik("tarcza", { s: "#3d6fd6", S: "#a0c8ff", r: "#ffffff" }),
    lisc: ik("lisc", { g: "#4f9a3d", G: "#a0e080", b: "#6a4a2a" }),
    miecz: ik("miecz", { w: "#d8dce2", y: "#d9a53a", b: "#6a4a2a" }),
    mikstura: S.mikstura,
    ksiegi: ik("ksiegi", { b: "#3d5fae", r: "#a83a2e", g: "#3f7a3a", w: "#f4ecd9" }),
    schody: S.schody,
    ogien: ik("ogien", { o: "#e0501a", y: "#ffb020", Y: "#fff0a0" }),
    plomien: ik("ogien", { o: "#e0e0ff", y: "#ffe080", Y: "#ffffff" }),
    mgla: ik("wir", { c: "#b0c8e0" }),
    wir: ik("wir", { c: "#c0c0c0" }),
    skrzypce: ik("skrzypce", { o: "#a0522d", y: "#2a1408", k: "#3a2a1a" }),
    krysztal: ik("krysztal", { c: "#7a5ad6", C: "#d0c0ff" }),
    gwiazdki: ik("gwiazdki", { y: "#a0b0ff", Y: "#ffffff" }),
    gwiazdkiZolte: ik("gwiazdki", { y: "#ffd040", Y: "#fff8c0" }),
    sniezynka: ik("sniezynka", { b: "#90d0ff", B: "#ffffff" }),
    niedzwiedz: S.niedzwiedz,
    pnacza: ik("pnacza", { g: "#4f9a3d" }),
    okulary: ik("okulary", { k: "#3a2a1a", c: "#a0d8ff" }),
    czajnik: ik("czajnik", { t: "#c8783a", h: "#8a4a20", s: "#8a4a20" }),
    jagody: ik("jagody", { g: "#4f8a3d", r: "#5a3ac0", R: "#b0a0ff" }),
    lapa: ik("lapa", { b: "#a07040" }),
    ciernie: ik("ciernie", { g: "#5a7a2a" }),
    sercePlus: ik("sercePlus", { r: "#d03a3a", w: "#ffffff" }),
    mlot: ik("mlot", { s: "#8a8f98", S: "#d0d4da", b: "#6a4a2a" }),
    glowa: ik("glowa", { s: "#e8b890", S: "#fff0e0", k: "#2a1a10", r: "#a83a2e" }),
    piorun: ik("piorun", { y: "#ffd020" }),
    kowadlo: ik("kowadlo", { k: "#5a5f68", K: "#c0c4ca" }),
    kroplaZielona: ik("kropla", { g: "#50c040", G: "#c0ff90" }),
    kroplaKrwi: ik("kropla", { g: "#b01818", G: "#ff7070" }),
    sakiewka: ik("sakiewka", { k: "#3a2a1a", b: "#8a6a3a", y: "#ffd040" }),
    maska: ik("maska", { k: "#202028" }),
    czaszka: ik("czaszka", { w: "#e8e4d8", k: "#1a1a1a" }),
    piorko: ik("piorko", { w: "#f0f0f0", b: "#6a4a2a" }),
    piesc: ik("piesc", { s: "#e0b088", S: "#fff0e0", o: "#d98a2a" }),
    wiatr: ik("wiatr", { c: "#c0e0f0" }),
    lotos: ik("lotos", { p: "#e080b0", P: "#ffd0e8", g: "#3f7a3a" }),
    strzala: ik("strzala", { k: "#3a2a1a", s: "#e0b088" })
  };

  /* ───────── Kolory pięter ───────── */
  var MOTYWY = {
    kanaly: { podloga: ["#6b6650", "#66614b", "#706b55"], sciana: ["#3f4436", "#3a3f32"], fuga: "#262a20", plamka: "#4a6460", wzor: "cegla" },
    piwnice: { podloga: ["#7a5a3a", "#73553a", "#7f5f3f"], sciana: ["#5a3a30", "#54362c"], fuga: "#2e1e18", plamka: "#5a4028", wzor: "deski" },
    krypty: { podloga: ["#6e6e6a", "#686864", "#74746f"], sciana: ["#45454a", "#404045"], fuga: "#262629", plamka: "#5a5a58", wzor: "plyty" },
    archiwum: { podloga: ["#5e5a70", "#58546a", "#646076"], sciana: ["#3e3550", "#3a3249"], fuga: "#221d2c", plamka: "#4a4560", wzor: "regaly" },
    pracownia: { podloga: ["#4f4256", "#4a3e50", "#55485c"], sciana: ["#2e2433", "#2a2030"], fuga: "#18121c", plamka: "#8a5fbf", wzor: "runy" },
    jaskinia: { podloga: ["#5a5048", "#554b43", "#5f554d"], sciana: ["#3a332e", "#35302b"], fuga: "#221e1a", plamka: "#4a423b", wzor: "skala" }
  };

  function rysuj(ctx, sp, x, y, skala, podmiana) {
    if (!sp) return;
    for (var j = 0; j < 8; j++) for (var i = 0; i < 8; i++) {
      var z = sp.w[j][i];
      if (!z || z === ".") continue;
      ctx.fillStyle = (podmiana && podmiana[z]) || sp.p[z] || "#f0f";
      ctx.fillRect(x + i * skala, y + j * skala, skala, skala);
    }
  }

  window.LOCH_GRAFIKA = { S: S, IKONY: IKONY, MOTYWY: MOTYWY, rysuj: rysuj };
})();
