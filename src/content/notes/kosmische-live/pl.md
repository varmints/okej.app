---
title: 'LIVE w Kosmische: jedna orbita, kilka urządzeń'
slug: kosmische-live-wspolna-orbita
description: Kosmische ma tryb LIVE. Kilka osób gra na wspólnej siatce taktów, każda własną sekwencję, a brzmienie powstaje ze średniej ich ustawień.
date: 2026-10-21
project: kosmische
---

Kosmische ma nowy tryb: **LIVE**. Telefony i komputery łączą się we wspólną sesję, którą Kosmische nazywa orbitą. LIVE działa w przeglądarce, na Androidzie i na Windowsie. We wtyczce VST3 jest ukryty, bo tam tempo i start wyznacza program do produkcji muzyki.

## Wspólna siatka, własny PLAY

Orbita ma jedno tempo, jedną skalę i jedną siatkę taktów. **PLAY** i **STOP** zostają jednak osobiste. Sekwencer wchodzi na siatkę na początku taktu, z dokładnością do jednej próbki, na każdym urządzeniu tak samo.

Do otwartej orbity wchodzi się jednym przyciskiem: serwer dopisuje nową osobę do najpełniejszej otwartej orbity, w której jest jeszcze miejsce. Prywatną orbitę zakłada się własnym kodem i serwer nigdy nie dosadza do niej przypadkowych osób.

## Każde urządzenie gra wszystkich

Serwer nic nie wie o dźwięku. Przekazuje tylko zmiany ustawień, kroki, starty i zatrzymania. Każde urządzenie gra na swoim silniku głos własny i głosy pozostałych osób: z ich brzmieniem, krokami, delayem i pogłosem, na tej samej siatce. Na komputerze jeden dodatkowy głos zajmuje około 0,7% czasu rzeczywistego, zarówno w aplikacji, jak i w wersji WebAssembly.

## Brzmienie z głosowania

Każdy suwak brzmienia, a także **TEMPO** i **SCALE**, działa jak głos w głosowaniu. Orbita gra średnią ustawień osób, które grają, a przy przełącznikach decyduje większość. Obok własnej wartości suwak pokazuje drugą kreskę: wartość wspólną.

Ustawienia liczą się od taktu, w którym czyjś sekwencer ruszył, do jego zatrzymania. Samo dołączenie do orbity niczego więc nikomu nie zmienia.

Kroki zostają osobiste. Każde miejsce w orbicie gra we własnym rejestrze, więc ten sam krok u kilku osób składa się we współbrzmienie. Żeby losowe sekwencje się nie gryzły, orbita ma wspólny dźwięk podstawowy. Każde urządzenie dopasowuje kroki wszystkich głosów do skali orbity, a **RND PAT** zaczyna sekwencję od tego dźwięku. Własny układ kroków wraca po wyjściu z orbity.

## Wspólna przestrzeń

Gdy grają co najmniej dwie osoby, echo i pogłos stają się wspólną przestrzenią. **TIME**, **FDBK**, **SIZE** i **DAMP** też są uśredniane, ale **MIX** w sekcjach **DELAY** i **REVERB** każdy ustawia dla siebie. Jedna partia może więc brzmieć blisko, a druga daleko w tle. Głosy bez efektów są rozstawione w panoramie według miejsc.

Na końcu toru każdego urządzenia pracuje limiter, który nie pozwala sumie kilku głosów przekroczyć pełnej skali. Przy grze w pojedynkę jest wyłączony, więc solowe granie i wtyczka VST3 brzmią dokładnie tak jak wcześniej.

## Gdy sieć zawodzi

Po zerwaniu połączenia aplikacja wraca na to samo miejsce w orbicie i odbudowuje siatkę tak jak przy pierwszym wejściu. **RND PTCH** ma w orbicie przerwę zależną od liczby osób, żeby wspólne brzmienie nie skakało co chwilę.

[Zagraj w przeglądarce](https://kosmische.okej.app/) i wybierz **LIVE** w bocznym pasku.
