/*
 * ROZDZIAŁ I — Methor i Republika Messiru
 * Źródło faktów: Encyklopedia Świata — Kontynent Messir (podręcznik settingu).
 *
 * Typy zadań:
 *  wybor      – pytanie jednokrotnego wyboru: opcje[], poprawna (indeks od 0)
 *  pf         – prawda / fałsz: twierdzenie, prawda (true/false)
 *  dopasuj    – łączenie w pary: pary [[lewa, prawa], ...]
 *  kolejnosc  – ułóż we właściwej kolejności: elementy[] (w poprawnej kolejności)
 *  kategorie  – przyporządkuj do grup: kategorie[], elementy [[tekst, indeksKategorii], ...]
 *  luki       – uzupełnij zdanie: tekst z {0}, {1}…, luki [[poprawna, zła, zła], ...]
 *
 * Każde zadanie może mieć:
 *  wyjasnienie – ciekawostka pokazywana po odpowiedzi (trafia też do Notatnika)
 *  przyStole   – podpowiedź, jak wykorzystać tę wiedzę w grze
 */
MessirGra.dodajRozdzial({
  id: "r1",
  numer: "I",
  tytul: "Methor i Republika Messiru",
  podtytul: "Stolica róży, kupców i uczonych",
  obraz: "assets/img/methor-panorama.jpg",
  opis: "Pierwsze kroki drużyny prowadzą do serca Republiki. Poznaj stolicę, jej ulice, akademie, straże i obyczaje — zanim ktoś przyłapie cię na tym, że nie wiesz, kim jest Tutor.",
  etapy: [
    /* ───────────────────────── ETAP 1 ───────────────────────── */
    {
      id: "e1",
      tytul: "U bram Republiki",
      opis: "Podstawy, które zna każdy Messirczyk: godło, władza, język i najważniejsze miasta.",
      obraz: "assets/img/mapa-republiki.jpg",
      zadania: [
        {
          typ: "wybor",
          pytanie: "Co przedstawia godło Republiki Messiru?",
          opcje: [
            "Krzew różany wpisany w tarczę na białym tle",
            "Złotego gryfa na czerwonym polu",
            "Skrzyżowane klucze nad murami miasta",
            "Srebrną sowę na tle gwiazd"
          ],
          poprawna: 0,
          wyjasnienie: "Godłem Republiki jest krzew różany wpisany w tarczę na białym tle.",
          przyStole: "Róża na pieczęci, chorągwi czy dokumencie to dobry trop, że masz do czynienia ze sprawą państwową — albo z kimś, kto bardzo chce za taką uchodzić."
        },
        {
          typ: "wybor",
          pytanie: "Kto stoi na czele Republiki Messiru?",
          opcje: ["Tutor", "Hetman", "Konungr", "Przewodniczący Rady Magów"],
          poprawna: 0,
          wyjasnienie: "Tutor jest jednocześnie przewodniczącym Rady i zwierzchnikiem sił zbrojnych. Członkowie Rady są wobec siebie równi i odpowiadają za poszczególne dziedziny państwa.",
          przyStole: "Konungr to tytuł władcy Wolnych Ziem Ludów Północnych — pomylenie go z Tutorem w Methorze zdradzi przybysza z daleka."
        },
        {
          typ: "pf",
          twierdzenie: "Republika Messiru ma religię państwową.",
          prawda: false,
          wyjasnienie: "Republika nie ma religii państwowej. Różnorodność mieszkańców odbija się w wierze — w kraju funkcjonuje wiele tradycji religijnych, a prawo ma w dużej mierze charakter świecki.",
          przyStole: "Kapłan dowolnego boga może tu otwarcie głosić swoją wiarę. Nie licz jednak, że państwo stanie po stronie twojej świątyni w sporze."
        },
        {
          typ: "kategorie",
          polecenie: "Rozdziel nazwy: które to wielkie miasta Republiki, a które to państwa sąsiednie?",
          kategorie: ["Miasto Republiki", "Państwo sąsiednie"],
          elementy: [
            ["Montisiliero", 0],
            ["Sanjuebras", 0],
            ["Merdi Gress", 0],
            ["Grollsey", 0],
            ["Taritiago", 0],
            ["Ayodelle", 1],
            ["Arandil", 1],
            ["Olleendil", 1]
          ],
          wyjasnienie: "Siedem największych miast Republiki to Methor, Taritiago, Sanjuebras, Montisiliero, Grollsey, Jukata i Merdi Gress. Republika graniczy m.in. z Ayodelle, Księstwem Olleendil, Księstwem Arandil, Księstwem Curumo i Cesarstwem Raan Annon.",
          przyStole: "Zapamiętaj: Ayodelle to osobna republika kupiecka, a nie miasto Messiru — tamtejsi kupcy bywają na tym punkcie wrażliwi."
        },
        {
          typ: "wybor",
          pytanie: "Jaki jest język urzędowy Republiki?",
          opcje: ["Messirski", "Staroelficki", "Ayodelski", "Emiracki"],
          poprawna: 0,
          wyjasnienie: "Językiem urzędowym jest język messirski. Republika jest jednak bardzo wielokulturowa, więc na ulicach Methoru usłyszysz wiele mów."
        },
        {
          typ: "pf",
          twierdzenie: "W społeczeństwie Republiki dominuje warstwa średniozamożna, przez co skrajne bogactwo i bieda są mniej widoczne.",
          prawda: true,
          wyjasnienie: "To kraj kupców, rzemieślników, uczonych, magów i żołnierzy. Liczna klasa średnia łagodzi różnice między bogatymi i biednymi.",
          przyStole: "Postać w porządnym, prostym stroju nie zwróci tu niczyjej uwagi — przepych i łachmany rzucają się w oczy bardziej niż gdzie indziej."
        },
        {
          typ: "wybor",
          pytanie: "Jak nazywa się największa rzeka Republiki?",
          opcje: ["Payhivo", "Larrerion", "Nuan", "Merid"],
          poprawna: 0,
          wyjasnienie: "Payhivo nawadnia pola uprawne i jest jedną z najważniejszych arterii wodnych kraju — służy do transportu, handlu i komunikacji między regionami. Larrerion to z kolei nazwa największego lasu Republiki.",
          przyStole: "Barka po Payhivo to wygodny i niedrogi sposób podróży między regionami — wzdłuż rzeki leżą osady i porty rzeczne."
        },
        {
          typ: "pf",
          twierdzenie: "Oprócz saren, dzików i wilków w Republice żyją także gryfy, dusiciele i wielkie sowy.",
          prawda: true,
          wyjasnienie: "Fauna Republiki jest zróżnicowana. Hoduje się tu też owce, konie i bydło.",
          przyStole: "Nawet w spokojnej, cywilizowanej Republice nocna droga przez las nie musi być bezpieczna."
        }
      ]
    },

    /* ───────────────────────── ETAP 2 ───────────────────────── */
    {
      id: "e2",
      tytul: "Ulice Methoru",
      opis: "Stare Miasto, Pałac Tutora, mennice i świątynie. Gdzie co jest w stolicy?",
      obraz: "assets/img/methor-ulice.jpg",
      zadania: [
        {
          typ: "wybor",
          pytanie: "Który budynek w Methorze traktuje się niemal jak symbol kondycji całej Republiki?",
          opcje: ["Pałac Tutora", "Akademię Magii", "Wielką Mennicę", "Świątynię Shallii"],
          poprawna: 0,
          wyjasnienie: "Przed wyborem kolejnego Tutora pałac często przechodzi renowację, bo jego wygląd ma świadczyć o potędze państwa. Część mieszkańców wierzy, że dopóki pałac jest piękny, dopóty Republice będzie się dobrze wiodło.",
          przyStole: "Zniszczony fresk, pęknięcie w murze czy pożar w pałacu wywoła w mieście niepokój i plotki o złym omenie — gotowy zaczyn przygody."
        },
        {
          typ: "wybor",
          pytanie: "Kto dziś zamieszkuje głównie Stare Miasto — najstarszą część Methoru?",
          opcje: ["Mniej zamożni mieszczanie", "Arystokracja", "Studenci Akademii Magii", "Żołnierze garnizonu"],
          poprawna: 0,
          wyjasnienie: "Methor rozwijał się przez wiele pokoleń i nie ma jednolitego układu. Stare Miasto zamieszkują dziś głównie mniej zamożni mieszczanie, a reprezentacyjne centrum i dzielnice arystokratyczne powstały później.",
          przyStole: "Tańszego noclegu i informatorów, którzy nie zadają pytań, najlepiej szukać właśnie na Starym Mieście."
        },
        {
          typ: "pf",
          twierdzenie: "Przy dekorowaniu reprezentacyjnego centrum Methoru zatrudniano nawet elfickich rzemieślników.",
          prawda: true,
          wyjasnienie: "Centrum i dzielnice arystokratyczne budowano według projektów najlepszych architektów, a do zdobień sprowadzano elfickich rzemieślników — stolica miała robić jak największe wrażenie na przyjezdnych."
        },
        {
          typ: "wybor",
          pytanie: "Jakie monety bije się w mennicach Methoru?",
          opcje: [
            "Wszystkie rodzaje, ze szczególnym udziałem srebrnych i złotych",
            "Wyłącznie miedziane",
            "Wyłącznie złote",
            "Żadne — w stolicy nie ma mennicy"
          ],
          poprawna: 0,
          wyjasnienie: "W Methorze znajdują się największe mennice Republiki. Mniejsze mennice w dużych ośrodkach rzemieślniczych biją głównie monety srebrne i miedziane.",
          przyStole: "Methor to jedno z głównych centrów finansowych kraju. Jeśli drużyna szuka bankiera, wymiany monet albo fałszerza — tu ma największe szanse."
        },
        {
          typ: "wybor",
          pytanie: "Gdzie w Methorze stoi wielki piec hutniczy, wysoki na około czterdzieści metrów?",
          opcje: [
            "W północnej części miasta, w dzielnicy przemysłowej",
            "W porcie, obok stoczni",
            "Na Starym Mieście",
            "Na dziedzińcu Pałacu Tutora"
          ],
          poprawna: 0,
          wyjasnienie: "W dzielnicy przemysłowej na północy stolicy działa wielki piec, w którym z rudy żelaza, węgla drzewnego i wapienia uzyskuje się surówkę.",
          przyStole: "Dzielnica przemysłowa to dobre miejsce na pościg wśród dymu i hałasu albo na spotkanie z kimś, kto nie chce być widziany w centrum."
        },
        {
          typ: "dopasuj",
          polecenie: "Połącz miejsce w Methorze z tym, co tam znajdziesz.",
          pary: [
            ["Stare Miasto", "Mniej zamożni mieszczanie"],
            ["Dzielnica przemysłowa", "Wielki piec hutniczy"],
            ["Obrzeża miasta", "Szkoła Rzemiosła z warsztatami"],
            ["Port", "Kupcy i żeglarze wielu ras"],
            ["Pałac Tutora", "Symbol pomyślności Republiki"]
          ],
          wyjasnienie: "Szkoła Rzemiosła leży na obrzeżach, bo potrzebuje miejsca na warsztaty, piece i składy. Port Methoru to jedno z najruchliwszych miejsc Republiki — spotkasz tu ludzi, elfy, krasnoludy, tieflingi, półelfy i innych przybyszów."
        },
        {
          typ: "wybor",
          pytanie: "Co mieszkańcy Methoru składają w świątyni Shallii w Pierwszy Dzień Wiosny?",
          opcje: [
            "Dary z żywności i świeżych kwiatów",
            "Srebrne monety",
            "Zwoje z wypisanymi prośbami",
            "Świece i kadzidło"
          ],
          poprawna: 0,
          wyjasnienie: "Pierwszy Dzień Wiosny przypada w Republice pierwszego Sulime. Mieszkańcy stolicy niosą wtedy do świątyni Shallii żywność i świeże kwiaty.",
          przyStole: "Tłum przy świątyni w święto to dobre tło dla spotkania, kradzieży albo próby zgubienia ogona."
        },
        {
          typ: "pf",
          twierdzenie: "W głównej świątyni panteonu w Methorze stoi posąg Yassea’narre — jej najważniejsze formalne przedstawienie.",
          prawda: true,
          wyjasnienie: "Yassea’narre, Boska Aktorka, prawie nie ma klasycznych świątyń. Artyści mówią, że jej świątynia jest wszędzie tam, gdzie widać choćby zalążek sztuki. Posąg w Methorze jest wyjątkiem."
        },
        {
          typ: "wybor",
          pytanie: "Jaka instytucja powstała w Methorze w 156 roku, założona wspólnie przez ludzi i elfy?",
          opcje: ["Krąg Magów", "Akademia Obrony Messiru", "Ludzki Kongres", "Uniwersytet Nauk Ogólnych"],
          poprawna: 0,
          wyjasnienie: "Krąg Magów kontynuował część dzieła dawnych Zgromadzeń Wiedzących: odzyskiwał utraconą wiedzę, badał magię i rozwijał edukację. W Methorze zwołano też wcześniej Ludzki Kongres, z którego wyrósł Sojusz Ludzkości.",
          przyStole: "Methor od wieków jest miejscem wielkich spotkań i traktatów — nic dziwnego, że dziś przyjmuje ambasadorów z całego kontynentu."
        }
      ]
    },

    /* ───────────────────────── ETAP 3 ───────────────────────── */
    {
      id: "e3",
      tytul: "Uczeni i akademie",
      opis: "Akademia Magii, Uniwersytet, Szkoła Rzemiosła i Akademia Obrony — stolica wiedzy kontynentu.",
      obraz: "assets/img/methor-wieczor.jpg",
      zadania: [
        {
          typ: "wybor",
          pytanie: "Ilu magów zasiada w Radzie Magów, która kieruje Akademią Magii?",
          opcje: ["Dwunastu", "Siedmiu", "Pięciu", "Dziewięciu"],
          poprawna: 0,
          wyjasnienie: "Rada Magów liczy dwunastu wybitnych magów, specjalistów różnych sfer i domen. Decydują o kierunku rozwoju Akademii, programie nauczania i jej polityce."
        },
        {
          typ: "kolejnosc",
          polecenie: "Ułóż ścieżkę kariery w Akademii Magii od początku do szczytu.",
          elementy: [
            "Nauka na poziomie podstawowym",
            "Nauka na poziomie rozszerzonym",
            "Tytuł Mistrza",
            "Tytuł Mistrza Domeny"
          ],
          wyjasnienie: "Ukończenie zaawansowanego programu daje tytuł Mistrza — wtedy można starać się o własne badania, najlepsze pracownie i pełny księgozbiór. Za znaczące odkrycie albo wartościowe dzieło naukowe można zostać Mistrzem Domeny. To oni są najważniejszymi wykładowcami.",
          przyStole: "Mag w drużynie może marzyć o tytule Mistrza Domeny — odkrycie dokonane podczas przygody może być jego przepustką."
        },
        {
          typ: "pf",
          twierdzenie: "Najbardziej zaawansowane studia magiczne prowadzą filie Akademii w stolicach innych państw.",
          prawda: false,
          wyjasnienie: "Filie dają przede wszystkim podstawowe wykształcenie. Kto chce uczyć się dalej, musi przyjechać do głównej siedziby w Methorze — tam są najważniejsze laboratoria i największa biblioteka magiczna.",
          przyStole: "Mag z dowolnego kraju ma dobry powód, by prędzej czy później trafić do Methoru."
        },
        {
          typ: "wybor",
          pytanie: "W jakim języku spisano wiele najstarszych dzieł w bibliotece Akademii Magii?",
          opcje: ["Staroelfickim", "Messirskim", "Krasnoludzkim", "Emirackim"],
          poprawna: 0,
          wyjasnienie: "Biblioteka to największy skarb Akademii: teoria i historia magii, bardzo stare dzieła po staroelficku i traktaty najwybitniejszych magów. Najgroźniejsze manuskrypty chronią zaklęcia, a zwykli studenci dostają kopie.",
          przyStole: "Zabezpieczona część biblioteki to klasyczny cel skoku — albo miejsce, z którego coś niebezpiecznego właśnie zniknęło."
        },
        {
          typ: "dopasuj",
          polecenie: "Połącz uczelnię Methoru z jej cechą.",
          pary: [
            ["Uniwersytet Nauk Ogólnych", "Cztery lata nauki i tytuł Magistra"],
            ["Szkoła Rzemiosła", "Około 300 miejsc i testy predyspozycji"],
            ["Akademia Obrony Messiru", "Podczas wojny staje się sztabem generalnym"],
            ["Akademia Magii", "Rada Magów i tytuł Mistrza Domeny"]
          ],
          wyjasnienie: "Akademia Obrony powstała po pierwszej wojnie Messiru z pierwszego sztabu generalnego. Kształci głównie doświadczonych wojskowych, oficerów i wybranych cywilów do wysokich funkcji administracyjnych."
        },
        {
          typ: "wybor",
          pytanie: "Jak trafia się na tajny Wydział Bezpieczeństwa Akademii Obrony?",
          opcje: [
            "Uczelnia sama wyszukuje zdolnych i zasłużonych kandydatów",
            "Trzeba zdać publiczny egzamin wstępny",
            "Miejsce można wykupić za odpowiednią opłatą",
            "Wystarczy poręczenie jednego z Radców"
          ],
          poprawna: 0,
          wyjasnienie: "Nie ma zwykłej rekrutacji, do której można się zgłosić. Kandydaci przechodzą intensywne szkolenie teoretyczne, strategiczne i praktyczne, często w symulowanych sytuacjach kryzysowych. Wydział przygotowuje ich do służby w tajnych strukturach Republiki.",
          przyStole: "Postać, która wsławi się sprytem i lojalnością wobec Republiki, może pewnego dnia dostać dyskretne zaproszenie…"
        },
        {
          typ: "pf",
          twierdzenie: "Budynek Uniwersytetu Nauk Ogólnych przygotowano dla ponad sześciuset studentów.",
          prawda: true,
          wyjasnienie: "To jedna z najstarszych świeckich uczelni Republiki. Daje szerokie wykształcenie z rozszerzeniem jednego kierunku. Ten model stracił nieco prestiżu, ale uczelnia wciąż przyciąga rodziny, dla których liczy się sam dyplom."
        },
        {
          typ: "wybor",
          pytanie: "Którego kierunku NIE prowadzi Szkoła Rzemiosła w Methorze?",
          opcje: ["Alchemii", "Fleczerstwa", "Zbrojmistrzostwa", "Kamieniarstwa"],
          poprawna: 0,
          wyjasnienie: "Główne kierunki to zbrojmistrzostwo, fleczerstwo, kowalstwo, rzemiosło artystyczne, kamieniarstwo i skórnictwo, z dalszymi specjalizacjami, np. kuśnierstwem czy garbarstwem. Samo pochodzenie i majątek nie wystarczą — liczy się talent.",
          przyStole: "Płatnerz lub kowal, który mówi, że uczył się w Methorze, prawdopodobnie zna się na rzeczy — i odpowiednio liczy sobie za robotę."
        }
      ]
    },

    /* ───────────────────────── ETAP 4 ───────────────────────── */
    {
      id: "e4",
      tytul: "Straż, prawo i obywatele",
      opis: "Kogo wołać na pomoc, kto ma prawa obywatelskie i dlaczego lepiej nie wierzyć, że wszyscy urzędnicy są uczciwi.",
      obraz: "assets/img/administracja.jpg",
      zadania: [
        {
          typ: "dopasuj",
          polecenie: "Straż Miejska dzieli się na pięć jednostek. Połącz każdą z jej zadaniem.",
          pary: [
            ["Straż Porządkowa", "Porządek publiczny i bezpieczeństwo"],
            ["Straż Ogniowa", "Pożary, katastrofy i ratownictwo"],
            ["Straż Więzienna", "Wykonywanie kar i konwojowanie"],
            ["Straż Celna", "Granice, cła i podatki"],
            ["Straż Śledcza", "Zabezpieczanie śladów i dochodzenia"]
          ],
          wyjasnienie: "To jeden z najbardziej wyspecjalizowanych systemów na kontynencie — bliższy nowoczesnej administracji niż zwykłej straży miejskiej.",
          przyStole: "Po bójce w karczmie przyjdzie Straż Porządkowa, ale gdy znajdziecie trupa, sprawę przejmie Straż Śledcza. Warto wiedzieć, z kim się rozmawia."
        },
        {
          typ: "wybor",
          pytanie: "Ilu doradców może mieć jeden Radca?",
          opcje: [
            "Najwyżej pięciu, niespokrewnionych z nim",
            "Dowolnie wielu",
            "Trzech, wyłącznie z własnej rodziny",
            "Dwunastu, jak w Radzie Magów"
          ],
          poprawna: 0,
          wyjasnienie: "Każdy Radca może korzystać z pomocy najwyżej pięciu doradców i nie mogą to być jego krewni.",
          przyStole: "Doradca Radcy to cenny kontakt — ma ucho kogoś wpływowego, a nie jest z nim spokrewniony, więc bywa bardziej przekupny… albo bardziej lojalny."
        },
        {
          typ: "kategorie",
          polecenie: "Co daje obywatelstwo Republiki, a co może je odebrać?",
          kategorie: ["Daje obywatelstwo", "Odbiera obywatelstwo"],
          elementy: [
            ["Urodzenie z rodziców-obywateli", 0],
            ["Co najmniej 5 lat życia w Republice i formalny proces", 0],
            ["Małżeństwo z obywatelem", 0],
            ["Zdrada", 1],
            ["Emigracja", 1],
            ["Dobrowolne zrzeczenie się", 1]
          ],
          wyjasnienie: "Obywatelstwo przez małżeństwo przychodzi automatycznie. Proces po pięciu latach wymaga też związania się z kulturą i tradycją kraju. Obywatelstwo wiąże się z obowiązkami — m.in. ze służbą wojskową dla części społeczeństwa.",
          przyStole: "Ślub z obywatelem Republiki to najszybsza droga do obywatelstwa — świetny motyw dla postaci przybysza (albo intrygi małżeńskiej)."
        },
        {
          typ: "pf",
          twierdzenie: "Obywatel Republiki może legalnie posiadać niewolnika, jeśli kupił go za granicą.",
          prawda: false,
          wyjasnienie: "Obywatela nie można zniewolić i nie może on legalnie posiadać niewolnika. Republika respektuje jednak niektóre statusy wynikające z prawa innych państw, więc ta sama osoba bywa traktowana różnie zależnie od obywatelstwa.",
          przyStole: "Ta szara strefa prawna to świetny materiał na sprawę sądową, ucieczkę albo spór dyplomatyczny."
        },
        {
          typ: "wybor",
          pytanie: "Co wiadomo o Tajnych Służbach Republiki?",
          opcje: [
            "Są niezależne od armii, a ich agenci nie podlegają oficerom",
            "Są oddziałem Straży Śledczej",
            "Podlegają bezpośrednio Hetmanowi",
            "Kieruje nimi Rada Magów"
          ],
          poprawna: 0,
          wyjasnienie: "Tajne Służby zajmują się wywiadem, bezpieczeństwem wewnętrznym, ochroną strategicznych osób i informacji oraz działaniami operacyjnymi. Ich siedziba to tajemnica najwyższego stopnia.",
          przyStole: "Gdy oficer wojska nie potrafi wyjaśnić, dlaczego jakiś „kupiec” ma dostęp do wszystkiego, prawdopodobnie właśnie spotkaliście agenta."
        },
        {
          typ: "wybor",
          pytanie: "Kogo mianuje Tutor do zarządzania armią i dowodzenia nią podczas wojny?",
          opcje: ["Hetmana Wojsk Messiru", "Wielkiego Admirała", "Marszałka Rady", "Konetabla Stolicy"],
          poprawna: 0,
          wyjasnienie: "Pod Hetmanem są głównodowodzący piechoty, konnicy i floty, a niżej pułki, bataliony, kompanie, plutony i drużyny. Piechota jest liczniejsza od kawalerii."
        },
        {
          typ: "wybor",
          pytanie: "W czym specjalizuje się Straż Górska?",
          opcje: [
            "W walce w górach i działaniach partyzanckich",
            "W ochronie Pałacu Tutora",
            "W eskortowaniu statków handlowych",
            "W pilnowaniu kopalń przed złodziejami"
          ],
          poprawna: 0,
          wyjasnienie: "Straż Górska to szczególna formacja wojsk Republiki. Statki eskortuje flota wojenna, w której skład wchodzą m.in. slupy, brygi i galeony."
        },
        {
          typ: "pf",
          twierdzenie: "Mimo bardzo uporządkowanego prawa źródła wspominają o korupcji, która sięga nawet wysokich szczebli władzy.",
          prawda: true,
          wyjasnienie: "Prawo Republiki tworzy się tak, by było jak najbardziej jednoznaczne i usprawniało pracę sądów, straży, podatków i ceł. Praktyka nie zawsze jednak nadąża za przepisami.",
          przyStole: "Łapówka w Methorze jest możliwa, ale wymaga taktu — tutaj to sprawa dyskretnej uprzejmości, a nie sakiewki rzuconej na stół."
        },
        {
          typ: "luki",
          polecenie: "Uzupełnij zdanie o prawach i obowiązkach obywatela.",
          tekst: "Obywatel Republiki ma m.in. wolność osobistą i wolność {0}, wolność wyznania i prawo do zgromadzeń, a do jego obowiązków należy m.in. {1}.",
          luki: [
            ["słowa", "od podatków", "od ceł"],
            ["płacenie podatków", "udział w nabożeństwach", "coroczna danina dla Tutora"]
          ],
          wyjasnienie: "Republika ma jeden z najszerszych katalogów praw obywatelskich na kontynencie: ochronę życia i godności, wolność słowa, wyznania, poruszania się, zgromadzeń i zrzeszania, ochronę własności i wybór zawodu. Obywatele głosują też w głosowaniach i referendach."
        }
      ]
    },

    /* ───────────────────────── ETAP 5 ───────────────────────── */
    {
      id: "e5",
      tytul: "Kupcy, monety i szlaki",
      opis: "Messirczycy słyną z dbałości o interesy. Czym handlują, z kim trzymają i które miasto czym się zajmuje?",
      obraz: "assets/img/monety.jpg",
      zadania: [
        {
          typ: "kategorie",
          polecenie: "Co Republika sprowadza, a co sprzedaje za granicę?",
          kategorie: ["Import", "Eksport"],
          elementy: [
            ["Jedwabie ze Zjednoczonych Emiratów", 0],
            ["Kamienie szlachetne", 0],
            ["Futra z północy", 0],
            ["Broń i drewno z Olleendil", 0],
            ["Produkty rolne", 1],
            ["Konie", 1],
            ["Ogary bojowe", 1],
            ["Rzadkie komponenty magiczne", 1]
          ],
          wyjasnienie: "Przez Republikę biegnie większość ważnych szlaków między sąsiednimi krajami, więc dochody z handlu tranzytowego bywają równie ważne jak z własnej produkcji.",
          przyStole: "Szukasz rzadkiego składnika do zaklęcia albo mikstury? Republika je eksportuje — w Methorze masz największe szanse, by go kupić."
        },
        {
          typ: "wybor",
          pytanie: "Co stało się z mennicą w Grollsey?",
          opcje: [
            "Zamknięto ją osiem lat po wojnie, bo nie była dość dochodowa",
            "Działa do dziś i bije złote monety",
            "Spłonęła podczas wojny",
            "Przeniesiono ją do Montisiliero"
          ],
          poprawna: 0,
          wyjasnienie: "Grollsey ma największe znaczenie rolnicze — wokół niego leżą najżyźniejsze gleby kraju. Mennica nie okazała się jednak opłacalna.",
          przyStole: "Moneta wybita w Grollsey to dziś rzadkość — może trafić do kolekcjonera albo wzbudzić podejrzenia, że to podróbka."
        },
        {
          typ: "wybor",
          pytanie: "Kto jest najważniejszym partnerem Republiki Messiru?",
          opcje: ["Ayodelle", "Glamhoth", "Zjednoczone Emiraty", "Wolne Ziemie Ludów Północnych"],
          poprawna: 0,
          wyjasnienie: "Messir wraz z Cesarstwem Raan Annon gwarantuje Ayodelle ochronę militarną w zamian za część jego rocznych dochodów. To układ trójstronny.",
          przyStole: "Atak na kupców z Ayodelle to dla Republiki nie tylko przestępstwo, ale i problem dyplomatyczny — straż potraktuje go bardzo poważnie."
        },
        {
          typ: "pf",
          twierdzenie: "Republika szkoli żołnierzy Księstwa Arandil i współfinansuje jego Akademię Wojskową, a w zamian dostaje żywność na preferencyjnych warunkach.",
          prawda: true,
          wyjasnienie: "Messir zobowiązał się też pomóc militarnie Arandil w razie wojny. Neutralność jest jednak ważną zasadą polityki Republiki — unika ona angażowania się w cudze konflikty."
        },
        {
          typ: "dopasuj",
          polecenie: "Połącz miasto Republiki z tym, z czego słynie.",
          pary: [
            ["Montisiliero", "Stolica rzemiosła, zbudowana na planie koła"],
            ["Sanjuebras", "Port na szlaku z Ayodelle do Emiratów"],
            ["Merdi Gress", "Siedziba rodu Nottera"],
            ["Grollsey", "Najżyźniejsze gleby i zamknięta mennica"],
            ["Methor", "Największe mennice i Pałac Tutora"]
          ],
          wyjasnienie: "Sanjuebras i Merdi Gress to dwa ośrodki szkolenia Floty Wojennej. Do Merdi Gress trafiają też żołnierze wojsk lądowych na szkolenie specjalistyczne. Zewnętrzne dzielnice Montisiliero są surowe — prawie bez parków, fresków i rzeźb."
        },
        {
          typ: "wybor",
          pytanie: "Z którego rodu szczególnie chętnie wybiera się kolejnych Tutorów?",
          opcje: ["Z rodu Nottera", "Z rodu Innadril", "Z rodu Warkoczobrodych", "Z rodu Amardielich"],
          poprawna: 0,
          wyjasnienie: "Notterowie to jeden z najstarszych i najbardziej wpływowych rodów Republiki. Od pokoleń hodują bydło i owce, prowadzą sady i handlują. Mają duży wpływ na kupców i mniejsze gildie w Merdi Gress.",
          przyStole: "Przysługa wyświadczona komuś z Notterów może się zwrócić z nawiązką — ale ich wrogowie również mają długą pamięć."
        },
        {
          typ: "wybor",
          pytanie: "Dlaczego szlak lądowy przez Ayodelle do Sanjuebras jest tak ważny?",
          opcje: [
            "Bo ogranicza ryzyko ataków piratów na innych szlakach",
            "Bo jest jedyną drogą do Methoru",
            "Bo nie pobiera się na nim ceł",
            "Bo prowadzi przez Las Larrerion"
          ],
          poprawna: 0,
          wyjasnienie: "Ważne dostawy idą lądem przez Ayodelle do Sanjuebras, a stamtąd morzem w stronę Zjednoczonych Emiratów.",
          przyStole: "Ochrona karawany na tym szlaku to typowe, dobrze płatne zlecenie dla drużyny."
        },
        {
          typ: "pf",
          twierdzenie: "W Republice uprawia się głównie pszenicę i owies, a chmiel jest rzadki.",
          prawda: true,
          wyjasnienie: "Chmiel pojawia się rzadko przez warunki glebowe i klimatyczne. Republika nie jest też szczególnie zalesiona.",
          przyStole: "Pomysł dla MG: dobre piwo chmielowe może tu być rarytasem, a karczmarz z zapasem z północy — kimś, kogo warto znać."
        },
        {
          typ: "wybor",
          pytanie: "Twoja drużyna wwozi do Republiki wóz towarów. Z którą formacją będzie miała do czynienia na granicy?",
          opcje: ["Ze Strażą Celną", "Ze Strażą Porządkową", "Ze Strażą Górską", "Z Tajnymi Służbami"],
          poprawna: 0,
          wyjasnienie: "Straż Celna kontroluje import, eksport, granice i pobór podatków oraz ceł.",
          przyStole: "Przemyt w Republice to nie drobnostka — cła są jednym z filarów dochodów państwa."
        }
      ]
    },

    /* ───────────────────────── ETAP 6 ───────────────────────── */
    {
      id: "e6",
      tytul: "Kronika stolicy",
      opis: "Od Królestwa przez Wielką Rebelię do kwarantanny i Saili Innadril. Plus święta, które warto znać.",
      obraz: "assets/img/payhivo.jpg",
      zadania: [
        {
          typ: "kolejnosc",
          polecenie: "Ułóż wydarzenia w kolejności chronologicznej.",
          elementy: [
            "Powstanie Królestwa Messiru (1122)",
            "Bitwa pod Deneven (1178)",
            "Pokój Yautański (1183)",
            "Wielka zima (1198)",
            "Zaraza i kwarantanna Methoru (1199)",
            "Saila Innadril przejmuje władzę (1200)"
          ],
          wyjasnienie: "Pod Deneven Król-Tyran Mahada poniósł ciężką porażkę, co wykorzystali buntownicy. Pokój Yautański z 1183 roku uznaje się za początek współczesnego porządku Messiru.",
          przyStole: "Starsi mieszkańcy pamiętają jeszcze wojnę i tyranię — dla młodszych to już historia. Dobra różnica pokoleń do odegrania przy NPC-ach."
        },
        {
          typ: "wybor",
          pytanie: "Co zastąpiło Królestwo Messiru po Pokoju Yautańskim?",
          opcje: ["Republika Messiru", "Księstwo Messiru", "Cesarstwo Raan Annon", "Rada Regentów"],
          poprawna: 0,
          wyjasnienie: "Monarchii nie odbudowano — kojarzyła się z ekspansją, okupacjami i tyranią. Republika zachowała Methor i część dawnych ziem. Pokój uznał też niepodległość Curumo, Arandil i Olleendil, a w tym samym okresie powstało Ayodelle.",
          przyStole: "Tęsknota za „dawnym Królestwem” to w Methorze poglądy, z którymi lepiej się nie obnosić."
        },
        {
          typ: "wybor",
          pytanie: "Jak długo Methor był odcięty od świata podczas kwarantanny?",
          opcje: ["Rok", "Tydzień", "Trzy miesiące", "Siedem lat"],
          poprawna: 0,
          wyjasnienie: "Po wielkiej zimie przyszły gwałtowne roztopy, powodzie, plaga szczurów i śmiertelna zaraza. Władze zamknęły stolicę na rok. Mieszkańcy wyszli z tego wyczerpani i nieufni wobec władz.",
          przyStole: "Każdy dorosły mieszkaniec Methoru ma swoją historię z kwarantanny — straconych bliskich, pustki na ulicach albo interesów zrobionych na cudzym nieszczęściu."
        },
        {
          typ: "pf",
          twierdzenie: "Podczas wielkiej zimy Tutor wysłał śmiałków na północ, by odnaleźć istotę odpowiedzialną za katastrofę, i wyprawa zakończyła się zwycięstwem.",
          prawda: false,
          wyjasnienie: "Wyprawa nie zdążyła zakończyć zadania, bo przyszła wiosna. W powszechnej wierze zimę zesłała Pani Losu — miała to być jej córa Zima, kara za zapomnienie o czci bogów.",
          przyStole: "Niedokończona wyprawa to otwarty wątek! Co się stało ze śmiałkami? I czy ta istota wciąż gdzieś tam jest?"
        },
        {
          typ: "dopasuj",
          polecenie: "Połącz święto Republiki z jego datą.",
          pary: [
            ["Pierwszy Dzień Wiosny", "1 Sulime"],
            ["Święto Ziemi", "28 Viresse"],
            ["Święto Niepodległości", "18 Lotesse"]
          ],
          wyjasnienie: "Sulime, Viresse i Lotesse to trzy miesiące wiosny. 10 Sulime przypada Kriis Kevad — oficjalna równonoc wiosenna.",
          przyStole: "Jeśli kampania toczy się wiosną, MG ma pod ręką trzy gotowe tła: dary w świątyni, święto elfów i driad oraz wielki przemarsz w stolicy."
        },
        {
          typ: "wybor",
          pytanie: "Co odbywa się w Methorze w Święto Niepodległości?",
          opcje: [
            "Uroczysty przemarsz, hymn i przemówienia najważniejszych osobistości",
            "Wielki turniej rycerski",
            "Coroczny wybór nowego Tutora",
            "Zamknięcie bram miasta na cały dzień"
          ],
          poprawna: 0,
          wyjasnienie: "To jedno z najważniejszych świąt narodowych — pamiątka dawnych konfliktów, które nauczyły Messirczyków cenić dyplomację i handel bardziej niż wojnę.",
          przyStole: "Przemówienia najważniejszych osób przed tłumem to wymarzony moment dla zamachowca — i dla drużyny, która ma go powstrzymać."
        },
        {
          typ: "wybor",
          pytanie: "Ile dni liczy rok w kalendarzu Messiru?",
          opcje: ["336", "365", "360", "312"],
          poprawna: 0,
          wyjasnienie: "Rok to 12 miesięcy po 28 dni. Każdy miesiąc zaczyna się nowiem Księżyca i ma dokładnie cztery siedmiodniowe tygodnie. Rok zaczyna Narvinye, a kończy Ringare.",
          przyStole: "Postać bez kalendarza może określić dzień miesiąca, patrząc na Księżyc: nów to zawsze pierwszy dzień."
        },
        {
          typ: "wybor",
          pytanie: "Kto zginął w walkach o Methor i stał się symbolem walki z tyranią?",
          opcje: ["Volbomir Warkoczobrody", "Olleendil", "Mahada", "Saila Innadril"],
          poprawna: 0,
          wyjasnienie: "Po śmierci Króla-Tyrana Mahady garnizon Methoru, pozbawiony dowództwa, w końcu się poddał. Zwycięstwo kosztowało życie Volbomira Warkoczobrodego. Podobnie jak elf Olleendil przeszedł do pamięci zbiorowej jako bohater wyzwolenia."
        },
        {
          typ: "pf",
          twierdzenie: "Źródła opisują Sailę Innadril jako osobę bezkompromisową, inteligentną i politycznie sprytną.",
          prawda: true,
          wyjasnienie: "Po zimie, powodziach i epidemii wyczerpana ludność szukała stabilności i silnej ręki. Saila Innadril szybko przejęła władzę i zaczęła przywracać porządek."
        }
      ]
    },

    /* ───────────────────────── ETAP 7 ───────────────────────── */
    {
      id: "e7",
      tytul: "Obyczaje Messirczyków",
      opis: "Jak się ubrać, czym się nie wyróżniać i co w Methorze uchodzi za dziwactwo.",
      obraz: "assets/img/methor-port.jpg",
      zadania: [
        {
          typ: "wybor",
          pytanie: "Jakie kolory dominują w ubiorze mieszkańców Republiki?",
          opcje: ["Pastelowe", "Czarne i ciemnoczerwone", "Jaskrawe, kontrastowe", "Szare i brązowe"],
          poprawna: 0,
          wyjasnienie: "Ubiór Messirczyków jest przede wszystkim wygodny i prosty, a kolory — pastelowe.",
          przyStole: "Postać w czerni i jaskrawych barwach od razu zdradzi, że jest przyjezdna."
        },
        {
          typ: "pf",
          twierdzenie: "Tatuowanie ciała uchodzi w Republice za fanaberię.",
          prawda: true,
          wyjasnienie: "Tatuaże nie są zakazane, ale wielu Messirczyków patrzy na nie jak na kaprys.",
          przyStole: "Wytatuowany barbarzyńca z północy będzie przyciągał spojrzenia — z ciekawością raczej niż z wrogością."
        },
        {
          typ: "wybor",
          pytanie: "Co według obyczaju wzbudza w Republice zdziwienie?",
          opcje: [
            "Krótkie włosy u kobiety",
            "Mężczyzna z długą brodą",
            "Noszenie broni przy pasie",
            "Elf w towarzystwie krasnoluda"
          ],
          poprawna: 0,
          wyjasnienie: "Zgodnie z obyczajem kobiety powinny nosić długie włosy, a krótkie fryzury wzbudzają zdziwienie. Republika jest za to wielokulturowa i tolerancyjna wobec przybyszów różnych ras."
        },
        {
          typ: "pf",
          twierdzenie: "W Republice obowiązuje cenzura, która ogranicza poetów i śpiewaków.",
          prawda: false,
          wyjasnienie: "Brak cenzury pozwala poetom i śpiewakom tworzyć swobodnie. W miastach rozwijają się teatry i opery, a wśród prostszych ludzi popularne są trupy cyrkowe, bardowie i pokazy magiczne.",
          przyStole: "Bard w Methorze może bezkarnie wyśmiać Radcę w piosence — ale to nie znaczy, że Radca o tym zapomni."
        },
        {
          typ: "wybor",
          pytanie: "Jak wygląda typowa zabudowa wielkiego miasta Republiki?",
          opcje: [
            "Kamienne, czteropiętrowe budynki blisko siebie, często przy parkach",
            "Drewniane domy kryte strzechą",
            "Niskie, rozproszone dwory otoczone polami",
            "Wieże mieszkalne wykute w skale"
          ],
          poprawna: 0,
          wyjasnienie: "Sercem miasta jest zwykle największy rynek z pasami zieleni i miejscami dla kupców. Drewniane domy pod strzechą dominują na wsi.",
          przyStole: "Gęsta, wysoka zabudowa to raj dla pościgów po dachach i szpiegowania przez okna sąsiedniej kamienicy."
        },
        {
          typ: "wybor",
          pytanie: "Czym dla wielu kobiet w Republice jest srebrna biżuteria?",
          opcje: ["Dobrem luksusowym", "Codziennym, tanim dodatkiem", "Oznaką żałoby", "Czymś zakazanym przez obyczaj"],
          poprawna: 0,
          wyjasnienie: "Srebrna biżuteria jest dla wielu kobiet dobrem luksusowym.",
          przyStole: "Srebrny naszyjnik to dobry, elegancki prezent albo łapówka dla kogoś, kogo chcecie sobie zjednać."
        },
        {
          typ: "pf",
          twierdzenie: "Rozbudowa miasta, remont czy budowa nowego obiektu w Republice wymagają wcześniej przygotowanego planu.",
          prawda: true,
          wyjasnienie: "Architektura Republiki podlega planowaniu przestrzennemu.",
          przyStole: "Plany budynków są gdzieś w urzędzie — a to oznacza, że da się je zdobyć, jeśli drużyna planuje włamanie."
        },
        {
          typ: "wybor",
          pytanie: "Dla kogo Święto Ziemi ma szczególne znaczenie?",
          opcje: ["Dla elfów, driad i aglaisów", "Dla krasnoludów i gnomów", "Dla kupców i bankierów", "Dla żołnierzy i weteranów"],
          poprawna: 0,
          wyjasnienie: "Przypada 28 Viresse. Elfy, driady i aglaisowie poświęcają ten dzień rodzinie, przyjaciołom i kontemplacji przyrody.",
          przyStole: "Nie planuj na ten dzień interesów z elfem — prawdopodobnie spędza go z rodziną."
        }
      ]
    }
  ]
});
