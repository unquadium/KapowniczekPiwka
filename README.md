# Księga Wiedzy Messiru

Gra-quiz dla drużyny grającej w kampanię w świecie Messiru (D&D 2024). To statyczna strona: nie potrzebuje serwera ani bazy danych, więc działa na GitHub Pages.

## Struktura

```
index.html                      – strona główna, lista rozdziałów
styl.css                        – wygląd w stylu podręcznika
gra.js                          – silnik gry (nie trzeba go ruszać)
rozdzialy/rozdzial-01-methor.js – Rozdział I: Methor i Republika Messiru
assets/img/                     – herb, mapy i ilustracje z podręcznika
.nojekyll                       – mówi GitHubowi, żeby nie przetwarzał plików
```

## Publikacja na GitHub Pages

1. Załóż na GitHubie nowe repozytorium, np. `ksiega-messiru`. Może być publiczne albo prywatne (prywatne + Pages wymaga płatnego konta).
2. Wgraj do niego **zawartość** tego folderu (przez „Add file → Upload files” albo przez `git push`). `index.html` musi leżeć w głównym katalogu repozytorium.
3. Wejdź w **Settings → Pages**. W „Build and deployment” wybierz *Deploy from a branch*, gałąź `main`, folder `/ (root)` i zapisz.
4. Po minucie–dwóch strona będzie dostępna pod adresem `https://TWOJA-NAZWA.github.io/ksiega-messiru/`. Wyślij link drużynie.

Strona ma znacznik `noindex`, więc wyszukiwarki nie powinny jej pokazywać. Mimo to każdy, kto zna link, może ją otworzyć.

Do lokalnego testu wystarczy dwukrotnie kliknąć `index.html`.

## Postęp graczy

Każdy gracz ma swój postęp zapisany we własnej przeglądarce (localStorage). Nie ma kont ani wspólnej tabeli wyników. Przycisk „Skopiuj wynik dla drużyny” kopiuje krótki tekst z wynikiem do wklejenia na czat drużyny.

## Jak dodać nowy rozdział

1. Skopiuj `rozdzialy/rozdzial-01-methor.js` jako np. `rozdzialy/rozdzial-02-nazwa.js`.
2. Zmień `id` (np. `"r2"`), `numer`, `tytul`, `obraz` i treść etapów. **Nie zmieniaj `id` już opublikowanych rozdziałów i etapów**, bo gracze straciliby zapisany postęp.
3. W `index.html` dopisz linijkę pod rozdziałem I:
   ```html
   <script src="rozdzialy/rozdzial-02-nazwa.js"></script>
   ```
4. Usuń albo zmień zapowiedź „Rozdział w przygotowaniu” w `index.html`.
5. Ilustracje wrzuć do `assets/img/` (najlepiej JPG, szerokość ok. 1200 px).

### Typy zadań

```js
{ typ: "wybor", pytanie: "…", opcje: ["poprawna", "zła", "zła"], poprawna: 0 }
{ typ: "pf", twierdzenie: "…", prawda: true }
{ typ: "dopasuj", polecenie: "…", pary: [["lewa", "prawa"], …] }
{ typ: "kolejnosc", polecenie: "…", elementy: ["pierwszy", "drugi", …] }
{ typ: "kategorie", polecenie: "…", kategorie: ["A", "B"], elementy: [["tekst", 0], ["tekst", 1]] }
{ typ: "luki", polecenie: "…", tekst: "Zdanie z {0} i {1}.", luki: [["dobra", "zła", "zła"], ["dobra", "zła"]] }
```

Każde zadanie może mieć jeszcze dwa pola. `wyjasnienie` to ciekawostka pokazywana po odpowiedzi; trafia też do „Notatnika drużyny”. `przyStole` to wskazówka, jak wykorzystać tę wiedzę w grze. Kolejność odpowiedzi gra miesza sama, więc poprawną odpowiedź możesz zawsze wpisywać jako pierwszą.

## Zasady gry

- Każdy etap ma kilka zadań. Wynik zamienia się w róże: 50% daje 1 różę, 75% daje 2 róże, a bezbłędny etap daje 3 róże.
- Następny etap otwiera się po zdobyciu co najmniej 1 róży w poprzednim.
- Suma róż decyduje o randze gracza: od „Przybysza z dalekich stron” do „Godnego Pałacu Tutora”.
- „Losowy sprawdzian” to 10 pytań wylosowanych z etapów, które gracz już rozegrał.

## Loch pod Methorem i licznik do sesji (`licznik.html`)

Na górze strony zawsze widać odliczanie do najbliższej sesji. Pod nim jest gra: roguelike bez końca, w którym każde piętro losuje się od nowa, a co piąte strzeże boss. Bohater zdobywa doświadczenie, awansuje i przy każdym awansie wybiera 1 z 3 kart ulepszeń. Po śmierci poziom i karty przepadają, ale zostają trwałe odblokowania i notatnik przeczytanych ciekawostek.

**Pliki gry:**

```
licznik.html                    – strona lochu
loch-ustawienia.js              – DATA SESJI i adres serwera wyników (to zmieniasz przed sesją)
loch-dane.js                    – bohaterowie, przeciwnicy, piętra, karty
loch-ciekawostki.js             – ciekawostki z ksiąg, malowideł i rozmów (ok. 110)
loch-grafika.js                 – pikselowe obrazki postaci, wrogów i ikon kart
loch.js                         – silnik gry
loch.css                        – wygląd
serwer/worker.js                – serwer wspólnej tabeli wyników (Cloudflare Workers + D1)
INSTRUKCJA-TABELA-WYNIKOW.md    – jak podłączyć tabelę krok po kroku
```

**Przed każdą sesją** zmień w `loch-ustawienia.js` numer i datę:

```js
sesja: { numer: 4, data: "2026-11-25T18:00:00+01:00" },
```

(zimą końcówka `+01:00`, latem `+02:00`).

**Nowe ciekawostki** dopisujesz w `loch-ciekawostki.js`, w temacie piętra, na którym mają się pojawiać. Tytuł każdej musi być unikalny.
