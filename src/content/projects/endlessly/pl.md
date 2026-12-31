---
title: Endlessly — rozszerzenie, które odpowiada YouTube na „Kontynuować oglądanie?”
category: Rozszerzenie przeglądarki
summary: Odpowiada YouTube na „Kontynuować oglądanie?”, więc muzyka i filmy grają dalej.
about: 'rozszerzenie do Chrome, Edge i Firefoksa, które odpowiada YouTube na „Kontynuować oglądanie?”, więc muzyka i filmy grają dalej.'
description: Rozszerzenie do Chrome, Edge i Firefoksa, które odpowiada YouTube na „Kontynuować oglądanie?”. Prosi tylko o uprawnienie storage i niczego nie wysyła.
---

Endlessly odpowiada YouTube na pytanie „Kontynuować oglądanie?”, więc muzyka i filmy grają dalej. Działa na `www.youtube.com` i `music.youtube.com`, prosi tylko o uprawnienie `storage` i niczego nigdzie nie wysyła.

Zainstaluj Endlessly w [Chrome](https://chromewebstore.google.com/detail/endlessly-youtube-i-youtu/akdchfbnnblecnmhneogokjnkclgpind), [Microsoft Edge](https://microsoftedge.microsoft.com/addons/detail/endlessly-youtube-i-yout/monhoafaaipibnkigjfklfjpphaopmfb) lub [Firefoksie](https://addons.mozilla.org/pl/firefox/addon/endlessly-youtube/).

## Jak działa

1. **Zapobiega.** YouTube uznaje, że widza nie ma, na podstawie czasu jego ostatniej akcji, który strona trzyma w `window._lact`. Skrypt działający w kontekście strony odświeża tę wartość co pięć minut, dopóki Endlessly jest włączony dla danej witryny. Zwykle pytanie w ogóle się nie pojawia.
2. **Odpowiada.** Jeśli pytanie mimo to się pokaże, skrypt klika przycisk potwierdzenia, a gdy YouTube nie wznowi filmu sam, uruchamia go ponownie. Robi to tylko wtedy, gdy przez ostatnie trzy sekundy nikt nie dotykał strony, a film grał do chwili, w której zatrzymało go pytanie. Film wstrzymany przez użytkownika zostaje wstrzymany.
3. **Zatrzymuje, jeśli chcesz.** Opcjonalny limit odtwarzania, od 1 do 12 godzin, wstrzymuje film, który grał tak długo bez przerwy i bez żadnej akcji w karcie. Każde kliknięcie, naciśnięcie klawisza albo pauza trwająca co najmniej minutę liczy czas od nowa.

## Okienko

Okienko rozszerzenia ma główny przełącznik i osobny przełącznik dla każdej witryny. Zębatka otwiera ustawienia z limitem odtwarzania. Ustawienia synchronizują się z kontem przeglądarki.

Każda wersja wygląda jak część swojej przeglądarki: w Chrome okienko ma skórkę Material 3, w Edge Fluent 2, a w Firefoksie Acorn. Rozszerzenie jest przetłumaczone na wszystkie języki Chrome Web Store.

## Technika

WXT buduje z jednego kodu wersje dla Chrome (działa też w Brave, Operze, Vivaldi i Arc), Edge oraz Firefoksa 142 lub nowszego. Okienko powstało w Svelte 5 i Tailwind 4. Testy uruchamiają produkcyjną wersję rozszerzenia w Chromium na lokalnych kopiach stron YouTube.
