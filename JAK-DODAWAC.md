# Kodeks Areny: jak dodawać dane

Otwórz `http://localhost/mcoc/` (włączony Apache w XAMPP) albo bezpośrednio plik `index.html`.
Trzymaj się jednego sposobu, bo przeglądarka przechowuje zapis osobno dla każdego adresu.

## Gdzie co jest

| Plik | Zawartość |
|---|---|
| `data/roster.js` | spis wszystkich postaci: nazwa, klasa, rok, adres oficjalnego opisu |
| `data/champions/*.js` | pełne opisy postaci |
| `data/quests/*.js` | questy, ścieżki i warianty Carina's Challenges |
| `data/effects.js` | słownik efektów widoczny w dymkach |
| `data/tags.js` | fakty o postaciach: tagi, zdolności, odporności i źródło |

Nowy plik z danymi trzeba dopisać w `index.html` między komentarzami DANE i KONIEC DANYCH.

## Nowa postać

1. Dopisz linię w `data/roster.js`.
2. Dodaj `KODEKS.champion({...})` w pliku jej klasy. Najłatwiej skopiować istniejący wpis.

Pola: `name`, `released`, `checked`, `base` (dla jakiej rangi są liczby), `effects`, `immun`, `resist`, `summary`,
`how` (sekcje `{t, b}`), `sp` (trzy ataki specjalne), `sig`, `uses`, `rot`, `tips`, `good` (kogo kontruje), `bad` (co ją kontruje).

W `good` i `bad`: `w` to nazwa postaci lub opis, `y` to powód, `b` to podstawa: `"o"` oficjalny opis, `"s"` gracze, `"w"` wniosek.

## Pełny opis jednym wywołaniem

Pliki `partia-*.js` używają skrótu:

`KODEKS.wpis(nazwa, skrót, kim jest, [atuty], [słabości], {"Nagłówek": ["punkt"]}, [SP1, SP2, SP3], sygnatura, [["Partner A, Partner B", "efekt"]], [zastosowania], [rotacja], {tips, good, bad})`

Postać liczy się jako kompletna, gdy ma pole `who`. Dodatkowe pola do istniejącego wpisu dopiszesz przez `KODEKS.extra("nazwa", {...})`.
Statystyki i daty wydania są w `data/stats.js`.

Po zmianie istniejącego pliku podnieś numer `?v=` w `index.html`, żeby przeglądarka wczytała nową wersję.

## Nowy quest

Prosty quest dodasz w aplikacji, w sekcji Special Quests. Quest z podpowiedziami dopisz jako `KODEKS.quest({...})`.
Walka to `["przeciwnik", ["polecane postacie"], "podpowiedź", "node"]`.
Wariant może ograniczać skład przez `cls`, `tags` lub `names`.
`status`: `complete`, `partial` albo `unverified`.

## Zasady

- Nazwy efektów wpisuj po angielsku, dokładnie jak w `effects.js`. Dymek doda się sam.
- Nie wpisuj zgadywanych liczb. Brak danych opisz w polu `missing`.
- Po zmianach zajrzyj do sekcji Dane: literówki w nazwach postaci pojawią się tam jako problemy.

Pola dodatkowe questu:

- `nodes:[["nazwa","opis"]]` w queście: zasady ogólne.
- `key:"nazwa"` w ścieżce: stały klucz zapisanego planu. Dzięki niemu zmiana kolejności ścieżek nie miesza planów.
- `cls:["Tech"]` w ścieżce: wpuszcza tylko podane klasy.
- `moved:{"0-3":"g-10"}` w queście: przenosi zapisany plan, gdy walka zmieniła miejsce.

## Fakty do filtrów

Wiersz w `data/tags.js`: `[nazwa, tagi, główne zdolności, pozostałe, cechy, odporności, tylko główne (0/1), strona wiki, data]`.
Odporność to `["Bleed", 1, "uwaga"]`, gdzie 1 = stała, 2 = warunkowa, 3 = opór od 90%.

## Warianty z podpowiedziami

W wariancie questu:

- `picks:{"przeciwnik":[["postacie"],"wskazówka"]}`: propozycje tylko dla tego wariantu.
- `slot:"hero"`: osobny zapis planu, `size:5`: limit składu, `path:"carina"`: wymusza ścieżkę o tym kluczu.
- `only:true` w ścieżce: widać ją tylko w wariancie, który ją wymusza.
