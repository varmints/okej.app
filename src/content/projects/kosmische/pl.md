---
title: Kosmische — syntezator w przeglądarce, na Windows i Androida oraz jako VST3
category: Syntezator
summary: Dwa oscylatory, 16-krokowy sekwencer, filtr ladder, dwa LFO, delay i pogłos.
description: Syntezator z dwoma oscylatorami, 16-krokowym sekwencerem i filtrem ladder. Działa w przeglądarce, na Windows i Androidzie oraz jako wtyczka VST3.
knobs: [Osc, Cutoff, Res]
---

Kosmische to syntezator z dwoma oscylatorami, 16-krokowym sekwencerem, dolnoprzepustowym filtrem typu ladder, dwiema obwiedniami, dwoma LFO, delayem i pogłosem. Można na nim zagrać w przeglądarce na [kosmische.okej.app](https://kosmische.okej.app/), w aplikacji na Androida z Google Play, w aplikacji na Windows albo w DAW, we wtyczce VST3 dla Windows.

## Jeden silnik, cztery wydania

Dźwięk liczy jeden silnik DSP napisany w C++20, z interfejsem w C. Aplikacje na Windows i Androida mają interfejs we Flutterze i wołają silnik przez FFI. W przeglądarce ten sam silnik działa jako WebAssembly. Wtyczka VST3, zbudowana na JUCE 9, pokazuje interfejs Flutter Web w WebView2 i łączy się mostem JS z silnikiem wkompilowanym statycznie. Tryb LIVE obsługuje serwer przekaźnikowy pokoi w TypeScripcie, działający na Node 24.

## Wtyczka w DAW

Kosmische ma 81 parametrów. Ableton Live sam wypełnia panel urządzenia tylko do 64 parametrów, dlatego wtyczka ma polecenie SYS / TOUCH ALL PARAMETERS. Po włączeniu Configure i jego użyciu można zapisać układ jako domyślny.

## Testy

Skrypt testów dobiera etapy do zmienionych plików: formatowanie, testy silnika DSP i mostu JS, analizę i testy Fluttera oraz testy serwera. Etap, który przeszedł na tych samych danych wejściowych, jest pomijany. Jego odcisk obejmuje czytane pliki, wersje Fluttera i Node oraz zbudowane pliki.

## Inspiracja

Projekt powstał z inspiracji [Kosmische autorstwa zrnsm](https://github.com/zrnsm/kosmische). Silnik w C++, interfejs we Flutterze i wtyczka JUCE to niezależny kod.
