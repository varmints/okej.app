---
title: O mnie
description: Kim jestem, co buduję i jak pracuję – jedna rzecz na projekt i testy przed każdym wydaniem – oraz jak zacząć ze mną współpracę.
---

Mam na imię Kamil i buduję małe narzędzia, instrumenty i gry. Technologię dobieram do celu, a nie odwrotnie: rozszerzenia przeglądarki powstały w Svelte, syntezator w C++ i Flutterze, a automatyzacja zdjęć w Pythonie. Następny projekt może wymagać czegoś zupełnie innego i to mi nie przeszkadza. Łączą je te same zasady: każdy robi jedną rzecz, a zanim trafi do ludzi, przechodzi testy.

Chętnie dołączę do nowego projektu albo zacznę współpracę. Jeśli masz pomysł lub problem do rozwiązania, [napisz do mnie](mailto:support@okej.app).

## Projekty

- **[Kosmische](/pl/projekty/kosmische)** – syntezator z dwoma oscylatorami i 16-krokowym sekwencerem. Gra w przeglądarce, na Windows i Androidzie oraz w DAW jako wtyczka VST3.
- **[BeFox&Sleep](/pl/projekty/befox-and-sleep)** – rozszerzenie do Chrome i Edge, które obsługuje kolejki obserwowania, relacje, wiadomości powitalne i analizę eksportu danych z Instagrama.
- **[The Last Cut](/pl/projekty/the-last-cut)** – gra dla dwóch osób oparta na iterowanym dylemacie więźnia.
- **[Endlessly](/pl/projekty/endlessly)** – rozszerzenie do Chrome, Edge i Firefoksa, które odpowiada YouTube na „Kontynuować oglądanie?”, więc muzyka i filmy grają dalej.
- **[RAW Automation](/pl/projekty/raw-automation)** – wtyczka do Lightroom Classic i skrypty w Pythonie do seryjnej obróbki plików RAW, bez klikania przy każdej próbie ustawień.

## Jak pracuję

Każdy projekt robi jedną rzecz. Endlessly zajmuje się tylko pytaniem „Kontynuować oglądanie?”, a RAW Automation tylko przekazuje Lightroomowi ustawienia i odbiera gotowe pliki. Dzięki temu łatwo powiedzieć, co projekt robi, a czego nie, i łatwo to sprawdzić.

Zanim coś trafi do ludzi, przechodzi testy:

- rozszerzenia sprawdzam w prawdziwej przeglądarce na lokalnych kopiach stron, a każdą zmianę wyglądu Endlessly oglądam na dziewięciu zrzutach: trzy skórki w trybie jasnym i ciemnym oraz wersja niemiecka, polska i arabska,
- syntezator ma testy silnika DSP, mostu JS i interfejsu; skrypt uruchamia tylko etapy, których dotyczy zmiana, a przed wydaniem wszystkie od nowa,
- automatyzacja zdjęć sprawdza kopie plików, parametry odczytane z Lightrooma i gotowe pliki JPEG.

Opisy projektów trzymają się tego, co działa dziś. Jeśli czegoś jeszcze nie ma, strona projektu mówi o tym wprost, jak w przypadku RAW Automation.

## Co jest w notatkach

W [notatkach](/pl/notatki) opisuję pojedyncze rozwiązania z projektów: jak Endlessly podtrzymuje odtwarzanie, jak jeden kod daje trzy skórki, jak jeden silnik w C++ gra w czterech miejscach i jak Lightroom renderuje w tle. Każda notatka mówi, co robi kod, dlaczego tak i gdzie są jego granice. Nowe notatki trafiają też do [kanału RSS](/pl/rss.xml).

## Ta strona

okej.app powstała w SvelteKit, tym samym frameworku, w którym są interfejsy moich rozszerzeń. Strony są generowane z góry do statycznego HTML, działają bez JavaScriptu i mają wersję polską oraz angielską. Adres główny wybiera język sam: polski dla odwiedzających z Polski, angielski dla pozostałych.

Każdy projekt ma własną geometryczną okładkę. Na stronie głównej można przełączyć okładki na indeks z listą platform. Nagłówki składam krojem Archivo, a tekst krojem Space Grotesk.
