---
title: 'Syntezator w C++20: przeglądarka, Android i VST3 z jednego rdzenia'
slug: syntezator-cpp20-jeden-rdzen
description: Kosmische ma jeden silnik DSP w C++20, z którego korzystają aplikacje Flutter na Windows i Androida, wersja WebAssembly w przeglądarce i wtyczka VST3.
date: 2026-12-09
project: kosmische
---

Kosmische działa w czterech miejscach: w aplikacji na Windows, w aplikacji na Androida, w przeglądarce i w DAW jako wtyczka VST3. Za każdym razem gra ten sam kod: jeden silnik DSP w C++20.

## Rdzeń z interfejsem C

Silnik mieszka w katalogu `core/` i udostępnia API w C. W samodzielnych aplikacjach dźwięk wychodzi przez miniaudio. Każda platforma rozmawia z silnikiem przez ten sam kontrakt.

## Trzy drogi do tego samego silnika

- **Windows i Android.** Interfejs we Flutterze steruje silnikiem przez `SynthController`, który woła natywną bibliotekę przez FFI.
- **Przeglądarka.** Ten sam silnik, skompilowany Emscriptenem do WebAssembly. Flutter korzysta z niego przez backend JS/WASM.
- **VST3.** Wtyczka na JUCE 9 ma silnik wkompilowany statycznie, a interfejs Flutter Web wyświetla w WebView2. Interfejs i silnik łączy most JS.

## Co to daje

Zmiana brzmienia trafia od razu do wszystkich wydań, a testy silnika sprawdzają jeden kod zamiast czterech. Ceną jest trochę więcej pracy przy budowaniu: hot reload nie przeładowuje natywnych bibliotek ani WASM, więc po zmianie w C++ aplikację trzeba uruchomić od nowa.

## Testy, które nie powtarzają pracy

Skrypt `test_changed.ps1` wybiera etapy na podstawie zmienionych plików, od formatowania i testów DSP przez testy mostu JS i analizę Fluttera po testy serwera pokoi LIVE. Etap, który przeszedł na identycznych danych wejściowych, jest pomijany. Odcisk etapu obejmuje pliki, które etap czyta, wersje Fluttera i Node oraz zbudowane pliki. Przed wydaniem wszystkie etapy uruchamia się od nowa z przełącznikiem `-Force`.
