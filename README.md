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

## Licznik do sesji z lochem (`licznik.html`)

Podstrona `licznik.html` pokazuje odliczanie do najbliższej sesji, ale dopiero po przejściu losowego lochu (pliki `loch.js` i `loch.css`). Po wygranej licznik zastępuje grę przy kolejnych wizytach; przycisk „Zejdź do lochu od nowa” uruchamia grę ponownie.

**Zmiana daty lub numeru sesji:** na samej górze `loch.js` jest linijka

```js
var SESJA = { numer: 4, data: "2026-11-25T18:00:00+01:00" };
```

Wpisz nową datę (zimą końcówka `+01:00`, latem `+02:00`) i numer sesji. Zmiana numeru sprawia, że każdy gracz musi przejść loch jeszcze raz.

Ciekawostki z ksiąg, malowideł i rozmów są w tablicach `KSIEGI`, `MALOWIDLA` i `POSTACIE` w `loch.js`; bohaterowie w `BOHATEROWIE`.
