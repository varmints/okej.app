---
title: Jak Endlessly odpowiada YouTube na „Kontynuować oglądanie?”
slug: jak-endlessly-odpowiada-youtube
description: Trzy kroki Endlessly — podtrzymanie czasu ostatniej akcji, odpowiedź na pytanie, gdy jednak padnie, i opcjonalny limit odtwarzania — oraz granice każdego z nich.
date: 2026-12-09
project: endlessly
---

Kto słucha muzyki na YouTube albo YouTube Music przez kilka godzin, zna pytanie „Kontynuować oglądanie?”. Endlessly radzi sobie z nim w trzech krokach i każdy z nich ma wyraźne granice.

## Zapobiec, zanim pytanie padnie

YouTube ocenia, czy widz jest przy ekranie, na podstawie czasu jego ostatniej akcji. Strona trzyma ten czas w `window._lact`. Skrypt Endlessly działa w kontekście strony i odświeża tę wartość co pięć minut, dopóki rozszerzenie jest włączone dla danej witryny. W praktyce pytanie zwykle w ogóle się nie pojawia.

Dlatego okienko rozszerzenia nie pokazuje licznika odpowiedzi. Przy działającym podtrzymaniu licznik stałby na zerze i wyglądałby jak usterka.

## Odpowiedzieć, ale tylko w porę

Jeśli pytanie mimo to się pokaże, skrypt treści klika przycisk potwierdzenia, a gdy YouTube nie wznowi filmu sam, uruchamia go ponownie. Robi to tylko wtedy, gdy spełnione są oba warunki:

- przez ostatnie trzy sekundy nikt nie dotykał strony,
- film grał do chwili, w której zatrzymało go pytanie.

Dzięki temu film wstrzymany przez użytkownika zostaje wstrzymany.

## Zatrzymać, jeśli tego chcesz

Granie bez końca nie zawsze jest celem, na przykład gdy ktoś zasypia przy muzyce. Opcjonalny limit odtwarzania, od 1 do 12 godzin, wstrzymuje film, który grał tak długo bez przerwy i bez żadnej akcji w karcie. Każde kliknięcie, naciśnięcie klawisza albo pauza trwająca co najmniej minutę liczy czas od nowa.

## Mało uprawnień

Endlessly działa tylko na `www.youtube.com` i `music.youtube.com`, prosi wyłącznie o uprawnienie `storage` i niczego nie wysyła. Przełączniki witryn i limit odtwarzania synchronizują się z kontem przeglądarki przez `storage.sync`.

Zainstaluj Endlessly w [Chrome](https://chromewebstore.google.com/detail/endlessly-youtube-i-youtu/akdchfbnnblecnmhneogokjnkclgpind), [Microsoft Edge](https://microsoftedge.microsoft.com/addons/detail/endlessly-youtube-i-yout/monhoafaaipibnkigjfklfjpphaopmfb) lub [Firefoksie](https://addons.mozilla.org/pl/firefox/addon/endlessly-youtube/).
