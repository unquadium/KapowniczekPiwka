/* Dane lochu: bohaterowie, przeciwnicy, piętra i karty ulepszeń. */
(function () {
  "use strict";

  /* ───────── Bohaterowie ─────────
   * kosc = kość wytrzymałości (przyrost PW przy awansie), jak w D&D 2024. */
  var BOHATEROWIE = [
    {
      id: "ilvaren", imie: "Ilvaren", pelne: "z domu Srebrnego Księżyca", klasa: "Elf · mag", kolor: "#3d5fae",
      pw: 14, kp: 12, atk: 2, kn: 1, ks: 4, kb: 0, bron: "laską z neryanahrei", wzrok: 7, kosc: 6,
      zdolnosc: "Magiczny pocisk", ladunki: 5,
      opis: "Trzy pociski zawsze trafiają najbliższego widocznego wroga (3k4+3). Komórki wracają za czytanie ciekawostek i na schodach. Gdy komórki się skończą, spacja rzuca sztuczkę Ognisty pocisk (1k10) — jak w D&D, sztuczki nie mają limitu.",
      alt: { nazwa: "Fala gromu", opis: "Komórka zaklęć: 2k8 obrażeń wszystkim wrogom dookoła i odrzucenie ich o pole." },
      wada: "Słaby w zwarciu. Gadatliwy.",
      pudlo: ["Ilvaren zaczyna tłumaczyć wrogowi teorię magii zamiast go uderzyć.", "Laska trafia w ścianę. Ilvaren przeprasza ścianę."],
      gadki: ["Ilvaren opowiada pustemu korytarzowi o drzewach neryanahrei.", "Ilvaren nuci melodię, którą umie zagrać na skrzypcach. Prawie.", "Ilvaren pyta na głos: „A dlaczego właściwie lochy są wilgotne?”. Nikt nie odpowiada."]
    },
    {
      id: "mave", imie: "Mave", pelne: "", klasa: "Niziołek · druidka", kolor: "#4f8a3d",
      pw: 24, kp: 15, atk: 5, kn: 1, ks: 8, kb: 3, bron: "sierpem", wzrok: 5, kosc: 8,
      zdolnosc: "Herbata i ciastko", ladunki: 4,
      opis: "Leczy 2k4+5 PW (4 porcje, jedna wraca na schodach). Co 3 tury odzyskuje 1 PW. Ciastka leczą ją podwójnie.",
      alt: { nazwa: "Splątanie", opis: "Pnącza unieruchamiają wrogów w promieniu 3 pól na 3 tury (odnowienie 9 tur)." },
      wada: "Kiepska spostrzegawczość: widzi tylko na 5 pól.",
      pudlo: ["Mave macha sierpem tam, gdzie wróg stał chwilę temu. Chyba.", "Mave nie zauważyła, że wróg jest po drugiej stronie."],
      gadki: ["Mave mija coś ważnego. Chyba.", "Mave zastanawia się, czy w lochu podają herbatę.", "Mave wyczuwa ciastka. Albo pleśń. Trudno powiedzieć."]
    },
    {
      id: "katamin", imie: "Katamin", pelne: "z rodu Kata", klasa: "Krasnolud · tarczownik", kolor: "#b03a2e",
      pw: 28, kp: 17, atk: 1, kn: 1, ks: 10, kb: 3, bron: "młotem", wzrok: 7, kosc: 10,
      zdolnosc: "Uderzenie tarczą", odnowa: 6,
      opis: "Ogłusza sąsiedniego wroga na 3 tury i zadaje 1k4+2 (odnowienie 6 tur). Najwięcej PW i najwyższa KP.",
      alt: { nazwa: "Drugi oddech", opis: "Leczy 1k10 + poziom PW (odnowienie 15 tur)." },
      wada: "Młot bije mocno (1k10+3), ale rzadko trafia.",
      pudlo: ["Młot ze świstem mija cel i wbija się w posadzkę. Klasyka.", "Katamin trafia idealnie w miejsce, gdzie wroga nie ma."],
      gadki: ["Katamin poleruje łysinę. Morale rośnie.", "Katamin gładzi podbródek w zamyśleniu. Brody nadal brak.", "Katamin mruczy, że krasnoludzkie lochy są porządniejsze."]
    },
    {
      id: "norik", imie: "Norik", pelne: "Dralo", klasa: "Elf · łotrzyk", kolor: "#3a3f4a",
      pw: 20, kp: 15, atk: 5, kn: 1, ks: 8, kb: 3, bron: "rapierem", wzrok: 7, kosc: 8,
      zdolnosc: "Krok w cień", odnowa: 9,
      opis: "Znika na 4 tury: wrogowie gubią trop (odnowienie 9 tur). Atak z ukrycia na nieświadomego wroga: +2k6.",
      alt: { nazwa: "Rzut sztyletem", opis: "Rzuca sztyletem w najbliższego widocznego wroga do 6 pól (1k4+3, z ukrycia +2k6; odnowienie 3 tury)." },
      wada: "Przemytnik z zasadami. Wrogowie często go nie zauważają.",
      pudlo: ["Norik w ostatniej chwili cofa ostrze. Zasady to zasady.", "Rapier tnie powietrze. Norik udaje, że to był zwód."],
      gadki: ["Norik odruchowo szacuje, ile cła uniknąłby tym korytarzem.", "Norik zauważa świetną skrytkę. Zapamiętuje ją na później.", "Norik upewnia się, że nikt z drużyny niczego stąd nie kradnie."]
    },
    {
      id: "asi", imie: "Asi", pelne: "", klasa: "Człowiek · mnich", kolor: "#d98a2a",
      pw: 26, kp: 16, atk: 4, kn: 1, ks: 6, kb: 2, bron: "pięścią", wzrok: 7, kosc: 8,
      zdolnosc: "Nawałnica ciosów", odnowa: 7,
      opis: "Uderza wszystkich wrogów dookoła za 1k8+2 (odnowienie 7 tur). W każdej turze atakuje dwa razy.",
      alt: { nazwa: "Ogłuszający cios", opis: "Cios w sąsiedniego wroga, który przy trafieniu ogłusza go na 2 tury (odnowienie 5 tur)." },
      wada: "Głęboko wierzący. Wrogowie tego nie doceniają.",
      pudlo: ["Asi wznosi modlitwę w najgorszym możliwym momencie.", "Cios mija cel. Asi uznaje to za próbę wiary."],
      gadki: ["Asi szepcze modlitwę i strzela kostkami palców.", "Asi błogosławi korytarz. Na wszelki wypadek także pięścią.", "Asi rozważa miłosierdzie. Krótko."]
    }
  ];

  /* ───────── Przeciwnicy (statystyki na 1. piętrze; niżej rosną) ─────────
   * szybki = 2 ruchy na turę · wolny = rusza się co drugą turę · dystans = strzela z tylu pól
   * trucizna = trafienie zatruwa · siec = trafienie może unieruchomić · zwierze = działa na nie karta Przyjaciel zwierząt */
  var WROGOWIE = {
    szczur: { nazwa: "Szczur zarazy", pw: 5, kp: 11, atk: 3, kn: 1, ks: 4, kb: 0, pd: 10, zwierze: true },
    kleszcz: { nazwa: "Gigantyczny kleszcz", pw: 4, kp: 12, atk: 4, kn: 1, ks: 4, kb: 1, pd: 12, szybki: true, zwierze: true },
    dusiciel: { nazwa: "Dusiciel", pw: 10, kp: 12, atk: 4, kn: 1, ks: 6, kb: 0, pd: 20 },
    zbir: { nazwa: "Zbir z Wysp Korsarzy", pw: 9, kp: 13, atk: 4, kn: 1, ks: 6, kb: 1, pd: 25 },
    kusznik: { nazwa: "Kusznik przemytników", pw: 8, kp: 12, atk: 4, kn: 1, ks: 8, kb: 0, pd: 30, dystans: 4, pocisk: "bełt", przeladowanie: 1, przeladowanieTxt: "napina kuszę" },
    pies: { nazwa: "Ogar bojowy", pw: 8, kp: 12, atk: 4, kn: 1, ks: 6, kb: 1, pd: 22, szybki: true, zwierze: true },
    ozywieniec: { nazwa: "Ożywieniec", pw: 14, kp: 10, atk: 3, kn: 1, ks: 8, kb: 0, pd: 35, wolny: true },
    ghul: { nazwa: "Ghul", pw: 12, kp: 12, atk: 4, kn: 1, ks: 6, kb: 1, pd: 35, trucizna: true },
    krupiej: { nazwa: "Krupiej", pw: 6, kp: 11, atk: 3, kn: 1, ks: 6, kb: 0, pd: 15, zwierze: true },
    gnilec: { nazwa: "Gnilec", pw: 10, kp: 12, atk: 4, kn: 1, ks: 6, kb: 1, pd: 35, szybki: true },
    bibliotecznik: { nazwa: "Bibliotecznik", pw: 5, kp: 13, atk: 4, kn: 1, ks: 4, kb: 0, pd: 15 },
    mag: { nazwa: "Mag-renegat", pw: 9, kp: 12, atk: 4, kn: 1, ks: 6, kb: 1, pd: 40, dystans: 4, pocisk: "płomienny pocisk", przeladowanie: 1, przeladowanieTxt: "skupia moc na kolejne zaklęcie" },
    dusza: { nazwa: "Niespokojna dusza", pw: 10, kp: 13, atk: 4, kn: 1, ks: 6, kb: 2, pd: 40 },
    pajaczek: { nazwa: "Młody pająk olbrzymi", pw: 9, kp: 13, atk: 4, kn: 1, ks: 6, kb: 0, pd: 25, siec: true },

    krol: { nazwa: "Szczurzy Król", pw: 24, kp: 14, atk: 5, kn: 1, ks: 8, kb: 2, pd: 100, boss: true, przyzywa: ["szczur"], coIle: 10,
      wejscie: "Z głębi kanałów dochodzi piskliwy chór. Szczurzy Król pilnuje zejścia niżej." },
    nekromanta: { nazwa: "Nekromanta Sfery Śmierci", pw: 22, kp: 13, atk: 5, kn: 1, ks: 10, kb: 2, pd: 200, boss: true, dystans: 4, pocisk: "promień nekrotyczny", przeladowanie: 1, przeladowanieTxt: "szepcze inkantację", przyzywa: ["krupiej", "ozywieniec"], coIle: 8,
      wejscie: "Czuć tu formalinę i kadzidło. Nekromanta zamknął schody pieczęcią Sfery Śmierci." },
    trumiennik: { nazwa: "Trumiennik", pw: 36, kp: 14, atk: 5, kn: 2, ks: 6, kb: 2, pd: 250, boss: true, wolny: true,
      wejscie: "Ktoś przemycił tu z Wysp Korsarzy coś bardzo dużego. Słychać szuranie dębowej trumny po kamieniach." },
    pajak: { nazwa: "Gigantyczny Pająk", pw: 34, kp: 15, atk: 5, kn: 1, ks: 10, kb: 2, pd: 300, boss: true, siec: true, dystans: 4, pocisk: "lasso z pajęczyny",
      wejscie: "Ściany pokrywa pajęczyna, a w ciemności świecą niebieskie wzory. Coś tu się porozumiewa." },
    bazyliszek: { nazwa: "Bazyliszek", pw: 40, kp: 15, atk: 6, kn: 2, ks: 8, kb: 2, pd: 400, boss: true, trucizna: true,
      wejscie: "Osiem łap. Ponad piętnaście stóp długości. Kanalarz miał rację, a ty właśnie zszedłeś do najgłębszego kanału." }
  };

  /* ───────── Piętra ───────── */
  var MOTYWY = {
    kanaly: { nazwa: "Kanały Starego Miasta", wrogowie: { szczur: 5, kleszcz: 3, dusiciel: 3, zbir: 2, ozywieniec: 1 } },
    piwnice: { nazwa: "Piwnice przemytników", wrogowie: { zbir: 4, kusznik: 3, pies: 3, szczur: 2 } },
    krypty: { nazwa: "Krypty pod świątynią", wrogowie: { ozywieniec: 3, ghul: 3, dusza: 2, krupiej: 3 } },
    archiwum: { nazwa: "Zapomniane archiwum Akademii", wrogowie: { bibliotecznik: 4, mag: 2, dusza: 2, dusiciel: 2 } },
    pracownia: { nazwa: "Pracownia nekromanty", wrogowie: { ozywieniec: 3, krupiej: 3, gnilec: 2, ghul: 2, mag: 1 } },
    jaskinia: { nazwa: "Gniazdo w jaskiniach", wrogowie: { pajaczek: 4, kleszcz: 4, gnilec: 1, dusiciel: 2 } }
  };
  var CYKL_MOTYWOW = ["piwnice", "krypty", "archiwum", "kanaly"]; // zwykłe piętra od 2. w górę
  var BOSSOWIE = [ // co 5 pięter
    { id: "nekromanta", motyw: "pracownia", nazwa: "Pracownia nekromanty" },
    { id: "trumiennik", motyw: "krypty", nazwa: "Cmentarzysko korsarzy" },
    { id: "pajak", motyw: "jaskinia", nazwa: "Gniazdo w jaskiniach" },
    { id: "bazyliszek", motyw: "kanaly", nazwa: "Najgłębszy kanał" }
  ];

  /* ───────── Karty ulepszeń ─────────
   * dla: "*" = każdy bohater, albo id bohatera · max = ile razy można ją wziąć
   * wymaga: "podst" = tylko z podstawową zdolnością, "alt" = tylko z drugą, "erudyta" = odblokowanie
   * aktywna: klawisz 1–3; koszt = komórki zaklęć; odnowa = tury; razNaPietro = raz na piętro */
  var KARTY = [
    { id: "wytrzymalosc", dla: "*", nazwa: "Wytrzymałość", ikona: "serce", max: 5, opis: "+6 do maksymalnych PW (i od razu leczy 6)." },
    { id: "czujnosc", dla: "*", nazwa: "Czujność", ikona: "oko", max: 2, opis: "+1 do zasięgu wzroku. Mniej niespodzianek zza rogu." },
    { id: "szczesciarz", dla: "*", nazwa: "Szczęściarz", ikona: "koniczyna", opis: "Raz na piętro naturalna 1 przy twoim ataku zostaje przerzucona." },
    { id: "twardziel", dla: "*", nazwa: "Twardziel", ikona: "tarcza", max: 2, opis: "+1 do KP." },
    { id: "zielarz", dla: "*", nazwa: "Zielarz", ikona: "lisc", opis: "Mikstury leczą o 4 PW więcej, a ciastka o 2." },
    { id: "trening", dla: "*", nazwa: "Trening bojowy", ikona: "miecz", max: 2, opis: "+1 do trafienia." },
    { id: "zapasy", dla: "*", nazwa: "Zapasy z Methoru", ikona: "mikstura", max: 3, opis: "Od razu dostajesz 2 mikstury leczenia." },
    { id: "wyczucie", dla: "*", nazwa: "Wyczucie lochu", ikona: "schody", opis: "Na każdym piętrze od razu wiesz, gdzie są schody w dół." },
    { id: "erudyta", dla: "*", nazwa: "Erudyta", ikona: "ksiegi", wymaga: "erudyta", opis: "Nowe ciekawostki dają podwójne PD i leczą o 2 PW więcej." },

    { id: "kula_ognia", dla: "ilvaren", nazwa: "Kula ognia", ikona: "ogien", aktywna: true, koszt: 2, opis: "3k6 obrażeń od ognia (+premia z biegłości) wszystkim wrogom w promieniu 2 pól od najbliższego widocznego celu." },
    { id: "tarcza_ilv", dla: "ilvaren", nazwa: "Tarcza", ikona: "tarczaMagiczna", opis: "Reakcja: raz na 6 tur cios, który trafiłby cię o mniej niż 5, zamienia się w pudło." },
    { id: "mglisty_krok", dla: "ilvaren", nazwa: "Mglisty krok", ikona: "mgla", aktywna: true, koszt: 1, opis: "Teleportujesz się w widoczne miejsce jak najdalej od wrogów (do 6 pól)." },
    { id: "skrzypce", dla: "ilvaren", nazwa: "Skrzypce", ikona: "skrzypce", aktywna: true, odnowa: 12, opis: "Grasz. Okropnie. Widoczni wrogowie do 5 pól uciekają w popłochu przez 3 tury (bossowie przez 1)." },
    { id: "regeneracja", dla: "ilvaren", nazwa: "Regeneracja arkanów", ikona: "krysztal", opis: "+1 komórka zaklęć, a na schodach odzyskujesz wszystkie komórki." },
    { id: "wzmocnione", dla: "ilvaren", nazwa: "Wzmocnione pociski", ikona: "gwiazdki", wymaga: "podst", opis: "Magiczny pocisk wystrzeliwuje 4 pociski zamiast 3." },
    { id: "promien_mrozu", dla: "ilvaren", nazwa: "Promień mrozu", ikona: "sniezynka", opis: "Twoja sztuczka zmienia się w Promień mrozu: zadaje dodatkowe 1k6 i spowalnia cel." },

    { id: "dzika_postac", dla: "mave", nazwa: "Dzika postać", ikona: "niedzwiedz", aktywna: true, razNaPietro: true, opis: "Na 15 tur zmieniasz się w niedźwiedzia: +15 tymczasowych PW i pazury 2k6+3." },
    { id: "splatanie", dla: "mave", nazwa: "Splątanie", ikona: "pnacza", aktywna: true, odnowa: 9, wymaga: "podst", opis: "Pnącza unieruchamiają wrogów w promieniu 3 pól na 3 tury." },
    { id: "okulary", dla: "mave", nazwa: "Okulary druidki", ikona: "okulary", opis: "+2 do zasięgu wzroku. Wreszcie widać, w co się wchodzi." },
    { id: "pelny_termos", dla: "mave", nazwa: "Pełny termos", ikona: "czajnik", wymaga: "podst", opis: "+2 porcje herbaty, a każda leczy o 3 PW więcej." },
    { id: "dobrojagody", dla: "mave", nazwa: "Dobrojagody", ikona: "jagody", opis: "Na schodach leczysz się o dodatkowe 8 PW." },
    { id: "przyjaciel", dla: "mave", nazwa: "Przyjaciel zwierząt", ikona: "lapa", opis: "Szczury, kleszcze, ogary i krupieje nie zwracają na ciebie uwagi, dopóki ich nie zaatakujesz." },
    { id: "ciernie", dla: "mave", nazwa: "Ciernista skóra", ikona: "ciernie", opis: "Wróg, który trafi cię w zwarciu, obrywa 1k4+1." },

    { id: "drugi_oddech", dla: "katamin", nazwa: "Drugi oddech", ikona: "sercePlus", aktywna: true, odnowa: 15, wymaga: "podst", opis: "Leczysz się o 1k10 + poziom PW." },
    { id: "mistrz_mlota", dla: "katamin", nazwa: "Mistrz młota", ikona: "mlot", opis: "+2 do trafienia młotem. Wreszcie." },
    { id: "determinacja", dla: "katamin", nazwa: "Brodę zastępuje determinacja", ikona: "glowa", opis: "Gdy masz mniej niż połowę PW, zadajesz +1k6 obrażeń." },
    { id: "mistrz_tarczy", dla: "katamin", nazwa: "Mistrz tarczy", ikona: "tarczaZlota", opis: "Każde trafienie zadaje ci 2 obrażenia mniej (minimum 1)." },
    { id: "wielka_tarcza", dla: "katamin", nazwa: "Wielka tarcza", ikona: "tarczaWielka", wymaga: "podst", opis: "Uderzenie tarczą trafia wszystkich sąsiednich wrogów i odnawia się 2 tury szybciej." },
    { id: "przyplyw", dla: "katamin", nazwa: "Przypływ sił", ikona: "piorun", aktywna: true, razNaPietro: true, opis: "Twoje 2 kolejne akcje nie dają wrogom tury." },
    { id: "krasnoludzka", dla: "katamin", nazwa: "Krasnoludzka wytrzymałość", ikona: "kowadlo", opis: "+2 maksymalnych PW za każdy poziom, także wstecz." },

    { id: "unik", dla: "norik", nazwa: "Niesamowity unik", ikona: "wir", opis: "Reakcja: raz na 3 tury obrażenia od trafienia spadają o połowę." },
    { id: "zatrute", dla: "norik", nazwa: "Zatrute ostrze", ikona: "kroplaZielona", opis: "Trafiony wróg traci 1k4 PW przez 3 kolejne tury." },
    { id: "kontakty", dla: "norik", nazwa: "Kontakty przemytnicze", ikona: "sakiewka", opis: "Na schodach 60% szans, że ktoś zostawił dla ciebie miksturę." },
    { id: "skradanie", dla: "norik", nazwa: "Mistrz skradania", ikona: "maska", opis: "Wrogowie zauważają cię jeszcze rzadziej, a Krok w cień odnawia się 3 tury szybciej." },
    { id: "smiertelny", dla: "norik", nazwa: "Śmiertelny cios", ikona: "czaszka", opis: "Atak na nieświadomego wroga jest zawsze trafieniem krytycznym." },
    { id: "zwinnosc", dla: "norik", nazwa: "Zwinność", ikona: "piorko", opis: "+2 do KP." },

    { id: "krok_wiatru", dla: "asi", nazwa: "Krok wiatru", ikona: "wiatr", aktywna: true, odnowa: 5, opis: "Następny ruch przenosi cię nawet o 3 pola. Jeśli po drodze stanie wróg, uderzasz." },
    { id: "ogluszajace", dla: "asi", nazwa: "Ogłuszające uderzenia", ikona: "gwiazdkiZolte", opis: "Każdy twój cios ma 25% szans ogłuszyć wroga na turę." },
    { id: "gorliwosc", dla: "asi", nazwa: "Gorliwość", ikona: "plomien", opis: "Po zabiciu wroga leczysz się o 1k6 + połowę poziomu. Bo wiara wymaga ofiar." },
    { id: "dyscyplina", dla: "asi", nazwa: "Dyscyplina", ikona: "lotos", wymaga: "podst", opis: "Nawałnica ciosów odnawia się 3 tury szybciej i zadaje +1k8." },
    { id: "sztuki_walki", dla: "asi", nazwa: "Sztuki walki", ikona: "piesc", opis: "Pięść zadaje 1k8 zamiast 1k6 i +1 do trafienia." },
    { id: "lapanie", dla: "asi", nazwa: "Łapanie pocisków", ikona: "strzala", opis: "Ataki z dystansu trafiają cię trudniej (−4) i zadają o 1k10 mniej obrażeń." },
    { id: "bezwzglednosc", dla: "asi", nazwa: "Bezwzględność", ikona: "kroplaKrwi", opis: "+1k4 obrażeń przeciw rannym wrogom." }
  ];

  window.LOCH_DANE = {
    BOHATEROWIE: BOHATEROWIE, WROGOWIE: WROGOWIE, MOTYWY: MOTYWY,
    CYKL_MOTYWOW: CYKL_MOTYWOW, BOSSOWIE: BOSSOWIE, KARTY: KARTY
  };
})();
