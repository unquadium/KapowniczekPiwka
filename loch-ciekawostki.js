/*
 * Ciekawostki z lochu — fakty z „Encyklopedii Świata — Kontynent Messir”.
 * Żartobliwe dopiski i kwestie postaci są dodane dla zabawy, ale fakty w nich pochodzą z Encyklopedii.
 *
 * Format:
 *   ["k", "Tytuł księgi", "Treść"]            — księga (stoi w pokoju)
 *   ["m", "Tytuł malowidła", "Treść"]         — malowidło (wisi na ścianie)
 *   ["p", "Kto mówi", "Kwestia", "#kolor"]    — postać (kolor ubrania)
 * Tytuł musi być unikalny w całym pliku — służy do zapamiętania, co gracz już przeczytał.
 */
window.LOCH_CIEKAWOSTKI = {

  /* ───────── Kanały Starego Miasta: Methor i Republika ───────── */
  kanaly: [
    ["k", "Dziennik z kwarantanny", "„Dzień dwusetny. Bramy Methoru nadal zamknięte. Szczury jedzą lepiej niż my”. W 1199 roku po roztopach przyszły powodzie, plaga szczurów i zaraza, a stolicę odcięto od świata na cały rok."],
    ["k", "Księga rachunkowa mennicy", "Mennicę w Grollsey zamknięto osiem lat po wojnie, bo się nie opłacała. Największe mennice Republiki biją monety w Methorze, głównie srebrne i złote."],
    ["k", "Poradnik przybysza", "Obywatelstwo Republiki dostaje się po pięciu latach życia w kraju i formalnym procesie. Albo od ręki, przez ślub z obywatelem. Autor poleca drugą metodę."],
    ["k", "Regulamin Rady", "Każdy Radca może mieć najwyżej pięciu doradców i żaden nie może być jego krewnym. Rozdział o kuzynach żony ktoś starannie wyrwał."],
    ["k", "Zielnik rolnika", "W Republice uprawia się głównie pszenicę i owies. Chmiel udaje się rzadko, przez glebę i klimat, co tłumaczy miny piwowarów."],
    ["k", "Cennik eksportowy", "Republika sprzedaje za granicę produkty rolne, konie, ogary bojowe i rzadkie komponenty magiczne. Ogarów nie wolno głaskać przed zapłatą."],
    ["k", "Notatki hutnika", "Wielki piec w północnej, przemysłowej dzielnicy Methoru ma około czterdziestu metrów wysokości. Wytapia się w nim surówkę z rudy żelaza, węgla drzewnego i wapienia."],
    ["k", "Rejestr Straży Miejskiej", "Straż Miejska ma pięć jednostek: Porządkową, Ogniową, Więzienną, Celną i Śledczą. Po bójce w karczmie przyjdzie Porządkowa, ale trupem zajmie się już Śledcza."],
    ["k", "Przewodnik po Methorze", "Najstarsza część stolicy, Stare Miasto, to dziś dzielnica mniej zamożnych mieszczan. Reprezentacyjne centrum zbudowano później, a do zdobień sprowadzano nawet elfickich rzemieślników."],
    ["k", "Katalog praw obywatela", "Obywatel Republiki ma m.in. wolność słowa, wyznania, poruszania się i zgromadzeń oraz prawo głosu w referendach. Obowiązki: wierność ojczyźnie, przestrzeganie prawa i płacenie podatków."],
    ["m", "Pałac Tutora w słońcu", "Pałac odnawia się zwykle przed wyborem nowego Tutora. Mieszkańcy wierzą, że dopóki pałac jest piękny, Republice będzie się wiodło."],
    ["m", "Godło Republiki", "Krzew różany wpisany w tarczę na białym tle. Ktoś domalował jednej róży wąsy."],
    ["m", "Śmierć Volbomira Warkoczobrodego", "Volbomir poległ w walkach o Methor podczas Wielkiej Rebelii i stał się symbolem walki z tyranią. Malarz bardzo się postarał przy brodzie."],
    ["m", "Portret Saili Innadril", "Bezkompromisowa, inteligentna i politycznie sprytna. Przejęła władzę w 1200 roku, gdy stolica miała dość zimy, powodzi i zarazy. Z portretu patrzy tak, jakby wiedziała, co tu robisz."],
    ["m", "Przemarsz w Święto Niepodległości", "Osiemnastego Lotesse ulicami Methoru idzie uroczysty przemarsz, śpiewa się hymn i słucha przemówień. Na obrazie połowa tłumu ziewa."],
    ["m", "Wielka zima 1198", "Tutor wysłał śmiałków na północ, by odnaleźli istotę winną mrozom. Nie zdążyli, bo przyszła wiosna. Na obrazie stoją w śniegu i wyglądają na zawiedzionych."],
    ["m", "Montisiliero z lotu gryfa", "Stolica rzemiosła zbudowana na planie koła. Zewnętrzne dzielnice są surowe: prawie żadnych parków, fresków ani rzeźb. Sam obraz też jest dość surowy."],
    ["m", "Port Methoru", "Ludzie, elfy, krasnoludy, tieflingi i półelfy na jednym nabrzeżu. Na pierwszym planie celnik liczy skrzynie i wygląda na szczęśliwego."],
    ["p", "Starsza mieszczanka", "Za moich czasów kobiety nosiły długie włosy, jak obyczaj każe. A tatuaże? Fanaberia. Ubierz się w coś pastelowego, dziecko, wyglądasz jak przyjezdny.", "#b58aa5"],
    ["p", "Bard bez cenzury", "W Republice nie ma cenzury, więc ułożyłem balladę o Radcy i jego pięciu doradcach. Dlatego mieszkam teraz w lochu. Z własnej woli, oczywiście.", "#8a3d6a"],
    ["p", "Zwyczajny kupiec", "Nie jestem agentem Tajnych Służb. Siedziba Tajnych Służb to tajemnica najwyższego stopnia, więc na pewno nie jest tutaj. Proszę iść dalej.", "#4a4a4a"],
    ["p", "Stary szczurołap", "Pamiętam zarazę z 1199. Rok zamkniętych bram! Mówili, że szczury odeszły. Nie odeszły, tylko wybrały sobie króla.", "#6a4a2a"],
    ["p", "Daleki kuzyn Notterów", "Jestem z rodu Nottera, z Merdi Gress! Z naszego rodu chętnie wybiera się Tutorów. Mnie akurat nie wybrano. Hodujemy też owce, jeśli to robi wrażenie.", "#8a2a2a"],
    ["p", "Kanalarz", "Dawne bestiariusze piszą, że bazyliszki żyją w miejskich kanałach i na bagnach. Osiem łap, ponad piętnaście stóp długości. Ja tam w nie nie wierzę. Ale do najgłębszego kanału nie schodzę.", "#4f6a4a"],
    ["p", "Hodowca hamsików", "Hamsik nie ma tęczówek i nic nie widzi, ale czuje zapach z ponad dwóch kilometrów! Wyszkolony rozpozna nawet konkretny kruszec. Mój właśnie szuka wyjścia z lochu.", "#7a6a4a"]
  ],

  /* ───────── Piwnice przemytników: Wyspy Korsarzy, handel, cła ───────── */
  piwnice: [
    ["k", "Kodeks piracki", "Spory między załogami rozstrzyga się na morzu, a zabicie kogoś ciosem w plecy w mieście uchodzi za czyn niehonorowy. Pojedynki są w porządku. Zasady, jak wiadomo, przede wszystkim."],
    ["k", "List kaperski", "W Pirackiej Osadzie listy kaperskie wydaje Nadzorca Korsarzy. Kapitan z takim listem może legalnie atakować wrogów Republiki i zatrzymać większość łupów."],
    ["k", "Mapa archipelagu", "Wyspy Korsarzy to dziewięć tropikalnych wysp. Oficjalnie należą do Republiki Messiru, ale jej władza kończy się właściwie na Pirackiej Osadzie."],
    ["k", "Księga celna", "Straż Celna pilnuje importu, eksportu, granic i podatków. Przez Republikę biegnie tyle szlaków, że cła z handlu tranzytowego bywają równie ważne jak dochody z własnej produkcji."],
    ["k", "Słownik piracki", "Język Wysp Korsarzy to krótkie, konkretne zdania, idealne do wydawania rozkazów na pokładzie. Za to roi się w nim od przysłów, a każde zabawne słowo przywiezione z rejsu szybko się przyjmuje."],
    ["k", "Rozkład szlaków", "Ważne dostawy wiezie się lądem przez Ayodelle do Sanjuebras, a dopiero stamtąd morzem do Zjednoczonych Emiratów. Tak jest bezpieczniej, bo mniej piratów po drodze."],
    ["k", "Rejestr plantacji", "Plantacje na Wyspie Osadników to główne źródło dochodów kolonii. Założenie takiej plantacji wymaga zgody władz oraz opłacenia ochrony i części zysków."],
    ["k", "Traktat o prochu", "Proch wymyślono w Cesarstwie Raan Annon i najpierw służył do robienia dymu. Ręczne samopały są tak zawodne, że częściej ranią strzelca niż cel, a posiadanie prochu wymaga zgody."],
    ["k", "Taryfa importowa", "Republika sprowadza jedwabie i kamienie szlachetne ze Zjednoczonych Emiratów, futra z północy oraz broń i drewno z Olleendil."],
    ["m", "Port Rogera nocą", "Tawerny, hazard, łupy i rum. W Porcie Rogera nie ma ani administracji, ani podatków. Rządzi ten, kto utrzyma swoje interesy."],
    ["m", "Przystań Ślepego Jima", "Drugi wielki piracki port. Miejscowy obyczaj każe rozwiązywać spory poza miastem, najlepiej na otwartym morzu. Na obrazie dwie załogi właśnie wypływają się kłócić."],
    ["m", "Galeon wojenny Republiki", "Flota Republiki ma slupy, brygi i galeony. Jej zadanie to ochrona granic morskich i eskorta statków z zaopatrzeniem."],
    ["m", "Wanar — Wielki Kupiec", "Twórca Wszechrzeczy i Strażnik Ładu. Jego domeny to ład, pokój, handel i innowacja, a szczególną opieką otacza kupców i rzemieślników. Przemytnicy zawiesili go tu chyba z przekory."],
    ["p", "Celnik Straży Celnej", "Kontrola! Co wnosisz do lochu? Straż Celna pilnuje granic, importu, eksportu, ceł i podatków. Loch też jest granicą, jeśli dobrze poszukać w przepisach.", "#7a6a2a"],
    ["p", "Kupiec z Ayodelle", "Ayodelle to osobna republika, nie miasto Messiru, zapamiętaj to. Messir i Raan Annon chronią nas zbrojnie w zamian za część naszych dochodów. Uczciwy interes, ale drogi.", "#2a7a6a"],
    ["p", "Przemytnik na emeryturze", "Na Wyspach możesz wierzyć, w co chcesz. Byle nie budować świątyń i nikogo nie nawracać. W Pirackiej Osadzie kult Mrocznych Bogów jest niby zakazany, ale nikt się tym nie przejmuje.", "#5a4a3a"],
    ["p", "Kapitan bez statku", "W Pirackiej Osadzie każdy nosi szablę, rapier albo sztylet. Straż pilnuje plantacji i urzędników, a o resztę musisz zadbać sam. Mój statek zadbał o siebie i odpłynął.", "#3a4a6a"],
    ["p", "Tłumacz z portu", "Ayodellczyka poznasz po śpiewności, Curumczyka po mocnych końcówkach słów, a krasnoluda z Glamhoth po tym, że nawet po messirsku mówi gardłowo.", "#6a3a6a"],
    ["p", "Treser ogarów", "Republika eksportuje ogary bojowe. Te w sąsiedniej piwnicy ktoś zapomniał wysłać. Nie karm ich z ręki, chyba że masz zapasową.", "#6a5a2a"]
  ],

  /* ───────── Krypty pod świątynią: śmierć, dusza i bogowie ───────── */
  krypty: [
    ["k", "O naturze duszy", "Dusza jest odrębna od ciała, zachowuje pamięć, wolę i uczucia. Dlatego pochówek ma znaczenie nie tylko obyczajowe, ale i duchowe: od niego zaczyna się podróż duszy."],
    ["k", "Arsynium", "Zaświaty związane z Shallią to bezkresny, szary ocean bez światła. Trafiają tam dusze niedostatecznie czyste, ale Arsynium jest przejściowe: Shallia czasem wyciąga stamtąd tych, którzy naprawdę żałują."],
    ["k", "Osąd Karsertha", "Karserth nie daje drugiej szansy. Dusze uznane za słabe i niegodne zostają unicestwione, a wieczna śmierć jest ostatecznym dowodem porażki."],
    ["k", "Osąd Wanara", "Wanar zostawia dusze odrzucone przy pierwszym osądzie w świecie śmiertelników, żeby naprawiły błędy. Jeśli się zmienią, mogą zostać wezwane ponownie. Jeśli nie, wędrują bez końca."],
    ["k", "Osąd Anariel", "Według wiary w Anariel dusza niegodna nie trafia do żadnego piekła. Stapia się z magią, z której według tej wiary pierwotnie powstała."],
    ["k", "Panteon Alaryka", "Dusza niegodna wraca do świata jako zwierzę. Komu niewiele zabrakło, odrodzi się jako szlachetne stworzenie. Komu dużo, jako szkodnik. Szczury w tym lochu nagle nabierają znaczenia."],
    ["k", "Hughrnen", "Dusza wyznawcy Kultu Przodków musi skoczyć z wielkiego wodospadu w mrok, a potem przejść na łódź Wszarh, której pomost opuszcza się przy pełni. W wielkim halu, na tronie z kości wrogów, czeka Kshtuar."],
    ["k", "O bezczeszczeniu zwłok", "Ciało może wciąż wiązać duszę ze światem. Naruszenie grobu albo profanacja zwłok potrafi ściągnąć duszę z powrotem, nawet jeśli dawno odeszła do domeny swojego boga."],
    ["k", "Zaświaty bez nieba i piekła", "W messirskich wierzeniach nie ma jednego podziału na niebo i piekło. To, co dla jednego jest przerażającą otchłanią, dla wyznawcy Bogów Mroku może być obiecaną nagrodą."],
    ["k", "Zdrada Haa’graka", "Najstarszy syn Than-Hkryka z zazdrości zwabił młodszych braci na śmierć z rąk Atrosa. Ojciec poznał prawdę, ale z miłości oszczędził syna i skazał go na wygnanie."],
    ["m", "Shallia", "Dawczyni Nadziei, Pani Oczyszczenia, Bogini Żebraków i Poszkodowanych przez Los. Na fresku ktoś zostawił świeże kwiaty."],
    ["m", "Than-Hkryk", "Wojownik Podziemny, Dzierżący Młot, Obrońca. Krasnoludzki bóg patrzy z fresku surowo. Katamin twierdzi, że z aprobatą."],
    ["m", "Karserth, Pan Bitwy", "Zwany też Fechmistrzem, a przez elfy Aelethrielem. Jego domeny to wojna, chaos i śmierć, a jego potęga ma rosnąć, gdy śmiertelnicy toczą wojny."],
    ["m", "Vashareel, Czarna Królowa", "Kapłanka Śmierci i Kusicielka. Czwartego Narvinye jej wierni obchodzą Dogluth Tang, pamiątkę dnia, gdy bogini przepędzono i schroniła się w jaskiniach."],
    ["p", "Grabarz", "Duch nie musi być zły. Coś mu tylko nie pozwala odejść: niedokończona sprawa, zemsta albo ktoś grzebał w jego kościach. Pochowaj go porządnie, a da ci spokój. Zwykle.", "#4a4a4a"],
    ["p", "Pielgrzym Ird", "Pani Losu nie patrzy na zasługi. W Raan Annon dwudziestego Narvinye ludzie ubierają się na biało, omijają czarne koty i szukają złotej monety upieczonej w cieście. Kto ją znajdzie, ma szczęście przez rok.", "#d8d8d8"],
    ["p", "Strażnik krypt", "Ożywieńce nie mają naturalnego środowiska. Są tam, gdzie zostawi je nekromanta. Najłatwiej o ciała na cmentarzach i pobojowiskach. Dlatego tu pracuję. Za karę.", "#5a5a6a"],
    ["p", "Wyznawca Alaryka", "Nonar zaczyna zimę. Odwiedzamy wtedy groby przodków, wspominamy ich czyny i zostawiamy światło przy mogiłach. Kto czuwa nocą przy grobie, może liczyć na wstawiennictwo zmarłego u Alaryka.", "#6a4a3a"]
  ],

  /* ───────── Zapomniane archiwum Akademii: magia, nauka, historia ───────── */
  archiwum: [
    ["k", "Statut Akademii Magii", "Akademią kieruje Rada Magów złożona z dwunastu magów. Ktoś dopisał na marginesie: „I spróbuj ich zebrać na jedno zebranie”."],
    ["k", "Kronika Kręgu Magów", "W 156 roku ludzie i elfy wspólnie założyli w Methorze Krąg Magów, żeby odzyskać wiedzę utraconą w Wojnach Ludów."],
    ["k", "Katalog biblioteki Akademii", "Najstarsze dzieła spisano po staroelficku. Najgroźniejsze manuskrypty chronią zaklęcia, a zwykli studenci dostają kopie. Ta księga też jest kopią."],
    ["k", "Traktat yautański (odpis)", "Pokój Yautański z 1183 roku zakończył Wielką Rebelię. Królestwo Messiru stało się Republiką, a Curumo, Arandil i Olleendil uzyskały niepodległość."],
    ["k", "Kalendarz Republiki", "Rok liczy 336 dni: dwanaście miesięcy po dwadzieścia osiem dni. Każdy miesiąc zaczyna się nowiem, więc kto zgubił kalendarz, może spojrzeć na Księżyc."],
    ["k", "Sześć sfer magii", "Messirscy uczeni dzielą magię na sześć sfer: Mistyczną, Kapłańską, Natury, Żywiołów, Umysłu i Śmierci. Każda sfera dzieli się dalej na domeny."],
    ["k", "O źródłach magii", "Źródło magii nie jest nieskończonym zbiornikiem, z którego czerpie się zaklęcia. To raczej miejsce, zjawisko albo więź łącząca czarującego z jego sposobem czarowania."],
    ["k", "Kodeks odpowiedzialności", "Nie ma jednego kodeksu magii dla całego kontynentu. Wszędzie jednak za skutki czaru odpowiada ten, kto go rzucił, a zaklęcie przeciw obywatelowi bywa traktowane jak użycie broni."],
    ["k", "O druku", "Prasa drukarska pozwoliła tanio kopiować książki, a w miastach pojawiły się gazety. Wynalazek Gazette’a poprawił edukację i ograniczył analfabetyzm."],
    ["k", "O Przyzwaniu", "Przyzwanie to młoda i nie do końca przewidywalna domena. Proste efekty są dobrze znane, ale ambitniejsze eksperymenty grożą pojawieniem się istot, których nikt nie zapraszał."],
    ["k", "Gramatyka staroelficka", "Po Wojnie Ludów elfy przepisywały ocalałe teksty w języku nazwanym później staroelfickim. Dziś zastąpił go olleendilski, ale przez wieki każdy poważny mag musiał znać dawne runy."],
    ["k", "Słownik glamhocki", "Glamhocki brzmi dla obcych jak warczenie i chrząkanie. Zmiana jednej głoski potrafi całkowicie zmienić znaczenie słowa, więc lepiej nie improwizować przy krasnoludach."],
    ["k", "Akta Ludzkiego Kongresu", "Na początku Ery Ludzi w Methorze zwołano Ludzki Kongres i ustanowiono Sojusz Ludzkości, który miał zakończyć wojny między ludzkimi nacjami. Rywalizacja jednak trwała dalej."],
    ["k", "Spis prototypów", "Niektóre wynalazki wolno posiadać tylko za zgodą, jako prototypy. Należą do nich proch strzelniczy i antybiotyki."],
    ["m", "Anariel, Matka Magii", "Poszukiwaczka Wiedzy, Pani Tajemnic, Zakapturzona. Jej domeny to chaos, magia i wiedza. Na obrazie ma kaptur tak głęboki, że malarz zaoszczędził na twarzy."],
    ["m", "Bitwa pod Deneven", "W 1178 roku Król-Tyran Mahada poniósł tu ciężką porażkę z siłami z północy. Jego osłabienie wykorzystali buntownicy i zaczęła się Wielka Rebelia."],
    ["m", "Rada Magów w komplecie", "Dwunastu magów na jednym obrazie. Uczeni spierają się, czy to scena historyczna, czy fantazja malarza."],
    ["p", "Zagubiony student Akademii", "Szukam biblioteki… Wiesz, że żeby zostać Mistrzem Domeny, trzeba dokonać znaczącego odkrycia? Ja odkryłem, że te schody nie prowadzą do biblioteki.", "#3d5a8a"],
    ["p", "Uprzejmy bibliotecznik", "Szszsz! Biblioteczniki żyją w starych księgozbiorach i bronią ich przed niszczycielami książek. Kopiemy w kostki. Bardzo skutecznie. Moi krewni w sąsiedniej sali są mniej uprzejmi.", "#7a8a6a"],
    ["p", "Egzaminatorka Akademii", "Filie Akademii uczą tylko podstaw. Kto chce więcej, musi przyjechać do Methoru. Wszyscy w końcu tu trafiają. Niektórzy aż do piwnicy.", "#5a3d7a"],
    ["p", "Mistrz Domeny na emeryturze", "Tytuł Mistrza Domeny dostaje się za znaczące odkrycie albo wartościowe dzieło naukowe. Ja odkryłem, że w archiwum nie ma okien. Rada nie uznała.", "#2a2a5a"]
  ],

  /* ───────── Pracownia nekromanty: Sfera Śmierci, trucizny, rośliny magiczne ───────── */
  pracownia: [
    ["k", "O nekromancji", "Nieumarły nie jest przywróconym do życia człowiekiem, tylko ciałem poruszanym magią, bez własnej tożsamości. Kto traktuje zwłoki jak surowiec, może przy okazji obudzić duszę, która zechce się zemścić."],
    ["k", "Sztuki zakazane", "Za zakazane uchodzą praktyki Sfery Śmierci, przyzywanie demonów, świadome tworzenie nieumarłych i eksperymenty na cudzej krwi, zwłokach albo wymuszonej sile życiowej."],
    ["k", "O paktach z demonami", "Demonolog nie zawsze próbuje rozkazywać demonowi. Czasem negocjuje. To jeszcze gorszy pomysł, bo obie strony rzadko rozumieją warunki umowy tak samo."],
    ["k", "Zielnik trucizn", "Jasnota różowa wywołuje drżenie mięśni, kłopoty z poruszaniem się i paraliż. W zielnikach stoi niebezpiecznie blisko roślin leczniczych."],
    ["k", "O antidotach", "Nie istnieje uniwersalne antidotum. Cena trucizny zależy od dostępności składników, trudności przygotowania i ryzyka ich zdobycia."],
    ["k", "Axerium", "Wygląda bardziej jak grzyb niż roślina. Zjedzony kapelusz pokazuje świat na odwrót, a okazy z jednego skupiska mają wspólne korzenie i bronią się razem."],
    ["k", "Cietrzewica jadowita", "Roślina, która przypomina małego ptaka i spłoszona potrafi oderwać się od korzeni i uciec. Robi się z niej olejki i ozdoby, ale zjedzona grozi paraliżem i śmiercią."],
    ["k", "Ciemiernik cuchnący", "Ma wyjątkowo toksyczny sok, w razie zagrożenia pluje cuchnącą mazią, a niektóre okazy potrafią się przemieszczać. Rośliny magiczne nie lubią, gdy się je zbiera."],
    ["k", "Aminozja", "Rośnie w stojącej wodzie. Jej śluz służy jako spoiwo i impregnat do skór, a zagrożona wyrzuca haczykowate igły."],
    ["k", "Biopula", "Bagienna roślina, której toksyna niszczy krew i narządy wewnętrzne. Gaz z jej bulwy zmieszany z gazem ucietka robi się łatwopalny."],
    ["m", "Gnilec w locie", "Nieumarła latająca bestia o rozpiętości skrzydeł od pięciu do siedmiu metrów. Nekromanci używają gnilców jako latających sług."],
    ["m", "Mumia z Emiratów", "Sztukę tworzenia mumii zna się przede wszystkim w Zjednoczonych Emiratach. Ciało zabalsamowane tajemnymi praktykami nie rozkłada się jak zwykły ożywieniec."],
    ["p", "Skruszony uczeń nekromanty", "Krupieje to przypadek! Przy rytuale wycieka energia i wchodzi w martwe zwierzęta w pobliżu. Kot sąsiadów nadal mi to wypomina. Chodzi za mną od tygodnia.", "#3a3a3a"],
    ["p", "Zielarka", "Zielarz zbiera, suszy i przechowuje rośliny, a alchemik je przetwarza. Ja robię jedno i drugie, więc nie dotykaj tamtej fiolki.", "#4f7a3d"],
    ["p", "Łowca potworów", "Rzadkie jady i substancje magiczne zdobywają łowcy potworów. Ja zdobywam głównie blizny. Ale za jad dobrze płacą.", "#6a3a2a"]
  ],

  /* ───────── Gniazdo w jaskiniach: bestiariusz ───────── */
  jaskinia: [
    ["k", "Gigantyczny Pająk", "Dorosłe osobniki mają co najmniej trzy metry wysokości, a na ich pancerzu świecą niebieskie lub zielone wzory. Potrafią się porozumiewać, rzucać sieć jak lasso i paraliżować ofiarę jadem."],
    ["k", "Gigantyczny kleszcz", "Wielki jak ludzka pięść, krwistoczerwony. Żyje w podziemnych gniazdach po dziesięć do dwudziestu osobników i rusza w stronę ofiary, gdy wyczuje drgania podłoża."],
    ["k", "Bies", "Jedno z najdziwniejszych stworzeń w dawnych bestiariuszach: połączenie ogromnej mrówki, pająka i humanoida, z sześcioma odnóżami i trzema długimi palcami u dłoni."],
    ["k", "Czarci Basior", "Wygląda jak czarny pies wielkości cielaka, z oczami jarzącymi się czerwienią. Podobieństwo do psa kończy się na wyglądzie: Czarci Basior jest niematerialny."],
    ["k", "Trumiennik", "Nieumarły olbrzym wysoki na trzy metry, o granatowej skórze, bez oczu i uszu, z dwoma rzędami zębów. Zawsze nosi dębową trumnę albo kamienny nagrobek. Występuje na Wyspach Korsarzy."],
    ["k", "Ghul", "Nieumarły o sinozielonej skórze i zgarbionej sylwetce. Jego zęby są trujące, a pojawia się tam, gdzie łatwo o martwe ciała: na cmentarzach i pobojowiskach."],
    ["k", "Wielkie sowy i gryfy", "W Republice Messiru żyją Wielkie Sowy, zdolne unieść jeźdźca, i gryfy polujące na duże zwierzęta. Spokojna, cywilizowana Republika ma swoje nocne niespodzianki."],
    ["m", "Paw Królewski", "Magiczna odmiana pawia wyhodowana w Emiratach. Czerwone pióra ogona pokrywają się płomieniami, ale tylko wtedy, gdy ptak czuje się całkowicie bezpiecznie."],
    ["m", "Tuissomo hominideae", "Trzydziestocentymetrowa puchata kula z Ayodelle. Je, śpi, bawi się i najchętniej sypia w pościeli właściciela. Bardzo nie lubi być ignorowana."],
    ["p", "Badacz podziemi", "Pod Messirem rozciąga się drugi świat: jaskinie, szczeliny, dawne kopalnie i tunele, do których światło prawie nie dociera. Ja też prawie tam nie docieram, a jednak jestem.", "#5a4a2a"],
    ["p", "Zbłąkana południca", "Zwykle siedzę na miedzy w upalne południe, w białej sukni. Zostaje się mną, umierając między zaręczynami a ślubem. Ktoś mi powiedział, że w lochu jest chłodniej.", "#f0f0f0"]
  ]
};
