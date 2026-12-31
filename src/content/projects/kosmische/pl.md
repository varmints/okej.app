---
title: Kosmische — syntezator w przeglądarce, na Windows i Androida oraz jako VST3
category: Syntezator
summary: Dwa oscylatory, 16-krokowy sekwencer, filtr ladder, dwa LFO, delay i pogłos.
about: 'syntezator z dwoma oscylatorami i 16-krokowym sekwencerem. Gra w przeglądarce, na Windows i Androidzie oraz w DAW jako wtyczka VST3.'
description: Syntezator z dwoma oscylatorami, 16-krokowym sekwencerem i filtrem ladder. Działa w przeglądarce, na Windows i Androidzie oraz jako wtyczka VST3.
---

Kosmische to syntezator z 16-krokowym sekwencerem. Już kilka nut wystarczy, żeby każdy kolejny obieg pętli brzmiał trochę inaczej. Sekwencer wraca na początek taktu, a filtr nadal powoli się otwiera i w tle słychać jeszcze echo poprzedniej frazy.

[Zagraj w przeglądarce](https://kosmische.okej.app/) albo [pobierz aplikację na Androida z Google Play](https://play.google.com/store/apps/details?id=app.okej.kosmische). Na Windowsie Kosmische działa jako samodzielna aplikacja i jako wtyczka VST3 w programie do produkcji muzyki.

## Sześć nut i jedno echo

Na początek wybierz **Orbital Beacon** i naciśnij **PLAY**. Jeśli w sekwencerze została Twoja melodia, wczytaj fabryczną sekwencję przez **BANK → LOAD PATTERN**.

W tym presecie świeci się sześć kroków. Przy tempie 60 BPM cała pętla trwa cztery sekundy, a echo wraca po 750 milisekundach, czyli po trzech krokach. Ustaw suwak **MIX** w sekcji **DELAY** na zero, a potem powoli go podnieś. Usłyszysz, które nuty gra sekwencer, a które dopowiada echo.

Teraz włącz drugi krok. Ma tę samą wysokość co pierwszy, więc pierwsza nuta zabrzmi dłużej. Przeciągnij drugi krok w górę, a usłyszysz dwa osobne dźwięki. Tak samo można połączyć koniec pętli z początkiem. Gdy wszystkie kroki są aktywne i mają tę samą wysokość, powstaje jeden ciągły dźwięk.

**REV** odwraca kierunek odtwarzania w miejscu, w którym akurat jest sekwencer. Spróbuj włączyć go w połowie frazy. Melodia zacznie się cofać, a poprzednie nuty wciąż będą wracały w echu.

## Od czystego tonu do szumu

Każdy z dwóch oscylatorów może generować sinusoidę, falę piłokształtną, falę impulsową albo szum. W **Orbital Beacon** pierwszy gra zaokrągloną piłą, a drugi dokłada sinusoidę oktawę wyżej. W **Magnetosphere** nad niskim tonem narastają i zanikają fale szumu.

Przy szumie dwa suwaki zmieniają funkcję. **DENS** określa, jak często pojawiają się krótkie porcje szumu, a **LEN** ustala ich długość. Przy krótkim **LEN** i niskim **DENS** słychać pojedyncze trzaski. Wydłuż je, a zaczną na siebie zachodzić.

Sygnał z obu oscylatorów trafia do dolnoprzepustowego filtra drabinkowego. Jedna obwiednia kształtuje głośność nuty, druga otwiera filtr.

Wróć do **Orbital Beacon** i posłuchaj pętli przez dwie minuty. Pierwszy oscylator niskiej częstotliwości (LFO) potrzebuje około 91 sekund, żeby otworzyć i przymknąć filtr. Drugi reguluje, jaka część echa wraca na wejście efektu **DELAY**. Jego cykl trwa około 67 sekund. Zanim filtr wykona pełny cykl, czterosekundowa fraza zdąży wybrzmieć ponad 22 razy.

## Co zachować, co wylosować

**RND PAT** układa nową sekwencję w wybranej skali. **RND PTCH** zostawia nuty na miejscu i losuje brzmienie. Jeśli podoba Ci się rytm, możesz dzięki temu sprawdzić, jak zabrzmi ta sama fraza z zupełnie innym ustawieniem oscylatorów i filtra.

W panelu **BANK** możesz zapisać własny preset. Żeby komuś go pokazać, wybierz **SHARE CURRENT SOUND**. Link zawiera brzmienie, nuty, aktywne kroki, tempo, skalę i kierunek odtwarzania, łącznie z niezapisanymi zmianami. Osoba, która otworzy link, może od razu zagrać tę frazę i przerobić ją po swojemu. Wysłana wersja pozostanie taka sama, nawet jeśli później zmienisz preset.

## LIVE – wspólny instrument

W przeglądarce, na Androidzie i na Windowsie możesz dołączyć do otwartej sesji albo zaprosić znajomych kodem do prywatnej. W Kosmische taka sesja nazywa się orbitą. Każdy gra własną sekwencję, a wszyscy dzielą tempo, skalę i brzmienie.

Gdy gracie w duecie, spróbujcie przesunąć suwaki **Cutoff** w przeciwne strony. Dla obu głosów Kosmische wyliczy średnią z waszych ustawień. Druga kreska na suwaku pokazuje wspólną wartość. Proporcje echa i pogłosu każdy dobiera dla siebie, więc jedna partia może brzmieć blisko, a druga daleko w tle.

W trybie **LISTEN** możesz słuchać i przygotowywać swoją partię bez wpływu na pozostałych. Jeśli chcesz zachować wykonanie, **REC** nagrywa do 42 sekund całego miksu w 24-bitowym pliku WAV.

## Kosmische w Ableton Live

We wtyczce VST3 możesz przełączać się między wbudowanym sekwencerem a nutami MIDI z programu. Na tym samym komputerze wtyczka i samodzielna aplikacja korzystają ze wspólnego banku presetów.

Kosmische udostępnia 81 parametrów. Żeby dodać je do panelu urządzenia w Ableton Live, włącz **Configure**, a we wtyczce wybierz **SYS → DAW PANEL → TOUCH ALL PARAMETERS**. Możesz teraz przypisać wybrane parametry do makr i zapisać układ poleceniem **Save as Default Configuration**.

## Jeden silnik, cztery wydania

Dźwięk we wszystkich wersjach generuje ten sam silnik DSP napisany w C++20. Na Windowsie i Androidzie interfejs we Flutterze wywołuje go przez FFI. W przeglądarce silnik działa jako WebAssembly. We wtyczce zbudowanej na JUCE 9 interfejs Flutter Web działa w WebView2 i komunikuje się z silnikiem przez JavaScript.

Dzięki temu poprawka w filtrze trafia do wszystkich czterech wydań. Po zmianie w kodzie skrypt wybiera powiązane testy, a przed wydaniem uruchamiam cały zestaw od nowa.

## Inspiracja

Projekt powstał z inspiracji [Kosmische autorstwa zrnsm](https://github.com/zrnsm/kosmische). Silnik w C++, interfejs we Flutterze i wtyczka JUCE to niezależny kod.
