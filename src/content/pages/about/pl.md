---
title: O mnie
description: Co buduję, jak pracuję – jedna rzecz na projekt i testy przed każdym wydaniem – i na czym działa ta strona.
---

Buduję małe narzędzia i instrumenty: rozszerzenia przeglądarki w Svelte, syntezator w C++ i Flutterze oraz automatyzację zdjęć w Pythonie. Projekty są różne, ale łączą je te same zasady: każdy robi jedną rzecz, a zanim trafi do ludzi, przechodzi testy.

## Projekty

- **[Endlessly](/pl/projekty/endlessly)** – rozszerzenie do Chrome, Edge i Firefoksa, które odpowiada YouTube na „Kontynuować oglądanie?”, więc muzyka i filmy grają dalej.
- **[BeFox&Sleep](/pl/projekty/befox-and-sleep)** – rozszerzenie do Chrome do pracy z kontem na Instagramie: kolejki obserwowania, relacje, wiadomości powitalne i analiza eksportu danych.
- **[Kosmische](/pl/projekty/kosmische)** – syntezator z dwoma oscylatorami i 16-krokowym sekwencerem. Gra w przeglądarce, na Windows i Androidzie oraz w DAW jako wtyczka VST3.
- **[RAW Automation](/pl/projekty/raw-automation)** – wtyczka do Lightroom Classic i skrypty w Pythonie do seryjnej obróbki plików RAW, bez klikania przy każdej próbie ustawień.

## Jak pracuję

Każdy projekt robi jedną rzecz. Endlessly zajmuje się tylko pytaniem „Kontynuować oglądanie?”, a RAW Automation tylko przekazuje Lightroomowi ustawienia i odbiera gotowe pliki. Dzięki temu łatwo powiedzieć, co projekt robi, a czego nie, i łatwo to sprawdzić.

Zanim coś trafi do ludzi, przechodzi testy:

- rozszerzenia sprawdzam w prawdziwej przeglądarce na lokalnych kopiach stron, a każdą zmianę wyglądu Endlessly oglądam na dziewięciu zrzutach: trzy skórki w trybie jasnym i ciemnym oraz wersja niemiecka, polska i arabska,
- syntezator ma testy silnika DSP, mostu JS i interfejsu; skrypt uruchamia tylko etapy, których dotyczy zmiana, a przed wydaniem wszystkie od nowa,
- automatyzacja zdjęć sprawdza kopie plików, parametry odczytane z Lightrooma i gotowe pliki JPEG.

Opisy projektów trzymają się tego, co działa dziś. Jeśli czegoś jeszcze nie ma, strona projektu mówi o tym wprost, jak w przypadku RAW Automation.

## Notatki

W [notatkach](/pl/notatki) opisuję pojedyncze rozwiązania z projektów: jak Endlessly podtrzymuje odtwarzanie, jak jeden kod daje trzy skórki, jak jeden silnik w C++ gra w czterech miejscach i jak Lightroom renderuje w tle. Każda notatka mówi, co robi kod, dlaczego tak i gdzie są jego granice. Nowe notatki trafiają też do [kanału RSS](/pl/rss.xml).

## Ta strona

okej.app powstała w SvelteKit, tym samym frameworku, w którym są interfejsy moich rozszerzeń. Strony są generowane z góry do statycznego HTML, działają bez JavaScriptu i mają wersję polską oraz angielską. Adres główny wybiera język sam: polski dla odwiedzających z Polski, angielski dla pozostałych.

Wygląd nawiązuje do syntezatorów modułowych: każdy projekt to osobny moduł w racku, z diodą w swoim kolorze i gałkami, a moduły łączy kabel krosowy. Nagłówki są złożone krojem Barlow Condensed, tekst krojem Fraunces, a daty i liczby krojem DM Mono. Oscyloskop na stronie głównej reaguje na kliknięcia.
